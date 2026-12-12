// Aufgabengeneratoren für Mathe. Jede Funktion erzeugt eine Aufgabe:
// { type: 'num' | 'mc', prompt, answer (String), options? (Strings), explain }
// level: 0 = Basis, 1 = Training, 2 = Extra; i = laufende Nummer in der Lektion.

const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const isPrime = (n) => {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
};

const num = (prompt, ans, explain) => ({ type: 'num', prompt, answer: String(ans), explain });
function mc(prompt, correct, wrongs, explain) {
  const f = (x) => (typeof x === 'number' ? fmt(x) : x);
  const c = f(correct);
  const opts = [c];
  for (const w of wrongs) {
    const s = f(w);
    if (!opts.includes(s) && opts.length < 4) opts.push(s);
  }
  return { type: 'mc', prompt, answer: c, options: shuffle(opts), explain };
}

function wdh(l, i) {
  if (i % 3 === 0) {
    const a = r(3, 9);
    const b = l === 0 ? r(3, 9) : l === 1 ? r(3, 9) * 10 : r(12, 19);
    return num(`${a} · ${b} = ?`, a * b, `${a} · ${b} = ${fmt(a * b)}.`);
  }
  if (i % 3 === 1) {
    const d = r(3, 9);
    const c = r(3, 9) * (l === 2 ? 10 : 1);
    return num(`${fmt(d * c)} : ${d} = ?`, c, `Denn ${d} · ${c} = ${fmt(d * c)}.`);
  }
  const m = l === 0 ? 1 : 10;
  const x = r(200, 800) * m;
  const y = r(100, 199) * m;
  if (i % 2) return num(`${fmt(x)} − ${fmt(y)} = ?`, x - y, `${fmt(x)} − ${fmt(y)} = ${fmt(x - y)}.`);
  return num(`${fmt(x)} + ${fmt(y)} = ?`, x + y, `${fmt(x)} + ${fmt(y)} = ${fmt(x + y)}.`);
}

function place(max, l, i) {
  const places = max === 10000 ? 4 : max === 100000 ? 5 : 6;
  const labels = ['E', 'Z', 'H', 'T', 'ZT', 'HT'];
  if (i % 3 === 0) {
    let n = 0;
    const parts = [];
    for (let p = places - 1; p >= 0; p--) {
      const dg = p === places - 1 ? r(1, 9) : l === 2 && Math.random() < 0.35 ? 0 : r(1, 9);
      n = n * 10 + dg;
      if (dg) parts.push(`${dg} ${labels[p]}`);
    }
    return num(`Schreibe als Zahl: ${parts.join('  ')}`, n,
      `Jede Stelle bekommt ihre Ziffer${l === 2 ? ', leere Stellen eine 0' : ''}: ${fmt(n)}.`);
  }
  if (i % 3 === 1) {
    const k = l === 0 ? r(max / 10, max - 2) : r(1, max / 1000 - 1) * (l === 1 ? 1000 : 100);
    if (i % 2) return num(`Wie heißt der Vorgänger von ${fmt(k)}?`, k - 1, `Der Vorgänger ist um 1 kleiner: ${fmt(k - 1)}.`);
    return num(`Wie heißt der Nachfolger von ${fmt(k - 1)}?`, k, `Der Nachfolger ist um 1 größer: ${fmt(k)}.`);
  }
  const a = r(max / 10, max - max / 10);
  const step = Math.pow(10, places - (l === 0 ? 2 : l === 1 ? 3 : 4)) * r(1, 9);
  const big = Math.max(a, a + step);
  const small = Math.min(a, a + step);
  return mc('Welche Zahl ist größer?', big, [small], `Vergleiche von links Stelle für Stelle: ${fmt(big)} > ${fmt(small)}.`);
}

function strahl(max, l, i) {
  const step = max === 10000 ? [1000, 100, 10][l] : [100000, 10000, 1000][l];
  if (i % 2 === 0) {
    const A = r(1, max / step - 2) * step;
    const B = A + step;
    const mid = A + step / 2;
    return num(`Welche Zahl liegt genau in der Mitte zwischen ${fmt(A)} und ${fmt(B)}?`, mid,
      `Der halbe Abstand ist ${fmt(step / 2)}. ${fmt(A)} + ${fmt(step / 2)} = ${fmt(mid)}.`);
  }
  const U = max === 10000 ? [1000, 1000, 10000][l] : [10000, 100000, 100000][l];
  const target = max / U > 2 ? r(2, max / U - 1) * U : U;
  const n = target - r(1, 9) * (U / 10) - (l > 0 ? r(1, 9) * (U / 100) : 0);
  return num(`${fmt(n)} + ? = ${fmt(target)}`, target - n,
    `Am Rechenstrich in Sprüngen ergänzen: von ${fmt(n)} bis ${fmt(target)} sind es ${fmt(target - n)}.`);
}

