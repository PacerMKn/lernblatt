// Aufgabengeneratoren für Mathe Klasse 7 (Gymnasium G9, NRW).
import { util } from './gen9.js';

const { r, pick, shuffle, L, de, num, mc, nz, sgnNum, coef, linear } = util;
const NAMES = ['Lena', 'Tim', 'Emma', 'Noah', 'Mila', 'Paul', 'Hanna', 'Elias', 'Ida', 'Jonas', 'Aylin', 'Karim', 'Nele', 'Luca'];
const name = () => pick(NAMES);
const br = (x) => (x < 0 ? `(${de(x)})` : de(x)); // negative Zahlen in Klammern
const d1 = (a, b) => r(a * 10, b * 10) / 10; // Zufallszahl mit einer Nachkommastelle
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (z, n) => { const g = gcd(z, n); return n / g === 1 ? `${z / g}` : `${z / g}/${n / g}`; };

/* ================= I Rechnen mit rationalen Zahlen ================= */

const ganze = [
  (l) => { const a = -r(1, 12); const d = r(3, 20); return num(`Morgens sind es ${de(a)} °C. Bis mittags wird es ${d} Grad wärmer. Wie warm ist es mittags (in °C)?`, a + d, `${de(a)} + ${d} = ${de(a + d)}.`); },
  () => { const a = nz(-99, 99); return num(`|${de(a)}| = ?`, Math.abs(a), 'Der Betrag ist der Abstand zur 0, also immer positiv.'); },
  () => { const a = nz(-50, 50); return num(`Wie heißt die Gegenzahl von ${de(a)}?`, -a, 'Die Gegenzahl hat denselben Betrag und das andere Vorzeichen.'); },
  (l) => { const a = -r(2, 30); const b = a + r(1, 9) * pick([-1, 1]); return mc('Welche Zahl ist kleiner?', de(Math.min(a, b)), [de(Math.max(a, b))], `Auf der Zahlengeraden liegt ${de(Math.min(a, b))} weiter links.`); },
  () => { const a = -r(1, 20); const b = r(1, 20); return num(`Wie weit liegen ${de(a)} und ${b} auf der Zahlengeraden auseinander?`, b - a, `${b} − (${de(a)}) = ${b - a}.`); },
  (l) => { const k = -L(l, r(5, 40), r(20, 150), r(100, 500)); const e = r(10, 200); return num(`${name()}s Konto steht bei ${de(k)} €. ${e} € werden eingezahlt. Wie hoch ist der neue Kontostand in €?`, k + e, `${de(k)} + ${e} = ${de(k + e)}.`); },
];

const rationale = [
  () => { const vals = shuffle([-0.5, -0.25, -0.75, 0.2, -1.2, 0.6, -0.1]).slice(0, 4); const m = Math.min(...vals); return mc('Welche Zahl ist am kleinsten?', de(m), vals.filter((v) => v !== m).map((v) => de(v)), `${de(m)} liegt am weitesten links auf der Zahlengeraden.`); },
  (l) => { const a = L(l, -r(1, 6), -d1(1, 5), -d1(1, 9)); const b = a + 2 * L(l, r(1, 5), d1(0.5, 3), d1(0.5, 5)); return num(`Welche Zahl liegt genau in der Mitte zwischen ${de(a)} und ${de(b)}?`, (a + b) / 2, `(${de(a)} + ${br(b)}) : 2 = ${de((a + b) / 2)}.`); },
  () => { const [z, n] = pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 8], [3, 8], [7, 10], [3, 20]]); return num(`Schreibe −${z}/${n} als Dezimalzahl.`, -z / n, `${z} : ${n} = ${de(z / n)}, mit Minus: ${de(-z / n)}.`); },
  () => { const a = -r(2, 9); return mc(`Welche Zahl liegt zwischen ${de(a)} und ${de(a + 1)}?`, de(a + 0.5), [de(a - 0.5), de(a + 1.5), de(-a - 0.5)], `${de(a + 0.5)} liegt genau dazwischen.`); },
  () => { const a = -d1(0.1, 9.9); return num(`|${de(a)}| = ?`, -a, 'Der Betrag ist der Abstand zur 0.'); },
  () => { const [z1, n1, z2, n2] = pick([[1, 2, 2, 3], [3, 4, 2, 3], [1, 3, 1, 4], [2, 5, 3, 8], [5, 6, 4, 5]]); const big = z1 / n1 < z2 / n2 ? `−${z1}/${n1}` : `−${z2}/${n2}`; const small = big === `−${z1}/${n1}` ? `−${z2}/${n2}` : `−${z1}/${n1}`; return mc('Welche Zahl ist größer?', big, [small], 'Bei negativen Zahlen ist die mit dem kleineren Betrag größer.'); },
];

const posAdd = [
  (l) => { const a = L(l, r(1, 20), d1(1, 20), d1(1, 50)); const b = a + L(l, r(1, 15), d1(0.5, 15), d1(1, 40)); return num(`${de(a)} − ${de(b)} = ?`, a - b, `Das Ergebnis ist negativ, weil ${de(b)} größer ist: ${de(a - b)}.`); },
  (l) => { const a = L(l, r(1, 30), d1(1, 30), d1(1, 60)); const b = L(l, r(1, 30), d1(1, 30), d1(1, 60)); return num(`(+${de(a)}) + (+${de(b)}) = ?`, a + b, `${de(a)} + ${de(b)} = ${de(a + b)}.`); },
  () => { const [z1, n1, z2, n2] = pick([[1, 2, 3, 4], [1, 4, 1, 2], [1, 5, 1, 2], [3, 10, 4, 5], [1, 4, 7, 8]]); return num(`${z1}/${n1} − ${z2}/${n2} = ? (als Dezimalzahl)`, z1 / n1 - z2 / n2, `${de(z1 / n1)} − ${de(z2 / n2)} = ${de(z1 / n1 - z2 / n2)}.`); },
  (l) => { const a = r(3, 15); const b = r(a + 1, a + 20); const c = r(1, 10); return num(`${a} − ${b} + ${c} = ?`, a - b + c, `Von links nach rechts: ${a - b} + ${c} = ${a - b + c}.`); },
  () => { const t = r(-5, 8); const n = r(t + 3, t + 15); return num(`Am Tag sind es ${de(n)} °C, nachts ${de(t)} °C. Um wie viel Grad ist es nachts kälter?`, n - t, `${de(n)} − ${br(t)} = ${n - t}.`); },
];

const negAdd = [
  (l) => { const a = -L(l, r(1, 20), r(5, 60), d1(1, 30)); const b = -L(l, r(1, 20), r(5, 60), d1(1, 30)); return num(`${br(a)} + ${br(b)} = ?`, a + b, `Zwei negative Zahlen: Beträge addieren, Minus bleibt: ${de(a + b)}.`); },
  (l) => { const a = L(l, r(-15, 15), r(-50, 50), d1(-20, 20)); const b = -L(l, r(1, 20), r(5, 60), d1(1, 30)); return num(`${br(a)} − ${br(b)} = ?`, a - b, `Minus eine negative Zahl heißt plus: ${br(a)} + ${de(-b)} = ${de(a - b)}.`); },
  (l) => { const a = L(l, r(1, 20), r(10, 80), d1(1, 40)); const b = -L(l, r(1, 30), r(10, 120), d1(1, 60)); return num(`${de(a)} + ${br(b)} = ?`, a + b, `Plus eine negative Zahl heißt minus: ${de(a)} − ${de(-b)} = ${de(a + b)}.`); },
  () => { const a = -r(1, 20); const b = r(1, 20); return mc(`Welche Aufgabe hat dasselbe Ergebnis wie ${br(a)} − ${br(-b)}?`, `${br(a)} + ${b}`, [`${br(a)} − ${b}`, `${-a} + ${b}`, `${-a} − ${b}`], 'Minus minus wird zu plus.'); },
  (l) => { const a = -r(5, 30); const b = r(1, 20); const c = -r(1, 20); return num(`${br(a)} + ${b} − ${br(c)} = ?`, a + b - c, `${de(a + b)} − ${br(c)} = ${de(a + b - c)}.`); },
];

