// Prüft Serienschutz, Shop-Boosts, Diamanten und Abzeichen.
import assert from 'node:assert/strict';
import * as store from '../js/store.js';

const at = (d, h = 12) => new Date(2026, 11, d, h); // Dezember 2026
let seq = 0;
function setup() {
  const data = { profiles: {}, events: {}, activeId: null };
  const pid = store.createProfile(data, 'Mia', 4, '#000');
  data.profiles[pid].createdAt = at(1, 8).getTime();
  const lesson = (d, { topic = 'runden', level = 0, passed = true, ok = 5, total = 6, v = 2 } = {}) => {
    const t = at(d); const id = `e${seq++}`;
    data.events[id] = { id, pid, kind: 'lesson', ts: t.getTime() + seq, day: store.dayKey(t), week: store.weekKey(t), course: 'mathe-4', topic, level, passed, ok, total, v };
    return id;
  };
  const buy = (d, item, h = 9) => {
    const t = at(d, h); const id = `k${seq++}`;
    data.events[id] = { id, pid, kind: 'purchase', item, ts: t.getTime() + seq, day: store.dayKey(t), cost: store.SHOP[item].cost };
    return id;
  };
  return { data, pid, lesson, buy, view: (d) => store.derive(data, pid, at(d, 20)) };
}

/* Serienschutz: der Gratis-Schutz rettet einen fehlenden Tag. */
{
  const { lesson, view } = setup();
  lesson(1); lesson(2); /* 3. fehlt */ lesson(4);
  let v = view(4);
  assert.equal(v.streak, 3, 'Serie gerettet: 3 Übungstage');
  assert.equal(v.freezes, 0, 'Gratis-Schutz verbraucht');
  assert.deepEqual(v.frozen, ['2026-12-03']);
  v = view(6); // 5. fehlt, kein Schutz mehr
  assert.equal(v.streak, 0);
}

/* Ein später gekaufter Schutz hilft nicht rückwirkend, ein vorher gekaufter schon. */
{
  const { lesson, buy, view } = setup();
  lesson(1); lesson(2); lesson(4); // Gratis-Schutz für den 3.
  lesson(5); /* 6. fehlt */ buy(7, 'freeze'); lesson(7);
  assert.equal(view(7).streak, 1, 'Kauf am 7. rettet den 6. nicht');
  /* 8. fehlt, Schutz vom 7. greift */ lesson(9);
  const v = view(9);
  assert.equal(v.streak, 2);
  assert.equal(v.freezes, 0);
}

/* Ohne laufende Serie wird kein Schutz verbraucht. */
{
  const { lesson, view } = setup();
  lesson(5);
  const v = view(5);
  assert.equal(v.streak, 1);
  assert.equal(v.freezes, 1);
}

/* Boosts: +5 und Doppelt gelten für alle bestandenen Lektionen des Tages, nicht für den Tagesbonus. */
{
  const { lesson, buy, view } = setup();
  const e1 = lesson(3, { level: 0 }); // vor dem Kauf
  buy(3, 'double', 13); buy(3, 'plus5', 13);
  const e2 = lesson(3, { level: 1 });
  const e3 = lesson(3, { level: 0 }); // Wiederholung
  const e4 = lesson(3, { level: 2, passed: false, ok: 2 });
  const v = view(3);
  assert.deepEqual([v.points[e1].base, v.points[e1].boost, v.points[e1].bonus], [20, 25, 0]);
  assert.deepEqual([v.points[e2].base, v.points[e2].boost, v.points[e2].bonus], [22, 27, 5]);
  assert.deepEqual([v.points[e3].base, v.points[e3].boost, v.points[e3].bonus], [15, 20, 10]);
  assert.deepEqual([v.points[e4].base, v.points[e4].boost, v.points[e4].bonus], [5, 0, 0], 'nicht bestanden bleibt 5');
  assert.equal(v.todayXp, 45 + 54 + 45 + 5);
  assert.equal(v.diamonds < 0, true, 'Kauf ohne Guthaben im Test: Kontostand negativ');
}

/* Diamanten: 1 pro Tagesziel, 3 pro Abzeichen, minus Käufe. */
{
  const { lesson, buy, view } = setup();
  lesson(1, { ok: 6 }); lesson(1); lesson(1); // 20, 20+5 (Wdh 15+5), 15+10 -> 20+20+25 = 65 ≥ 60
  let v = view(1);
  assert.equal(v.todayXp, 65);
  assert.equal(v.metrics.goalDays, 1);
  const reached = v.badges.filter((b) => b.reached).map((b) => b.id);
  assert.deepEqual(reached.sort(), ['goal1', 'perfect1']);
  assert.equal(v.diamonds, 1 + 2 * 3);
  lesson(2); lesson(3);
  v = view(3);
  assert.ok(v.badges.find((b) => b.id === 'streak3').reached);
  assert.equal(v.diamonds, 1 + 3 * 3);
  buy(3, 'freeze');
  assert.equal(view(3).diamonds, 1 + 3 * 3 - 5);
  assert.equal(view(3).freezes, 2);
}

