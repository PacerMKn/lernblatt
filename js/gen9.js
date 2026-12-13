// Aufgabengeneratoren für Mathe Klasse 9 (Gymnasium G9, NRW).
// Antworten können Dezimalzahlen (mit Komma) oder negativ sein. "tol" ist die erlaubte
// Abweichung bei gerundeten Ergebnissen (z. B. wenn mit π ≈ 3,14 gerechnet wird).

const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const L = (l, ...v) => v[Math.min(l, v.length - 1)];
const round = (x, n) => Math.round((x + Number.EPSILON * Math.sign(x)) * 10 ** n) / 10 ** n;
const PI = Math.PI;

// Zahl im deutschen Format, Tausender mit schmalem Abstand
export function de(x, n = 6) {
  let s = round(x, n).toFixed(n);
  if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
  if (s === '-0') s = '0';
  const [i, f] = s.split('.');
  const neg = i.startsWith('-');
  const g = (neg ? i.slice(1) : i).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${neg ? '−' : ''}${g}${f ? `,${f}` : ''}`;
}
// Antwort-Zeichenkette ohne Leerzeichen und mit normalem Minus (für den Vergleich)
const ans = (x, n = 6) => de(x, n).replace(/ /g, '').replace('−', '-');

const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
const sup = (n) => String(n).split('').map((c) => SUP[c]).join('');

function num(prompt, x, explain, { n = 6, tol = 0 } = {}) {
  return { type: 'num', ext: true, prompt, answer: ans(x, n), tol, explain };
}
function mc(prompt, correct, wrongs, explain) {
  const opts = [correct];
  for (const w of wrongs) if (!opts.includes(w) && opts.length < 4) opts.push(w);
  return { type: 'mc', prompt, answer: correct, options: shuffle(opts), explain };
}
const r1 = (prompt, x, explain) => num(`${prompt} (auf eine Nachkommastelle gerundet)`, x, explain, { n: 1, tol: 0.15 });

// Terme schön schreiben
const sgnNum = (v) => (v < 0 ? `− ${de(-v)}` : `+ ${de(v)}`);
const xMinus = (d) => (d === 0 ? 'x' : d > 0 ? `x − ${de(d)}` : `x + ${de(-d)}`);
const coef = (a) => (a === 1 ? '' : a === -1 ? '−' : de(a));
function scheitel(a, d, e) {
  const sq = d === 0 ? 'x²' : `(${xMinus(d)})²`;
  return `${coef(a)}${sq}${e === 0 ? '' : ` ${sgnNum(e)}`}`;
}
function normal(b, c) {
  let s = 'x²';
  if (b) s += b === 1 ? ' + x' : b === -1 ? ' − x' : ` ${sgnNum(b)}x`;
  if (c) s += ` ${sgnNum(c)}`;
  return s;
}
function linear(m, b) {
  let s = m === 0 ? '' : `${coef(m)}x`;
  if (b !== 0) s += s ? ` ${sgnNum(b)}` : de(b);
  return s || '0';
}
const P = (x, y) => `P(${de(x)}|${de(y)})`;
const isSquare = (n) => Number.isInteger(Math.sqrt(n));
const nz = (a, b) => { let v; do v = r(a, b); while (v === 0); return v; };
const nonSquare = (a, b) => { let n; do n = r(a, b); while (isSquare(n)); return n; };

/* ================= I Reelle Zahlen ================= */

const wurzeln = [
  (l) => { const n = L(l, r(2, 15), r(11, 25), r(13, 30)); return num(`√${de(n * n)} = ?`, n, `${n} · ${n} = ${de(n * n)}.`); },
  (l) => { const n = r(2, 12); return num(`Welche positive Zahl ergibt quadriert ${de(n * n * (l > 0 ? 100 : 1))}?`, n * (l > 0 ? 10 : 1), `${de(n * (l > 0 ? 10 : 1))}² = ${de(n * n * (l > 0 ? 100 : 1))}.`); },
  (l) => { const n = r(1, 9); const k = L(l, 1, 2, 2); const v = n / 10 ** k; return num(`√${de(v * v)} = ?`, v, `${de(v)} · ${de(v)} = ${de(v * v)}.`); },
  () => { const n = nonSquare(5, 150); const lo = Math.floor(Math.sqrt(n)); return mc(`Zwischen welchen ganzen Zahlen liegt √${n}?`, `${lo} und ${lo + 1}`, [`${lo - 1} und ${lo}`, `${lo + 1} und ${lo + 2}`, `${Math.floor(n / 2) - 1} und ${Math.floor(n / 2)}`], `${lo}² = ${lo * lo} und ${lo + 1}² = ${(lo + 1) ** 2}; ${n} liegt dazwischen.`); },
  (l) => {
    if (l === 2 && Math.random() < 0.4) { const n = r(2, 9) ** 2; return mc(`Welche Lösungen hat x² = −${n}?`, 'keine Lösung', [`x = ${Math.sqrt(n)} oder x = −${Math.sqrt(n)}`, `x = −${Math.sqrt(n)}`, `x = ${n / 2}`], 'Ein Quadrat ist nie negativ, also gibt es keine Lösung.'); }
    const s = r(2, 15); return mc(`Welche Lösungen hat x² = ${s * s}?`, `x = ${s} oder x = −${s}`, [`nur x = ${s}`, `x = ${de(s * s / 2)}`, 'keine Lösung'], `${s}² = ${s * s} und (−${s})² = ${s * s}.`);
  },
  (l) => { const a = r(2, 9); const b = r(2, 9); return num(`√${a * a} · √${b * b} = ?`, a * b, `√${a * a} = ${a}, √${b * b} = ${b}, also ${a * b}.`); },
];

const naeherung = [
  (l) => { const n = nonSquare(L(l, 2, 20, 101), L(l, 99, 200, 999)); return r1(`√${n} = ?`, Math.sqrt(n), `√${n} ≈ ${de(Math.sqrt(n), 3)}, gerundet ${de(Math.sqrt(n), 1)}.`); },
  () => { const n = nonSquare(10, 400); const s = Math.sqrt(n); return num(`Welche ganze Zahl liegt am nächsten an √${n}?`, Math.round(s), `√${n} ≈ ${de(s, 2)}.`); },
  () => {
    const n = nonSquare(10, 99); const s = Math.sqrt(n); const lo = Math.floor(s * 10) / 10;
    const t = (a) => `${de(a, 1)} und ${de(a + 0.1, 1)}`;
    return mc(`Zwischen welchen Zehnteln liegt √${n}?`, t(lo), [t(lo - 0.1), t(lo + 0.1), t(lo + 1)], `${de(lo, 1)}² = ${de(lo * lo, 2)} und ${de(lo + 0.1, 1)}² = ${de((lo + 0.1) ** 2, 2)}.`);
  },
  Object.assign(() => { const n = nonSquare(2, 99); return num(`√${n} = ? (auf zwei Nachkommastellen gerundet)`, Math.sqrt(n), `√${n} ≈ ${de(Math.sqrt(n), 4)}.`, { n: 2, tol: 0.011 }); }, { min: 1 }),
  (l) => { const a = r(2, 9); const n = a * a + r(1, 2 * a); return mc(`Welche Zahl ist die beste Näherung für √${n}?`, de(Math.round(Math.sqrt(n) * 10) / 10, 1), [de(n / 2, 1), de(a + 1, 1), de(Math.round(Math.sqrt(n) * 10) / 10 + 0.5, 1)], `${de(Math.round(Math.sqrt(n) * 10) / 10, 1)}² = ${de((Math.round(Math.sqrt(n) * 10) / 10) ** 2, 2)}, das ist am nächsten an ${n}.`); },
];

const irrational = [
  () => { const n = nonSquare(2, 60); const s = r(2, 12) ** 2; return mc('Welche Zahl ist irrational?', `√${n}`, [`√${s}`, `${r(1, 9)}/${r(2, 9)}`, `${de(r(1, 99) / 100)}`], `√${n} ist keine Quadratzahl-Wurzel und hat unendlich viele Nachkommastellen ohne Periode.`); },
  () => { const sq = Math.random() < 0.5; const n = sq ? r(2, 15) ** 2 : nonSquare(2, 200); return mc(`Ist √${n} eine rationale Zahl?`, sq ? 'Ja' : 'Nein', [sq ? 'Nein' : 'Ja'], sq ? `√${n} = ${Math.sqrt(n)}.` : `${n} ist keine Quadratzahl, also ist √${n} irrational.`); },
  () => {
    const cases = [[`−${r(2, 30)}`, 'ℤ (ganze Zahlen)', 'Negative ganze Zahl.'], [`${r(1, 8)}/${pick([3, 7, 9, 11])}`, 'ℚ (rationale Zahlen)', 'Ein Bruch ist rational.'],
      [`√${nonSquare(2, 50)}`, 'ℝ (reelle Zahlen)', 'Irrationale Wurzel.'], [`√${r(2, 12) ** 2}`, 'ℕ (natürliche Zahlen)', 'Die Wurzel ist eine natürliche Zahl.'],
      [`0,${r(1, 9)}${r(1, 9)}`, 'ℚ (rationale Zahlen)', 'Ein endlicher Dezimalbruch ist rational.'], ['π', 'ℝ (reelle Zahlen)', 'π ist irrational.']];
    const [x, right, why] = pick(cases);
    return mc(`Was ist die kleinste Zahlenmenge, zu der ${x} gehört?`, right, ['ℕ (natürliche Zahlen)', 'ℤ (ganze Zahlen)', 'ℚ (rationale Zahlen)', 'ℝ (reelle Zahlen)'].filter((s) => s !== right), why);
  },
  () => {
    const n = nonSquare(5, 40); const s = Math.sqrt(n);
    const items = [[`√${n}`, s], [de(Math.floor(s * 10) / 10 + 0.05, 2), Math.floor(s * 10) / 10 + 0.05], ['π', PI], [`${Math.floor(s) * 3 + 1}/3`, (Math.floor(s) * 3 + 1) / 3]];
    const vals = items.map((i) => i[1]);
    if (new Set(vals.map((v) => v.toFixed(4))).size < 4) return mc('Welche Zahl ist irrational?', 'π', ['3,14', '22/7', '√9'], 'π hat unendlich viele Nachkommastellen ohne Periode.');
    const best = items.reduce((a, b) => (b[1] > a[1] ? b : a));
    return mc('Welche Zahl ist am größten?', best[0], items.filter((i) => i !== best).map((i) => i[0]), `Als Dezimalzahl: ${items.map((i) => `${i[0]} ≈ ${de(i[1], 3)}`).join(', ')}.`);
  },
  () => mc('Welche Aussage stimmt?', pick(['Jede rationale Zahl ist auch eine reelle Zahl.', 'Zwischen zwei rationalen Zahlen liegt immer eine irrationale Zahl.']), ['Jede reelle Zahl ist rational.', '√2 lässt sich als Bruch schreiben.', 'Irrationale Zahlen haben eine Periode.'], 'ℚ ist ein Teil von ℝ; irrationale Zahlen haben weder ein Ende noch eine Periode.'),
];

const wurzelgesetze = [
  () => { const [a, b] = pick([[2, 8], [2, 18], [3, 12], [2, 32], [5, 20], [3, 27], [2, 50], [6, 24], [7, 28], [5, 45]]); return num(`√${a} · √${b} = ?`, Math.sqrt(a * b), `√${a} · √${b} = √${a * b} = ${Math.sqrt(a * b)}.`); },
  () => { const [a, b] = pick([[72, 2], [50, 2], [48, 3], [75, 3], [98, 2], [80, 5], [200, 2], [108, 3]]); return num(`√${a} : √${b} = ?`, Math.sqrt(a / b), `√${a} : √${b} = √${a / b} = ${Math.sqrt(a / b)}.`); },
  () => { const k = r(2, 7); const m = pick([2, 3, 5, 6, 7]); return mc(`Ziehe teilweise die Wurzel: √${k * k * m} = ?`, `${k}√${m}`, [`${m}√${k}`, `${k * k}√${m}`, `${m}√${k * k}`], `${k * k * m} = ${k * k} · ${m}, also √${k * k * m} = ${k}√${m}.`); },
  (l) => { const a = r(2, 12); const b = r(2, 12); return l === 0 ? num(`(√${a * 7 + 1})² = ?`, a * 7 + 1, 'Wurzel und Quadrat heben sich auf.') : num(`√(${a}² · ${b}²) = ?`, a * b, `√(${a}² · ${b}²) = ${a} · ${b} = ${a * b}.`); },
  Object.assign(() => { const a = r(2, 9); const b = r(2, 9); const m = pick([2, 3, 5, 7]); return mc(`${a}√${m} + ${b}√${m} = ?`, `${a + b}√${m}`, [`${a + b}√${2 * m}`, `${a * b}√${m}`, `${a + b}√${m * m}`], `Gleiche Wurzeln wie gleiche Dinge zusammenzählen: ${a} + ${b} = ${a + b}.`); }, { min: 1 }),
  Object.assign(() => { const m = pick([2, 3, 5, 6, 7]); const k = r(2, 4); return mc(`${k * m}/√${m} = ?`, `${k}√${m}`, [`${m}√${k}`, `${k * m}√${m}`, `√${k * m}`], `Mit √${m} erweitern: ${k * m}√${m}/${m} = ${k}√${m}.`); }, { min: 2 }),
];

/* ================= II Quadratische Funktionen ================= */

const linFkt = [
  (l) => { const m = L(l, r(1, 5), r(-5, 5) || 2, r(-9, 9) || 3); const b = r(-9, 9); const x = L(l, r(0, 6), r(-5, 5), r(-9, 9)); return num(`f(x) = ${linear(m, b)}. Berechne f(${de(x)}).`, m * x + b, `${de(m)} · ${de(x)} ${sgnNum(b)} = ${de(m * x + b)}.`); },
  (l) => { const m = L(l, r(1, 4), r(-4, 4) || -2, pick([0.5, -0.5, 1.5, -2.5])); const x1 = r(-5, 3); const dx = L(l, r(1, 4), r(1, 4), 2); const y1 = r(-6, 6); const x2 = x1 + dx; const y2 = y1 + m * dx; return num(`Eine Gerade geht durch ${P(x1, y1)} und Q(${de(x2)}|${de(y2)}). Wie groß ist die Steigung m?`, m, `m = (${de(y2)} − ${de(y1)}) : (${de(x2)} − ${de(x1)}) = ${de(m)}.`); },
  (l) => { const m = L(l, r(1, 5), pick([-4, -3, -2, 2, 3, 4]), pick([-5, -2, 2, 5])); const x0 = r(-6, 6); const b = -m * x0; return num(`Bei welchem x hat f(x) = ${linear(m, b)} seine Nullstelle?`, x0, `${linear(m, b)} = 0 ⇒ x = ${de(-b)} : ${de(m)} = ${de(x0)}.`); },
  () => { const m = r(-5, 5) || 1; const b = r(-9, 9); return num(`f(x) = ${linear(m, b)}. Bei welchem y-Wert schneidet der Graph die y-Achse?`, b, `Der y-Achsenabschnitt ist b = ${de(b)}.`); },
  (l) => { const m = r(-4, 4) || 2; const x = r(-4, 5); const y = r(-8, 8); return num(`Eine Gerade hat die Steigung ${de(m)} und geht durch ${P(x, y)}. Wie groß ist der y-Achsenabschnitt b?`, y - m * x, `b = y − m·x = ${de(y)} − (${de(m)}) · (${de(x)}) = ${de(y - m * x)}.`); },
  () => { const m = r(-4, 4) || 3; const b = r(-5, 5); const b2 = b + (r(1, 4) * pick([-1, 1])); return mc(`Welche Gerade ist parallel zu y = ${linear(m, b)}?`, `y = ${linear(m, b2)}`, [`y = ${linear(-m, b)}`, `y = ${linear(m + 1, b)}`, `y = ${linear(b || 1, m)}`], 'Parallele Geraden haben dieselbe Steigung.'); },
];

const ax2 = [
  (l) => { const a = L(l, r(1, 4), pick([0.5, -1, -2, 1.5]), pick([-0.5, 0.25, -1.5, 2.5])); const x = L(l, r(-4, 4), r(-4, 4), r(-6, 6)); return num(`f(x) = ${coef(a)}x². Berechne f(${de(x)}).`, a * x * x, `${de(a)} · (${de(x)})² = ${de(a)} · ${de(x * x)} = ${de(a * x * x)}.`); },
  () => {
    const a = pick([-3, -2, -0.5, -0.25, 0.25, 0.5, 2, 3]);
    const open = a > 0 ? 'nach oben' : 'nach unten'; const w = Math.abs(a) < 1 ? 'breiter' : 'schmaler';
    const t = (o, b) => `${o} geöffnet, ${b} als die Normalparabel`;
    return mc(`Wie sieht die Parabel f(x) = ${coef(a)}x² aus?`, t(open, w), [t(open, w === 'breiter' ? 'schmaler' : 'breiter'), t(a > 0 ? 'nach unten' : 'nach oben', w), t(a > 0 ? 'nach unten' : 'nach oben', w === 'breiter' ? 'schmaler' : 'breiter')], `a = ${de(a)}: ${a > 0 ? 'positiv' : 'negativ'} heißt ${open}; |a| ${Math.abs(a) < 1 ? '< 1' : '> 1'} heißt ${w}.`);
  },
  (l) => { const a = L(l, r(1, 5), pick([0.5, -2, -3, 4]), pick([0.25, -0.5, 1.5])); const x = pick([1, 2, 3, 4, -2, -3].filter((v) => Number.isInteger(a * v * v * 4))); return num(`Die Parabel f(x) = a·x² geht durch ${P(x, a * x * x)}. Wie groß ist a?`, a, `${de(a * x * x)} = a · ${de(x * x)} ⇒ a = ${de(a)}.`); },
  (l) => { const a = L(l, r(1, 3), pick([2, 3, 0.5]), pick([0.5, 2, 4])); const x = r(2, 8); return num(`f(x) = ${coef(a)}x². Für welches positive x ist f(x) = ${de(a * x * x)}?`, x, `x² = ${de(a * x * x)} : ${de(a)} = ${x * x}, also x = ${x}.`); },
  () => { const a = pick([2, 3, -2, 0.5]); const x = r(1, 4); return mc(`Welcher Punkt liegt auf dem Graphen von f(x) = ${coef(a)}x²?`, P(-x, a * x * x), [P(x, -a * x * x), P(x, a * x), P(x * x, a * x)], `f(${-x}) = ${de(a)} · ${x * x} = ${de(a * x * x)}. Die Parabel ist symmetrisch zur y-Achse.`); },
];

const scheitelform = [
  () => { const d = nz(-6, 6); const e = nz(-6, 6); const a = pick([1, 1, 2, -1, 0.5]); return mc(`Wo liegt der Scheitelpunkt von f(x) = ${scheitel(a, d, e)}?`, `S(${de(d)}|${de(e)})`, [`S(${de(-d)}|${de(e)})`, `S(${de(d)}|${de(-e)})`, `S(${de(e)}|${de(d)})`], `Bei f(x) = a(x − d)² + e liegt der Scheitel bei S(d|e) = S(${de(d)}|${de(e)}).`); },
  (l) => { const a = L(l, 1, pick([2, -1]), pick([0.5, -2])); const d = r(-4, 4); const e = r(-5, 5); const x = r(-3, 5); return num(`f(x) = ${scheitel(a, d, e)}. Berechne f(${de(x)}).`, a * (x - d) ** 2 + e, `${de(a)} · (${de(x - d)})² ${sgnNum(e)} = ${de(a * (x - d) ** 2 + e)}.`); },
  () => {
    const d = r(-5, 5) || 2; const e = r(-5, 5) || -3;
    const dir = (v, pos, neg) => (v > 0 ? `${v} nach ${pos}` : `${-v} nach ${neg}`);
    return mc(`Die Normalparabel wird um ${dir(d, 'rechts', 'links')} und um ${dir(e, 'oben', 'unten')} verschoben. Wie lautet die Gleichung?`, `f(x) = ${scheitel(1, d, e)}`, [`f(x) = ${scheitel(1, -d, e)}`, `f(x) = ${scheitel(1, d, -e)}`, `f(x) = ${scheitel(1, e, d)}`], `Rechts um ${Math.abs(d)} heißt (${xMinus(d)})², oben/unten um ${Math.abs(e)} heißt ${sgnNum(e)}.`);
  },
  () => { const a = pick([1, 2, -1, -0.5]); const d = r(-4, 4); const e = pick([-4, -1, 0, 2, 3]); const n = e === 0 ? 1 : a * e < 0 ? 2 : 0; return mc(`Wie viele Nullstellen hat f(x) = ${scheitel(a, d, e)}?`, String(n), ['0', '1', '2'].filter((x) => x !== String(n)), n === 1 ? 'Der Scheitel liegt auf der x-Achse.' : n === 2 ? 'Die Parabel ist geöffnet zur x-Achse hin und der Scheitel liegt auf der anderen Seite.' : 'Der Scheitel liegt auf der Seite, zu der die Parabel geöffnet ist, sie erreicht die x-Achse nie.'); },
  Object.assign(() => { const d = r(-4, 4); const k = r(1, 5); return num(`f(x) = ${scheitel(1, d, -k * k)}. Wie heißt die größere Nullstelle?`, d + k, `(${xMinus(d)})² = ${k * k} ⇒ ${xMinus(d)} = ±${k}, also x = ${de(d - k)} oder x = ${de(d + k)}.`); }, { min: 1 }),
];

const normalform = [
  () => { const d = nz(-5, 5); const e = nz(-6, 6); return mc(`Welche Normalform gehört zu f(x) = ${scheitel(1, d, e)}?`, `f(x) = ${normal(-2 * d, d * d + e)}`, [`f(x) = ${normal(2 * d, d * d + e)}`, `f(x) = ${normal(-2 * d, e)}`, `f(x) = ${normal(-d, d * d + e)}`], `Ausmultiplizieren: (${xMinus(d)})² = ${normal(-2 * d, d * d)}, dann ${sgnNum(e)}.`); },
  () => { const k = r(-7, 7) || 4; const b = 2 * k; return num(`Quadratische Ergänzung: ${normal(b, 0)} + ? = (${xMinus(-k)})²`, k * k, `(${de(b)} : 2)² = ${k * k}.`); },
  (l) => { const d = r(-5, 5) || -2; const e = r(-8, 8); const b = -2 * d; const c = d * d + e; return num(`f(x) = ${normal(b, c)}. Wie heißt die x-Koordinate des Scheitelpunkts?`, d, `x_S = −p/2 = ${de(-b)} : 2 = ${de(d)}.`); },
  (l) => { const d = r(-5, 5) || 2; const e = r(-8, 8); const b = -2 * d; const c = d * d + e; return num(`f(x) = ${normal(b, c)}. Wie heißt die y-Koordinate des Scheitelpunkts?`, e, `${normal(b, c)} = (${xMinus(d)})² ${sgnNum(c - d * d)}, also y_S = ${de(e)}.`); },
  () => { const d = nz(-5, 5); const e = nz(-6, 6); const b = -2 * d; const c = d * d + e; return mc(`Wo liegt der Scheitelpunkt von f(x) = ${normal(b, c)}?`, `S(${de(d)}|${de(e)})`, [`S(${de(-d)}|${de(e)})`, `S(${de(d)}|${de(c)})`, `S(${de(b)}|${de(c)})`], `Quadratische Ergänzung: f(x) = ${scheitel(1, d, e)}.`); },
  Object.assign(() => { const x1 = r(-6, 3); const x2 = x1 + r(1, 7); return num(`Löse ${normal(-(x1 + x2), x1 * x2)} = 0. Wie heißt die größere Lösung?`, x2, `Mit der p-q-Formel oder durch Zerlegen (x ${sgnNum(-x1)})(x ${sgnNum(-x2)}) = 0: x = ${de(x1)} oder x = ${de(x2)}.`); }, { min: 2 }),
];

const aufstellen = [
  () => { const d = nz(-5, 5); const e = nz(-6, 6); return mc(`Eine verschobene Normalparabel hat den Scheitel S(${de(d)}|${de(e)}). Wie lautet die Gleichung?`, `f(x) = ${scheitel(1, d, e)}`, [`f(x) = ${scheitel(1, -d, e)}`, `f(x) = ${scheitel(1, d, -e)}`, `f(x) = ${scheitel(1, e, d)}`], 'Scheitelpunktform: f(x) = (x − d)² + e mit S(d|e).'); },
  (l) => { const a = L(l, r(1, 4), pick([-2, 3, 0.5]), pick([-0.5, 1.5, -3])); const c = r(-6, 6); const x = pick([2, -2, 4, 1]); const y = a * x * x + c; return num(`f(x) = a·x² ${sgnNum(c)} geht durch ${P(x, y)}. Wie groß ist a?`, a, `${de(y)} = a · ${x * x} ${sgnNum(c)} ⇒ a = ${de(y - c)} : ${x * x} = ${de(a)}.`); },
  (l) => { const a = L(l, r(1, 3), pick([-1, 2, -2]), pick([0.5, -0.5, 3])); const d = r(-3, 3); const e = r(-5, 5); const dx = pick([1, 2, -2]); const x = d + dx; const y = a * dx * dx + e; return num(`Eine Parabel hat den Scheitel S(${de(d)}|${de(e)}) und geht durch ${P(x, y)}. Wie groß ist a?`, a, `${de(y)} = a · (${de(x)} ${sgnNum(-d)})² ${sgnNum(e)} ⇒ a = ${de(y - e)} : ${dx * dx} = ${de(a)}.`); },
  Object.assign(() => { const x1 = r(-5, 2); const x2 = x1 + r(1, 6); return mc(`Eine Normalparabel hat die Nullstellen ${de(x1)} und ${de(x2)}. Wie lautet die Normalform?`, `f(x) = ${normal(-(x1 + x2), x1 * x2)}`, [`f(x) = ${normal(x1 + x2, x1 * x2)}`, `f(x) = ${normal(-(x1 + x2), -x1 * x2)}`, `f(x) = ${normal(x1 * x2, x1 + x2)}`], `f(x) = (x ${sgnNum(-x1)})(x ${sgnNum(-x2)}) ausmultiplizieren.`); }, { min: 1 }),
  () => { const d = nz(-4, 4); const e = r(1, 6) * pick([-1, 1]); const s = Math.random() < 0.5; return mc(`Eine nach ${s ? 'unten' : 'oben'} geöffnete Normalparabel hat den Scheitel S(${de(d)}|${de(e)}). Welche Gleichung passt?`, `f(x) = ${scheitel(s ? -1 : 1, d, e)}`, [`f(x) = ${scheitel(s ? 1 : -1, d, e)}`, `f(x) = ${scheitel(s ? -1 : 1, -d, e)}`, `f(x) = ${scheitel(s ? -1 : 1, d, -e)}`], `${s ? 'Nach unten geöffnet heißt a = −1.' : 'Nach oben geöffnet heißt a = 1.'}`); },
];

/* ================= III Kreise, Prismen und Zylinder ================= */

const kreis = [
  (l) => { const rr = L(l, r(2, 15), r(10, 60), r(1, 99) / 10 + 1); return r1(`Ein Kreis hat den Radius r = ${de(rr)} cm. Wie groß ist der Umfang in cm?`, 2 * PI * rr, `u = 2 · π · r = 2 · π · ${de(rr)} ≈ ${de(2 * PI * rr, 2)} cm.`); },
  (l) => { const d = L(l, r(4, 30), r(10, 80), r(10, 99) / 10 * 2); return r1(`Ein Kreis hat den Durchmesser d = ${de(d)} m. Wie groß ist der Umfang in m?`, PI * d, `u = π · d = π · ${de(d)} ≈ ${de(PI * d, 2)} m.`); },
  (l) => { const rr = L(l, r(2, 12), r(10, 40), r(10, 99) / 10); return r1(`Ein Kreis hat den Radius r = ${de(rr)} cm. Wie groß ist die Fläche in cm²?`, PI * rr * rr, `A = π · r² = π · ${de(rr * rr)} ≈ ${de(PI * rr * rr, 2)} cm².`); },
  Object.assign((l) => { const u = r(20, 200); return r1(`Ein Kreis hat den Umfang ${u} cm. Wie groß ist der Radius in cm?`, u / (2 * PI), `r = u : (2π) = ${u} : (2π) ≈ ${de(u / (2 * PI), 2)} cm.`); }, { min: 1 }),
  Object.assign(() => { const A = r(50, 900); return r1(`Ein Kreis hat die Fläche ${A} cm². Wie groß ist der Radius in cm?`, Math.sqrt(A / PI), `r = √(A : π) = √(${A} : π) ≈ ${de(Math.sqrt(A / PI), 2)} cm.`); }, { min: 2 }),
  () => { const k = pick([2, 3, 4]); return mc(`Der Radius eines Kreises wird ${k === 2 ? 'verdoppelt' : `${k}-mal so groß`}. Wie verändert sich die Fläche?`, `${k * k}-mal so groß`, [`${k}-mal so groß`, `${2 * k}-mal so groß`, 'bleibt gleich'], `A = π · r²: Der Radius geht im Quadrat ein, also ${k}² = ${k * k}.`); },
];

const kreisteile = [
  (l) => { const rr = L(l, r(3, 12), r(5, 25), r(10, 50)); const a = pick([30, 45, 60, 90, 120, 135, 150, 270]); return r1(`Ein Kreisbogen hat den Radius ${rr} cm und den Mittelpunktswinkel ${a}°. Wie lang ist der Bogen in cm?`, a / 360 * 2 * PI * rr, `b = ${a}/360 · 2π · ${rr} ≈ ${de(a / 360 * 2 * PI * rr, 2)} cm.`); },
  (l) => { const rr = L(l, r(3, 12), r(5, 25), r(10, 50)); const a = pick([30, 45, 60, 72, 90, 120, 180, 240]); return r1(`Ein Kreisausschnitt hat den Radius ${rr} cm und den Winkel ${a}°. Wie groß ist seine Fläche in cm²?`, a / 360 * PI * rr * rr, `A = ${a}/360 · π · ${rr}² ≈ ${de(a / 360 * PI * rr * rr, 2)} cm².`); },
  (l) => { const R = r(6, 20); const ri = r(2, R - 2); return r1(`Ein Kreisring hat den Außenradius ${R} cm und den Innenradius ${ri} cm. Wie groß ist die Ringfläche in cm²?`, PI * (R * R - ri * ri), `A = π · (${R}² − ${ri}²) = π · ${R * R - ri * ri} ≈ ${de(PI * (R * R - ri * ri), 2)} cm².`); },
  () => { const a = pick([30, 45, 60, 90, 120, 180]); return mc(`Welcher Anteil der Kreisfläche ist ein Kreisausschnitt mit ${a}°?`, `${360 / a === 2 ? 'die Hälfte' : `1/${360 / a}`}`, ['1/3', '1/4', '1/6', '1/8', '1/12', 'die Hälfte'].filter((s) => s !== `1/${360 / a}`), `${a}° von 360° sind 1/${360 / a}.`); },
  Object.assign(() => { const rr = r(4, 15); const a = pick([45, 60, 90, 120]); const b = a / 360 * 2 * PI * rr; return num(`Ein Kreisbogen ist ${de(b, 2)} cm lang, der Radius ist ${rr} cm. Wie groß ist der Mittelpunktswinkel in Grad?`, a, `α = b : (2π·r) · 360° = ${de(b, 2)} : (2π · ${rr}) · 360° ≈ ${a}°.`, { n: 0, tol: 1 }); }, { min: 2 }),
];

const oberflaechen = [
  (l) => { const rr = L(l, r(2, 8), r(3, 15), r(10, 60) / 10); const h = L(l, r(3, 15), r(5, 30), r(20, 120) / 10); return r1(`Ein Zylinder hat r = ${de(rr)} cm und h = ${de(h)} cm. Wie groß ist die Mantelfläche in cm²?`, 2 * PI * rr * h, `M = 2π · r · h = 2π · ${de(rr)} · ${de(h)} ≈ ${de(2 * PI * rr * h, 2)} cm².`); },
  (l) => { const rr = L(l, r(2, 8), r(3, 15), r(10, 60) / 10); const h = L(l, r(3, 15), r(5, 30), r(20, 120) / 10); const O = 2 * PI * rr * rr + 2 * PI * rr * h; return r1(`Ein Zylinder hat r = ${de(rr)} cm und h = ${de(h)} cm. Wie groß ist die Oberfläche in cm²?`, O, `O = 2πr² + 2πrh ≈ ${de(2 * PI * rr * rr, 2)} + ${de(2 * PI * rr * h, 2)} ≈ ${de(O, 2)} cm².`); },
  (l) => { const a = r(2, 12); const b = r(2, 12); const c = r(2, 12); return num(`Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Wie groß ist die Oberfläche in cm²?`, 2 * (a * b + a * c + b * c), `O = 2 · (${a}·${b} + ${a}·${c} + ${b}·${c}) = ${2 * (a * b + a * c + b * c)} cm².`); },
  (l) => { const [x, y, z] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]); const h = r(4, 20); const G = x * y / 2; const O = 2 * G + (x + y + z) * h; return num(`Ein Prisma hat als Grundfläche ein rechtwinkliges Dreieck mit den Seiten ${x}, ${y} und ${z} cm (rechter Winkel zwischen ${x} und ${y}). Die Höhe ist ${h} cm. Wie groß ist die Oberfläche in cm²?`, O, `O = 2 · G + u · h = 2 · ${de(G)} + ${x + y + z} · ${h} = ${de(O)} cm².`); },
  () => { const a = r(2, 9); return num(`Ein Würfel hat die Kantenlänge ${a} cm. Wie groß ist die Oberfläche in cm²?`, 6 * a * a, `O = 6 · a² = 6 · ${a * a} = ${6 * a * a} cm².`); },
];

const volumen = [
  (l) => { const rr = L(l, r(2, 8), r(3, 15), r(10, 60) / 10); const h = L(l, r(3, 15), r(5, 30), r(20, 120) / 10); return r1(`Ein Zylinder hat r = ${de(rr)} cm und h = ${de(h)} cm. Wie groß ist das Volumen in cm³?`, PI * rr * rr * h, `V = π · r² · h = π · ${de(rr * rr)} · ${de(h)} ≈ ${de(PI * rr * rr * h, 2)} cm³.`); },
  () => { const a = r(2, 15); const b = r(2, 15); const c = r(2, 15); return num(`Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Wie groß ist das Volumen in cm³?`, a * b * c, `V = ${a} · ${b} · ${c} = ${a * b * c} cm³.`); },
  () => { const g = r(2, 12) * 2; const hg = r(2, 10); const h = r(3, 20); return num(`Ein Prisma hat als Grundfläche ein Dreieck mit g = ${g} cm und h_g = ${hg} cm. Die Körperhöhe ist ${h} cm. Wie groß ist das Volumen in cm³?`, g * hg / 2 * h, `G = ${g} · ${hg} : 2 = ${g * hg / 2} cm², V = G · h = ${g * hg / 2 * h} cm³.`); },
  (l) => { const rr = pick([5, 8, 10, 12, 15]); const h = pick([10, 20, 25, 30]); const V = PI * rr * rr * h / 1000; return r1(`Eine zylinderförmige Dose hat r = ${rr} cm und h = ${h} cm. Wie viele Liter passen hinein?`, V, `V = π · ${rr}² · ${h} ≈ ${de(V * 1000, 0)} cm³ = ${de(V, 2)} l (1 l = 1 000 cm³).`); },
  Object.assign(() => { const rr = r(2, 10); const h = r(3, 20); const V = PI * rr * rr * h; return r1(`Ein Zylinder hat das Volumen ${de(V, 1)} cm³ und den Radius ${rr} cm. Wie hoch ist er in cm?`, h, `h = V : (π · r²) = ${de(V, 1)} : (π · ${rr * rr}) ≈ ${h} cm.`); }, { min: 1 }),
  Object.assign(() => { const a = r(2, 10); const b = r(2, 10); const h = r(2, 12); const V = a * b * h; return num(`Ein Quader hat das Volumen ${V} cm³ und die Grundfläche ${a} cm × ${b} cm. Wie hoch ist er in cm?`, h, `h = V : G = ${V} : ${a * b} = ${h} cm.`); }, { min: 1 }),
];

const cavalieri = [
  () => mc('Zwei Körper haben dieselbe Höhe und in jeder Höhe gleich große Querschnittsflächen. Was gilt nach Cavalieri?', 'Sie haben dasselbe Volumen.', ['Sie haben dieselbe Oberfläche.', 'Sie sind deckungsgleich.', 'Der schiefere Körper hat mehr Volumen.'], 'Prinzip von Cavalieri: gleiche Querschnitte in jeder Höhe ⇒ gleiches Volumen.'),
  (l) => { const rr = r(2, 9); const h = r(4, 20); return r1(`Ein schiefer Zylinder hat r = ${rr} cm und die Höhe ${h} cm. Wie groß ist sein Volumen in cm³?`, PI * rr * rr * h, `Nach Cavalieri wie beim geraden Zylinder: V = π · ${rr * rr} · ${h} ≈ ${de(PI * rr * rr * h, 2)} cm³.`); },
  () => { const a = r(2, 10); const h = r(3, 15); return num(`Ein schiefes Prisma hat eine quadratische Grundfläche mit a = ${a} cm und die Höhe ${h} cm. Wie groß ist das Volumen in cm³?`, a * a * h, `V = G · h = ${a * a} · ${h} = ${a * a * h} cm³ – die Schräglage ändert nichts.`); },
  () => { const s = r(8, 20); const h = r(3, s - 2); return mc(`Ein Stapel aus Münzen wird schräg verschoben. Die Höhe bleibt ${h} cm, die Seitenkante ist jetzt ${s} cm lang. Was passiert mit dem Volumen?`, 'Es bleibt gleich.', ['Es wird größer.', 'Es wird kleiner.', 'Es hängt von der Seitenkante ab.'], 'Jede Münze bleibt gleich, die Höhe auch – Cavalieri.'); },
];

/* ================= IV Potenzen ================= */

const negExp = [
  (l) => { const b = L(l, pick([2, 3, 10]), pick([2, 3, 4, 5]), pick([2, 3, 4, 5, 6])); const n = L(l, r(1, 3), r(1, 3), r(2, 4)); const v = b ** n; return mc(`${b}${sup(-n)} = ?`, `1/${v}`, [`−${v}`, `${-b * n < 0 ? '−' : ''}${b * n}`, `${v}`], `${b}${sup(-n)} = 1/${b}${sup(n)} = 1/${v}.`); },
  (l) => { const n = L(l, r(1, 3), r(2, 4), r(3, 6)); return num(`10${sup(-n)} als Dezimalzahl = ?`, 10 ** -n, `10${sup(-n)} = 1/${de(10 ** n)} = ${de(10 ** -n)}.`); },
  (l) => { const q = pick([2, 3, 4, 5]); const n = L(l, 1, 2, r(2, 3)); return num(`(1/${q})${sup(-n)} = ?`, q ** n, `Ein negativer Exponent dreht den Bruch um: ${q}${sup(n)} = ${q ** n}.`); },
  () => { const a = pick([7, 13, 2.5, 100, '−4', 'x']); return mc(`${typeof a === 'number' ? de(a) : a === '−4' ? '(−4)' : a}⁰ = ?`, '1', ['0', `${typeof a === 'number' ? de(a) : a}`, 'nicht definiert'], `Jede Zahl (außer 0) hoch 0 ergibt 1.`); },
  Object.assign(() => { const n = r(1, 3); return num(`2${sup(-n)} als Dezimalzahl = ?`, 2 ** -n, `2${sup(-n)} = 1/${2 ** n} = ${de(2 ** -n)}.`); }, { min: 1 }),
];

const zehner = [
  (l) => { const m = r(11, 99) / 10; const k = L(l, r(3, 6), r(5, 9), r(7, 12)); return num(`${de(m * 10 ** k)} = ${de(m)} · 10^? – wie heißt der Exponent?`, k, `Das Komma wandert ${k} Stellen nach links: ${de(m)} · 10${sup(k)}.`); },
  (l) => { const m = r(11, 99) / 10; const k = L(l, r(2, 4), r(3, 6), r(5, 8)); return num(`${de(m * 10 ** -k, k + 2)} = ${de(m)} · 10^? – wie heißt der Exponent?`, -k, `Das Komma wandert ${k} Stellen nach rechts: ${de(m)} · 10${sup(-k)}.`); },
  (l) => { const m = r(11, 99) / 10; const k = L(l, r(2, 4), r(3, 6), r(4, 7)); return num(`Schreibe ${de(m)} · 10${sup(k)} als Zahl.`, m * 10 ** k, `Komma um ${k} Stellen nach rechts: ${de(m * 10 ** k)}.`); },
  Object.assign((l) => { const m = r(11, 99) / 10; const k = r(1, 4); return num(`Schreibe ${de(m)} · 10${sup(-k)} als Dezimalzahl.`, m * 10 ** -k, `Komma um ${k} Stellen nach links: ${de(m * 10 ** -k, k + 2)}.`); }, { min: 1 }),
  () => { const a = r(11, 99) / 10; const b = r(11, 99) / 10; const k = r(3, 8); const x = `${de(a)} · 10${sup(k)}`; const y = `${de(b)} · 10${sup(k - 1)}`; return mc('Welche Zahl ist größer?', x, [y], `${x} = ${de(a * 10 ** k)} und ${y} = ${de(b * 10 ** (k - 1))}.`); },
  Object.assign(() => { const a = r(2, 9); const b = r(2, 4); const k = r(2, 5); const j = r(2, 5); return mc(`(${a} · 10${sup(k)}) · (${b} · 10${sup(j)}) = ?`, `${de(a * b >= 10 ? a * b / 10 : a * b)} · 10${sup(k + j + (a * b >= 10 ? 1 : 0))}`, [`${de(a * b)} · 10${sup(k * j)}`, `${de(a + b)} · 10${sup(k + j)}`, `${de(a * b >= 10 ? a * b / 10 : a * b)} · 10${sup(k + j + (a * b >= 10 ? 0 : 1))}`], `Zahlen multiplizieren (${a * b}), Exponenten addieren (${k + j}).`); }, { min: 2 }),
];

const gleicheBasis = [
  (l) => { const m = L(l, r(2, 6), r(-3, 6), r(-5, 5)); const n = L(l, r(2, 6), r(2, 7), r(-6, 6)); return num(`a${sup(m)} · a${sup(n)} = a^? – wie heißt der Exponent?`, m + n, `Gleiche Basis: Exponenten addieren, ${m} + (${n}) = ${m + n}.`); },
  (l) => { const m = L(l, r(5, 9), r(2, 9), r(-4, 9)); const n = L(l, r(1, 4), r(-3, 6), r(-6, 6)); return num(`x${sup(m)} : x${sup(n)} = x^? – wie heißt der Exponent?`, m - n, `Gleiche Basis beim Teilen: Exponenten subtrahieren, ${m} − (${n}) = ${m - n}.`); },
  () => { const b = pick([2, 3]); const m = r(1, 4); const n = r(1, 3); return num(`${b}${sup(m)} · ${b}${sup(n)} = ?`, b ** (m + n), `${b}${sup(m + n)} = ${b ** (m + n)}.`); },
  () => { const m = r(2, 5); const n = r(2, 5); return mc(`a${sup(m)} · a${sup(n)} = ?`, `a${sup(m + n)}`, [`a${sup(m * n)}`, `2a${sup(m + n)}`, `a${sup(Math.abs(m - n))}`], 'Gleiche Basis: Exponenten addieren.'); },
  Object.assign(() => { const b = pick([2, 3, 10]); const m = r(2, 6); const n = m + r(1, 3); return mc(`${b}${sup(m)} : ${b}${sup(n)} = ?`, `1/${b ** (n - m)}`, [`${b ** (n - m)}`, `−${b ** (n - m)}`, `1/${b ** (n + m)}`], `${b}${sup(m - n)} = 1/${b}${sup(n - m)} = 1/${b ** (n - m)}.`); }, { min: 1 }),
];

const gleicheExp = [
  () => { const [a, b] = pick([[2, 5], [4, 25], [5, 2], [20, 5], [25, 4], [8, 125]]); const n = r(2, 3); return num(`${a}${sup(n)} · ${b}${sup(n)} = ?`, (a * b) ** n, `Gleicher Exponent: (${a} · ${b})${sup(n)} = ${a * b}${sup(n)} = ${de((a * b) ** n)}.`); },
  () => { const [a, b] = pick([[6, 3], [8, 4], [10, 5], [12, 4], [15, 5], [20, 10]]); const n = r(2, 4); return num(`${a}${sup(n)} : ${b}${sup(n)} = ?`, (a / b) ** n, `(${a} : ${b})${sup(n)} = ${a / b}${sup(n)} = ${(a / b) ** n}.`); },
  () => { const k = r(2, 5); const n = r(2, 3); return mc(`(${k}a)${sup(n)} = ?`, `${k ** n}a${sup(n)}`, [`${k}a${sup(n)}`, `${k * n}a${sup(n)}`, `${k ** n}a`], `Jeder Faktor wird potenziert: ${k}${sup(n)} · a${sup(n)} = ${k ** n}a${sup(n)}.`); },
  Object.assign(() => { const n = r(3, 9); return num(`0,5${sup(n)} · 2${sup(n)} = ?`, 1, `(0,5 · 2)${sup(n)} = 1${sup(n)} = 1.`); }, { min: 1 }),
  Object.assign(() => { const p = r(2, 4); const q = r(2, 5); const n = r(2, 4); return mc(`(x/${q})${sup(n)} = ?`, `x${sup(n)}/${q ** n}`, [`x${sup(n)}/${q}`, `x/${q ** n}`, `${n}x/${q}`], `Zähler und Nenner werden potenziert.`); }, { min: 1 }),
];

const potenzieren = [
  (l) => { const m = L(l, r(2, 5), r(-3, 5) || 2, r(-4, 4) || -2); const n = L(l, r(2, 4), r(2, 4), r(-3, 3) || 3); return num(`(a${sup(m)})${sup(n)} = a^? – wie heißt der Exponent?`, m * n, `Potenz einer Potenz: Exponenten multiplizieren, ${m} · ${n} = ${m * n}.`); },
  () => { const [b, m, n] = pick([[2, 2, 3], [2, 3, 2], [3, 2, 2], [10, 2, 3], [2, 2, 4], [5, 2, 2]]); return num(`(${b}${sup(m)})${sup(n)} = ?`, b ** (m * n), `${b}${sup(m * n)} = ${de(b ** (m * n))}.`); },
  () => { const k = r(2, 3); const m = r(2, 4); const n = r(2, 3); return mc(`(${k}a${sup(m)})${sup(n)} = ?`, `${k ** n}a${sup(m * n)}`, [`${k}a${sup(m * n)}`, `${k ** n}a${sup(m + n)}`, `${k * n}a${sup(m * n)}`], `${k}${sup(n)} = ${k ** n} und a${sup(m)}${sup(n)} = a${sup(m * n)}.`); },
  Object.assign(() => { const m = r(2, 4); const n = r(2, 4); return mc(`(x${sup(-m)})${sup(n)} = ?`, `1/x${sup(m * n)}`, [`x${sup(m * n)}`, `1/x${sup(m + n)}`, `−x${sup(m * n)}`], `x${sup(-m * n)} = 1/x${sup(m * n)}.`); }, { min: 1 }),
  Object.assign(() => { const n = r(2, 5); return mc(`Welcher Term ist gleich (−a)${sup(2 * n)}?`, `a${sup(2 * n)}`, [`−a${sup(2 * n)}`, `(−a)${sup(n)}`, `2a${sup(n)}`], 'Gerader Exponent: das Minus verschwindet.'); }, { min: 2 }),
];

const ratExp = [
  () => { const b = r(2, 15); return num(`${b * b}^(1/2) = ?`, b, `x^(1/2) = √x, und √${b * b} = ${b}.`); },
  () => { const b = r(2, 6); return num(`${b ** 3}^(1/3) = ?`, b, `x^(1/3) = ∛x, und ${b}³ = ${b ** 3}.`); },
  (l) => { const [base, p, q, res] = pick([[8, 2, 3, 4], [27, 2, 3, 9], [16, 3, 4, 8], [4, 3, 2, 8], [9, 3, 2, 27], [32, 2, 5, 4], [25, 3, 2, 125], [64, 2, 3, 16]]); return num(`${base}^(${p}/${q}) = ?`, res, `Erst die ${q}. Wurzel, dann hoch ${p}: (${q === 2 ? '√' : `${q}. Wurzel von `}${base})${sup(p)} = ${res}.`); },
  () => mc('√x lässt sich schreiben als …', 'x^(1/2)', ['x^2', 'x^(−2)', '2x'], 'Die Quadratwurzel ist die Potenz mit Exponent 1/2.'),
  Object.assign(() => { const b = pick([4, 9, 16, 25, 36]); return mc(`${b}^(−1/2) = ?`, `1/${Math.sqrt(b)}`, [`−${Math.sqrt(b)}`, `${Math.sqrt(b)}`, `−1/${Math.sqrt(b)}`], `Minus im Exponenten heißt Kehrwert: 1/√${b} = 1/${Math.sqrt(b)}.`); }, { min: 1 }),
  Object.assign(() => { const q = pick([3, 5, 7]); const m = r(1, q - 1); let n = r(1, q - 1); if (m + n === q) n = n === 1 ? 2 : n - 1; const f = (a, b) => (b === 1 ? `a^${a}` : `a^(${a}/${b})`); return mc(`a^(${m}/${q}) · a^(${n}/${q}) = ?`, f(m + n, q), [f(m * n, q * q), f(m + n, 2 * q), f(m * n, q)], `Gleiche Basis: Exponenten addieren, ${m}/${q} + ${n}/${q} = ${m + n}/${q}.`); }, { min: 2 }),
];

/* ================= V Pythagoras und Körper ================= */

const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [20, 21, 29]];
const pythagoras = [
  (l) => { if (l === 0) { const [a, b, c] = pick(TRIPLES); return num(`Ein rechtwinkliges Dreieck hat die Katheten ${a} cm und ${b} cm. Wie lang ist die Hypotenuse in cm?`, c, `c = √(${a}² + ${b}²) = √${a * a + b * b} = ${c} cm.`); } const a = r(2, 20); const b = r(2, 20); return r1(`Ein rechtwinkliges Dreieck hat die Katheten ${a} cm und ${b} cm. Wie lang ist die Hypotenuse in cm?`, Math.sqrt(a * a + b * b), `c = √(${a * a} + ${b * b}) = √${a * a + b * b} ≈ ${de(Math.sqrt(a * a + b * b), 2)} cm.`); },
  (l) => { if (l === 0) { const [a, b, c] = pick(TRIPLES); return num(`Die Hypotenuse ist ${c} cm, eine Kathete ${a} cm. Wie lang ist die andere Kathete in cm?`, b, `b = √(${c}² − ${a}²) = √${c * c - a * a} = ${b} cm.`); } const c = r(8, 30); const a = r(2, c - 1); return r1(`Die Hypotenuse ist ${c} cm, eine Kathete ${a} cm. Wie lang ist die andere Kathete in cm?`, Math.sqrt(c * c - a * a), `b = √(${c * c} − ${a * a}) = √${c * c - a * a} ≈ ${de(Math.sqrt(c * c - a * a), 2)} cm.`); },
  () => { const [a, b, c] = pick(TRIPLES); const bad = [a, b + 1, c]; return mc('Welches Dreieck ist rechtwinklig?', `${a} cm, ${b} cm, ${c} cm`, [`${bad[0]} cm, ${bad[1]} cm, ${bad[2]} cm`, `${a + 1} cm, ${b} cm, ${c} cm`, `${a} cm, ${b} cm, ${c + 1} cm`], `${a}² + ${b}² = ${a * a + b * b} = ${c}².`); },
  () => mc('Im rechtwinkligen Dreieck mit dem rechten Winkel bei C gilt …', 'a² + b² = c²', ['a + b = c', 'a² − b² = c²', 'c² + a² = b²'], 'Die Hypotenuse c liegt gegenüber dem rechten Winkel.'),
  Object.assign(() => { const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]).map((v) => v * pick([0.5, 1])); return num(`Eine ${de(c)} m lange Leiter steht ${de(a)} m von der Wand entfernt. In welcher Höhe in m lehnt sie an der Wand?`, b, `h = √(${de(c)}² − ${de(a)}²) = √${de(c * c - a * a)} = ${de(b)} m.`); }, { min: 1 }),
];

const pythFiguren = [
  (l) => { const a = L(l, r(2, 15), r(3, 30), r(10, 99) / 10); const b = L(l, r(2, 15), r(3, 30), r(10, 99) / 10); return r1(`Ein Rechteck ist ${de(a)} cm lang und ${de(b)} cm breit. Wie lang ist die Diagonale in cm?`, Math.sqrt(a * a + b * b), `d = √(${de(a * a)} + ${de(b * b)}) ≈ ${de(Math.sqrt(a * a + b * b), 2)} cm.`); },
  () => { const a = r(2, 20); return r1(`Ein gleichseitiges Dreieck hat die Seitenlänge ${a} cm. Wie hoch ist es in cm?`, a / 2 * Math.sqrt(3), `h = √(${a}² − ${de(a / 2)}²) = ${de(a / 2)} · √3 ≈ ${de(a / 2 * Math.sqrt(3), 2)} cm.`); },
  (l) => { const a = r(2, 12); const b = r(2, 12); const c = r(2, 12); return r1(`Ein Quader ist ${a} cm × ${b} cm × ${c} cm groß. Wie lang ist die Raumdiagonale in cm?`, Math.sqrt(a * a + b * b + c * c), `d = √(${a}² + ${b}² + ${c}²) = √${a * a + b * b + c * c} ≈ ${de(Math.sqrt(a * a + b * b + c * c), 2)} cm.`); },
  () => { const [dx, dy, d] = pick(TRIPLES); const x1 = r(-5, 5); const y1 = r(-5, 5); const sx = pick([1, -1]); const sy = pick([1, -1]); return num(`Wie weit sind A(${de(x1)}|${de(y1)}) und B(${de(x1 + sx * dx)}|${de(y1 + sy * dy)}) voneinander entfernt?`, d, `d = √(${dx}² + ${dy}²) = √${dx * dx + dy * dy} = ${d}.`); },
  () => { const a = r(2, 15); return r1(`Ein Quadrat hat die Seitenlänge ${a} cm. Wie lang ist die Diagonale in cm?`, a * Math.SQRT2, `d = a · √2 = ${a} · √2 ≈ ${de(a * Math.SQRT2, 2)} cm.`); },
];

const pyramiden = [
  () => { const a = r(2, 12); const h = r(1, 8) * 3; return num(`Eine quadratische Pyramide hat a = ${a} cm und h = ${h} cm. Wie groß ist das Volumen in cm³?`, a * a * h / 3, `V = 1/3 · a² · h = 1/3 · ${a * a} · ${h} = ${de(a * a * h / 3)} cm³.`); },
  (l) => { const a = r(1, 8) * 2; const h = r(2, 15); return r1(`Eine quadratische Pyramide hat a = ${a} cm und h = ${h} cm. Wie hoch ist eine Seitenfläche (h_a) in cm?`, Math.sqrt(h * h + (a / 2) ** 2), `h_a = √(h² + (a/2)²) = √(${h * h} + ${(a / 2) ** 2}) ≈ ${de(Math.sqrt(h * h + (a / 2) ** 2), 2)} cm.`); },
  (l) => { const a = r(2, 12); const ha = r(a, 20); return num(`Eine quadratische Pyramide hat a = ${a} cm und die Seitenflächenhöhe h_a = ${ha} cm. Wie groß ist die Oberfläche in cm²?`, a * a + 2 * a * ha, `O = a² + 4 · (a · h_a : 2) = ${a * a} + ${2 * a * ha} = ${a * a + 2 * a * ha} cm².`); },
  () => mc('Eine Pyramide und ein Prisma haben dieselbe Grundfläche und Höhe. Wie verhalten sich die Volumen?', 'Die Pyramide hat ein Drittel des Volumens.', ['Beide sind gleich groß.', 'Die Pyramide hat die Hälfte.', 'Die Pyramide hat zwei Drittel.'], 'V_Pyramide = 1/3 · G · h.'),
  Object.assign(() => { const a = r(2, 10); const h = r(1, 6) * 3; const V = a * a * h / 3; return num(`Eine quadratische Pyramide hat das Volumen ${de(V)} cm³ und a = ${a} cm. Wie hoch ist sie in cm?`, h, `h = 3V : a² = ${de(3 * V)} : ${a * a} = ${h} cm.`); }, { min: 1 }),
];

const kegel = [
  (l) => { const rr = r(2, 12); const h = r(3, 20); return r1(`Ein Kegel hat r = ${rr} cm und h = ${h} cm. Wie groß ist das Volumen in cm³?`, PI * rr * rr * h / 3, `V = 1/3 · π · r² · h = 1/3 · π · ${rr * rr} · ${h} ≈ ${de(PI * rr * rr * h / 3, 2)} cm³.`); },
  (l) => { if (l === 0) { const [a, b, c] = pick(TRIPLES); return num(`Ein Kegel hat r = ${a} cm und h = ${b} cm. Wie lang ist die Mantellinie s in cm?`, c, `s = √(r² + h²) = √${a * a + b * b} = ${c} cm.`); } const rr = r(2, 12); const h = r(3, 20); return r1(`Ein Kegel hat r = ${rr} cm und h = ${h} cm. Wie lang ist die Mantellinie s in cm?`, Math.sqrt(rr * rr + h * h), `s = √(${rr * rr} + ${h * h}) ≈ ${de(Math.sqrt(rr * rr + h * h), 2)} cm.`); },
  () => { const [a, b, c] = pick(TRIPLES); return r1(`Ein Kegel hat r = ${a} cm und die Mantellinie s = ${c} cm. Wie groß ist die Mantelfläche in cm²?`, PI * a * c, `M = π · r · s = π · ${a} · ${c} ≈ ${de(PI * a * c, 2)} cm².`); },
  Object.assign(() => { const [a, b, c] = pick(TRIPLES); return r1(`Ein Kegel hat r = ${a} cm und s = ${c} cm. Wie groß ist die Oberfläche in cm²?`, PI * a * a + PI * a * c, `O = πr² + πrs = π · ${a * a} + π · ${a * c} ≈ ${de(PI * a * (a + c), 2)} cm².`); }, { min: 1 }),
  () => mc('Ein Kegel und ein Zylinder haben denselben Radius und dieselbe Höhe. Welche Aussage stimmt?', 'Der Kegel hat ein Drittel des Volumens.', ['Beide haben dasselbe Volumen.', 'Der Kegel hat die Hälfte des Volumens.', 'Der Zylinder hat ein Drittel des Volumens.'], 'V_Kegel = 1/3 · π · r² · h.'),
];

const kugeln = [
  (l) => { const rr = L(l, r(1, 10), r(2, 20), r(10, 99) / 10); return r1(`Eine Kugel hat den Radius ${de(rr)} cm. Wie groß ist das Volumen in cm³?`, 4 / 3 * PI * rr ** 3, `V = 4/3 · π · r³ = 4/3 · π · ${de(rr ** 3, 3)} ≈ ${de(4 / 3 * PI * rr ** 3, 2)} cm³.`); },
  (l) => { const rr = L(l, r(1, 10), r(2, 20), r(10, 99) / 10); return r1(`Eine Kugel hat den Radius ${de(rr)} cm. Wie groß ist die Oberfläche in cm²?`, 4 * PI * rr * rr, `O = 4 · π · r² = 4 · π · ${de(rr * rr)} ≈ ${de(4 * PI * rr * rr, 2)} cm².`); },
  () => { const d = pick([20, 22, 24, 30]); const V = 4 / 3 * PI * (d / 2) ** 3 / 1000; return r1(`Ein Ball hat den Durchmesser ${d} cm. Wie viele Liter Luft passen hinein?`, V, `r = ${d / 2} cm, V = 4/3 · π · ${(d / 2) ** 3} ≈ ${de(V * 1000, 0)} cm³ ≈ ${de(V, 2)} l.`); },
  Object.assign(() => { const rr = r(2, 15); const O = 4 * PI * rr * rr; return r1(`Eine Kugel hat die Oberfläche ${de(O, 1)} cm². Wie groß ist der Radius in cm?`, rr, `r = √(O : 4π) = √(${de(O, 1)} : 4π) ≈ ${rr} cm.`); }, { min: 2 }),
  () => { const k = pick([2, 3]); return mc(`Der Radius einer Kugel wird ${k === 2 ? 'verdoppelt' : 'verdreifacht'}. Wie verändert sich das Volumen?`, `${k ** 3}-mal so groß`, [`${k}-mal so groß`, `${k * k}-mal so groß`, `${2 * k}-mal so groß`], `V = 4/3 · π · r³: ${k}³ = ${k ** 3}.`); },
];

/* ================= VI Daten und Wahrscheinlichkeit ================= */

const statistik = [
  (l) => { const n = L(l, 4, 5, 6); const mean = r(8, 20); const xs = Array.from({ length: n - 1 }, () => mean + r(-5, 5));
    if (mean < 8) return statistik[0](l); xs.push(mean * n - xs.reduce((a, b) => a + b, 0)); return num(`Berechne den Mittelwert von ${shuffle(xs).join('; ')}.`, mean, `Summe ${mean * n} : ${n} = ${mean}.`); },
  () => { const xs = Array.from({ length: pick([5, 7]) }, () => r(1, 30)); const s = [...xs].sort((a, b) => a - b); return num(`Wie heißt der Median von ${xs.join('; ')}?`, s[(s.length - 1) / 2], `Sortiert: ${s.join('; ')}. Der mittlere Wert ist ${s[(s.length - 1) / 2]}.`); },
  () => { const xs = Array.from({ length: 6 }, () => r(1, 40)); return num(`Wie groß ist die Spannweite von ${xs.join('; ')}?`, Math.max(...xs) - Math.min(...xs), `Größter minus kleinster Wert: ${Math.max(...xs)} − ${Math.min(...xs)}.`); },
  () => { const tot = pick([20, 25, 40, 50, 200, 400]); const p = pick([10, 15, 20, 25, 30, 40, 45, 60, 75]); return num(`Von ${tot} Befragten antworten ${tot * p / 100} mit „Ja“. Wie viel Prozent sind das?`, p, `${tot * p / 100} : ${tot} = ${de(p / 100)} = ${p} %.`); },
  Object.assign(() => { const xs = Array.from({ length: 4 }, () => r(1, 30)); xs.push(r(150, 300)); const s = [...xs].sort((a, b) => a - b); return mc(`Bei den Werten ${shuffle(xs).join('; ')} gibt es einen Ausreißer. Welcher Kennwert beschreibt die Mitte besser?`, 'der Median', ['der Mittelwert', 'die Spannweite', 'der größte Wert'], `Der Median (${s[2]}) wird vom Ausreißer kaum beeinflusst, der Mittelwert schon.`); }, { min: 1 }),
  () => mc('Ein Diagramm zeigt die y-Achse erst ab 90 statt ab 0. Was bewirkt das?', 'Unterschiede wirken größer, als sie sind.', ['Unterschiede wirken kleiner.', 'Es ändert nichts am Eindruck.', 'Die Werte werden falsch berechnet.'], 'Eine abgeschnittene Achse vergrößert kleine Unterschiede optisch.'),
];

function vierfeld() {
  // Zufällige Vierfeldertafel mit runden Zahlen
  const N = pick([100, 200, 400, 500, 1000]);
  const a = r(2, 8) * N / 20; const b = r(2, 8) * N / 20; const c = r(2, 8) * N / 20; const d = N - a - b - c;
  if (d <= 0) return vierfeld();
  return { N, a, b, c, d }; // a: A∩B, b: A∩nichtB, c: nichtA∩B, d: nichtA∩nichtB
}
const THEMEN = [
  { nom: 'Jugendliche', dat: 'Jugendlichen', aV: 'spielen', aO: 'ein Instrument', b: 'machen Vereinssport', nb: 'machen keinen Vereinssport' },
  { nom: 'Familien', dat: 'Familien', aV: 'haben', aO: 'ein Haustier', b: 'wohnen in der Stadt', nb: 'wohnen nicht in der Stadt' },
  { nom: 'Befragte', dat: 'Befragten', aV: 'trinken', aO: 'morgens Kaffee', b: 'sind über 40 Jahre alt', nb: 'sind höchstens 40 Jahre alt' },
  { nom: 'Schülerinnen und Schüler', dat: 'Schülerinnen und Schülern', aV: 'lesen', aO: 'gern', b: 'spielen Videospiele', nb: 'spielen keine Videospiele' },
];
const vierfelder = [
  () => { const { N, a, b } = vierfeld(); const t = pick(THEMEN); return num(`Von ${N} ${t.dat} ${t.aV} ${a + b} ${t.aO}. ${a} davon ${t.b}. Wie viele ${t.aV} ${t.aO} und ${t.nb}?`, b, `${a + b} − ${a} = ${b}.`); },
  () => { const { N, a, b, c, d } = vierfeld(); return num(`In einer Vierfeldertafel ist A ∩ B = ${a}, A ∩ B̄ = ${b}, Ā ∩ B = ${c}. Insgesamt sind es ${N}. Wie groß ist Ā ∩ B̄?`, d, `${N} − ${a} − ${b} − ${c} = ${d}.`); },
  () => { const { a, c } = vierfeld(); return num(`In einer Vierfeldertafel ist A ∩ B = ${a} und Ā ∩ B = ${c}. Wie viele gehören insgesamt zu B?`, a + c, `${a} + ${c} = ${a + c}.`); },
  () => { const { N, a, b } = vierfeld(); return num(`Von ${N} Personen gehören ${a + b} zu A. Wie groß ist P(A) als Dezimalzahl?`, (a + b) / N, `${a + b} : ${N} = ${de((a + b) / N)}.`); },
  Object.assign(() => { const pa = pick([0.3, 0.4, 0.5, 0.6]); const pb = pick([0.2, 0.25, 0.5]); const pab = round(pa * pb / 2 + 0.05, 4); return num(`P(A) = ${de(pa)}, P(B) = ${de(pb)}, P(A ∩ B) = ${de(pab)}. Wie groß ist P(A ∪ B)?`, pa + pb - pab, `P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ${de(pa + pb - pab)}.`); }, { min: 2 }),
];

const bedingt = [
  () => { const B = pick([20, 40, 80]); const AB = pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75]) * B; const t = pick(THEMEN); return num(`${B} ${t.nom} ${t.b}. Davon ${t.aV} ${AB} ${t.aO}. Wie groß ist die Wahrscheinlichkeit in Prozent, dass jemand aus dieser Gruppe ${t.aO} ${t.aV.replace(/en$/, 't').replace('habt', 'hat').replace('lest', 'liest')}?`, AB / B * 100, `P_B(A) = ${AB} : ${B} = ${de(AB / B)} = ${de(AB / B * 100)} %.`); },
  (l) => { const pa = pick([0.2, 0.3, 0.4, 0.5, 0.6]); const pba = pick([0.1, 0.2, 0.3, 0.5, 0.8]); return num(`P(A) = ${de(pa)} und P_A(B) = ${de(pba)}. Wie groß ist P(A ∩ B)?`, pa * pba, `Pfadregel: ${de(pa)} · ${de(pba)} = ${de(pa * pba)}.`); },
  (l) => { const pa = pick([0.2, 0.4, 0.5, 0.25]); const pab = pa * pick([0.2, 0.4, 0.5, 0.6]); return num(`P(A) = ${de(pa)} und P(A ∩ B) = ${de(pab)}. Wie groß ist P_A(B)?`, pab / pa, `P_A(B) = P(A ∩ B) : P(A) = ${de(pab)} : ${de(pa)} = ${de(pab / pa)}.`); },
  () => mc('Was bedeutet P_B(A)?', 'Wahrscheinlichkeit für A, wenn B schon eingetreten ist', ['Wahrscheinlichkeit für B, wenn A eingetreten ist', 'Wahrscheinlichkeit, dass A und B eintreten', 'Wahrscheinlichkeit, dass A oder B eintritt'], 'Die Bedingung steht unten: „unter der Bedingung B“.'),
  Object.assign(() => { const pa = pick([0.3, 0.4, 0.5]); const pba = pick([0.2, 0.5, 0.8]); const pbna = pick([0.1, 0.3, 0.6]); return num(`P(A) = ${de(pa)}, P_A(B) = ${de(pba)}, P_Ā(B) = ${de(pbna)}. Wie groß ist P(B)?`, pa * pba + (1 - pa) * pbna, `${de(pa)} · ${de(pba)} + ${de(1 - pa)} · ${de(pbna)} = ${de(pa * pba + (1 - pa) * pbna)}.`); }, { min: 1 }),
];

const unabh = [
  () => { const pa = pick([0.2, 0.3, 0.4, 0.5]); const pb = pick([0.2, 0.5, 0.6]); return num(`A und B sind unabhängig. P(A) = ${de(pa)}, P(B) = ${de(pb)}. Wie groß ist P(A ∩ B)?`, pa * pb, `Unabhängig: P(A ∩ B) = P(A) · P(B) = ${de(pa * pb)}.`); },
  () => { const pa = pick([0.2, 0.4, 0.5]); const pb = pick([0.3, 0.5, 0.6]); const yes = Math.random() < 0.5; const pab = yes ? pa * pb : pa * pb + 0.05; return mc(`P(A) = ${de(pa)}, P(B) = ${de(pb)}, P(A ∩ B) = ${de(pab)}. Sind A und B unabhängig?`, yes ? 'Ja' : 'Nein', [yes ? 'Nein' : 'Ja'], `P(A) · P(B) = ${de(pa * pb)}${yes ? ' = ' : ' ≠ '}P(A ∩ B).`); },
  () => mc('Wann sind A und B stochastisch unabhängig?', 'wenn P_B(A) = P(A) ist', ['wenn P(A) = P(B) ist', 'wenn A und B nie zusammen eintreten', 'wenn P(A ∩ B) = 0 ist'], 'Das Eintreten von B ändert dann nichts an der Wahrscheinlichkeit von A.'),
  (l) => { const pa = pick([0.3, 0.4, 0.6]); return num(`A und B sind unabhängig, P(A) = ${de(pa)}. Wie groß ist P_B(A)?`, pa, 'Bei Unabhängigkeit ist P_B(A) = P(A).'); },
  Object.assign(() => { const p = pick([0.5, 1 / 6]); const n = p === 0.5 ? r(2, 4) : 2; return num(`Eine Münze bzw. ein Würfel wird ${n}-mal geworfen. Wie groß ist die Wahrscheinlichkeit, ${p === 0.5 ? `${n}-mal Kopf` : 'zweimal eine Sechs'} zu werfen? (als Dezimalzahl, auf drei Nachkommastellen)`, p ** n, `Die Würfe sind unabhängig: ${p === 0.5 ? '0,5' : '1/6'}^${n} ≈ ${de(p ** n, 4)}.`, { n: 3, tol: 0.0015 }); }, { min: 1 }),
];

export const PATTERNS9 = {
  m9_wurzeln: wurzeln, m9_naeherung: naeherung, m9_irrational: irrational, m9_wurzelgesetze: wurzelgesetze,
  m9_linear: linFkt, m9_ax2: ax2, m9_scheitel: scheitelform, m9_normal: normalform, m9_aufstellen: aufstellen,
  m9_kreis: kreis, m9_kreisteile: kreisteile, m9_oberflaeche: oberflaechen, m9_volumen: volumen, m9_cavalieri: cavalieri,
  m9_negexp: negExp, m9_zehner: zehner, m9_basis: gleicheBasis, m9_exp: gleicheExp, m9_potenz: potenzieren, m9_ratexp: ratExp,
  m9_pythagoras: pythagoras, m9_pythfig: pythFiguren, m9_pyramide: pyramiden, m9_kegel: kegel, m9_kugel: kugeln,
  m9_statistik: statistik, m9_vierfeld: vierfelder, m9_bedingt: bedingt, m9_unabh: unabh,
};

// Hilfsfunktionen auch für andere Klassen
export const util = { r, pick, shuffle, L, round, de, num, mc, sup, nz, sgnNum, coef, linear, P, r1 };