const multDiv = [
  (l) => { const a = nz(-12, 12); const b = nz(-12, 12) * (l === 2 ? 10 : 1); return num(`${br(a)} · ${br(b)} = ?`, a * b, `${a * b < 0 ? 'Verschiedene Vorzeichen: Ergebnis negativ' : 'Gleiche Vorzeichen: Ergebnis positiv'}, ${de(a * b)}.`); },
  (l) => { const b = r(2, 12) * pick([-1, 1]); const q = nz(-12, 12); return num(`${br(b * q)} : ${br(b)} = ?`, q, `${q < 0 ? 'Verschiedene Vorzeichen: negativ' : 'Gleiche Vorzeichen: positiv'}, ${de(q)}.`); },
  (l) => { const a = -d1(0.1, 4); const b = pick([-2, -4, -5, -10, 3, 6]); return num(`${br(a)} · ${br(b)} = ?`, a * b, `${de(-a)} · ${de(Math.abs(b))} = ${de(Math.abs(a * b))}, Vorzeichen ${a * b < 0 ? 'minus' : 'plus'}.`); },
  () => { const n = r(2, 5); const minus = r(1, n); const neg = minus % 2 === 1; const fs = shuffle([...Array(minus).fill(0).map(() => `(−${r(2, 9)})`), ...Array(n - minus).fill(0).map(() => `${r(2, 9)}`)]); return mc(`Welches Vorzeichen hat ${fs.join(' · ')}?`, neg ? 'negativ' : 'positiv', [neg ? 'positiv' : 'negativ'], `${minus} negative Faktor${minus > 1 ? 'en' : ''}: ${neg ? 'ungerade Anzahl ⇒ negativ' : 'gerade Anzahl ⇒ positiv'}.`); },
  () => { const a = r(2, 9); const both = Math.random() < 0.5; return num(both ? `(−${a})² = ?` : `−${a}² = ?`, both ? a * a : -a * a, both ? `(−${a}) · (−${a}) = ${a * a}.` : `Nur ${a} wird quadriert, das Minus bleibt: −${a * a}.`); },
  Object.assign(() => { const a = -r(2, 9); const b = r(2, 9); const c = -pick([2, 3, 4, 5, 6, 7, 8, 9].filter((d) => (a * b) % d === 0)); return num(`${br(a)} · ${b} : ${br(c)} = ?`, (a * b) / c, `${br(a)} · ${b} = ${a * b}, dann : ${br(c)} = ${de((a * b) / c)}.`); }, { min: 1 }),
];

const vorteile = [
  () => { const x = nz(-30, 30); return num(`25 · ${br(x)} · 4 = ?`, 100 * x, `Vertauschen: 25 · 4 = 100, dann 100 · ${br(x)} = ${de(100 * x)}.`); },
  () => { const a = -r(2, 9); const b = r(3, 19); const c = 20 - b; return num(`${br(a)} · ${b} + ${br(a)} · ${c} = ?`, a * 20, `Ausklammern: ${br(a)} · (${b} + ${c}) = ${br(a)} · 20 = ${de(a * 20)}.`); },
  () => { const a = r(11, 99); const b = r(11, 99); return num(`−${a} + ${b} + ${a} = ?`, b, `−${a} und +${a} heben sich auf: ${b}.`); },
  () => { const x = d1(1, 9); return num(`0,5 · ${de(x)} · 20 = ?`, 10 * x, `0,5 · 20 = 10, dann 10 · ${de(x)} = ${de(10 * x)}.`); },
  () => mc('Welches Rechengesetz ist a · b = b · a?', 'Kommutativgesetz', ['Assoziativgesetz', 'Distributivgesetz', 'Punkt vor Strich'], 'Vertauschungsgesetz = Kommutativgesetz.'),
  Object.assign(() => { const a = -r(2, 9); const b = r(101, 109); return num(`${br(a)} · ${b} = ? (Tipp: ${b} = 100 + ${b - 100})`, a * b, `${br(a)} · 100 + ${br(a)} · ${b - 100} = ${a * 100} ${sgnNum(a * (b - 100))} = ${de(a * b)}.`); }, { min: 1 }),
];

/* ================= II Zuordnungen ================= */

const darstellen = [
  () => { const m = r(2, 6); const b = r(-3, 5); const xs = [1, 2, 3, 4]; const x = r(5, 9); return num(`Wertetabelle: ${xs.map((v) => `x = ${v} → y = ${de(m * v + b)}`).join('; ')}. Welcher y-Wert gehört nach diesem Muster zu x = ${x}?`, m * x + b, `y wächst pro Schritt um ${m}: ${de(m * x + b)}.`); },
  () => { const l0 = r(15, 30); const ab = pick([1, 1.5, 2, 2.5]); const h = r(2, Math.floor(l0 / ab) - 1); return num(`Eine Kerze ist ${l0} cm lang und brennt pro Stunde ${de(ab)} cm ab. Wie lang ist sie nach ${h} Stunden (in cm)?`, l0 - ab * h, `${l0} − ${h} · ${de(ab)} = ${de(l0 - ab * h)} cm.`); },
  () => { const v = pick([4, 5, 12, 15, 60, 80]); const t = r(2, 6); return num(`Ein Fahrzeug fährt gleichmäßig ${v} km pro Stunde. Wie viele km schafft es in ${t} Stunden?`, v * t, `${t} · ${v} = ${v * t} km.`); },
  () => mc('Bei einem Graphen einer Zuordnung „Zeit → Temperatur“ – was steht auf der x-Achse?', 'die Zeit', ['die Temperatur', 'beides', 'nichts davon'], 'Die Ausgangsgröße (hier die Zeit) kommt auf die x-Achse.'),
  () => { const p = pick([0.5, 1.2, 1.5, 2.5]); const k = r(3, 12); return num(`1 Brötchen kostet ${de(p)} €. Was kosten ${k} Brötchen (in €)?`, p * k, `${k} · ${de(p)} = ${de(p * k)} €.`); },
];

const formeln = [
  (l) => { const m = L(l, r(2, 6), nz(-6, 6), d1(-3, 3) || 1.5); const b = r(-9, 9); const x = L(l, r(0, 8), r(-5, 5), r(-6, 6)); return num(`y = ${linear(m, b)}. Berechne y für x = ${de(x)}.`, m * x + b, `${de(m)} · ${br(x)} ${sgnNum(b)} = ${de(m * x + b)}.`); },
  () => { const g = r(3, 6); const k = pick([1.5, 2, 2.5]); return mc(`Ein Taxi kostet ${g} € Grundgebühr und ${de(k)} € pro km. Welche Formel beschreibt den Preis y für x km?`, `y = ${de(k)} · x + ${g}`, [`y = ${g} · x + ${de(k)}`, `y = (${g} + ${de(k)}) · x`, `y = ${de(k)} · x − ${g}`], 'Pro km kommt der km-Preis dazu, die Grundgebühr einmal.'); },
  () => { const g = r(3, 6); const k = pick([1.5, 2, 2.5]); const x = r(3, 15); return num(`Ein Taxi kostet ${g} € Grundgebühr und ${de(k)} € pro km. Was kosten ${x} km (in €)?`, g + k * x, `${g} + ${x} · ${de(k)} = ${de(g + k * x)} €.`); },
  (l) => { const m = r(2, 6); const b = r(-5, 9); const x = r(1, 9); return num(`y = ${linear(m, b)}. Für welches x ist y = ${de(m * x + b)}?`, x, `${linear(m, b)} = ${de(m * x + b)} ⇒ ${m}x = ${de(m * x)} ⇒ x = ${x}.`); },
  () => { const s = pick([3, 4, 5]); return mc(`Wie lautet die Formel für den Umfang u eines regelmäßigen ${s === 3 ? 'Dreiecks' : s === 4 ? 'Vierecks (Quadrats)' : 'Fünfecks'} mit Seitenlänge a?`, `u = ${s} · a`, [`u = a + ${s}`, `u = a²`, `u = ${s * 2} · a`], `${s} gleich lange Seiten: u = ${s} · a.`); },
];

