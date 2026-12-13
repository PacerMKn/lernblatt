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

COURSES['mathe-9'] = {
  subject: 'Mathe',
  grade: 9,
  book: 'Lambacher Schweizer 9',
  chapters: ['I Reelle Zahlen', 'II Quadratische Funktionen', 'III Kreise, Prismen und Zylinder', 'IV Potenzen und Potenzgesetze', 'V Satz des Pythagoras und Körper', 'VI Daten und Wahrscheinlichkeit'],
  topics: [
    { id: 'wurzeln', title: 'Quadratwurzeln', pages: '8–11', ch: 0, gen: 'm9_wurzeln' },
    { id: 'naeherung', title: 'Wurzeln näherungsweise bestimmen', pages: '12–15', ch: 0, gen: 'm9_naeherung' },
    { id: 'irrational', title: 'Irrationale Zahlen', pages: '16–19', ch: 0, gen: 'm9_irrational' },
    { id: 'wurzelgesetze', title: 'Wurzelgesetze', pages: '20–24', ch: 0, gen: 'm9_wurzelgesetze' },
    { id: 'linear', title: 'Wiederholung: Lineare Funktionen', pages: '36–39', ch: 1, gen: 'm9_linear' },
    { id: 'ax2', title: 'Quadratische Funktionen f(x) = ax²', pages: '40–44', ch: 1, gen: 'm9_ax2' },
    { id: 'scheitel', title: 'Scheitelpunktform', pages: '45–49', ch: 1, gen: 'm9_scheitel' },
    { id: 'normal', title: 'Normalform und quadratische Ergänzung', pages: '50–54', ch: 1, gen: 'm9_normal' },
    { id: 'aufstellen', title: 'Quadratische Funktionsgleichungen aufstellen', pages: '55–59', ch: 1, gen: 'm9_aufstellen' },
    { id: 'kreis', title: 'Kreisumfang und Kreisfläche', pages: '72–77', ch: 2, gen: 'm9_kreis' },
    { id: 'kreisteile', title: 'Kreisteile', pages: '78–80', ch: 2, gen: 'm9_kreisteile' },
    { id: 'oberflaeche', title: 'Flächen bei Prismen und Zylindern', pages: '81–84', ch: 2, gen: 'm9_oberflaeche' },
    { id: 'volumen', title: 'Prismen und Zylinder – Volumen', pages: '85–89', ch: 2, gen: 'm9_volumen' },
    { id: 'cavalieri', title: 'Das Prinzip von Cavalieri', pages: '90–92', ch: 2, gen: 'm9_cavalieri' },
    { id: 'negexp', title: 'Potenzen mit ganzzahligen Exponenten', pages: '106–109', ch: 3, gen: 'm9_negexp' },
    { id: 'zehner', title: 'Zahlen mit Zehnerpotenzen schreiben', pages: '110–113', ch: 3, gen: 'm9_zehner' },
    { id: 'basis', title: 'Potenzen mit gleicher Basis', pages: '114–117', ch: 3, gen: 'm9_basis' },
    { id: 'exp', title: 'Potenzen mit gleichen Exponenten', pages: '118–120', ch: 3, gen: 'm9_exp' },
    { id: 'potenz', title: 'Potenzieren von Potenzen', pages: '121–125', ch: 3, gen: 'm9_potenz' },
    { id: 'ratexp', title: 'Potenzen mit rationalen Exponenten', pages: '126–129', ch: 3, gen: 'm9_ratexp' },
    { id: 'pythagoras', title: 'Der Satz des Pythagoras', pages: '142–146', ch: 4, gen: 'm9_pythagoras' },
    { id: 'pythfig', title: 'Pythagoras in Figuren und Körpern', pages: '147–151', ch: 4, gen: 'm9_pythfig' },
    { id: 'pyramide', title: 'Pyramiden', pages: '152–155', ch: 4, gen: 'm9_pyramide' },
    { id: 'kegel', title: 'Kegel', pages: '156–159', ch: 4, gen: 'm9_kegel' },
    { id: 'kugel', title: 'Kugeln', pages: '160–163', ch: 4, gen: 'm9_kugel' },
    { id: 'statistik', title: 'Statistiken verstehen und beurteilen', pages: '176–180', ch: 5, gen: 'm9_statistik' },
    { id: 'vierfeld', title: 'Vierfeldertafel', pages: '181–184', ch: 5, gen: 'm9_vierfeld' },
    { id: 'bedingt', title: 'Bedingte Wahrscheinlichkeiten', pages: '185–189', ch: 5, gen: 'm9_bedingt' },
    { id: 'unabh', title: 'Stochastische Unabhängigkeit', pages: '190–193', ch: 5, gen: 'm9_unabh' },
  ],
};

// Fächer je Klasse (jedes Profil hat genau eine Klasse, darin später mehrere Fächer).
export const SUBJECTS = { mathe: 'Mathe' };
export const GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

export function subjectsForGrade(grade) {
  return Object.keys(SUBJECTS).filter((s) => COURSES[`${s}-${grade}`]);
}

export function courseFor(grade, subject = 'mathe') {
  return COURSES[`${subject}-${grade}`] || null;
}

export const gradesWithContent = () => GRADES.filter((g) => subjectsForGrade(g).length);
