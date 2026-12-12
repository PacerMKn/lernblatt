// Speichert Profile und Lernstand lokal auf dem Gerät (localStorage).

const KEY = 'lernblatt.v1';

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

function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dayKey(d);
}

export function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    if (data && Array.isArray(data.profiles)) return data;
  } catch (e) { /* leer oder defekt: neu anfangen */ }
  return { profiles: [], activeId: null };
}

export function save(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* Speicher voll oder gesperrt */ }
}

export function newProfile(name, grade, color) {
  return {
    id: `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    name, grade, color,
    xp: 0, streak: 0, lastDay: null,
    week: { key: weekKey(), xp: 0 },
    today: { key: dayKey(), xp: 0 },
    prog: {},
  };
}

// Werte, die vom Datum abhängen, beim Anzeigen frisch berechnen.
export function currentStreak(p) {
  return p.lastDay === dayKey() || p.lastDay === yesterdayKey() ? p.streak : 0;
}
export function weekXp(p) {
  return p.week && p.week.key === weekKey() ? p.week.xp : 0;
}
export function todayXp(p) {
  return p.today && p.today.key === dayKey() ? p.today.xp : 0;
}

export function recordLesson(p, courseKey, topicId, level, earned, passed) {
  const today = dayKey();
  if (p.lastDay !== today) {
    p.streak = p.lastDay === yesterdayKey() ? p.streak + 1 : 1;
    p.lastDay = today;
  }
  p.xp += earned;
  p.week = { key: weekKey(), xp: weekXp(p) + earned };
  p.today = { key: today, xp: todayXp(p) + earned };
  const k = `${courseKey}/${topicId}`;
  if (passed) p.prog[k] = Math.max(p.prog[k] || 0, level + 1);
}

export function stars(p, courseKey, topicId) {
  return p.prog[`${courseKey}/${topicId}`] || 0;
}
