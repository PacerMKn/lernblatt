// Lokaler Speicher und Lernstand.
//
// Damit mehrere Geräte ohne Konflikte zusammenarbeiten, wird der Lernstand nicht als
// Zahl gespeichert, sondern als Liste von Ereignissen ("Lektion geschafft", +XP, Tag).
// XP, Tagesserie, Wochenpunkte und Sterne werden daraus berechnet. Ereignisse werden nur
// hinzugefügt, nie geändert – so gehen beim Synchronisieren keine Punkte verloren.
// Profildaten (Name, Klasse, Farbe) gelten in der zuletzt geänderten Fassung.

const KEY = 'lernblatt.v2';
const OLD_KEY = 'lernblatt.v1';

export const newId = (prefix) => `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

export function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function weekKey(d = new Date()) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((t - yearStart) / 86400000 + 1) / 7);
  return `${t.getUTCFullYear()}-W${week}`;
}

function shiftDay(key, delta) {
  const [y, m, d] = key.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + delta));
}

function empty() {
  return { profiles: {}, events: {}, activeId: null };
}

// Alte Version (v1, nur ein Gerät) in Ereignisse umwandeln.
function migrate(old) {
  const data = empty();
  data.activeId = old.activeId || null;
  (old.profiles || []).forEach((p, i) => {
    const now = Date.now() + i;
    data.profiles[p.id] = { id: p.id, name: p.name, grade: p.grade, color: p.color, createdAt: now, updatedAt: now, deleted: false, synced: false };
    const days = [];
    if (p.lastDay) for (let k = 0; k < (p.streak || 0); k++) days.push(shiftDay(p.lastDay, -k));
    data.events[`b-${p.id}`] = {
      id: `b-${p.id}`, pid: p.id, kind: 'baseline', ts: now,
      xp: p.xp || 0, prog: p.prog || {}, days, week: p.week || null, today: p.today || null, synced: false,
    };
  });
  return data;
}

export function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    if (data && data.profiles && data.events) return data;
  } catch (e) { /* leer oder defekt */ }
  try {
    const old = JSON.parse(localStorage.getItem(OLD_KEY));
    if (old && Array.isArray(old.profiles)) {
      const data = migrate(old);
      save(data);
      return data;
    }
  } catch (e) { /* nichts zu übernehmen */ }
  return empty();
}

export function save(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* Speicher voll oder gesperrt */ }
}

/* ---------- Ändern ---------- */

export function createProfile(data, name, grade, color) {
  const now = Date.now();
  const id = newId('p');
  data.profiles[id] = { id, name, grade, color, createdAt: now, updatedAt: now, deleted: false, synced: false };
  return id;
}

export function updateProfile(data, id, fields) {
  Object.assign(data.profiles[id], fields, { updatedAt: Date.now(), synced: false });
}

export function deleteProfile(data, id) {
  // Gelöschte Profile bleiben als "gelöscht" markiert, damit andere Geräte es mitbekommen.
  updateProfile(data, id, { deleted: true });
  if (data.activeId === id) data.activeId = null;
}

// Punkteregeln (gelten für Lektionen ab Version 2; ältere behalten ihre gespeicherten Punkte).
export const POINTS = {
  level: [20, 22, 24], // Basis, Training, Extra – zum ersten Mal bestanden
  repeat: 15, // Stufe, die schon einmal bestanden wurde
  notPassed: 5, // nicht bestanden: kleine Anerkennung, zählt nicht für den Tagesbonus
  dayBonus: { 2: 5, 3: 10 }, // 2. und 3. bestandene Lektion am Tag
  dailyGoal: 60,
};

// Diamanten und Shop
export const DIAMONDS = { perGoal: 1, perBadge: 3, perWeekWin: 1 };
export const SHOP = {
  freeze: { cost: 5, title: 'Serienschutz', desc: 'Rettet deine Serie, wenn du einen Tag nicht übst.', max: 2 },
  plus5: { cost: 3, title: '+5 für heute', desc: 'Jede bestandene Lektion heute gibt 5 XP mehr.' },
  double: { cost: 10, title: 'Doppelte XP heute', desc: 'Die XP für bestandene Lektionen heute zählen doppelt (ohne Tagesbonus).' },
};

// Meilensteine: jeweils Kennzahl und Zielwert
export const BADGES = [
  ...[3, 7, 14, 30, 50, 100].map((n) => ({ id: `streak${n}`, group: 'Serie', metric: 'maxStreak', need: n, title: `${n} Tage Serie` })),
  ...[1, 10, 25, 50, 100].map((n) => ({ id: `goal${n}`, group: 'Tagesziel', metric: 'goalDays', need: n, title: n === 1 ? 'Erstes Tagesziel' : `${n}× Tagesziel` })),
  ...[10, 50, 100, 250, 500].map((n) => ({ id: `lessons${n}`, group: 'Lektionen', metric: 'passed', need: n, title: `${n} Lektionen` })),
  ...[1, 3, 6, 12].map((n) => ({ id: `topics${n}`, group: 'Themen', metric: 'mastered', need: n, title: n === 1 ? 'Erstes Thema komplett' : `${n} Themen komplett` })),
  ...[1, 5, 10, 25, 50, 100].map((n) => ({ id: `gold${n}`, group: 'Goldsterne', metric: 'gold', need: n, title: n === 1 ? 'Erster Goldstern' : `${n} Goldsterne` })),
  ...[1, 10, 25].map((n) => ({ id: `perfect${n}`, group: 'Fehlerfrei', metric: 'perfect', need: n, title: n === 1 ? 'Erste fehlerfreie Lektion' : `${n} fehlerfreie Lektionen` })),
  ...[1, 3, 5, 10, 25].map((n) => ({ id: `weekwin${n}`, group: 'Wochensiege', metric: 'weekWins', need: n, title: n === 1 ? 'Erster Wochensieg' : `${n} Wochensiege` })),
];

export function addLesson(data, pid, course, topic, level, passed, ok = null, total = null) {
  const now = new Date();
  const id = newId('e');
  data.events[id] = {
    id, pid, kind: 'lesson', ts: now.getTime(), day: dayKey(now), week: weekKey(now),
    course, topic, level, passed, ok, total, v: 3, synced: false,
  };
  return id;
}

export function addPurchase(data, pid, item) {
  const now = new Date();
  const id = newId('k');
  data.events[id] = { id, pid, kind: 'purchase', item, ts: now.getTime(), day: dayKey(now), cost: SHOP[item].cost, synced: false };
  return id;
}

/* ---------- Berechnen ---------- */

function deriveBase(data, pid, now) {
  const p = data.profiles[pid];
  const today = dayKey(now);
  const wk = weekKey(now);
  let xp = 0;
  let weekXp = 0;
  const weekly = {};
  const dayXp = {};
  const prog = {};
  const medals = {}; // je Thema und Stufe: wie oft bestanden (1 Bronze, 2 Silber, 3 Gold)
  const med = (key) => (medals[key] = medals[key] || [0, 0, 0]);
  const active = new Set();
  const points = {};
  const perDay = {};
  let passedCount = 0;
  let perfect = 0;
  let spent = 0;
  const boosts = {};
  const freezeBuys = [];
  const evs = Object.values(data.events).filter((ev) => ev.pid === pid)
    .sort((a, b) => a.ts - b.ts || (a.id < b.id ? -1 : 1));

  // Käufe zuerst, damit Tages-Boosts für alle Lektionen des Tages gelten.
  for (const ev of evs) {
    if (ev.kind !== 'purchase') continue;
    spent += ev.cost || 0;
    if (ev.item === 'freeze') freezeBuys.push(ev.day);
    else (boosts[ev.day] = boosts[ev.day] || {})[ev.item] = true;
  }

  for (const ev of evs) {
    if (ev.kind === 'baseline') {
      xp += ev.xp || 0;
      for (const [k, v] of Object.entries(ev.prog || {})) {
        prog[k] = Math.max(prog[k] || 0, v);
        for (let l = 0; l < v; l++) med(k)[l] = Math.max(med(k)[l], 1);
      }
      (ev.days || []).forEach((d) => active.add(d));
      if (ev.week && ev.week.key) weekly[ev.week.key] = (weekly[ev.week.key] || 0) + (ev.week.xp || 0);
      if (ev.today && ev.today.key) dayXp[ev.today.key] = (dayXp[ev.today.key] || 0) + (ev.today.xp || 0);
    } else if (ev.kind === 'lesson') {
      const key = `${ev.course}/${ev.topic}`;
      let pts;
      if (ev.passed) { perDay[ev.day] = (perDay[ev.day] || 0) + 1; passedCount++; }
      if (ev.v >= 2) {
        // Ab v3 zählt eine Lektion erst nach dem Goldstern als Wiederholung; ältere Ereignisse behalten ihre Punkte.
        const repeat = ev.passed && (ev.v >= 3 ? med(key)[ev.level] >= 3 : (prog[key] || 0) > ev.level);
        const b = boosts[ev.day] || {};
        let base = !ev.passed ? POINTS.notPassed : repeat ? POINTS.repeat : POINTS.level[ev.level];
        const boost = ev.passed ? (b.double ? base : 0) + (b.plus5 ? 5 : 0) : 0;
        const bonus = ev.passed ? POINTS.dayBonus[perDay[ev.day]] || 0 : 0;
        pts = base + boost + bonus;
        points[ev.id] = { base, boost, bonus, repeat, nth: ev.passed ? perDay[ev.day] : 0 };
        if (ev.passed && ev.ok === ev.total && ev.total) perfect++;
      } else {
        pts = ev.earned || 0;
        points[ev.id] = { base: pts, boost: 0, bonus: 0, repeat: false, nth: 0 };
      }
      xp += pts;
      active.add(ev.day);
      if (ev.week) weekly[ev.week] = (weekly[ev.week] || 0) + pts;
      dayXp[ev.day] = (dayXp[ev.day] || 0) + pts;
      if (ev.passed) {
        prog[key] = Math.max(prog[key] || 0, ev.level + 1);
        const m = med(key);
        // Lektionen von vor der Einführung der Medaillen ergeben höchstens Bronze.
        m[ev.level] = ev.v >= 3 ? m[ev.level] + 1 : Math.max(m[ev.level], 1);
      }
    }
  }

  // Tagesserie Tag für Tag nachrechnen; ein fehlender Tag verbraucht einen Serienschutz.
  let streak = 0;
  let maxStreak = 0;
  let freezesUsed = 0;
  const frozen = [];
  const sortedDays = [...active].sort();
  const start = [sortedDays[0], p.createdAt ? dayKey(new Date(p.createdAt)) : null].filter(Boolean).sort()[0];
  if (start) {
    for (let d = start, guard = 0; d <= today && guard < 4000; d = shiftDay(d, 1), guard++) {
      if (active.has(d)) { streak++; maxStreak = Math.max(maxStreak, streak); continue; }
      if (d === today) break;
      const owned = 1 + freezeBuys.filter((x) => x <= d).length;
      if (streak > 0 && owned - freezesUsed > 0) { freezesUsed++; frozen.push(d); } else streak = 0;
    }
  }
  const freezes = Math.max(0, 1 + freezeBuys.length - freezesUsed);

  const goalDays = Object.values(dayXp).filter((x) => x >= POINTS.dailyGoal).length;
  const mastered = Object.values(prog).filter((v) => v >= 3).length;
  const gold = Object.values(medals).reduce((n, m) => n + m.filter((c) => c >= 3).length, 0);
  weekXp = weekly[wk] || 0;

  return {
    id: p.id, name: p.name, grade: p.grade, subject: p.subject || 'mathe', color: p.color, createdAt: p.createdAt,
    xp, weekXp, weekly, todayXp: dayXp[today] || 0, streak, prog, medals, points,
    freezes, frozen, boostsToday: boosts[today] || {},
    metrics: { maxStreak, goalDays, passed: passedCount, mastered, perfect, gold }, spent,
  };
}

// Wochen vergleichbar machen: "2026-W9" kommt vor "2026-W10".
const weekNum = (k) => { const [y, w] = k.split('-W').map(Number); return y * 100 + w; };

export function previousWeek(now = new Date()) {
  return weekKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7));
}

// Abgeschlossene Wochen auswerten: Sieger ist, wer die meisten XP hatte.
// Ein Sieg zählt nur, wenn mindestens zwei Profile in der Woche geübt haben; bei Gleichstand gewinnen alle Besten.
export function weekResults(bases, now = new Date()) {
  const cur = weekNum(weekKey(now));
  const weeks = new Set();
  bases.forEach((b) => Object.keys(b.weekly).forEach((k) => { if (weekNum(k) < cur) weeks.add(k); }));
  const res = {};
  for (const k of weeks) {
    const ranking = bases.map((b) => ({ id: b.id, name: b.name, color: b.color, xp: b.weekly[k] || 0 }))
      .filter((r) => r.xp > 0).sort((a, b) => b.xp - a.xp);
    const top = ranking.length >= 2 ? ranking[0].xp : 0;
    res[k] = { ranking, winners: top ? ranking.filter((r) => r.xp === top).map((r) => r.id) : [] };
  }
  return res;
}

function finish(b, results) {
  const weekWins = Object.values(results).filter((r) => r.winners.includes(b.id)).length;
  const metrics = { ...b.metrics, weekWins };
  const badges = BADGES.map((x) => ({ ...x, value: Math.min(metrics[x.metric], x.need), reached: metrics[x.metric] >= x.need }));
  const diamonds = metrics.goalDays * DIAMONDS.perGoal + weekWins * DIAMONDS.perWeekWin
    + badges.filter((x) => x.reached).length * DIAMONDS.perBadge - b.spent;
  const { spent, ...rest } = b;
  return { ...rest, metrics, badges, diamonds };
}

function deriveAll(data, now, extra) {
  const ids = Object.values(data.profiles).filter((p) => !p.deleted).map((p) => p.id);
  if (extra && !ids.includes(extra) && data.profiles[extra]) ids.push(extra);
  const bases = ids.map((id) => deriveBase(data, id, now));
  const results = weekResults(bases.filter((b) => !data.profiles[b.id].deleted), now);
  return { views: bases.map((b) => finish(b, results)), results };
}

export function derive(data, pid, now = new Date()) {
  return deriveAll(data, now, pid).views.find((v) => v.id === pid);
}

export function lastWeek(data, now = new Date()) {
  const k = previousWeek(now);
  return deriveAll(data, now).results[k] || { ranking: [], winners: [] };
}

export function listProfiles(data, now = new Date()) {
  return deriveAll(data, now).views.sort((a, b) => a.createdAt - b.createdAt);
}

export function stars(view, courseKey, topicId) {
  return view.prog[`${courseKey}/${topicId}`] || 0;
}

// Stern einer Stufe: 0 leer, 1 Bronze, 2 Silber, 3 Gold
export function medal(view, courseKey, topicId, level) {
  const m = view.medals[`${courseKey}/${topicId}`];
  return m ? Math.min(3, m[level]) : 0;
}

/* ---------- Abgleich mit anderen Geräten ---------- */

const strip = (o) => { const { synced, known, ...rest } = o; return rest; };
export const payload = strip;

// Profil von einem anderen Gerät übernehmen: die neuere Fassung gewinnt.
export function mergeProfile(data, remote) {
  const local = data.profiles[remote.id];
  if (!local || (remote.updatedAt || 0) > (local.updatedAt || 0)) {
    data.profiles[remote.id] = { ...remote, synced: true, known: true };
    return true;
  }
  local.known = true;
  if ((remote.updatedAt || 0) === (local.updatedAt || 0)) local.synced = true;
  return false;
}

// Ereignis von einem anderen Gerät übernehmen: fehlt es, wird es ergänzt.
export function mergeEvent(data, remote) {
  if (data.events[remote.id]) { data.events[remote.id].synced = true; return false; }
  data.events[remote.id] = { ...remote, synced: true };
  return true;
}

// Wurde auf einem neuen Gerät ein Profil angelegt, das es in der Familie schon gibt
// (gleicher Name), werden beide zusammengelegt statt doppelt angezeigt.
export function foldDuplicates(data) {
  const synced = Object.values(data.profiles).filter((p) => p.known && !p.deleted);
  let changed = false;
  for (const local of Object.values(data.profiles)) {
    if (local.known || local.deleted) continue;
    const twin = synced.find((r) => r.name.trim().toLowerCase() === local.name.trim().toLowerCase());
    if (!twin) continue;
    for (const ev of Object.values(data.events)) {
      if (ev.pid === local.id) { ev.pid = twin.id; ev.synced = false; }
    }
    if (data.activeId === local.id) data.activeId = twin.id;
    delete data.profiles[local.id];
    changed = true;
  }
  return changed;
}

export function pending(data) {
  return {
    profiles: Object.values(data.profiles).filter((p) => !p.synced),
    events: Object.values(data.events).filter((e) => !e.synced),
  };
}
