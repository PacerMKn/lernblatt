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

export function addLesson(data, pid, course, topic, level, earned, passed) {
  const now = new Date();
  const id = newId('e');
  data.events[id] = {
    id, pid, kind: 'lesson', ts: now.getTime(), day: dayKey(now), week: weekKey(now),
    course, topic, level, earned, passed, synced: false,
  };
  return id;
}

/* ---------- Berechnen ---------- */

export function derive(data, pid, now = new Date()) {
  const p = data.profiles[pid];
  const today = dayKey(now);
  const wk = weekKey(now);
  let xp = 0;
  let weekXp = 0;
  let todayXp = 0;
  const prog = {};
  const days = new Set();
  for (const ev of Object.values(data.events)) {
    if (ev.pid !== pid) continue;
    if (ev.kind === 'baseline') {
      xp += ev.xp || 0;
      for (const [k, v] of Object.entries(ev.prog || {})) prog[k] = Math.max(prog[k] || 0, v);
      (ev.days || []).forEach((d) => days.add(d));
      if (ev.week && ev.week.key === wk) weekXp += ev.week.xp || 0;
      if (ev.today && ev.today.key === today) todayXp += ev.today.xp || 0;
    } else if (ev.kind === 'lesson') {
      xp += ev.earned;
      days.add(ev.day);
      if (ev.week === wk) weekXp += ev.earned;
      if (ev.day === today) todayXp += ev.earned;
      if (ev.passed) {
        const k = `${ev.course}/${ev.topic}`;
        prog[k] = Math.max(prog[k] || 0, ev.level + 1);
      }
    }
  }
  let streak = 0;
  let d = days.has(today) ? today : days.has(shiftDay(today, -1)) ? shiftDay(today, -1) : null;
  while (d && days.has(d)) { streak++; d = shiftDay(d, -1); }
  return { id: p.id, name: p.name, grade: p.grade, color: p.color, createdAt: p.createdAt, xp, weekXp, todayXp, streak, prog };
}

export function listProfiles(data) {
  return Object.values(data.profiles)
    .filter((p) => !p.deleted)
    .sort((a, b) => a.createdAt - b.createdAt)
    .map((p) => derive(data, p.id));
}

export function stars(view, courseKey, topicId) {
  return view.prog[`${courseKey}/${topicId}`] || 0;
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