function addSub100k(l, i) {
  if (i === 2 || i === 5) {
    const n = r(1000, 99999);
    const ds = String(n).split('');
    const s = ds.reduce((a, d) => a + Number(d), 0);
    return num(`Wie groß ist die Quersumme von ${fmt(n)}?`, s, `${ds.join(' + ')} = ${s}.`);
  }
  let a;
  let b;
  if (l === 0) { a = r(30, 70) * 1000; b = r(1, 29) * 1000; }
  else if (l === 1) { a = r(300, 700) * 100; b = r(10, 290) * 100; }
  else { a = r(30000, 70000); b = r(1000, 29000); }
  if (i % 2) return num(`${fmt(a)} − ${fmt(b)} = ?`, a - b, `${fmt(a)} − ${fmt(b)} = ${fmt(a - b)}.`);
  return num(`${fmt(a)} + ${fmt(b)} = ?`, a + b, `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}.`);
}

const ROUND_NAMES = { 10: 'Zehner', 100: 'Hunderter', 1000: 'Tausender', 10000: 'Zehntausender', 100000: 'Hunderttausender' };
function runden(l, i) {
  const p = [[10, 100], [100, 1000], [10000, 100000]][l][i % 2];
  let n = l === 0 ? r(1000, 99999) : r(10000, 999999);
  if (n % p === 0) n += (3 * p) / 10;
  const ans = Math.round(n / p) * p;
  const d = Math.floor(n / (p / 10)) % 10;
  const explain = `Rechts von der ${ROUND_NAMES[p]}stelle steht eine ${d}. ${d >= 5 ? 'Ab 5 wird aufgerundet' : 'Bei 0 bis 4 wird abgerundet'}: ${fmt(ans)}.`;
  const prompt = `Runde ${fmt(n)} auf ${ROUND_NAMES[p]}.`;
  if (i === 1 || i === 3) {
    const down = Math.floor(n / p) * p;
    const other = ans === down ? down + p : down;
    return mc(prompt, ans, [other, ans + p, Math.round(n / (p / 10)) * (p / 10), ans - p > 0 ? ans - p : ans + 2 * p], explain);
  }
  return num(prompt, ans, explain);
}

function schriftlich(l, i) {
  const lo = [1000, 10000, 100000][l];
  const hi = [4999, 49999, 499999][l];
  const a = r(lo, hi);
  const b = r(lo, hi);
  if (l === 2 && i === 4) {
    const c = r(10000, 99999);
    return num(`Rechne schriftlich: ${fmt(a)} + ${fmt(b)} + ${fmt(c)}`, a + b + c,
      `Alle drei Zahlen untereinander schreiben und Stelle für Stelle addieren. Ergebnis: ${fmt(a + b + c)}.`);
  }
  if (i % 2) return num(`Rechne schriftlich: ${fmt(a + b)} − ${fmt(b)}`, a,
    `Von rechts nach links abziehen, Übertrag nicht vergessen. Ergebnis: ${fmt(a)}.`);
  return num(`Rechne schriftlich: ${fmt(a)} + ${fmt(b)}`, a + b,
    `Von rechts nach links addieren, Übertrag nicht vergessen. Ergebnis: ${fmt(a + b)}.`);
}

function sachrechnen(l, i) {
  const k = i % 4;
  if (k === 0) {
    const X = l === 0 ? r(20, 50) * 10 : r(250, 899);
    const Y = l === 0 ? r(5, X / 10 - 5) * 10 : r(60, X - 40);
    return num(`Ein Fahrrad kostet ${fmt(X)} €. Tim hat schon ${fmt(Y)} € gespart. Wie viel Euro fehlen noch?`, X - Y,
      `${fmt(X)} − ${fmt(Y)} = ${fmt(X - Y)} €.`);
  }
  if (k === 1) {
    const a = r(12, 48);
    const b = [r(3, 9), r(11, 25), r(21, 60)][l];
    return num(`In einer Kiste sind ${a} Äpfel. Wie viele Äpfel sind in ${b} Kisten?`, a * b, `${b} · ${a} = ${fmt(a * b)} Äpfel.`);
  }
  if (k === 2) {
    const seats = l === 0 ? 40 : 45;
    let kids = r(100, 400);
    if (kids % seats === 0) kids += 7;
    const busse = Math.ceil(kids / seats);
    return num(`${kids} Kinder fahren zum Ausflug. In einen Bus passen ${seats} Kinder. Wie viele Busse braucht man?`, busse,
      `${kids} : ${seats} = ${Math.floor(kids / seats)} Rest ${kids % seats}. Für den Rest braucht man noch einen Bus: ${busse}.`);
  }
  const s1 = r(10000, 40000);
  const s2 = r(1000, 9000);
  return num(`Am Samstag kamen ${fmt(s1)} Fans ins Stadion, am Sonntag ${fmt(s2)} mehr. Wie viele kamen am Sonntag?`, s1 + s2,
    `${fmt(s1)} + ${fmt(s2)} = ${fmt(s1 + s2)}.`);
}

