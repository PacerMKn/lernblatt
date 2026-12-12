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
  const add = (date, earned, topic = 'runden', level = 0, passed = true) => {
    const id = store.newId('e');
    data.events[id] = { id, pid, kind: 'lesson', ts: date.getTime(), day: store.dayKey(date), week: store.weekKey(date), course: 'mathe-4', topic, level, earned, passed };
  };
  add(at(2026, 12, 7), 10); // Montag
  add(at(2026, 12, 8), 10);
  add(at(2026, 12, 9), 10, 'runden', 1);
  add(at(2026, 12, 9), 5, 'runden', 2, false);
  let v = store.derive(data, pid, at(2026, 12, 9));
  assert.equal(v.streak, 3);
  assert.equal(v.xp, 35);
  assert.equal(v.todayXp, 15);
  assert.equal(v.weekXp, 35);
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
  store.addLesson(a.data, mia, 'mathe-4', 'runden', 0, 15, true);

  // Gerät B: iPad, auf dem vor dem Anmelden versehentlich nochmal "mia" angelegt und geübt wurde.
  const b = device({ profiles: {}, events: {}, activeId: null });
  const mia2 = store.createProfile(b.data, 'mia ', 4, '#D9572B');
  b.data.activeId = mia2;
  store.addLesson(b.data, mia2, 'mathe-4', 'runden', 1, 12, true);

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
  assert.equal(pa[0].xp, 50 + 15 + 12);
  assert.equal(pb[0].xp, pa[0].xp, 'beide Geräte zeigen dieselben XP');
  assert.equal(pa[0].prog['mathe-4/runden'], 2);
  assert.equal(pa[0].prog['mathe-4/wdh'], 2);
  assert.equal(pb[0].streak, 1);
  assert.equal(store.pending(a.data).events.length + store.pending(b.data).events.length, 0, 'alles hochgeladen');

  // Beide üben gleichzeitig ohne Netz-Konflikt: Ereignisse addieren sich.
  store.addLesson(a.data, mia, 'mathe-4', 'sach', 0, 10, true); a.sync.push();
  store.addLesson(b.data, mia, 'mathe-4', 'sach', 1, 11, true); b.sync.push();
  await settle();
  assert.equal(store.derive(a.data, mia).xp, 98);
  assert.equal(store.derive(b.data, mia).xp, 98);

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
