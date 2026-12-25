// Aufgabengeneratoren für Mathe Klasse 4.
//
// Jedes Thema hat eine Liste von Aufgabenmustern. Ein Muster ist eine Funktion (level) => Aufgabe:
// { type: 'num' | 'mc', prompt, answer (String), options? (Strings), explain }
// level: 0 = Basis, 1 = Training, 2 = Extra. Muster mit "min" gibt es erst ab dieser Stufe.
// Eine Lektion mischt die Muster eines Themas und wählt daraus, ohne doppelte Aufgaben.

import { PATTERNS9 } from './gen9.js';
import { PATTERNS7 } from './gen7.js';
import { PATTERNS_FR9 } from './franz9.js';

/* ---------------- Hilfsfunktionen ---------------- */

const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const isPrime = (n) => {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
};
// Zufallszahl im Bereich der jeweiligen Stufe: L(l, [a,b], [a,b], [a,b])
const L = (l, ...ranges) => r(...ranges[Math.min(l, ranges.length - 1)]);

const num = (prompt, ans, explain) => ({ type: 'num', prompt, answer: String(ans), explain });
function mc(prompt, correct, wrongs, explain) {
  const f = (x) => (typeof x === 'number' ? fmt(x) : x);
  const c = f(correct);
  const opts = [c];
  for (const w of wrongs) {
    const s = f(w);
    if (!opts.includes(s) && opts.length < 4 && !(typeof w === 'number' && w < 0)) opts.push(s);
  }
  return { type: 'mc', prompt, answer: c, options: shuffle(opts), explain };
}

const NAMES = ['Lena', 'Tim', 'Emma', 'Noah', 'Mila', 'Paul', 'Hanna', 'Elias', 'Sophie', 'Ben', 'Lina', 'Finn',
  'Ida', 'Jonas', 'Ella', 'Leo', 'Aylin', 'Mats', 'Zeynep', 'Luca', 'Marie', 'Emil', 'Nele', 'Karim'];
const name = () => pick(NAMES);
const twoNames = () => { const a = name(); let b = name(); while (b === a) b = name(); return [a, b]; };

/* ---------------- Zahlwörter ---------------- */

