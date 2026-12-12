// Lehrplan-Daten. Themen und Seitenzahlen folgen dem Inhaltsverzeichnis von MiniMax 4 (Klett).
// Neue Fächer oder Klassen: einfach einen weiteren Eintrag in COURSES ergänzen.

export const LEVELS = [
  { name: 'Basis', desc: 'Grundaufgaben zum Thema', color: '#2F6FD6' },
  { name: 'Training', desc: 'Mehr üben, größere Zahlen', color: '#C4561F' },
  { name: 'Extra', desc: 'Knobeln für Profis', color: '#3E8424' },
];

export const COURSES = {
  'mathe-4': {
    subject: 'Mathe',
    grade: 4,
    book: 'MiniMax 4',
    chapters: ['Zahlen bis 100 000', 'Zahlen bis 1 Million', 'Rechnen bis 1 Million'],
    topics: [
      { id: 'wdh', title: 'Wiederholung', sub: 'Plus, Minus, Mal und Geteilt', pages: '2–13', ch: 0, gen: 'wdh' },
      { id: 'zahlen10k', title: 'Zahlen bis 10 000', sub: 'Stellenwerte, Vorgänger, Nachfolger', pages: '14–19', ch: 0, gen: 'zahlen10k' },
      { id: 'strahl10k', title: 'Vom Zahlenstrahl zum Rechenstrich', sub: 'Zahlen bis 10 000', pages: '20–27', ch: 0, gen: 'strahl10k' },
      { id: 'zahlen100k', title: 'Zahlen bis 100 000', sub: 'Stellenwerte und Vergleichen', pages: '28–33', ch: 0, gen: 'zahlen100k' },
      { id: 'addsub100k', title: 'Addition und Subtraktion bis 100 000', sub: 'mit Quersumme', pages: '34–41', ch: 0, gen: 'addSub100k' },
      { id: 'zahlen1m', title: 'Zahlen bis 1 000 000', sub: 'Stellenwerte bis zur Million', pages: '42–45', ch: 1, gen: 'zahlen1m' },
      { id: 'strahl1m', title: 'Vom Zahlenstrahl zum Rechenstrich', sub: 'Zahlen bis 1 000 000', pages: '46–51', ch: 1, gen: 'strahl1m' },
      { id: 'runden', title: 'Große Zahlen runden', sub: 'auf Zehner bis Hunderttausender', pages: '52–55', ch: 1, gen: 'runden' },
      { id: 'schriftlich', title: 'Addition und Subtraktion bis 1 000 000', sub: 'schriftlich rechnen', pages: '56–63', ch: 2, gen: 'schriftlich' },
      { id: 'sach', title: 'Sachrechnen', sub: 'Textaufgaben lösen', pages: '64–69', ch: 2, gen: 'sachrechnen' },
      { id: 'multdiv', title: 'Multiplikation und Division bis 1 000 000', sub: 'Vielfache, Teiler, Primzahlen', pages: '70–78', ch: 2, gen: 'multDiv' },
      { id: 'regeln', title: 'Rechenregeln', sub: 'Punkt vor Strich, Klammern', pages: '79–80', ch: 2, gen: 'rechenregeln' },
    ],
  },
};

export function courseFor(grade) {
  return COURSES[`mathe-${grade}`] || null;
}