function multDiv(l, i) {
  const k = i % 4;
  if (k === 0) {
    const n = [24, 36, 48, 60, 72, 84, 90, 96][r(0, 7)];
    const cand = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    const divs = cand.filter((d) => n % d === 0);
    const non = shuffle(cand.filter((d) => n % d !== 0));
    const d = divs[r(0, divs.length - 1)];
    return mc(`Welche Zahl ist ein Teiler von ${n}?`, d, non.slice(0, 3), `${n} : ${d} = ${n / d}, ohne Rest.`);
  }
  if (k === 1) {
    const m = l === 2 ? r(11, 15) : r(6, 9);
    const c = m * r(3, 12);
    const w = [1, 2, 3].map((j) => m * r(3, 12) + j);
    return mc(`Welche Zahl ist ein Vielfaches von ${m}?`, c, w, `${fmt(c)} = ${m} · ${c / m}.`);
  }
  if (k === 2) {
    const p = r(11, l === 2 ? 99 : 50);
    const pr = isPrime(p);
    let sd = 2;
    while (!pr && p % sd !== 0) sd++;
    return mc(`Ist ${p} eine Primzahl?`, pr ? 'Ja' : 'Nein', [pr ? 'Nein' : 'Ja'],
      pr ? `${p} ist nur durch 1 und sich selbst teilbar.` : `${p} = ${sd} · ${p / sd}, also keine Primzahl.`);
  }
  if (l === 0) {
    const a = r(2, 9) * 100;
    const b = r(2, 9);
    return num(`${fmt(a)} · ${b} = ?`, a * b, `${a / 100} · ${b} = ${(a / 100) * b}, dann zwei Nullen anhängen: ${fmt(a * b)}.`);
  }
  if (l === 1) {
    const a = r(2, 9) * 100;
    const b = r(2, 9) * 10;
    return num(`${fmt(a)} · ${b} = ?`, a * b, `${a / 100} · ${b / 10} = ${(a * b) / 1000}, dann drei Nullen anhängen: ${fmt(a * b)}.`);
  }
  const dv = r(3, 9);
  const q = r(11, 99) * 100;
  return num(`${fmt(dv * q)} : ${dv} = ?`, q, `Denn ${dv} · ${fmt(q)} = ${fmt(dv * q)}.`);
}

function rechenregeln(l, i) {
  if (l === 0) {
    const b = r(2, 9);
    const c = r(2, 9);
    if (i % 2) {
      const a = b * c + r(5, 40);
      const ans = a - b * c;
      return num(`${a} − ${b} · ${c} = ?`, ans, `Punkt vor Strich: erst ${b} · ${c} = ${b * c}, dann ${a} − ${b * c} = ${ans}.`);
    }
    const a = r(10, 50);
    const ans = a + b * c;
    return num(`${a} + ${b} · ${c} = ?`, ans, `Punkt vor Strich: erst ${b} · ${c} = ${b * c}, dann ${a} + ${b * c} = ${ans}.`);
  }
  if (l === 1) {
    const a = r(2, 9);
    const b = r(2, 9);
    const c = r(3, 9);
    const ans = (a + b) * c;
    return num(`(${a} + ${b}) · ${c} = ?`, ans, `Klammer zuerst: ${a} + ${b} = ${a + b}, dann · ${c} = ${ans}.`);
  }
  const a = r(4, 9);
  const b = r(4, 9);
  const d = r(2, 9);
  const c = d * r(2, 5);
  const ans = a * b - c / d;
  return num(`${a} · ${b} − ${c} : ${d} = ?`, ans,
    `Erst beide Punktrechnungen: ${a * b} und ${c / d}. Dann ${a * b} − ${c / d} = ${ans}.`);
}

export const GENERATORS = {
  wdh,
  zahlen10k: (l, i) => place(10000, l, i),
  strahl10k: (l, i) => strahl(10000, l, i),
  zahlen100k: (l, i) => place(100000, l, i),
  addSub100k,
  zahlen1m: (l, i) => place(1000000, l, i),
  strahl1m: (l, i) => strahl(1000000, l, i),
  runden,
  schriftlich,
  sachrechnen,
  multDiv,
  rechenregeln,
};

let nextId = 1;
export function makeLesson(genKey, level, count = 6) {
  const gen = GENERATORS[genKey];
  const out = [];
  for (let i = 0; i < count; i++) out.push({ id: nextId++, ...gen(level, i) });
  return out;
}
