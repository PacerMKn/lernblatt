// Prüft Lernstand-Berechnung und Abgleich zwischen zwei Geräten mit einem nachgebauten Server.
import assert from 'node:assert/strict';
import * as store from '../js/store.js';
import { createSync } from '../js/sync.js';

const tick = () => new Promise((r) => setTimeout(r, 5));

/* ---------- Tagesserie und Punkte ---------- */
{
  const data = { profiles: {}, events: {}, activeId: null };
  const pid = store.createProfile(data, 'Mia', 4, '#000');
  const at = (y, m, d) => new Date(y, m - 1, d, 12);
  let seq = 0;
  const add = (date, topic = 'runden', level = 0, passed = true) => {
    const id = store.newId('e');
    data.events[id] = { id, pid, kind: 'lesson', v: 2, ts: date.getTime() + seq++, day: store.dayKey(date), week: store.weekKey(date), course: 'mathe-4', topic, level, passed };
  };
  add(at(2026, 12, 7)); // Montag: Basis 20
  add(at(2026, 12, 8)); // Basis wiederholt: 15
  add(at(2026, 12, 9), 'runden', 1); // Training 22
  add(at(2026, 12, 9), 'runden', 2, false); // nicht bestanden: 5, kein Tagesbonus
  add(at(2026, 12, 9), 'sach', 0); // 2. bestandene heute: 20 + 5
  add(at(2026, 12, 9), 'sach', 1); // 3.: 22 + 10
  add(at(2026, 12, 9), 'sach', 2); // 4.: 24, kein Bonus mehr
  let v = store.derive(data, pid, at(2026, 12, 9));
  assert.equal(v.streak, 3);
  assert.equal(v.todayXp, 22 + 5 + 25 + 32 + 24);
  assert.equal(v.xp, 35 + 108);
  assert.equal(v.weekXp, 143);
  add(at(2026, 12, 9), 'sach', 0); // Wiederholung, 5. Lektion heute: 15
  v = store.derive(data, pid, at(2026, 12, 9));
  assert.equal(v.todayXp, 108 + 15);
  // Alte Lektionen (vor Version 2) behalten ihre gespeicherten Punkte.
  data.events.old = { id: 'old', pid, kind: 'lesson', ts: at(2026, 12, 1).getTime(), day: '2026-12-01', week: store.weekKey(at(2026, 12, 1)), course: 'mathe-4', topic: 'wdh', level: 0, earned: 13, passed: true };
  v = store.derive(data, pid, at(2026, 12, 9));
  assert.equal(v.xp, 35 + 123 + 13);
  assert.equal(v.prog['mathe-4/runden'], 2, 'nicht bestandene Lektion gibt keinen Stern');
  v = store.derive(data, pid, at(2026, 12, 10));
  assert.equal(v.streak, 3, 'Serie hält bis zum Ende des Folgetags');
  assert.equal(v.todayXp, 0);
  v = store.derive(data, pid, at(2026, 12, 11));
  assert.equal(v.streak, 0, 'Serie reißt nach einem ausgelassenen Tag');
  v = store.derive(data, pid, at(2026, 12, 14));
  assert.equal(v.weekXp, 0, 'neue Woche beginnt bei 0');
}

/* ---------- Abgleich zweier Geräte ---------- */
function fakeServer() {
  const docs = { profiles: new Map(), events: new Map() };
  const watchers = [];
  return {
    adapter(user) {
      return {
        onUser: (cb) => setTimeout(() => cb(user), 0),
        signIn: async () => {}, signOut: async () => {}, reset: async () => {},
        watch: (uid, coll, onDocs) => {
          const w = { coll, onDocs };
          watchers.push(w);
          setTimeout(() => onDocs([...docs[coll].values()].map((d) => structuredClone(d))), 0);
          return () => watchers.splice(watchers.indexOf(w), 1);
        },
        put: async (uid, coll, id, value) => {
          assert.ok(!('synced' in value) && !('known' in value), 'lokale Felder werden nicht hochgeladen');
          docs[coll].set(id, structuredClone(value));
          setTimeout(() => watchers.filter((w) => w.coll === coll).forEach((w) => w.onDocs([structuredClone(value)])), 0);
        },
      };
    },
    docs,
  };
}

function device(data) {
  const s = createSync(data, { save: () => {}, onChange: () => {}, onStatus: () => {} });
  return { data, sync: s };
}