/* Themen mit drei Sternen; für Extra-Stufen gibt es kein eigenes Abzeichen */
{
  const { lesson, view } = setup();
  lesson(1, { level: 0 }); lesson(1, { level: 1 }); lesson(1, { level: 2 });
  const v = view(1);
  assert.equal(v.metrics.mastered, 1);
  assert.ok(v.badges.find((b) => b.id === 'topics1').reached);
  assert.ok(!v.badges.some((b) => b.group === 'Extra'));
}

/* Wochensieg: Sieger der abgeschlossenen Woche bekommt 1 Diamant und zählt für Abzeichen. */
{
  const { data, pid, lesson } = setup();
  const ben = store.createProfile(data, 'Ben', 7, '#111');
  data.profiles[ben].createdAt = at(1, 8).getTime();
  const lessonBen = (d) => { const t = at(d); const id = `b${seq++}`;
    data.events[id] = { id, pid: ben, kind: 'lesson', v: 2, ts: t.getTime() + seq, day: store.dayKey(t), week: store.weekKey(t), course: 'mathe-7', topic: 'x', level: 0, passed: true, ok: 6, total: 6 }; };
  // Woche 7.–13.12.: Mia 2 Lektionen, Ben 1
  lesson(7); lesson(8); lessonBen(9);
  // laufende Woche: noch kein Sieg
  let mia = store.derive(data, pid, at(13, 20));
  assert.equal(mia.metrics.weekWins, 0, 'Laufende Woche zählt noch nicht');
  mia = store.derive(data, pid, at(14, 20));
  const b = store.derive(data, ben, at(14, 20));
  assert.equal(mia.metrics.weekWins, 1);
  assert.equal(b.metrics.weekWins, 0);
  assert.ok(mia.badges.find((x) => x.id === 'weekwin1').reached);
  const lw = store.lastWeek(data, at(14, 20));
  assert.deepEqual(lw.winners, [pid]);
  assert.equal(lw.ranking.length, 2);
  // Diamanten: Sieg (1) + Abzeichen (3) zusätzlich zu Ben-ähnlicher Basis
  const before = store.derive(data, pid, at(13, 20)).diamonds;
  assert.equal(mia.diamonds - before, 1 + 3);
  // Allein geübt: kein Sieg
  lesson(15);
  assert.equal(store.derive(data, pid, at(22, 20)).metrics.weekWins, 1, 'Ohne Mitspieler kein Wochensieg');
  // Wochengrenze über Jahreswechsel sortiert richtig
  assert.equal(store.previousWeek(new Date(2027, 0, 5)), '2026-W53');
}

/* Sterne Bronze/Silber/Gold: alte Erfolge werden Bronze, Wiederholung erst nach Gold. */
{
  const { data, pid, lesson, view } = setup();
  lesson(1); lesson(1); lesson(1); // alt (v2), dreimal bestanden -> nur Bronze
  let v = view(1);
  assert.equal(store.medal(v, 'mathe-4', 'runden', 0), 1, 'Alte Erfolge sind Bronze');
  const p1 = lesson(2, { v: 3 }); const p2 = lesson(3, { v: 3 }); const p3 = lesson(4, { v: 3 });
  lesson(4, { v: 3, passed: false, ok: 2 });
  v = view(4);
  assert.equal(store.medal(v, 'mathe-4', 'runden', 0), 3, 'Gold nach drei neuen Lösungen');
  assert.equal(v.points[p1].repeat, false, 'Silber gibt volle Punkte');
  assert.equal(v.points[p2].repeat, false);
  assert.equal(v.points[p3].repeat, true, 'Nach Bronze+Silber+Gold zählt das nächste als Wiederholung');
  assert.equal(v.points[p2].base, 20);
  assert.equal(v.metrics.gold, 1);
  assert.ok(v.badges.find((b) => b.id === 'gold1').reached);
  assert.equal(store.medal(v, 'mathe-4', 'runden', 1), 0);
  // neue Stufe: 1., 2., 3. Lösung volle Punkte, 4. Wiederholung
  const ids = [5, 6, 7, 8].map((d) => lesson(d, { level: 1, v: 3 }));
  v = view(8);
  assert.deepEqual(ids.map((i) => v.points[i].base), [22, 22, 22, 15]);
  assert.equal(store.medal(v, 'mathe-4', 'runden', 1), 3);
}

console.log('Belohnungen in Ordnung.');
