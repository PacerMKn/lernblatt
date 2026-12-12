// Prüft alle Aufgabengeneratoren tausendfach: Jede Aufgabe muss eine gültige, eindeutige Lösung haben.
// Start: npm test
import { COURSES } from '../js/curriculum.js';
import { GENERATORS, makeLesson } from '../js/generators.js';

let failures = 0;
const fail = (msg, q) => { failures++; if (failures <= 20) console.error('FEHLER:', msg, JSON.stringify(q)); };

// Kleiner Rechner, der Aufgaben der Form "a op b = ?" nachrechnet.
function solve(prompt) {
  const expr = prompt.replace(/ /g, '').replace(/·/g, '*').replace(/:/g, '/').replace(/−/g, '-').replace(/= \?$/, '').trim();
  if (!/^[\d\s+\-*/()]+$/.test(expr)) return null;
  // eslint-disable-next-line no-new-func
  return Function(`return (${expr})`)();
}

for (const course of Object.values(COURSES)) {
  for (const t of course.topics) {
    if (!GENERATORS[t.gen]) fail(`Generator fehlt: ${t.gen}`, t);
    for (let level = 0; level < 3; level++) {
      for (let run = 0; run < 2000; run++) {
        for (const q of makeLesson(t.gen, level, 6)) {
          if (/NaN|undefined|Infinity/.test(q.prompt + q.explain + q.answer)) fail('Ungültiger Text', q);
          if (q.type === 'num') {
            if (!/^[1-9]\d{0,6}$/.test(q.answer) && q.answer !== '0') fail('Zahlenantwort ungültig', q);
            const v = solve(q.prompt);
            if (v !== null && String(v) !== q.answer) fail(`Rechnung stimmt nicht (${v})`, q);
          } else if (q.type === 'mc') {
            if (!q.options.includes(q.answer)) fail('Lösung fehlt in Auswahl', q);
            if (new Set(q.options).size !== q.options.length) fail('Doppelte Auswahl', q);
            if (q.options.length < 2) fail('Zu wenig Auswahl', q);
          } else fail('Unbekannter Typ', q);
        }
      }
    }
  }
}

if (failures) { console.error(`${failures} Fehler gefunden.`); process.exit(1); }
console.log('Alle Generatoren in Ordnung.');