const proportional = [
  (l) => { const w = r(2, 6); const p = L(l, r(2, 9), d1(0.5, 4), d1(1, 9)); const w2 = r(w + 1, 12); return num(`${w} kg Äpfel kosten ${de(p * w)} €. Was kosten ${w2} kg (in €)?`, p * w2, `1 kg kostet ${de(p * w)} : ${w} = ${de(p)} €, also ${w2} · ${de(p)} = ${de(p * w2)} €.`); },
  () => { const k = pick([1.5, 2, 2.5, 3, 4, 0.5]); const x = pick([2, 4, 6, 8]); return num(`y ist proportional zu x. Zu x = ${x} gehört y = ${de(k * x)}. Wie groß ist der Proportionalitätsfaktor?`, k, `k = y : x = ${de(k * x)} : ${x} = ${de(k)}.`); },
  () => { const k = r(2, 6); const good = [1, 2, 3].map((x) => `${x}→${k * x}`).join(', '); const bad = [1, 2, 3].map((x) => `${x}→${k * x + 1}`).join(', '); const bad2 = [1, 2, 3].map((x) => `${x}→${k * 6 / x}`).join(', '); return mc('Welche Zuordnung ist proportional?', good, [bad, bad2], 'Proportional: Verdoppelt sich x, verdoppelt sich y, der Quotient y : x bleibt gleich.'); },
  (l) => { const l1 = r(20, 60); const km = pick([100, 200, 400]); const km2 = pick([150, 250, 300, 500]); return num(`Ein Auto braucht für ${km} km ${de(l1 / 10 * km / 100)} Liter. Wie viele Liter braucht es für ${km2} km?`, l1 / 10 * km2 / 100, `Pro km ${de(l1 / 10 / 100, 3)} l, also ${km2} km: ${de(l1 / 10 * km2 / 100)} l.`); },
  () => { const ppl = r(2, 5); const g = pick([150, 200, 250]); const ppl2 = r(ppl + 1, 10); return num(`Für ${ppl} Personen braucht man ${g * ppl} g Nudeln. Wie viel Gramm braucht man für ${ppl2} Personen?`, g * ppl2, `Pro Person ${g} g, also ${ppl2} · ${g} = ${g * ppl2} g.`); },
];

const antiprop = [
  () => { const [a, t] = pick([[4, 6], [3, 8], [6, 4], [2, 12], [5, 6], [8, 3]]); const a2 = pick([2, 3, 4, 6, 8, 12].filter((x) => (a * t) % x === 0 && x !== a)); return num(`${a} Personen brauchen ${t} Tage für eine Arbeit. Wie viele Tage brauchen ${a2} Personen (gleiches Tempo)?`, a * t / a2, `${a} · ${t} = ${a * t} Personentage, : ${a2} = ${de(a * t / a2)} Tage.`); },
  () => { const P = pick([24, 36, 48, 60, 72, 120]); const x = pick([2, 3, 4, 6]); const x2 = pick([2, 3, 4, 5, 6, 8, 12].filter((v) => P % v === 0 && v !== x)); return num(`y ist antiproportional zu x. Zu x = ${x} gehört y = ${P / x}. Welches y gehört zu x = ${x2}?`, P / x2, `Das Produkt bleibt gleich: ${x} · ${P / x} = ${P}, also y = ${P} : ${x2} = ${de(P / x2)}.`); },
  () => { const P = pick([12, 24, 36]); const good = [1, 2, 3].map((x) => `${x}→${P / x}`).join(', '); const bad = [1, 2, 3].map((x) => `${x}→${P - x * 2}`).join(', '); return mc('Welche Zuordnung ist antiproportional?', good, [bad, [1, 2, 3].map((x) => `${x}→${x * 4}`).join(', ')], 'Antiproportional: Produkt x · y bleibt gleich.'); },
  () => { const total = pick([12, 18, 24, 30, 36]); const k = pick([2, 3, 4, 6].filter((v) => total % v === 0)); return num(`Eine Pizza wird in ${total} Stücke geschnitten und gerecht verteilt. Bei ${k} Personen bekommt jede ${total / k} Stücke. Wie viele bekommt jede Person bei ${k * 2 <= total ? k * 2 : k / 2} Personen?`, total / (k * 2 <= total ? k * 2 : k / 2), `${total} : ${k * 2 <= total ? k * 2 : k / 2} = ${de(total / (k * 2 <= total ? k * 2 : k / 2))}.`); },
  (l) => { const v = pick([40, 60, 80, 100]); const t = pick([2, 3, 4, 6]); const v2 = pick([30, 40, 60, 80, 120].filter((x) => (v * t) % x === 0 && x !== v)); return num(`Bei ${v} km/h dauert eine Fahrt ${t} Stunden. Wie viele Stunden dauert sie bei ${v2} km/h?`, v * t / v2, `Strecke ${v * t} km, : ${v2} = ${de(v * t / v2)} h.`); },
];

const typen = [
  () => { const [s, t] = pick([['Benzinmenge → Preis', 'proportional'], ['Anzahl Personen → Anteil an einer Pizza', 'antiproportional'], ['Alter → Körpergröße', 'weder noch'], ['Geschwindigkeit → Fahrzeit für eine feste Strecke', 'antiproportional'], ['Anzahl Hefte → Gesamtpreis', 'proportional'], ['Uhrzeit → Temperatur', 'weder noch']]); return mc(`Welcher Typ ist die Zuordnung „${s}“?`, t, ['proportional', 'antiproportional', 'weder noch'].filter((x) => x !== t), t === 'proportional' ? 'Doppelt so viel ⇒ doppelt so viel.' : t === 'antiproportional' ? 'Doppelt so viel ⇒ halb so viel.' : 'Es gibt keine feste Regel.'); },
  () => { const prop = Math.random() < 0.5; const k = r(2, 8); const x1 = r(2, 5); const x2 = x1 * 2; return mc(`x = ${x1} → y = ${prop ? k * x1 : k * 12}, x = ${x2} → y = ${prop ? k * x2 : k * 6}. Welcher Typ könnte das sein?`, prop ? 'proportional' : 'antiproportional', [prop ? 'antiproportional' : 'proportional', 'keiner von beiden'], prop ? 'x verdoppelt, y verdoppelt.' : 'x verdoppelt, y halbiert.'); },
  () => mc('Wie sieht der Graph einer proportionalen Zuordnung aus?', 'eine Gerade durch den Ursprung', ['eine Hyperbel', 'eine Gerade, die nicht durch den Ursprung geht', 'eine Parabel'], 'Proportional: y = k · x, also Gerade durch (0|0).'),
  () => mc('Wie sieht der Graph einer antiproportionalen Zuordnung aus?', 'eine Hyperbel', ['eine Gerade durch den Ursprung', 'eine waagerechte Gerade', 'eine Parabel'], 'Antiproportional: y = k : x, das ergibt eine Hyperbel.'),
  (l) => { const prop = Math.random() < 0.5; const a = r(2, 6); const b = pick([2, 3, 4]); const c = prop ? r(10, 30) : pick([12, 24, 36, 48]); return num(prop ? `${a} Eintrittskarten kosten ${a * c} €. Was kosten ${a * b} Karten (in €)?` : `${a} Pumpen leeren ein Becken in ${c} Stunden. Wie viele Stunden brauchen ${a * b} Pumpen?`, prop ? a * b * c : c / b, prop ? `Proportional: ${b}-mal so viele Karten, ${b}-mal so teuer.` : `Antiproportional: ${b}-mal so viele Pumpen, ${b}-tel der Zeit.`); },
];

/* ================= III Prozent- und Zinsrechnung ================= */

const PCT = [5, 10, 12, 15, 20, 25, 30, 40, 45, 50, 60, 75, 80];
const prozentsatz = [
  (l) => { const G = pick([20, 40, 50, 80, 120, 200, 250, 400]); const p = pick(PCT.filter((x) => Number.isInteger(G * x / 100))); return num(`Wie viel Prozent sind ${de(G * p / 100)} von ${G}?`, p, `p = W : G = ${de(G * p / 100)} : ${G} = ${de(p / 100)} = ${p} %.`); },
  () => { const G = pick([40, 60, 80, 120, 200]); const p = pick([10, 15, 20, 25, 30, 40, 50].filter((x) => Number.isInteger(G * x / 100))); return num(`Eine Jacke kostete ${G} € und kostet jetzt ${G - G * p / 100} €. Um wie viel Prozent wurde sie reduziert?`, p, `Ersparnis ${G * p / 100} €, ${G * p / 100} : ${G} = ${p} %.`); },
  () => { const n = pick([20, 25, 28, 32, 40]); const k = pick([5, 7, 8, 10, 14, 16].filter((x) => Number.isInteger(x / n * 1000) && x < n)); return num(`In einer Klasse mit ${n} Kindern haben ${k} eine Brille. Wie viel Prozent sind das?`, k / n * 100, `${k} : ${n} = ${de(k / n)} = ${de(k / n * 100)} %.`); },
  () => { const [z, n, p] = pick([[1, 2, 50], [1, 4, 25], [3, 4, 75], [1, 5, 20], [2, 5, 40], [1, 10, 10], [1, 8, 12.5], [3, 5, 60]]); return num(`Wie viel Prozent sind ${z}/${n}?`, p, `${z} : ${n} = ${de(z / n)} = ${de(p)} %.`); },
  Object.assign(() => { const G = pick([80, 120, 160, 250]); const W = G + G * pick([10, 20, 25, 50]) / 100; return num(`Ein Preis steigt von ${G} € auf ${W} €. Um wie viel Prozent ist er gestiegen?`, (W - G) / G * 100, `Anstieg ${W - G} €, ${W - G} : ${G} = ${de((W - G) / G * 100)} %.`); }, { min: 1 }),
];