const ONES = ['', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf',
  'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
function below100(n) {
  if (n < 20) return ONES[n];
  const o = n % 10;
  return (o ? `${o === 1 ? 'ein' : ONES[o]}und` : '') + TENS[Math.floor(n / 10)];
}
function below1000(n) {
  const h = Math.floor(n / 100);
  return (h ? `${h === 1 ? 'ein' : ONES[h]}hundert` : '') + below100(n % 100);
}
export function numberWord(n) {
  if (n === 0) return 'null';
  const th = Math.floor(n / 1000);
  const rest = n % 1000;
  let s = '';
  if (th) s += `${below1000(th).replace(/eins$/, 'ein')}tausend`;
  return s + below1000(rest);
}

/* ---------------- Wiederholung (Stoff aus Klasse 3, Zahlenraum bis 1 000) ----------------
   Basis: kleines Einmaleins, Plus und Minus ohne Übergang
   Training: Zehnereinmaleins, Plus und Minus mit Übergang, Teilen mit Rest
   Extra: halbschriftlich Mal und Geteilt, dreistellig Plus und Minus */

function plus1000(l) {
  if (l === 0) { const a = r(1, 8) * 100 + r(0, 5) * 10 + r(0, 9); const b = r(1, 4) * 10; return [a, b]; }
  if (l === 1) { const a = r(100, 880); const b = r(11, Math.min(99, 999 - a)); return [a, b]; }
  const a = r(150, 750); const b = r(101, 999 - a); return [a, b];
}
function minus1000(l) {
  if (l === 0) { const a = r(2, 9) * 100 + r(5, 9) * 10 + r(0, 9); const b = r(1, 5) * 10; return [a, b]; }
  if (l === 1) { const a = r(200, 999); const b = r(11, 99); return [a, b]; }
  const a = r(400, 999); const b = r(101, a - 50); return [a, b];
}

const wdh = [
  (l) => {
    if (l === 0) { const a = r(2, 10); const b = r(2, 10); return num(`${a} · ${b} = ?`, a * b, `${a} · ${b} = ${a * b}.`); }
    if (l === 1) { const a = r(2, 9); const b = r(2, 9) * 10; return num(`${a} · ${b} = ?`, a * b, `${a} · ${b / 10} = ${(a * b) / 10}, dann eine Null anhängen: ${a * b}.`); }
    const a = r(3, 9); const b = r(11, 25); const z = Math.floor(b / 10) * 10;
    return num(`${b} · ${a} = ?`, a * b, `Zerlegen: ${z} · ${a} = ${z * a} und ${b - z} · ${a} = ${(b - z) * a}, zusammen ${a * b}.`);
  },
  (l) => {
    if (l === 0) { const d = r(2, 10); const q = r(2, 10); return num(`${d * q} : ${d} = ?`, q, `Denn ${d} · ${q} = ${d * q}.`); }
    if (l === 1) { const d = r(2, 9); const q = r(2, 9) * 10; return num(`${d * q} : ${d} = ?`, q, `${(d * q) / 10} : ${d} = ${q / 10}, dann eine Null anhängen: ${q}.`); }
    const d = r(2, 6); const q = r(11, Math.floor(150 / d)); const z = Math.floor(q / 10) * 10 * d;
    return num(`${d * q} : ${d} = ?`, q, `Zerlegen: ${z} : ${d} = ${z / d} und ${d * q - z} : ${d} = ${(d * q - z) / d}, zusammen ${q}.`);
  },
  (l) => { const [a, b] = plus1000(l); return num(`${a} + ${b} = ?`, a + b, `${a} + ${b} = ${a + b}.`); },
  (l) => { const [a, b] = minus1000(l); return num(`${a} − ${b} = ?`, a - b, `${a} − ${b} = ${a - b}.`); },
  (l) => { const a = r(2, 10); const b = r(2, 10); return num(`? · ${b} = ${a * b}`, a, `${a} · ${b} = ${a * b}, also fehlt die ${a}.`); },
  (l) => { const x = L(l, [3, 50], [6, 49], [51, 499]) * (l === 1 ? 20 : 2); return num(`Wie viel ist die Hälfte von ${x}?`, x / 2, `${x} : 2 = ${x / 2}.`); },
  (l) => { const x = l === 1 ? r(11, 49) * 10 : L(l, [6, 50], [0, 0], [101, 499]); return num(`Wie viel ist das Doppelte von ${x}?`, 2 * x, `${x} · 2 = ${2 * x}.`); },
  () => {
    const a = r(3, 9); const b = r(3, 9); const t = a * b;
    const w = [[a + 1, b], [a, b - 1], [a - 1, b + 1], [a + 2, b - 2]].filter(([x, y]) => x > 1 && y > 1 && x * y !== t).map(([x, y]) => `${x} · ${y}`);
    return mc(`Welche Aufgabe hat das Ergebnis ${t}?`, `${a} · ${b}`, w, `${a} · ${b} = ${t}.`);
  },
  (l) => { const n = name(); const p = r(4, 8); const k = L(l, [2, 9], [6, 10], [11, 15]); return num(`In eine Packung passen ${p} Muffins. ${n} kauft ${k} Packungen. Wie viele Muffins sind das?`, p * k, `${k} · ${p} = ${p * k}.`); },
  Object.assign(() => {
    const d = r(3, 9); const q = r(3, 9); const rest = r(1, d - 1); const n = d * q + rest;
    const f = (x, y) => `${x} Rest ${y}`;
    return mc(`${n} : ${d} = ?`, f(q, rest), [f(q, rest === 1 ? 2 : rest - 1), f(q - 1, rest + d), f(q + 1, rest)], `${d} · ${q} = ${d * q}, es bleiben ${rest} übrig.`);
  }, { min: 1 }),
  (l) => {
    const n = name();
    if (l === 0) { const a = r(5, 30); const b = r(2, 9); return num(`${n} kauft ein Buch für ${a} € und einen Stift für ${b} €. Wie viel kostet das zusammen?`, a + b, `${a} + ${b} = ${a + b} €.`); }
    const a = r(120, 600); const b = l === 1 ? r(25, 99) : r(101, 299);
    return num(`Ein Fahrrad kostet ${a} €, ein Helm ${b} €. Wie viel kostet beides zusammen?`, a + b, `${a} + ${b} = ${a + b} €.`);
  },
];

/* ---------------- Zahlen bis 10 000 / 100 000 / 1 000 000 ---------------- */

const PLACE = ['Einer', 'Zehner', 'Hunderter', 'Tausender', 'Zehntausender', 'Hunderttausender'];
const SHORT = ['E', 'Z', 'H', 'T', 'ZT', 'HT'];
const placesOf = (max) => (max === 10000 ? 4 : max === 100000 ? 5 : 6);
const randomOfLength = (places) => r(10 ** (places - 1), 10 ** places - 1);

function placePatterns(max) {
  const P = placesOf(max);
  return [
    (l) => {
      let n = 0; const parts = [];
      for (let p = P - 1; p >= 0; p--) {
        const dg = p === P - 1 ? r(1, 9) : l === 2 && Math.random() < 0.35 ? 0 : r(1, 9);
        n = n * 10 + dg;
        if (dg) parts.push(`${dg} ${SHORT[p]}`);
      }
      const order = l === 0 ? parts : shuffle(parts);
      return num(`Schreibe als Zahl: ${order.join('  ')}`, n, `Jede Stelle bekommt ihre Ziffer${l === 2 ? ', leere Stellen eine 0' : ''}: ${fmt(n)}.`);
    },
    () => {
      const n = randomOfLength(P); const s = String(n);
      const pos = r(0, P - 1); const d = Number(s[s.length - 1 - pos]);
      if (d === 0) return num(`Wie viele ${PLACE[pos]} hat die Zahl ${fmt(n)}?`, Number(s.slice(0, s.length - pos)), `Alles links von der ${PLACE[pos]}stelle zählt mit: ${fmt(Number(s.slice(0, s.length - pos)))}.`);
      const val = d * 10 ** pos;
      const wrong = [0, 1, 2, 3, 4, 5].filter((k) => k !== pos && k < P).map((k) => d * 10 ** k);
      return mc(`Welchen Wert hat die Ziffer ${d} an der ${PLACE[pos]}stelle in ${fmt(n)}?`, val, shuffle(wrong), `Die ${d} steht bei den ${PLACE[pos]}n, also ${fmt(val)}.`);
    },
    (l) => { const k = l === 0 ? r(max / 10, max - 2) : r(1, max / 1000 - 1) * (l === 1 ? 1000 : 100); return num(`Wie heißt der Vorgänger von ${fmt(k)}?`, k - 1, `Der Vorgänger ist um 1 kleiner: ${fmt(k - 1)}.`); },
    (l) => { const k = l === 0 ? r(max / 10, max - 2) : r(1, max / 1000 - 1) * (l === 1 ? 1000 : 100); return num(`Wie heißt der Nachfolger von ${fmt(k - 1)}?`, k, `Der Nachfolger ist um 1 größer: ${fmt(k)}.`); },
    (l) => {
      const a = r(max / 10, max - max / 10);
      const step = 10 ** (P - (l === 0 ? 2 : l === 1 ? 3 : 4)) * r(1, 9);
      return mc('Welche Zahl ist größer?', a + step, [a], `Vergleiche von links Stelle für Stelle: ${fmt(a + step)} > ${fmt(a)}.`);
    },
    () => {
      const base = randomOfLength(P); const s = String(base).split('');
      const i = r(1, P - 2); const j = i + 1;
      const variants = new Set([base]);
      for (let tries = 0; variants.size < 4; tries++) {
        const t = s.slice();
        if (tries === 0) [t[i], t[j]] = [t[j], t[i]]; else t[r(1, P - 1)] = String(r(0, 9));
        const v = Number(t.join(''));
        if (v >= 10 ** (P - 1)) variants.add(v);
      }
      const arr = [...variants]; const small = Math.min(...arr);
      return mc('Welche Zahl ist am kleinsten?', small, arr.filter((v) => v !== small), `Vergleiche von links: ${fmt(small)} ist die kleinste.`);
    },
    (l) => {
      const unit = [10, 100, 1000][l] * (max / 10000);
      const n = r(max / 10, max - unit - 1); const next = (Math.floor(n / unit) + 1) * unit;
      const label = { 10: 'Zehner', 100: 'Hunderter', 1000: 'Tausender', 10000: 'Zehntausender', 100000: 'Hunderttausender' }[unit];
      return num(`Welcher volle ${label} kommt nach ${fmt(n)}?`, next, `Der nächste volle ${label} nach ${fmt(n)} ist ${fmt(next)}.`);
    },
    () => { const n = randomOfLength(P); return num(`Schreibe als Zahl: ${numberWord(n)}`, n, `${numberWord(n)} = ${fmt(n)}.`); },
  ];
}

/* ---------------- Zahlenstrahl und Rechenstrich ---------------- */

function strahlPatterns(max) {
  const stepOf = (l) => (max === 10000 ? [1000, 100, 10][l] : [100000, 10000, 1000][l]);
  return [
    (l) => {
      const step = stepOf(l); const A = r(1, max / step - 2) * step; const mid = A + step / 2;
      return num(`Welche Zahl liegt genau in der Mitte zwischen ${fmt(A)} und ${fmt(A + step)}?`, mid, `Der halbe Abstand ist ${fmt(step / 2)}. ${fmt(A)} + ${fmt(step / 2)} = ${fmt(mid)}.`);
    },
    (l) => {
      const U = max === 10000 ? [1000, 1000, 10000][l] : [10000, 100000, 100000][l];
      const target = max / U > 2 ? r(2, max / U - 1) * U : U;
      const n = target - r(1, 9) * (U / 10) - (l > 0 ? r(1, 9) * (U / 100) : 0);
      return num(`${fmt(n)} + ? = ${fmt(target)}`, target - n, `Am Rechenstrich in Sprüngen ergänzen: von ${fmt(n)} bis ${fmt(target)} sind es ${fmt(target - n)}.`);
    },
    (l) => {
      const step = stepOf(l) / pick([1, 2, 5]); const start = r(1, Math.floor(max / step) - 5) * step;
      const seq = [0, 1, 2].map((k) => fmt(start + k * step)).join(', ');
      return num(`Am Zahlenstrahl: ${seq}, … Welche Zahl kommt als Nächstes?`, start + 3 * step, `Es geht immer in ${fmt(step)}er-Schritten weiter: ${fmt(start + 3 * step)}.`);
    },
    (l) => {
      const step = stepOf(l); const a = r(1, Math.floor(max / step) - 8) * step + (l > 0 ? r(1, 9) * (step / 10) : 0);
      const d = r(2, 7) * step + r(1, 9) * (step / 10);
      return num(`Wie weit ist es von ${fmt(a)} bis ${fmt(a + d)}?`, d, `Mit dem Rechenstrich: ${fmt(a)} → ${fmt(a + d)} sind ${fmt(d)}.`);
    },
    (l) => {
      const step = stepOf(l); const a = r(1, Math.floor(max / step) - 3) * step + r(1, 9) * (step / 10);
      const b = r(1, 9) * (step / 10) + (l > 0 ? step : 0);
      return num(`Rechne mit dem Rechenstrich: ${fmt(a)} + ${fmt(b)} = ?`, a + b, `Erst bis zum nächsten vollen ${fmt(step)}er springen, dann den Rest: ${fmt(a + b)}.`);
    },
    (l) => {
      const big = stepOf(0); const n = r(1, max / big - 1) * big + r(1, big - 1);
      const lo = Math.floor(n / big) * big;
      const t = (x) => `${fmt(x)} und ${fmt(x + big)}`;
      return mc(`Zwischen welchen Nachbarzahlen liegt ${fmt(n)}?`, t(lo), [t(lo + big), t(lo - big), `${fmt(lo)} und ${fmt(lo + big / 10)}`], `${fmt(n)} ist größer als ${fmt(lo)} und kleiner als ${fmt(lo + big)}.`);
    },
  ];
}

/* ---------------- Addition und Subtraktion bis 100 000 ---------------- */

const ab100k = (l) => (l === 0 ? [r(30, 70) * 1000, r(1, 29) * 1000] : l === 1 ? [r(300, 700) * 100, r(10, 290) * 100] : [r(30000, 70000), r(1000, 29000)]);
const addSub100k = [
  (l) => { const [a, b] = ab100k(l); return num(`${fmt(a)} + ${fmt(b)} = ?`, a + b, `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}.`); },
  (l) => { const [a, b] = ab100k(l); return num(`${fmt(a)} − ${fmt(b)} = ?`, a - b, `${fmt(a)} − ${fmt(b)} = ${fmt(a - b)}.`); },
  () => { const n = r(1000, 99999); const ds = String(n).split(''); const s = ds.reduce((x, d) => x + Number(d), 0); return num(`Wie groß ist die Quersumme von ${fmt(n)}?`, s, `${ds.join(' + ')} = ${s}.`); },
  (l) => { const a = L(l, [10, 99], [100, 999], [1001, 9999]) * (l === 0 ? 1000 : l === 1 ? 100 : 10); return num(`${fmt(a)} + ? = 100${' '}000`, 100000 - a, `Ergänze bis 100${' '}000: ${fmt(100000 - a)}.`); },
  (l) => { const [a, b] = ab100k(l); return num(`? − ${fmt(b)} = ${fmt(a)}`, a + b, `Umkehraufgabe: ${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}.`); },
  (l) => {
    const [a, b] = ab100k(Math.max(l, 1)); const x = a + r(1, 99); const y = b + r(1, 99);
    const est = Math.round(x / 1000) * 1000 + Math.round(y / 1000) * 1000;
    return mc(`Überschlage: Welches Ergebnis passt ungefähr zu ${fmt(x)} + ${fmt(y)}?`, est, [est + 10000, est - 10000, Math.round(est / 10)], `Auf Tausender runden: ${fmt(Math.round(x / 1000) * 1000)} + ${fmt(Math.round(y / 1000) * 1000)} = ${fmt(est)}.`);
  },
  (l) => { const [a, b] = ab100k(l); return num(`Im Mai kamen ${fmt(a)} Besucher in den Zoo, im Juni ${fmt(b)}. Wie viele waren es zusammen?`, a + b, `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}.`); },
  (l) => { const [a, b] = ab100k(l); return num(`Ein Haus kostet ${fmt(a)} € mehr als ein Auto für ${fmt(b)} €. Wie viel kostet das Haus?`, a + b, `${fmt(b)} + ${fmt(a)} = ${fmt(a + b)} €.`); },
];

/* ---------------- Runden ---------------- */

const RN = { 10: 'Zehner', 100: 'Hunderter', 1000: 'Tausender', 10000: 'Zehntausender', 100000: 'Hunderttausender' };
const roundPlace = (l) => pick([[10, 100], [100, 1000], [10000, 100000]][l]);
const roundNum = (l, p) => { let n = r(Math.max(l === 0 ? 1000 : 10000, 2 * p), l === 0 ? 99999 : 999999); if (n % p === 0) n += (3 * p) / 10; return n; };
const roundExplain = (n, p) => {
  const ans = Math.round(n / p) * p; const d = Math.floor(n / (p / 10)) % 10;
  return `Rechts von der ${RN[p]}stelle steht eine ${d}. ${d >= 5 ? 'Ab 5 wird aufgerundet' : 'Bei 0 bis 4 wird abgerundet'}: ${fmt(ans)}.`;
};
const runden = [
  (l) => { const p = roundPlace(l); const n = roundNum(l, p); return num(`Runde ${fmt(n)} auf ${RN[p]}.`, Math.round(n / p) * p, roundExplain(n, p)); },
  (l) => {
    const p = roundPlace(l); const n = roundNum(l, p); const ans = Math.round(n / p) * p; const down = Math.floor(n / p) * p;
    return mc(`Runde ${fmt(n)} auf ${RN[p]}.`, ans, [ans === down ? down + p : down, ans + p, Math.round(n / (p / 10)) * (p / 10)], roundExplain(n, p));
  },
  (l) => {
    const p = roundPlace(l); const target = r(2, 9) * p * (p <= 1000 && l > 0 ? r(1, 9) : 1);
    const inside = target - p / 2 + r(0, p - 1);
    const out1 = target + p / 2 + r(1, p / 2 - 1); const out2 = target - p / 2 - r(1, p / 2);
    return mc(`Welche Zahl ergibt auf ${RN[p]} gerundet ${fmt(target)}?`, inside, [out1, out2, target + p], `Alle Zahlen von ${fmt(target - p / 2)} bis ${fmt(target + p / 2 - 1)} werden zu ${fmt(target)} gerundet.`);
  },
  (l) => {
    const p = l === 0 ? 100 : 1000; const a = r(11, 89) * p + r(1, p - 1); const b = r(11, 89) * p + r(1, p - 1);
    const ra = Math.round(a / p) * p; const rb = Math.round(b / p) * p;
    return num(`Überschlage, indem du auf ${RN[p]} rundest: ${fmt(a)} + ${fmt(b)} ≈ ?`, ra + rb, `${fmt(ra)} + ${fmt(rb)} = ${fmt(ra + rb)}.`);
  },
  (l) => {
    const p = roundPlace(l); const n = roundNum(l, p); const what = pick(['Zuschauer waren beim Fußballspiel', 'Menschen liefen beim Stadtlauf mit', 'Bücher stehen in der Bücherei', 'Besucher kamen zum Stadtfest']);
    return num(`${fmt(n)} ${what}. Die Zeitung rundet auf ${RN[p]}. Welche Zahl schreibt sie?`, Math.round(n / p) * p, roundExplain(n, p));
  },
  (l) => { const p = roundPlace(l); const n = roundNum(l, p); return num(`Ein Auto kostet ${fmt(n)} €. Wie viel ist das ungefähr, auf ${RN[p]} gerundet?`, Math.round(n / p) * p, roundExplain(n, p)); },
];

/* ---------------- Schriftlich addieren und subtrahieren ---------------- */

const ab1m = (l) => { const lo = [1000, 10000, 100000][l]; const hi = [4999, 49999, 499999][l]; return [r(lo, hi), r(lo, hi)]; };
const schriftlich = [
  (l) => { const [a, b] = ab1m(l); return num(`Rechne schriftlich: ${fmt(a)} + ${fmt(b)}`, a + b, `Von rechts nach links addieren, Übertrag nicht vergessen. Ergebnis: ${fmt(a + b)}.`); },
  (l) => { const [a, b] = ab1m(l); return num(`Rechne schriftlich: ${fmt(a + b)} − ${fmt(b)}`, a, `Von rechts nach links abziehen, Übertrag nicht vergessen. Ergebnis: ${fmt(a)}.`); },
  Object.assign((l) => { const [a, b] = ab1m(l); const c = r(1000, 9999) * (l === 2 ? 10 : 1); return num(`Rechne schriftlich: ${fmt(a)} + ${fmt(b)} + ${fmt(c)}`, a + b + c, `Alle drei Zahlen untereinander schreiben und Stelle für Stelle addieren: ${fmt(a + b + c)}.`); }, { min: 1 }),
  Object.assign((l) => { const [a, b] = ab1m(l); return num(`${fmt(a)} + ? = ${fmt(a + b)}`, b, `Umkehraufgabe: ${fmt(a + b)} − ${fmt(a)} = ${fmt(b)}.`); }, { min: 1 }),
  (l) => {
    const [a, b] = ab1m(l); const s = a + b;
    return mc(`Welches Ergebnis stimmt? ${fmt(a)} + ${fmt(b)}`, s, [s + 10, s - 100, s + 1000, s - 1], `Untereinander rechnen, Übertrag beachten: ${fmt(s)}.`);
  },
  (l) => { const [a, b] = ab1m(l); return num(`Familie ${pick(['Yilmaz', 'Schmidt', 'Nowak', 'Becker', 'Wagner'])} fuhr letztes Jahr ${fmt(a)} km mit dem Auto, dieses Jahr ${fmt(b)} km. Wie viele km sind das zusammen?`, a + b, `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)} km.`); },
  (l) => { const [a, b] = ab1m(l); return num(`Ein Verein hat ${fmt(a + b)} € gesammelt und gibt ${fmt(b)} € für neue Trikots aus. Wie viel bleibt übrig?`, a, `${fmt(a + b)} − ${fmt(b)} = ${fmt(a)} €.`); },
];

/* ---------------- Sachrechnen: Sammlung von Textaufgaben ---------------- */

const sach = [
  (l) => { const n = name(); const X = L(l, [20, 50], [250, 899], [400, 999]) * (l === 0 ? 10 : 1); const Y = l === 0 ? r(5, X / 10 - 5) * 10 : r(60, X - 40); return num(`Ein Fahrrad kostet ${fmt(X)} €. ${n} hat schon ${fmt(Y)} € gespart. Wie viel Euro fehlen noch?`, X - Y, `${fmt(X)} − ${fmt(Y)} = ${fmt(X - Y)} €.`); },
  (l) => { const a = r(12, 48); const b = L(l, [3, 9], [11, 25], [21, 60]); const f = pick(['Äpfel', 'Birnen', 'Orangen', 'Kartoffeln']); return num(`In einer Kiste sind ${a} ${f}. Wie viele ${f} sind in ${b} Kisten?`, a * b, `${b} · ${a} = ${fmt(a * b)}.`); },
  (l) => { const seats = pick([40, 45, 50]); let kids = L(l, [90, 200], [150, 400], [300, 600]); if (kids % seats === 0) kids += 7; const b = Math.ceil(kids / seats); return num(`${kids} Kinder fahren zum Ausflug. In einen Bus passen ${seats} Kinder. Wie viele Busse braucht man?`, b, `${kids} : ${seats} = ${Math.floor(kids / seats)} Rest ${kids % seats}. Für den Rest braucht man noch einen Bus: ${b}.`); },
  (l) => { const s1 = L(l, [1000, 4000], [10000, 40000], [20000, 60000]); const s2 = L(l, [100, 900], [1000, 9000], [5000, 19000]); return num(`Am Samstag kamen ${fmt(s1)} Fans ins Stadion, am Sonntag ${fmt(s2)} mehr. Wie viele kamen am Sonntag?`, s1 + s2, `${fmt(s1)} + ${fmt(s2)} = ${fmt(s1 + s2)}.`); },
  (l) => { const n = name(); const x = L(l, [2, 5], [3, 8], [6, 15]); const w = L(l, [4, 9], [8, 20], [15, 52]); return num(`${n} bekommt jede Woche ${x} € Taschengeld. Wie viel Euro sind das nach ${w} Wochen?`, x * w, `${w} · ${x} = ${x * w} €.`); },
  (l) => { const k = L(l, [3, 9], [4, 9], [6, 12]); const each = L(l, [3, 9], [8, 25], [15, 40]); return num(`${k * each} Bonbons werden gerecht an ${k} Kinder verteilt. Wie viele bekommt jedes Kind?`, each, `${k * each} : ${k} = ${each}.`); },
  (l) => { const k = r(4, 9); const each = L(l, [3, 9], [8, 20], [15, 40]); const rest = r(1, k - 1); return num(`${k * each + rest} Murmeln werden gerecht an ${k} Kinder verteilt. Wie viele Murmeln bleiben übrig?`, rest, `${k * each + rest} : ${k} = ${each} Rest ${rest}.`); },
  (l) => { const n = name(); const p = L(l, [3, 15], [12, 39], [24, 49]); const pay = p < 20 ? 20 : 50; return num(`${n} kauft für ${p} € ein und bezahlt mit einem ${pay}-€-Schein. Wie viel Rückgeld gibt es?`, pay - p, `${pay} − ${p} = ${pay - p} €.`); },
  (l) => { const n = name(); const km = r(2, 5); const wk = L(l, [1, 2], [2, 4], [3, 8]); return num(`${n} fährt jeden Tag ${km} km mit dem Rad zur Schule und zurück. Wie viele km sind das an ${wk * 5} Schultagen?`, km * wk * 5, `${wk * 5} · ${km} = ${km * wk * 5} km.`); },
  Object.assign((l) => { const total = L(l, [400, 900], [2000, 9000], [10000, 40000]); const out = r(50, total / 4); const neu = r(20, 200); return num(`Die Bücherei hat ${fmt(total)} Bücher. ${fmt(out)} sind ausgeliehen, ${neu} neue kommen dazu. Wie viele Bücher stehen jetzt im Regal?`, total - out + neu, `${fmt(total)} − ${fmt(out)} + ${neu} = ${fmt(total - out + neu)}.`); }, { min: 1 }),
  (l) => { const k = L(l, [3, 9], [12, 30], [25, 90]); const c = pick([7, 8, 9, 11, 12]); return num(`Eine Kinokarte kostet ${c} €. Wie viel kosten ${k} Karten?`, k * c, `${k} · ${c} = ${k * c} €.`); },
  (l) => { const [a, b] = twoNames(); const x = L(l, [20, 90], [120, 499], [1200, 4999]); const d = L(l, [5, 30], [50, 250], [300, 2500]); return num(`${a} hat ${fmt(x)} Sticker. ${b} hat ${fmt(d)} mehr. Wie viele Sticker hat ${b}?`, x + d, `${fmt(x)} + ${fmt(d)} = ${fmt(x + d)}.`); },
  (l) => { const h1 = L(l, [500, 999], [1500, 2999], [2000, 4800]); const h2 = r(200, h1 - 100); return num(`Ein Berg ist ${fmt(h1)} m hoch, ein anderer ${fmt(h2)} m. Wie viel Meter ist der erste höher?`, h1 - h2, `${fmt(h1)} − ${fmt(h2)} = ${fmt(h1 - h2)} m.`); },
  (l) => { const n = name(); const per = pick([5, 10, 12, 15, 20, 25]); const days = L(l, [4, 9], [8, 16], [12, 24]); return num(`Ein Buch hat ${per * days} Seiten. ${n} liest jeden Tag ${per} Seiten. Wie viele Tage braucht ${n}?`, days, `${per * days} : ${per} = ${days}.`); },
  (l) => { const rows = L(l, [5, 9], [12, 25], [20, 40]); const seats = L(l, [6, 9], [12, 24], [18, 35]); return num(`Im Theater gibt es ${rows} Reihen mit je ${seats} Plätzen. Wie viele Plätze sind es?`, rows * seats, `${rows} · ${seats} = ${rows * seats}.`); },
  (l) => { const per = pick([6, 10, 12]); let need = L(l, [20, 50], [50, 150], [150, 400]); if (need % per === 0) need += 3; const p = Math.ceil(need / per); return num(`Für den Kuchenbasar braucht man ${need} Eier. In einer Packung sind ${per} Eier. Wie viele Packungen muss man kaufen?`, p, `${need} : ${per} = ${Math.floor(need / per)} Rest ${need % per}. Also braucht man ${p} Packungen.`); },
  (l) => { const w = pick([9, 12, 15, 18]); const k = L(l, [3, 9], [8, 20], [20, 60]); return num(`Ein Kasten Wasser wiegt ${w} kg. Wie viel Kilogramm wiegen ${k} Kästen?`, w * k, `${k} · ${w} = ${w * k} kg.`); },
  Object.assign((l) => { const c = L(l, [8, 12], [10, 16], [14, 24]); const per = r(22, 28); const miss = r(5, 25); return num(`Eine Schule hat ${c} Klassen mit je ${per} Kindern. Beim Ausflug fehlen ${miss} Kinder. Wie viele fahren mit?`, c * per - miss, `${c} · ${per} = ${c * per}, minus ${miss} = ${c * per - miss}.`); }, { min: 1 }),
  Object.assign((l) => { const n = name(); const a = r(2, 6); const pa = r(3, 9); const b = r(3, 8); const pb = r(1, 4); return num(`${n} verkauft auf dem Flohmarkt ${a} Spiele für je ${pa} € und ${b} Bücher für je ${pb} €. Wie viel Euro nimmt ${n} ein?`, a * pa + b * pb, `${a} · ${pa} = ${a * pa}, ${b} · ${pb} = ${b * pb}, zusammen ${a * pa + b * pb} €.`); }, { min: 1 }),
  (l) => { const h = L(l, [1, 3], [2, 6], [4, 12]); const m = r(5, 55); return num(`Wie viele Minuten sind ${h} ${h === 1 ? 'Stunde' : 'Stunden'} und ${m} Minuten?`, h * 60 + m, `${h} · 60 = ${h * 60}, plus ${m} = ${h * 60 + m} Minuten.`); },
  (l) => { const w = L(l, [2, 9], [6, 20], [12, 52]); return num(`Die Sommerferien dauern ${w} Wochen. Wie viele Tage sind das?`, w * 7, `${w} · 7 = ${w * 7} Tage.`); },
  (l) => { const kg = L(l, [1, 5], [2, 9], [5, 30]); const g = r(1, 19) * 50; return num(`Wie viel Gramm sind ${kg} kg ${g} g?`, kg * 1000 + g, `${kg} kg = ${fmt(kg * 1000)} g, plus ${g} g = ${fmt(kg * 1000 + g)} g.`); },
  (l) => { const km = L(l, [1, 5], [2, 9], [5, 40]); const m = r(1, 19) * 50; return num(`Wie viele Meter sind ${km} km ${m} m?`, km * 1000 + m, `${km} km = ${fmt(km * 1000)} m, plus ${m} m = ${fmt(km * 1000 + m)} m.`); },
  (l) => { const cap = pick([5, 8, 10, 12]); let liters = L(l, [20, 60], [60, 150], [150, 500]); if (liters % cap === 0) liters += 2; const e = Math.ceil(liters / cap); return num(`Ein Eimer fasst ${cap} Liter. Wie oft muss man ihn füllen, um ${liters} Liter Wasser in den Pool zu bringen?`, e, `${liters} : ${cap} = ${Math.floor(liters / cap)} Rest ${liters % cap}. Für den Rest noch einmal: ${e}-mal.`); },
  Object.assign((l) => { const [a, b] = twoNames(); const total = L(l, [40, 99], [100, 500], [500, 2000]) * 2; const diff = r(1, total / 4) * 2; const big = (total + diff) / 2; return num(`${a} und ${b} haben zusammen ${fmt(total)} Karten. ${a} hat ${fmt(diff)} mehr als ${b}. Wie viele Karten hat ${a}?`, big, `Ohne den Unterschied: ${fmt(total)} − ${fmt(diff)} = ${fmt(total - diff)}, die Hälfte ist ${fmt((total - diff) / 2)}. ${a} hat ${fmt(diff)} mehr: ${fmt(big)}.`); }, { min: 2 }),
  Object.assign((l) => { const n = name(); const price = pick([3, 4, 5, 6]); const budget = r(20, 60); return num(`Ein Heft kostet ${price} €. ${n} hat ${budget} €. Wie viele Hefte kann ${n} höchstens kaufen?`, Math.floor(budget / price), `${budget} : ${price} = ${Math.floor(budget / price)} Rest ${budget % price}. Für ein weiteres Heft reicht der Rest nicht.`); }, { min: 1 }),
];

/* ---------------- Multiplikation und Division ---------------- */

const multDiv = [
  () => {
    const n = pick([24, 36, 48, 60, 72, 84, 90, 96]); const cand = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    const d = pick(cand.filter((x) => n % x === 0));
    return mc(`Welche Zahl ist ein Teiler von ${n}?`, d, shuffle(cand.filter((x) => n % x !== 0)).slice(0, 3), `${n} : ${d} = ${n / d}, ohne Rest.`);
  },
  (l) => { const m = l === 2 ? r(11, 15) : r(6, 9); const c = m * r(3, 12); return mc(`Welche Zahl ist ein Vielfaches von ${m}?`, c, [1, 2, 3].map((j) => m * r(3, 12) + j), `${fmt(c)} = ${m} · ${c / m}.`); },
  (l) => {
    const p = r(11, l === 2 ? 99 : 50); const pr = isPrime(p); let sd = 2;
    while (!pr && p % sd !== 0) sd++;
    return mc(`Ist ${p} eine Primzahl?`, pr ? 'Ja' : 'Nein', [pr ? 'Nein' : 'Ja'], pr ? `${p} ist nur durch 1 und sich selbst teilbar.` : `${p} = ${sd} · ${p / sd}, also keine Primzahl.`);
  },
  (l) => {
    if (l === 0) { const a = r(2, 9) * 100; const b = r(2, 9); return num(`${fmt(a)} · ${b} = ?`, a * b, `${a / 100} · ${b} = ${(a / 100) * b}, dann zwei Nullen anhängen: ${fmt(a * b)}.`); }
    const a = r(2, 9) * 100; const b = r(2, 9) * 10;
    return num(`${fmt(a)} · ${b} = ?`, a * b, `${a / 100} · ${b / 10} = ${(a * b) / 1000}, dann drei Nullen anhängen: ${fmt(a * b)}.`);
  },
  (l) => { const dv = r(3, 9); const q = L(l, [2, 9], [11, 99], [101, 999]) * 100; return num(`${fmt(dv * q)} : ${dv} = ?`, q, `Denn ${dv} · ${fmt(q)} = ${fmt(dv * q)}.`); },
  (l) => {
    const k = pick([2, 3, 5, 9, 10]); const n = L(l, [100, 999], [1000, 9999], [10000, 99999]);
    const yes = n % k === 0; const qs = String(n).split('').reduce((a, d) => a + Number(d), 0);
    const why = { 2: `Die letzte Ziffer ist ${n % 10}. Teilbar durch 2 sind Zahlen mit gerader Endziffer.`,
      3: `Die Quersumme ist ${qs}. Ist sie durch 3 teilbar, ist es die Zahl auch.`,
      9: `Die Quersumme ist ${qs}. Ist sie durch 9 teilbar, ist es die Zahl auch.`,
      5: `Die letzte Ziffer ist ${n % 10}. Teilbar durch 5 sind Zahlen mit 0 oder 5 am Ende.`,
      10: `Die letzte Ziffer ist ${n % 10}. Teilbar durch 10 sind Zahlen mit 0 am Ende.` }[k];
    return mc(`Ist ${fmt(n)} durch ${k} teilbar?`, yes ? 'Ja' : 'Nein', [yes ? 'Nein' : 'Ja'], why);
  },
  (l) => { const a = L(l, [12, 29], [31, 99], [101, 499]); const b = r(3, 9); return num(`${a} · ${b} = ?`, a * b, `Zerlegen: ${Math.floor(a / 10) * 10} · ${b} = ${Math.floor(a / 10) * 10 * b} und ${a % 10} · ${b} = ${(a % 10) * b}, zusammen ${fmt(a * b)}.`); },
  Object.assign(() => { const n = pick([12, 18, 20, 24, 28, 30, 36, 40, 42, 48]); let c = 0; for (let d = 1; d <= n; d++) if (n % d === 0) c++; const ds = []; for (let d = 1; d <= n; d++) if (n % d === 0) ds.push(d); return num(`Wie viele Teiler hat ${n}?`, c, `Die Teiler sind ${ds.join(', ')}. Das sind ${c}.`); }, { min: 1 }),
  Object.assign(() => { const [a, b] = pick([[4, 6], [3, 4], [6, 8], [4, 10], [6, 9]]); const g = (x, y) => (y ? g(y, x % y) : x); const m = ((a * b) / g(a, b)) * r(1, 3); return mc(`Welche Zahl ist ein Vielfaches von ${a} und von ${b}?`, m, [a * b + a, m + a, m + b, a * 7].filter((x) => x % a !== 0 || x % b !== 0), `${m} : ${a} = ${m / a} und ${m} : ${b} = ${m / b}.`); }, { min: 2 }),
  (l) => { const f = L(l, [4, 9], [6, 12], [12, 25]); const z = L(l, [8, 12], [18, 30], [24, 40]); return num(`Ein Hotel hat ${f} Stockwerke mit je ${z} Zimmern. Wie viele Zimmer sind es?`, f * z, `${f} · ${z} = ${f * z}.`); },
];

/* ---------------- Rechenregeln ---------------- */

const regeln = [
  () => { const a = r(10, 50); const b = r(2, 9); const c = r(2, 9); return num(`${a} + ${b} · ${c} = ?`, a + b * c, `Punkt vor Strich: erst ${b} · ${c} = ${b * c}, dann ${a} + ${b * c} = ${a + b * c}.`); },
  () => { const b = r(2, 9); const c = r(2, 9); const a = b * c + r(5, 40); return num(`${a} − ${b} · ${c} = ?`, a - b * c, `Punkt vor Strich: erst ${b} · ${c} = ${b * c}, dann ${a} − ${b * c} = ${a - b * c}.`); },
  () => { const a = r(2, 9); const b = r(2, 9); const c = r(2, 9); const d = r(2, 9); return num(`${a} · ${b} + ${c} · ${d} = ?`, a * b + c * d, `Erst beide Malaufgaben: ${a * b} und ${c * d}. Zusammen ${a * b + c * d}.`); },
  () => { const a = r(2, 9); const b = r(2, 9); const c = r(2, 9); return mc(`Was rechnest du bei ${a} + ${b} · ${c} zuerst?`, `${b} · ${c}`, [`${a} + ${b}`], 'Punkt vor Strich: Mal und Geteilt kommen vor Plus und Minus.'); },
  Object.assign(() => { const a = r(2, 9); const b = r(2, 9); const c = r(3, 9); return num(`(${a} + ${b}) · ${c} = ?`, (a + b) * c, `Klammer zuerst: ${a} + ${b} = ${a + b}, dann · ${c} = ${(a + b) * c}.`); }, { min: 1 }),
  Object.assign(() => { const b = r(2, 9); const a = b + r(2, 9); const c = r(3, 9); return num(`(${a} − ${b}) · ${c} = ?`, (a - b) * c, `Klammer zuerst: ${a} − ${b} = ${a - b}, dann · ${c} = ${(a - b) * c}.`); }, { min: 1 }),
  Object.assign(() => { const a = r(3, 9); const b = r(2, 9); const c = r(2, 9); return num(`${a} · (${b} + ${c}) = ?`, a * (b + c), `Klammer zuerst: ${b} + ${c} = ${b + c}, dann ${a} · ${b + c} = ${a * (b + c)}.`); }, { min: 1 }),
  Object.assign(() => {
    const a = r(2, 9); const b = r(2, 9); const c = r(2, 9); const t = (a + b) * c;
    const w = [[`${a} + ${b} · ${c}`, a + b * c], [`${a} · ${b} + ${c}`, a * b + c], [`${a} · (${b} + ${c})`, a * (b + c)]].filter(([, v]) => v !== t).map(([x]) => x);
    return mc(`Welche Aufgabe hat das Ergebnis ${t}?`, `(${a} + ${b}) · ${c}`, w, `(${a} + ${b}) · ${c} = ${a + b} · ${c} = ${t}.`);
  }, { min: 1 }),
  Object.assign(() => { const a = r(4, 9); const b = r(4, 9); const d = r(2, 9); const c = d * r(2, 5); return num(`${a} · ${b} − ${c} : ${d} = ?`, a * b - c / d, `Erst beide Punktrechnungen: ${a * b} und ${c / d}. Dann ${a * b} − ${c / d} = ${a * b - c / d}.`); }, { min: 2 }),
  Object.assign(() => { const a = r(2, 6); const b = r(2, 6); const c = r(2, Math.min(9, Math.floor(99 / (a + b)))); return num(`100 − (${a} + ${b}) · ${c} = ?`, 100 - (a + b) * c, `Klammer: ${a + b}, dann · ${c} = ${(a + b) * c}, dann 100 − ${(a + b) * c} = ${100 - (a + b) * c}.`); }, { min: 2 }),
  Object.assign(() => { const a = r(3, 9); const b = r(2, a - 1); const c = r(2, 9); const d = r(1, c - 1); return num(`(${a} + ${b}) · (${c} − ${d}) = ?`, (a + b) * (c - d), `Erst beide Klammern: ${a + b} und ${c - d}. Dann ${a + b} · ${c - d} = ${(a + b) * (c - d)}.`); }, { min: 2 }),
];

/* ---------------- Zuordnung und Lektionen ---------------- */

export const PATTERNS = {
  wdh,
  zahlen10k: placePatterns(10000),
  strahl10k: strahlPatterns(10000),
  zahlen100k: placePatterns(100000),
  addSub100k,
  zahlen1m: placePatterns(1000000),
  strahl1m: strahlPatterns(1000000),
  runden,
  schriftlich,
  sachrechnen: sach,
  multDiv,
  rechenregeln: regeln,
  ...PATTERNS9,
  ...PATTERNS7,
  ...PATTERNS_FR9,
};

let nextId = 1;
export function makeLesson(genKey, level, count = 6) {
  const pool = PATTERNS[genKey].filter((p) => (p.min || 0) <= level);
  const out = [];
  const seen = new Set();
  let order = shuffle(pool);
  for (let i = 0; out.length < count && i < count * 30; i++) {
    if (!order.length) order = shuffle(pool);
    const q = order.shift()(level);
    if (seen.has(q.prompt)) continue;
    seen.add(q.prompt);
    out.push({ id: nextId++, ...q });
  }
  return out;
}
