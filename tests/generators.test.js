// Prüft alle Aufgabengeneratoren tausendfach: Jede Aufgabe muss eine gültige, eindeutige Lösung haben.
// Start: npm test
import { COURSES } from '../js/curriculum.js';
import { PATTERNS, makeLesson, numberWord } from '../js/generators.js';

let failures = 0;
const fail = (msg, q) => { failures++; if (failures <= 20) console.error('FEHLER:', msg, JSON.stringify(q)); };

// Rechnet Aufgaben der Form "a op b = ?" nach (auch mit Klammern und Punkt vor Strich).
function solve(prompt) {
  const expr = prompt.replace(/ /g, '').replace(/^Rechne mit dem Rechenstrich: /, '')
    .replace(/·/g, '*').replace(/:/g, '/').replace(/−/g, '-').replace(/= \?$/, '').trim();
  if (!/^[\d\s+\-*/()]+$/.test(expr)) return null;
  return Function(`return (${expr})`)();
}

// Zahlwörter gegenprüfen
const words = { 1: 'eins', 21: 'einundzwanzig', 100: 'einhundert', 101: 'einhunderteins', 1000: 'eintausend', 1001: 'eintausendeins',
  17: 'siebzehn', 70: 'siebzig', 16000: 'sechzehntausend', 101000: 'einhunderteintausend', 231512: 'zweihunderteinunddreißigtausendfünfhundertzwölf',
  999999: 'neunhundertneunundneunzigtausendneunhundertneunundneunzig' };
for (const [n, w] of Object.entries(words)) if (numberWord(Number(n)) !== w) fail(`Zahlwort ${n}: ${numberWord(Number(n))}`, {});

const counts = {};
for (const course of Object.values(COURSES)) {
  for (const t of course.topics) {
    if (!PATTERNS[t.gen]) { fail(`Generator fehlt: ${t.gen}`, t); continue; }
    counts[t.title] = [0, 1, 2].map((l) => PATTERNS[t.gen].filter((p) => (p.min || 0) <= l).length).join('/');
    for (let level = 0; level < 3; level++) {
      for (let run = 0; run < (course.grade === 4 ? 1500 : course.subject === 'Mathe' ? 600 : 400); run++) {
        const lesson = makeLesson(t.gen, level, 6);
        if (lesson.length !== 6) fail('Lektion zu kurz', { gen: t.gen, level, n: lesson.length });
        if (new Set(lesson.map((q) => q.prompt)).size !== lesson.length) fail('Doppelte Aufgabe', lesson);
        for (const q of lesson) {
          if (t.gen === 'wdh') {
            const nums = (q.prompt + ' ' + q.answer).replace(/\u00A0/g, '').match(/\d+/g).map(Number);
            if (Math.max(...nums) > 1000) fail('Wiederholung über 1 000 (Klasse 3)', q);
          }
          if (/NaN|undefined|Infinity|\[object|−−|\+ −/.test(q.prompt + q.explain + q.answer + (q.options || []).join())) fail('Ungültiger Text', q);
          if (q.type === 'num' && q.ext) {
            if (!/^-?\d+(,\d+)?$/.test(q.answer)) fail('Zahlenantwort ungültig', q);
            if (q.answer.replace(/[-,]/g, '').length > 10) fail('Antwort zu lang für die Tastatur', q);
          } else if (q.type === 'num') {
            if (!/^[1-9]\d{0,6}$/.test(q.answer)) fail('Zahlenantwort ungültig', q);
            const v = solve(q.prompt);
            if (v !== null && String(v) !== q.answer) fail(`Rechnung stimmt nicht (${v})`, q);
          } else if (q.type === 'mc') {
            if (!q.options.includes(q.answer)) fail('Lösung fehlt in Auswahl', q);
            if (new Set(q.options).size !== q.options.length) fail('Doppelte Auswahl', q);
            if (q.options.length < 2) fail('Zu wenig Auswahl', q);
            if (q.options.some((o) => o.startsWith('-'))) fail('Negative Auswahl', q);
          } else if (q.type === 'text') {
            if (!Array.isArray(q.answers) || !q.answers.length || q.answers.some((x) => !x || !x.trim())) fail('Textantwort fehlt', q);
            if (q.answers[0] !== q.answer) fail('Erste Antwort ist nicht die angezeigte', q);
          } else fail('Unbekannter Typ', q);
        }
      }
    }
  }
}

if (failures) { console.error(`${failures} Fehler gefunden.`); process.exit(1); }
console.log('Aufgabenmuster je Thema (Basis/Training/Extra):');
for (const [k, v] of Object.entries(counts)) console.log(`  ${v.padEnd(8)} ${k}`);
console.log('Alle Generatoren in Ordnung.');