const prozentwert = [
  (l) => { const G = L(l, pick([100, 200, 300, 400]), pick([60, 80, 120, 240, 360]), pick([75, 125, 180, 350, 640])); const p = pick(L(l, [10, 20, 25, 50], [5, 15, 30, 40, 75], [12, 35, 45, 8, 2.5])); return num(`Wie viel sind ${de(p)} % von ${G}?`, G * p / 100, `W = G · p % = ${G} · ${de(p / 100)} = ${de(G * p / 100)}.`); },
  () => { const G = pick([40, 60, 80, 120]); const p = pick([10, 20, 25, 30]); return num(`Ein Pullover kostet ${G} €. Er wird um ${p} % reduziert. Wie viel Euro spart man?`, G * p / 100, `${p} % von ${G} € = ${de(G * p / 100)} €.`); },
  () => { const netto = pick([100, 200, 50, 80, 150]); return num(`Auf einen Nettopreis von ${netto} € kommen 19 % Mehrwertsteuer. Wie viel Euro ist die Steuer?`, netto * 0.19, `${netto} · 0,19 = ${de(netto * 0.19)} €.`); },
  () => { const n = pick([200, 400, 500, 800, 1000]); const p = pick([5, 10, 15, 20, 35, 45]); return num(`An einer Schule sind ${n} Kinder. ${p} % kommen mit dem Fahrrad. Wie viele Kinder sind das?`, n * p / 100, `${n} · ${de(p / 100)} = ${n * p / 100}.`); },
  () => { const p = pick([10, 20, 25, 50]); const G = pick([60, 80, 120, 200]); return mc(`Wie berechnet man ${p} % von ${G}?`, `${G} · ${de(p / 100)}`, [`${G} : ${p}`, `${G} · ${p}`, `${p} : ${G}`], `${p} % = ${de(p / 100)}, also mal ${de(p / 100)}.`); },
];

const grundwert = [
  () => { const p = pick([10, 20, 25, 40, 50, 75]); const G = pick([40, 60, 80, 120, 200, 360]); return num(`${p} % sind ${de(G * p / 100)} €. Wie viel sind 100 % (in €)?`, G, `G = W : p % = ${de(G * p / 100)} : ${de(p / 100)} = ${G} €.`); },
  () => { const p = pick([5, 10, 20, 25]); const n = pick([200, 300, 400, 500, 800]); return num(`${n * p / 100} Kinder einer Schule sind ${p} % aller Kinder. Wie viele Kinder hat die Schule?`, n, `${n * p / 100} : ${de(p / 100)} = ${n}.`); },
  Object.assign(() => { const p = pick([10, 20, 25, 40]); const G = pick([40, 60, 80, 120, 200]); const neu = G * (100 - p) / 100; return num(`Nach ${p} % Rabatt kostet ein Spiel ${de(neu)} €. Was hat es vorher gekostet (in €)?`, G, `${de(neu)} € sind ${100 - p} %, also G = ${de(neu)} : ${de((100 - p) / 100)} = ${G} €.`); }, { min: 1 }),
  Object.assign(() => { const p = pick([10, 19, 20, 25]); const G = pick([50, 100, 200, 400]); const neu = G * (100 + p) / 100; return num(`Ein Preis inklusive ${p} % Aufschlag beträgt ${de(neu)} €. Wie hoch war der Preis ohne Aufschlag (in €)?`, G, `${de(neu)} € sind ${100 + p} %, also ${de(neu)} : ${de((100 + p) / 100)} = ${G} €.`); }, { min: 2 }),
  () => mc('Was ist der Grundwert?', 'das Ganze, also 100 %', ['der Anteil in Prozent', 'der Teil, der berechnet wird', 'immer 100'], 'Grundwert G = das Ganze (100 %).'),
];

const ueberall = [
  () => { const G = pick([40, 60, 80, 120, 200]); const p = pick([10, 15, 20, 25]); return num(`Ein Preis von ${G} € wird um ${p} % erhöht. Wie hoch ist der neue Preis (in €)?`, G * (1 + p / 100), `${G} · ${de(1 + p / 100)} = ${de(G * (1 + p / 100))} €.`); },
  () => { const G = pick([40, 60, 80, 120, 200]); const p = pick([10, 20, 25, 30]); return num(`Ein Preis von ${G} € wird um ${p} % gesenkt. Wie hoch ist der neue Preis (in €)?`, G * (1 - p / 100), `${G} · ${de(1 - p / 100)} = ${de(G * (1 - p / 100))} €.`); },
  () => { const a = pick([20, 30, 40]); const b = a + pick([5, 10]); return mc(`Die Zustimmung zu einem Vorschlag stieg in einer Umfrage von ${a} % auf ${b} %. Wie beschreibt man die Veränderung richtig?`, `um ${b - a} Prozentpunkte gestiegen`, [`um ${b - a} % gestiegen`, `um ${b} % gestiegen`, 'gleich geblieben'], `Unterschied von Prozentsätzen: Prozentpunkte. Relativ wären es ${de((b - a) / a * 100, 1)} %.`); },
  () => { const p = pick([10, 20, 25, 50]); return mc(`Ein Preis wird erst um ${p} % erhöht und dann um ${p} % gesenkt. Was gilt?`, 'Er ist danach niedriger als vorher.', ['Er ist wieder genauso hoch.', 'Er ist danach höher als vorher.', 'Das hängt vom Preis ab.'], `Faktor ${de(1 + p / 100)} · ${de(1 - p / 100)} = ${de((1 + p / 100) * (1 - p / 100))} < 1.`); },
  () => { const G = pick([400, 500, 800, 1000]); const p = pick([5, 10, 20, 25]); return num(`Ein Ort hatte ${G} Einwohner. Jetzt sind es ${G + G * p / 100}. Um wie viel Prozent ist die Zahl gewachsen?`, p, `Zuwachs ${G * p / 100}, : ${G} = ${p} %.`); },
];

const zinsen = [
  (l) => { const K = pick([500, 800, 1000, 1200, 2000, 2500]); const p = pick(L(l, [1, 2, 3, 4, 5], [1.5, 2, 2.5, 3], [0.5, 1.25, 1.75, 2.25])); return num(`${K} € werden für 1 Jahr zu ${de(p)} % angelegt. Wie viel Euro Zinsen gibt es?`, K * p / 100, `Z = K · p % = ${K} · ${de(p / 100)} = ${de(K * p / 100)} €.`); },
  () => { const K = pick([500, 1000, 2000, 4000]); const p = pick([1, 2, 2.5, 3, 4]); return num(`Für ${K} € gab es nach 1 Jahr ${de(K * p / 100)} € Zinsen. Wie hoch war der Zinssatz in Prozent?`, p, `p % = Z : K = ${de(K * p / 100)} : ${K} = ${de(p)} %.`); },
  Object.assign(() => { const K = pick([1200, 2400, 3600, 6000]); const p = pick([2, 3, 4, 5]); const m = pick([3, 4, 6, 8, 9]); return num(`${K} € werden ${m} Monate zu ${p} % angelegt. Wie viel Euro Zinsen gibt es?`, K * p / 100 * m / 12, `Jahreszinsen ${de(K * p / 100)} €, davon ${m}/12: ${de(K * p / 100 * m / 12)} €.`); }, { min: 1 }),
  Object.assign(() => { const p = pick([2, 2.5, 4, 5]); const Z = pick([20, 40, 50, 100]); return num(`Bei ${de(p)} % Zinsen bekommt man nach einem Jahr ${Z} € Zinsen. Wie viel Euro wurden angelegt?`, Z / p * 100, `K = Z : p % = ${Z} : ${de(p / 100)} = ${de(Z / p * 100)} €.`); }, { min: 1 }),
  () => mc('Was bedeutet der Zinssatz?', 'wie viel Prozent des Kapitals es pro Jahr als Zinsen gibt', ['wie viel Euro man insgesamt bekommt', 'wie lange das Geld angelegt ist', 'wie viel man einzahlt'], 'Der Zinssatz p % bezieht sich auf das Kapital pro Jahr.'),
];