const settle = async () => { for (let i = 0; i < 40; i++) await tick(); };

{
  const server = fakeServer();
  const user = { uid: 'fam1', email: 'papa@example.com' };

  // Gerät A: iPhone mit Lernstand aus Version 1 (wird per Basiswert übernommen).
  const a = device({ profiles: {}, events: {}, activeId: null });
  const mia = store.createProfile(a.data, 'Mia', 4, '#4F5BD5');
  const today = store.dayKey();
  a.data.events[`b-${mia}`] = { id: `b-${mia}`, pid: mia, kind: 'baseline', ts: 1, xp: 50, prog: { 'mathe-4/wdh': 2 }, days: [today], week: { key: store.weekKey(), xp: 50 }, today: { key: today, xp: 20 } };
  store.addLesson(a.data, mia, 'mathe-4', 'runden', 0, true); // 20 XP

  // Gerät B: iPad, auf dem vor dem Anmelden versehentlich nochmal "mia" angelegt und geübt wurde.
  const b = device({ profiles: {}, events: {}, activeId: null });
  const mia2 = store.createProfile(b.data, 'mia ', 4, '#D9572B');
  b.data.activeId = mia2;
  const evB = store.addLesson(b.data, mia2, 'mathe-4', 'runden', 1, true); // 22 XP, 2. heute: +5
  b.data.events[evB].ts += 1000; // eindeutig nach der Lektion auf A

  a.sync.start(server.adapter(user));
  await settle();
  b.sync.start(server.adapter(user));
  await settle();
  a.sync.push();
  await settle();

  const pa = store.listProfiles(a.data);
  const pb = store.listProfiles(b.data);
  assert.equal(pa.length, 1, 'A: doppeltes Profil wurde zusammengelegt');
  assert.equal(pb.length, 1, 'B: doppeltes Profil wurde zusammengelegt');
  assert.equal(pb[0].id, mia);
  assert.equal(b.data.activeId, mia, 'aktives Profil auf B zeigt auf das zusammengelegte');
  assert.equal(pa[0].xp, 50 + 20 + 22 + 5);
  assert.equal(pb[0].xp, pa[0].xp, 'beide Geräte zeigen dieselben XP');
  assert.equal(pa[0].prog['mathe-4/runden'], 2);
  assert.equal(pa[0].prog['mathe-4/wdh'], 2);
  assert.equal(pb[0].streak, 1);
  assert.equal(store.pending(a.data).events.length + store.pending(b.data).events.length, 0, 'alles hochgeladen');

  // Beide üben gleichzeitig ohne Netz-Konflikt: Ereignisse addieren sich.
  store.addLesson(a.data, mia, 'mathe-4', 'sach', 0, true); a.sync.push();
  const evB2 = store.addLesson(b.data, mia, 'mathe-4', 'sach', 1, true); b.data.events[evB2].ts += 2000; b.sync.push();
  await settle();
  // 3. Lektion heute: 20 + 10, 4.: 22 ohne Bonus – egal auf welchem Gerät
  assert.equal(store.derive(a.data, mia).xp, 97 + 30 + 22);
  assert.equal(store.derive(b.data, mia).xp, 97 + 30 + 22);

  // Profil ändern: die neuere Fassung gewinnt überall.
  store.updateProfile(b.data, mia, { name: 'Mia K.', grade: 4 }); b.sync.push();
  await settle();
  assert.equal(a.data.profiles[mia].name, 'Mia K.');

  // Neues Profil auf A erscheint auf B, Löschen kommt ebenfalls an.
  const ben = store.createProfile(a.data, 'Ben', 2, '#1A7F54'); a.sync.push();
  await settle();
  assert.ok(b.data.profiles[ben] && !b.data.profiles[ben].deleted);
  // Umbenennen auf B zu einem schon vorhandenen Namen darf nichts zusammenlegen.
  store.updateProfile(b.data, ben, { name: 'Mia K.' }); b.sync.push();
  await settle();
  assert.equal(store.listProfiles(a.data).length, 2, 'Umbenennen legt keine Profile zusammen');
  store.deleteProfile(a.data, ben); a.sync.push();
  await settle();
  assert.equal(store.listProfiles(b.data).length, 1);
}

console.log('Synchronisierung in Ordnung.');