const zinseszins = [
  (l) => { const K = pick([1000, 2000, 5000]); const p = pick([2, 3, 4, 5]); const n = L(l, 2, r(2, 3), r(3, 5)); const E = K * (1 + p / 100) ** n; return num(`${K} € werden ${n} Jahre zu ${p} % mit Zinseszins angelegt. Wie hoch ist das Endkapital (in €, auf Cent gerundet)?`, E, `K = ${K} · ${de(1 + p / 100)}^${n} ≈ ${de(E, 2)} €.`, { n: 2, tol: 0.015 }); },
  () => { const p = pick([2, 3, 4, 5, 1.5]); return num(`Wie heißt der Zinsfaktor bei ${de(p)} % Zinsen?`, 1 + p / 100, `q = 1 + ${de(p / 100)} = ${de(1 + p / 100)}.`); },
  () => { const K = 1000; const p = pick([2, 5, 10]); return num(`${K} € mit ${p} % Zinseszins: Wie viel Euro Zinsen gibt es im 2. Jahr?`, K * (1 + p / 100) * p / 100, `Nach Jahr 1: ${de(K * (1 + p / 100))} €. Davon ${p} %: ${de(K * (1 + p / 100) * p / 100)} €.`); },
  () => mc('Warum wächst Geld mit Zinseszins schneller als mit einfachen Zinsen?', 'Die Zinsen werden mitverzinst.', ['Der Zinssatz steigt jedes Jahr.', 'Man zahlt jedes Jahr Geld ein.', 'Das stimmt nicht, beides wächst gleich.'], 'Zinsen kommen zum Kapital dazu und bringen selbst wieder Zinsen.'),
  Object.assign(() => { const p = pick([2, 3, 5]); const n = pick([2, 3]); return mc(`Mit welchem Term berechnet man das Endkapital nach ${n} Jahren bei ${p} % (Startkapital K)?`, `K · ${de(1 + p / 100)}^${n}`, [`K · ${de(1 + p / 100)} · ${n}`, `K + ${n} · ${de(p / 100)}`, `K · ${de(p / 100)}^${n}`], 'Jedes Jahr wird mit dem Zinsfaktor multipliziert.'); }, { min: 1 }),
];

/* ================= IV Terme und Gleichungen ================= */

const terme = [
  (l) => { const a = nz(-6, 6); const b = r(-9, 9); const x = L(l, r(0, 6), nz(-5, 5), nz(-5, 5)); return num(`Berechne ${linear(a, b)} für x = ${de(x)}.`, a * x + b, `${de(a)} · ${br(x)} ${sgnNum(b)} = ${de(a * x + b)}.`); },
  () => { const [t, w] = pick([['das Doppelte einer Zahl, vermindert um 3', '2x − 3'], ['eine Zahl, vermehrt um 5, dann verdreifacht', '3(x + 5)'], ['die Hälfte einer Zahl plus 4', 'x/2 + 4'], ['das Quadrat einer Zahl minus 1', 'x² − 1']]); const all = ['2x − 3', '3(x + 5)', 'x/2 + 4', 'x² − 1', '3x + 5', '2(x − 3)']; return mc(`Welcher Term beschreibt: ${t}?`, w, shuffle(all.filter((x) => x !== w)), `Schritt für Schritt übersetzen: ${w}.`); },
  () => { const b = r(2, 9); return mc(`Ein Rechteck ist x cm lang und ${b} cm breit. Welcher Term beschreibt den Umfang?`, `2x + ${2 * b}`, [`x + ${b}`, `${b}x`, `2x + ${b}`], `u = 2 · x + 2 · ${b} = 2x + ${2 * b}.`); },
  (l) => { const a = r(2, 5); const x = nz(-4, 4); return num(`Berechne x² + ${a}x für x = ${de(x)}.`, x * x + a * x, `${br(x)}² + ${a} · ${br(x)} = ${x * x} ${sgnNum(a * x)} = ${de(x * x + a * x)}.`); },
  () => { const p = r(3, 9); const n = r(2, 6); const x = r(2, 9); return num(`Eine Packung kostet x €. ${n} Packungen und ein Heft für ${p} € kosten zusammen ${n * x + p} €. Welchen Wert hat x?`, x, `${n}x + ${p} = ${n * x + p} ⇒ ${n}x = ${n * x} ⇒ x = ${x}.`); },
];

const umformen = [
  () => { const a = r(2, 9); const b = r(2, 9); const c = r(1, a + b - 1); return mc(`Fasse zusammen: ${a}x + ${b}x − ${c}x`, `${a + b - c}x`, [`${a + b + c}x`, `${a * b - c}x`, `${a + b - c}x²`], `${a} + ${b} − ${c} = ${a + b - c}.`); },
  () => { const a = r(3, 9); const b = r(1, 9); const c = r(1, a - 1); const d = r(1, 9); const k = (n) => (n === 1 ? '' : n); return mc(`Fasse zusammen: ${a}x + ${b} − ${c}x + ${d}`, `${k(a - c)}x + ${b + d}`, [`${k(a + c)}x + ${b + d}`, `${k(a - c)}x + ${b + d + 2}`, `${a - c + b + d}x`], 'Gleichartige Glieder (x mit x, Zahlen mit Zahlen) zusammenfassen.'); },
  () => { const a = r(2, 9); const b = r(2, 9); return mc(`Vereinfache: ${a}x · ${b}`, `${a * b}x`, [`${a + b}x`, `${a * b}x²`, `${a}x + ${b}`], 'Zahlen multiplizieren, x bleibt.'); },
  () => { const a = r(2, 6); const b = r(2, 6); return mc(`Vereinfache: ${a}x · ${b}x`, `${a * b}x²`, [`${a * b}x`, `${a + b}x²`, `${a + b}x`], `${a} · ${b} = ${a * b} und x · x = x².`); },
  (l) => { const a = nz(-9, 9); const b = nz(-9, 9); const c = nz(-9, 9); return num(`Wie heißt die Zahl vor x, wenn man ${linear(a, 0)} ${sgnNum(b)}x ${sgnNum(c)}x zusammenfasst?`, a + b + c, `${de(a)} ${sgnNum(b)} ${sgnNum(c)} = ${de(a + b + c)}.`); },
];

const ausmult = [
  () => { const a = r(2, 9); const b = r(1, 9); return mc(`Multipliziere aus: ${a}(x + ${b})`, `${a}x + ${a * b}`, [`${a}x + ${b}`, `x + ${a * b}`, `${a + b}x`], `${a} · x + ${a} · ${b}.`); },
  () => { const a = r(2, 9); const b = r(1, 9); return mc(`Multipliziere aus: −${a}(x − ${b})`, `−${a}x + ${a * b}`, [`−${a}x − ${a * b}`, `${a}x + ${a * b}`, `−${a}x − ${b}`], 'Minus mal Minus ergibt Plus.'); },
  () => { const g = r(2, 6); const a = r(2, 5); const b = r(1, 7); if (gcd(a, b) !== 1) return ausmult[0](); return mc(`Klammere den größten gemeinsamen Faktor aus: ${g * a}x + ${g * b}`, `${g}(${a}x + ${b})`, [`${g * a}(x + ${b})`, `${a}(${g}x + ${b})`, `x(${g * a} + ${g * b})`], `Beide Glieder sind durch ${g} teilbar.`); },
  () => { const a = r(2, 9); return mc(`Klammere x aus: x² + ${a}x`, `x(x + ${a})`, [`x(x + ${a}x)`, `${a}x(x + 1)`, `x²(1 + ${a})`], `x² = x · x und ${a}x = x · ${a}.`); },
  Object.assign(() => { const a = r(1, 6); const b = r(1, 6); return mc(`Multipliziere aus: (x + ${a})(x + ${b})`, `x² + ${a + b}x + ${a * b}`, [`x² + ${a * b}x + ${a + b}`, `x² + ${a * b}`, `2x + ${a + b}`], `Jedes mit jedem: x² + ${b}x + ${a}x + ${a * b}.`); }, { min: 1 }),
  (l) => { const a = r(2, 6); const b = r(1, 9); const x = nz(-5, 5); return num(`Berechne ${a}(x + ${b}) für x = ${de(x)}.`, a * (x + b), `${a} · (${de(x + b)}) = ${de(a * (x + b))}.`); },
];

const gleichungen = [
  (l) => { const x = L(l, r(2, 15), nz(-12, 15), nz(-20, 20)); const k = r(2, 9); const c = r(1, 20); return num(`Ich denke mir eine Zahl, multipliziere sie mit ${k} und addiere ${c}. Ich erhalte ${k * x + c}. Wie heißt die Zahl?`, x, `${k}x + ${c} = ${k * x + c} ⇒ ${k}x = ${k * x} ⇒ x = ${de(x)}.`); },
  (l) => { const x = L(l, r(1, 50), nz(-30, 30), d1(-20, 20)); const b = r(5, 50); return num(`Löse: x + ${b} = ${de(x + b)}`, x, `Auf beiden Seiten − ${b}: x = ${de(x)}.`); },
  (l) => { const a = nz(-9, 9); const x = L(l, r(1, 12), nz(-12, 12), nz(-12, 12)); return num(`Löse: ${a}x = ${de(a * x)}`, x, `Durch ${br(a)} teilen: x = ${de(x)}.`); },
  () => { const a = name(); let b = name(); while (b === a) b = name(); const y = r(6, 14); const d = r(2, 6); return num(`${a} ist ${d} Jahre älter als ${b}. Zusammen sind sie ${2 * y + d} Jahre alt. Wie alt ist ${b}?`, y, `x + x + ${d} = ${2 * y + d} ⇒ 2x = ${2 * y} ⇒ x = ${y}.`); },
  (l) => { const x = nz(-10, 10); const a = r(2, 6); const b = r(-9, 9); return num(`Löse: ${linear(a, b)} = ${de(a * x + b)}`, x, `${a}x = ${de(a * x)} ⇒ x = ${de(x)}.`); },
];

const aequiv = [
  (l) => { const x = L(l, r(1, 9), nz(-9, 9), nz(-12, 12)); const a = r(3, 9); const c = r(1, a - 1); const b = r(-10, 10); const d = (a - c) * x + b; return num(`Löse: ${linear(a, b)} = ${linear(c, d)}`, x, `${a}x − ${c}x = ${de(d)} ${sgnNum(-b)} ⇒ ${a - c}x = ${de(d - b)} ⇒ x = ${de(x)}.`); },
  (l) => { const x = nz(-8, 10); const a = r(2, 5); const b = r(1, 6); const c = r(1, a - 1 || 1); const d = a * (x - b) - c * x; return num(`Löse: ${a}(x − ${b}) = ${linear(c, d)}`, x, `${a}x − ${a * b} = ${linear(c, d)} ⇒ ${a - c}x = ${de(d + a * b)} ⇒ x = ${de(x)}.`); },
  () => mc('Welche Umformung ist bei einer Gleichung NICHT erlaubt?', 'beide Seiten mit 0 multiplizieren', ['auf beiden Seiten 5 addieren', 'beide Seiten durch 3 teilen', 'auf beiden Seiten x subtrahieren'], 'Mit 0 multiplizieren macht jede Gleichung zu 0 = 0 – die Information geht verloren.'),
  Object.assign((l) => { const x = d1(-5, 5) || 1.5; const a = pick([2, 4, 5]); const b = d1(-5, 5); return num(`Löse: ${a}x ${sgnNum(b)} = ${de(a * x + b)}`, x, `${a}x = ${de(a * x)} ⇒ x = ${de(x)}.`); }, { min: 2 }),
  () => { const a = r(2, 6); const b = r(1, 9); return mc(`Welche Lösung hat ${a}x + ${b} = ${a}x + ${b + r(1, 5)}?`, 'keine Lösung', ['x = 0', 'jede Zahl ist Lösung', `x = ${b}`], 'Nach dem Abziehen von ' + `${a}x bleibt eine falsche Aussage übrig.`); },
];

const bruch = [
  () => { const a = nz(-9, 9); return num(`Für welche Zahl x ist 5/(x ${sgnNum(-a)}) nicht definiert?`, a, `Der Nenner darf nicht 0 werden: x ${sgnNum(-a)} = 0 ⇒ x = ${de(a)}.`); },
  () => { const x = nz(-9, 9); const k = nz(-6, 6); return num(`Löse: ${de(k * x)}/x = ${de(k)}`, x, `Mit x multiplizieren: ${de(k * x)} = ${de(k)} · x ⇒ x = ${de(x)}.`); },
  (l) => { const n = pick([2, 3, 4, 5]); const x = n * r(1, 9); const b = r(1, 9); return num(`Löse: x/${n} + ${b} = ${de(x / n + b)}`, x, `x/${n} = ${de(x / n)} ⇒ x = ${de(x / n)} · ${n} = ${x}.`); },
  () => { const d = pick([2, 3, 4, 5, 6, 8]); const x = d - 2 || 6; const dd = x + 2; const q = r(2, 9); return num(`Löse: ${dd * q}/(x + 2) = ${q}`, x, `x + 2 = ${dd * q} : ${q} = ${dd} ⇒ x = ${x}.`); },
  () => { const a = r(1, 9); return mc(`Wie heißt die Definitionsmenge von 3/(x − ${a})?`, `ℚ ohne ${a}`, ['alle Zahlen', `ℚ ohne −${a}`, `ℚ ohne 3`], `Für x = ${a} wäre der Nenner 0.`); },
];

const problem = [
  () => { const x = r(10, 60); return num(`Die Summe von drei aufeinanderfolgenden ganzen Zahlen ist ${3 * x + 3}. Wie heißt die kleinste Zahl?`, x, `x + (x + 1) + (x + 2) = ${3 * x + 3} ⇒ 3x = ${3 * x} ⇒ x = ${x}.`); },
  () => { const b = r(3, 12); const d = r(2, 8); return num(`Ein Rechteck ist ${d} cm länger als breit. Der Umfang ist ${4 * b + 2 * d} cm. Wie breit ist es (in cm)?`, b, `2x + 2(x + ${d}) = ${4 * b + 2 * d} ⇒ 4x = ${4 * b} ⇒ x = ${b}.`); },
  () => { const x = r(8, 30); const k = pick([2, 3]); return num(`${name()} hat ${k === 2 ? 'doppelt' : 'dreimal'} so viele Sticker wie ${name()}. Zusammen haben sie ${(k + 1) * x}. Wie viele hat das Kind mit weniger Stickern?`, x, `x + ${k}x = ${(k + 1) * x} ⇒ x = ${x}.`); },
  () => { const p = pick([2, 3, 4]); const e = r(5, 15); const k = r(4, 12); return num(`Ein Eintritt kostet ${e} € für Erwachsene und ${p} € für Kinder. Eine Familie mit 2 Erwachsenen zahlt ${2 * e + k * p} €. Wie viele Kinder sind dabei?`, k, `2 · ${e} + ${p}x = ${2 * e + k * p} ⇒ ${p}x = ${k * p} ⇒ x = ${k}.`); },
  Object.assign(() => { const k = r(3, 6); return num(`Ein Vater ist heute viermal so alt wie sein Sohn. In ${k} Jahren ist er nur noch dreimal so alt. Wie alt ist der Sohn heute?`, 2 * k, `4x + ${k} = 3(x + ${k}) ⇒ 4x + ${k} = 3x + ${3 * k} ⇒ x = ${2 * k}.`); }, { min: 2 }),
];

/* ================= V Konstruieren und Argumentieren ================= */

const winkelGeraden = [
  () => { const a = r(20, 160); return num(`Zwei Geraden schneiden sich. Ein Winkel ist ${a}°. Wie groß ist sein Nebenwinkel (in Grad)?`, 180 - a, `Nebenwinkel ergänzen sich zu 180°: 180° − ${a}° = ${180 - a}°.`); },
  () => { const a = r(20, 160); return num(`Zwei Geraden schneiden sich. Ein Winkel ist ${a}°. Wie groß ist sein Scheitelwinkel (in Grad)?`, a, 'Scheitelwinkel sind gleich groß.'); },
  () => { const a = r(25, 155); const t = pick(['Stufenwinkel', 'Wechselwinkel']); return num(`Zwei parallele Geraden werden von einer dritten geschnitten. Ein Winkel ist ${a}°. Wie groß ist sein ${t} (in Grad)?`, a, `An Parallelen sind ${t} gleich groß.`); },
  () => mc('Was gilt für Nebenwinkel?', 'Sie ergänzen sich zu 180°.', ['Sie sind gleich groß.', 'Sie ergänzen sich zu 90°.', 'Sie ergänzen sich zu 360°.'], 'Nebenwinkel bilden zusammen einen gestreckten Winkel.'),
  Object.assign(() => { const a = r(25, 155); return num(`Zwei parallele Geraden werden geschnitten. Ein Winkel ist ${a}°. Wie groß ist der Nebenwinkel seines Stufenwinkels (in Grad)?`, 180 - a, `Stufenwinkel ${a}°, Nebenwinkel 180° − ${a}° = ${180 - a}°.`); }, { min: 1 }),
];

const winkelsumme = [
  () => { const a = r(20, 100); const b = r(20, 160 - a); return num(`In einem Dreieck sind zwei Winkel ${a}° und ${b}°. Wie groß ist der dritte (in Grad)?`, 180 - a - b, `180° − ${a}° − ${b}° = ${180 - a - b}°.`); },
  () => { const a = r(60, 120); const b = r(60, 120); const c = r(60, 120); if (360 - a - b - c <= 20) return winkelsumme[0](); return num(`In einem Viereck sind drei Winkel ${a}°, ${b}° und ${c}°. Wie groß ist der vierte (in Grad)?`, 360 - a - b - c, `360° − ${a + b + c}° = ${360 - a - b - c}°.`); },
  () => { const g = r(10, 70) * 2; return num(`In einem gleichschenkligen Dreieck ist der Winkel an der Spitze ${g}°. Wie groß ist ein Basiswinkel (in Grad)?`, (180 - g) / 2, `(180° − ${g}°) : 2 = ${(180 - g) / 2}°.`); },
  Object.assign(() => { const n = r(5, 10); return num(`Wie groß ist die Innenwinkelsumme eines ${n}-Ecks (in Grad)?`, (n - 2) * 180, `(${n} − 2) · 180° = ${(n - 2) * 180}°.`); }, { min: 1 }),
  () => mc('Kann ein Dreieck zwei rechte Winkel haben?', 'Nein', ['Ja', 'Nur wenn es gleichseitig ist'], 'Zwei rechte Winkel ergeben schon 180°, für den dritten bliebe nichts übrig.'),
  Object.assign(() => { const n = pick([5, 6, 8, 9, 10, 12]); return num(`Wie groß ist ein Innenwinkel eines regelmäßigen ${n}-Ecks (in Grad)?`, (n - 2) * 180 / n, `(${n} − 2) · 180° : ${n} = ${de((n - 2) * 180 / n)}°.`); }, { min: 2 }),
];

const konstruieren = [
  () => { const ok = Math.random() < 0.5; const a = r(2, 8); const b = r(2, 8); const c = ok ? r(Math.abs(a - b) + 1, a + b - 1) : a + b + r(0, 3); return mc(`Kann man ein Dreieck mit den Seiten ${a} cm, ${b} cm und ${c} cm zeichnen?`, ok ? 'Ja' : 'Nein', [ok ? 'Nein' : 'Ja'], `Zwei Seiten zusammen müssen länger sein als die dritte: ${a} + ${b} = ${a + b} ${a + b > c ? '>' : '≤'} ${c}.`); },
  () => { const a = r(3, 9); const b = r(3, 9); return num(`Zwei Seiten eines Dreiecks sind ${a} cm und ${b} cm lang. Die dritte Seite muss kürzer sein als wie viele cm?`, a + b, `Zwei Seiten zusammen müssen länger als die dritte sein: kürzer als ${a} + ${b} = ${a + b} cm.`); },
  () => mc('Welche Angaben legen ein Dreieck eindeutig fest?', 'drei Seiten', ['drei Winkel', 'zwei Seiten', 'ein Winkel und eine Seite'], 'Mit drei Seiten (SSS) ist das Dreieck bis auf die Lage eindeutig.'),
  () => mc('Was braucht man, um einen Kreis um einen Punkt M mit Radius 4 cm zu zeichnen?', 'einen Zirkel', ['ein Geodreieck', 'einen Winkelmesser', 'nur ein Lineal'], 'Kreise zeichnet man mit dem Zirkel.'),
  Object.assign(() => mc('Ein Dreieck ABC hat bei C einen rechten Winkel. Wo liegt C?', 'auf dem Thaleskreis über AB', ['auf der Mittelsenkrechten von AB', 'genau in der Mitte von AB', 'auf der Verlängerung von AB'], 'Satz des Thales: rechter Winkel ⇒ C liegt auf dem Halbkreis über AB.'), { min: 1 }),
];

const kongruenz = [
  () => { const [k, t] = pick([['SSS', 'drei Seiten'], ['SWS', 'zwei Seiten und der eingeschlossene Winkel'], ['WSW', 'eine Seite und die beiden anliegenden Winkel'], ['SsW', 'zwei Seiten und der Winkel gegenüber der längeren Seite']]); return mc(`Welcher Kongruenzsatz passt: ${t} stimmen überein?`, k, ['SSS', 'SWS', 'WSW', 'SsW'].filter((x) => x !== k), `${k}: ${t}.`); },
  () => mc('Zwei Dreiecke stimmen in allen drei Winkeln überein. Sind sie kongruent?', 'nicht unbedingt', ['ja, immer', 'nein, nie'], 'Sie haben dieselbe Form, können aber verschieden groß sein (WWW ist kein Kongruenzsatz).'),
  () => { const a = r(3, 12); const b = r(3, 12); const c = r(Math.abs(a - b) + 1, a + b - 1); return num(`Die Dreiecke ABC und DEF sind kongruent mit A↔D, B↔E, C↔F. Es gilt AB = ${a} cm, BC = ${b} cm, AC = ${c} cm. Wie lang ist EF (in cm)?`, b, `EF entspricht BC = ${b} cm.`); },
  () => { const a = r(30, 80); const b = r(30, 150 - a); return num(`Die Dreiecke ABC und DEF sind kongruent (A↔D, B↔E, C↔F). Bei A ist der Winkel ${a}°, bei B ${b}°. Wie groß ist der Winkel bei F (in Grad)?`, 180 - a - b, `Winkel bei C = 180° − ${a}° − ${b}° = ${180 - a - b}°, und F entspricht C.`); },
  () => mc('Was bedeutet „kongruent“?', 'deckungsgleich', ['ähnlich', 'gleich groß im Flächeninhalt', 'symmetrisch'], 'Kongruente Figuren lassen sich genau aufeinanderlegen.'),
];

const argumentieren = [
  () => { const g = r(10, 70) * 2; return num(`Ein gleichschenkliges Dreieck hat an der Spitze ${g}°. Wie groß ist jeder Basiswinkel (in Grad)?`, (180 - g) / 2, `Basiswinkel sind gleich: (180° − ${g}°) : 2 = ${(180 - g) / 2}°.`); },
  () => mc('Warum sind in einem gleichschenkligen Dreieck die Basiswinkel gleich groß?', 'Die Symmetrieachse teilt es in zwei kongruente Dreiecke.', ['Weil alle Seiten gleich lang sind.', 'Weil die Winkelsumme 180° ist.', 'Das gilt nur für rechtwinklige Dreiecke.'], 'Die Mittelsenkrechte der Basis erzeugt zwei kongruente Hälften (SSS).'),
  () => mc('Die Diagonale eines Parallelogramms teilt es in zwei Dreiecke. Welche Aussage stimmt?', 'Die beiden Dreiecke sind kongruent.', ['Die Dreiecke sind gleichseitig.', 'Die Dreiecke sind rechtwinklig.', 'Die Dreiecke haben verschiedene Flächen.'], 'Gegenüberliegende Seiten sind gleich lang, die Diagonale gehört zu beiden (SSS).'),
  () => { const a = r(30, 80); return num(`In einem gleichschenkligen Dreieck ist ein Basiswinkel ${a}°. Wie groß ist der Winkel an der Spitze (in Grad)?`, 180 - 2 * a, `180° − 2 · ${a}° = ${180 - 2 * a}°.`); },
  Object.assign(() => mc('Wie groß ist jeder Winkel in einem gleichseitigen Dreieck?', '60°', ['90°', '45°', '180°'], 'Drei gleiche Winkel, zusammen 180°: je 60°.'), { min: 0 }),
];

/* ================= VI Wahrscheinlichkeiten ================= */

const wahrscheinlichkeit = [
  () => { const n = pick([50, 100, 200, 400]); const k = r(5, n / 2); return num(`Bei ${n} Würfen fiel ${k}-mal eine Sechs. Wie groß ist die relative Häufigkeit als Dezimalzahl?`, k / n, `${k} : ${n} = ${de(k / n)}.`); },
  () => mc('Welche Wahrscheinlichkeit hat ein unmögliches Ereignis?', '0', ['1', '0,5', '100'], 'Unmöglich ⇒ 0, sicher ⇒ 1.'),
  () => { const p = pick([0.1, 0.25, 0.3, 0.45, 0.6]); return num(`Die Wahrscheinlichkeit für Regen ist ${de(p)}. Wie groß ist die Wahrscheinlichkeit für keinen Regen?`, 1 - p, `Gegenereignis: 1 − ${de(p)} = ${de(1 - p)}.`); },
  () => { const p = pick([0.2, 0.25, 0.4, 0.05, 0.75]); return num(`Schreibe die Wahrscheinlichkeit ${de(p)} in Prozent.`, p * 100, `${de(p)} = ${de(p * 100)} %.`); },
  () => mc('Was passiert mit der relativen Häufigkeit, wenn man sehr oft würfelt?', 'Sie nähert sich der Wahrscheinlichkeit.', ['Sie wird immer 0.', 'Sie wird immer größer.', 'Sie springt immer stärker.'], 'Das ist das Gesetz der großen Zahlen.'),
];

const laplace = [
  () => { const [t, k] = pick([['eine gerade Zahl', 3], ['eine Zahl größer als 4', 2], ['eine Primzahl', 3], ['eine Sechs', 1], ['höchstens eine 2', 2]]); return mc(`Ein Würfel wird geworfen. Wie groß ist die Wahrscheinlichkeit für ${t}?`, frac(k, 6), [frac(k + 1, 6), frac(1, k + 1 === 6 ? 5 : 6), frac(k, 12)].filter((x) => x !== frac(k, 6)), `${k} günstige von 6 möglichen Ergebnissen: ${frac(k, 6)}.`); },
  () => { const a = r(1, 6); const b = r(1, 6); const c = r(1, 6); const n = a + b + c; return num(`In einer Urne sind ${a} rote, ${b} blaue und ${c} grüne Kugeln. Wie groß ist die Wahrscheinlichkeit, eine rote oder grüne zu ziehen? (in Prozent, auf eine Nachkommastelle)`, (a + c) / n * 100, `(${a} + ${c}) : ${n} ≈ ${de((a + c) / n * 100, 1)} %.`, { n: 1, tol: 0.15 }); },
  () => { const [t, k] = pick([['ein Ass', 4], ['eine Herz-Karte', 8], ['eine rote Karte', 16], ['die Kreuz-Dame', 1]]); return mc(`Aus einem Skatblatt (32 Karten) wird eine Karte gezogen. Wie groß ist die Wahrscheinlichkeit für ${t}?`, frac(k, 32), ['1/2', '1/4', '1/8', '1/32', '1/16'].filter((x) => x !== frac(k, 32)).slice(0, 3), `${k} von 32: ${frac(k, 32)}.`); },
  () => { const s = pick([4, 5, 8, 10]); const k = r(1, s - 1); return num(`Ein Glücksrad hat ${s} gleich große Felder, ${k} davon ${k === 1 ? 'ist' : 'sind'} rot. Wie groß ist P(rot) als Dezimalzahl?`, k / s, `${k} : ${s} = ${de(k / s)}.`); },
  () => mc('Wann darf man mit der Laplace-Regel rechnen?', 'wenn alle Ergebnisse gleich wahrscheinlich sind', ['bei jedem Zufallsexperiment', 'nur beim Münzwurf', 'wenn es genau zwei Ergebnisse gibt'], 'Laplace: P = günstige : mögliche, nur bei gleich wahrscheinlichen Ergebnissen.'),
];

const baum = [
  () => { const n = pick([2, 3]); return num(`Eine Münze wird ${n}-mal geworfen. Wie groß ist die Wahrscheinlichkeit für ${n}-mal Kopf (als Dezimalzahl)?`, 0.5 ** n, `Pfadregel: 0,5${n === 2 ? ' · 0,5' : ' · 0,5 · 0,5'} = ${de(0.5 ** n)}.`); },
  () => { const p = pick([0.2, 0.3, 0.4, 0.6]); return num(`Bei einem Glücksrad ist P(rot) = ${de(p)}. Es wird zweimal gedreht. Wie groß ist P(zweimal rot)?`, p * p, `${de(p)} · ${de(p)} = ${de(p * p)}.`); },
  () => { const a = r(2, 5); const b = r(2, 6); const n = a + b; return mc(`In einer Urne sind ${a} rote und ${b} blaue Kugeln. Es wird zweimal OHNE Zurücklegen gezogen. Wie groß ist P(zweimal rot)?`, frac(a * (a - 1), n * (n - 1)), [frac(a * a, n * n), frac(a * (a - 1), n * n), frac(a, n)].filter((x) => x !== frac(a * (a - 1), n * (n - 1))), `${a}/${n} · ${a - 1}/${n - 1} = ${frac(a * (a - 1), n * (n - 1))}.`); },
  () => { const p = pick([0.2, 0.4, 0.5, 0.7]); return num(`P(Treffer) = ${de(p)} bei jedem Wurf. Wie groß ist P(erst Treffer, dann kein Treffer)?`, p * (1 - p), `${de(p)} · ${de(1 - p)} = ${de(p * (1 - p))}.`); },
  () => mc('Was sagt die Pfadregel?', 'Man multipliziert die Wahrscheinlichkeiten entlang eines Pfades.', ['Man addiert die Wahrscheinlichkeiten entlang eines Pfades.', 'Alle Pfade sind gleich wahrscheinlich.', 'Man teilt durch die Anzahl der Pfade.'], 'Entlang eines Pfades: multiplizieren. Mehrere Pfade: addieren.'),
];

const blick = [
  (l) => { return num('Wie groß ist die Wahrscheinlichkeit, bei zwei Würfelwürfen mindestens eine Sechs zu werfen? (auf drei Nachkommastellen)', 1 - 25 / 36, `Gegenereignis „keine Sechs“: (5/6)² = 25/36. 1 − 25/36 = 11/36 ≈ ${de(11 / 36, 3)}.`, { n: 3, tol: 0.0015 }); },
  () => { const p = pick([0.2, 0.3, 0.4, 0.5]); return num(`P(Treffer) = ${de(p)}. Wie groß ist die Wahrscheinlichkeit, bei zwei Versuchen genau einmal zu treffen?`, 2 * p * (1 - p), `Zwei Pfade: ${de(p)} · ${de(1 - p)} + ${de(1 - p)} · ${de(p)} = ${de(2 * p * (1 - p))}.`); },
  () => { const p = pick([0.1, 0.2, 0.3]); return num(`P(Treffer) = ${de(p)}. Wie groß ist die Wahrscheinlichkeit, bei zwei Versuchen mindestens einmal zu treffen?`, 1 - (1 - p) ** 2, `1 − P(kein Treffer) = 1 − ${de(1 - p)}² = ${de(1 - (1 - p) ** 2)}.`); },
  () => mc('Bei „mindestens einmal“ hilft oft …', 'das Gegenereignis „keinmal“', ['die Summenregel allein', 'ein Würfel mit mehr Seiten', 'das Weglassen von Pfaden'], 'P(mindestens einmal) = 1 − P(keinmal).'),
  () => mc('Man zieht zwei Socken aus einer Schublade, ohne die erste zurückzulegen. Wie ändert sich der zweite Zug?', 'Die Wahrscheinlichkeiten ändern sich.', ['Nichts ändert sich.', 'Die Wahrscheinlichkeiten verdoppeln sich.', 'Es gibt nur noch ein Ergebnis.'], 'Ohne Zurücklegen ändert sich die Anzahl der Kugeln bzw. Socken.'),
];

export const PATTERNS7 = {
  m7_ganze: ganze, m7_rationale: rationale, m7_posadd: posAdd, m7_negadd: negAdd, m7_multdiv: multDiv, m7_vorteile: vorteile,
  m7_darstellen: darstellen, m7_formeln: formeln, m7_prop: proportional, m7_antiprop: antiprop, m7_typen: typen,
  m7_satz: prozentsatz, m7_wert: prozentwert, m7_grund: grundwert, m7_ueberall: ueberall, m7_zinsen: zinsen, m7_zinseszins: zinseszins,
  m7_terme: terme, m7_umformen: umformen, m7_ausmult: ausmult, m7_gleich: gleichungen, m7_aequiv: aequiv, m7_bruch: bruch, m7_problem: problem,
  m7_winkel: winkelGeraden, m7_summe: winkelsumme, m7_konstr: konstruieren, m7_kongruenz: kongruenz, m7_argument: argumentieren,
  m7_wkeit: wahrscheinlichkeit, m7_laplace: laplace, m7_baum: baum, m7_blick: blick,
};
