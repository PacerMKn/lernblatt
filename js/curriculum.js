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

COURSES['mathe-7'] = {
  subject: 'Mathe',
  grade: 7,
  book: 'Lambacher Schweizer 7',
  chapters: ['I Rechnen mit rationalen Zahlen', 'II Zuordnungen', 'III Prozentrechnung – Zinsrechnung', 'IV Terme und Gleichungen', 'V Konstruieren und Argumentieren', 'VI Wahrscheinlichkeiten'],
  topics: [
    { id: 'ganze', title: 'Ganze Zahlen', pages: '8–11', ch: 0, gen: 'm7_ganze' },
    { id: 'rationale', title: 'Rationale Zahlen und ihre Anordnung', pages: '12–15', ch: 0, gen: 'm7_rationale' },
    { id: 'posadd', title: 'Positive Zahlen addieren und subtrahieren', pages: '16–20', ch: 0, gen: 'm7_posadd' },
    { id: 'negadd', title: 'Negative Zahlen addieren und subtrahieren', pages: '21–25', ch: 0, gen: 'm7_negadd' },
    { id: 'multdiv', title: 'Multiplizieren und Dividieren rationaler Zahlen', pages: '26–30', ch: 0, gen: 'm7_multdiv' },
    { id: 'vorteile', title: 'Rechenvorteile nutzen', pages: '31–35', ch: 0, gen: 'm7_vorteile' },
    { id: 'darstellen', title: 'Zuordnungen darstellen', pages: '48–53', ch: 1, gen: 'm7_darstellen' },
    { id: 'formeln', title: 'Zuordnungen mit Formeln beschreiben', pages: '54–57', ch: 1, gen: 'm7_formeln' },
    { id: 'prop', title: 'Proportionale Zuordnungen', pages: '58–62', ch: 1, gen: 'm7_prop' },
    { id: 'antiprop', title: 'Antiproportionale Zuordnungen', pages: '63–67', ch: 1, gen: 'm7_antiprop' },
    { id: 'typen', title: 'Zuordnungstypen erkennen und nutzen', pages: '68–71', ch: 1, gen: 'm7_typen' },
    { id: 'satz', title: 'Prozentsätze berechnen', pages: '84–88', ch: 2, gen: 'm7_satz' },
    { id: 'wert', title: 'Prozentwerte berechnen', pages: '89–93', ch: 2, gen: 'm7_wert' },
    { id: 'grund', title: 'Grundwerte berechnen', pages: '94–98', ch: 2, gen: 'm7_grund' },
    { id: 'ueberall', title: 'Überall Prozente', pages: '99–103', ch: 2, gen: 'm7_ueberall' },
    { id: 'zinsen', title: 'Zinsen', pages: '104–107', ch: 2, gen: 'm7_zinsen' },
    { id: 'zinseszins', title: 'Zinseszinsen', pages: '108–111', ch: 2, gen: 'm7_zinseszins' },
    { id: 'terme', title: 'Terme mit einer Variablen', pages: '124–128', ch: 3, gen: 'm7_terme' },
    { id: 'umformen', title: 'Terme mit einer Variablen umformen', pages: '129–132', ch: 3, gen: 'm7_umformen' },
    { id: 'ausmult', title: 'Ausmultiplizieren und Ausklammern', pages: '133–136', ch: 3, gen: 'm7_ausmult' },
    { id: 'gleich', title: 'Gleichungen aufstellen und lösen', pages: '137–139', ch: 3, gen: 'm7_gleich' },
    { id: 'aequiv', title: 'Gleichungen mit Äquivalenzumformungen lösen', pages: '140–143', ch: 3, gen: 'm7_aequiv' },
    { id: 'bruch', title: 'Bruchterme und Bruchgleichungen', pages: '144–147', ch: 3, gen: 'm7_bruch' },
    { id: 'problem', title: 'Problemlösen mit Gleichungen', pages: '148–153', ch: 3, gen: 'm7_problem' },
    { id: 'winkel', title: 'Winkel an sich schneidenden Geraden', pages: '166–170', ch: 4, gen: 'm7_winkel' },
    { id: 'summe', title: 'Winkelsummen', pages: '171–174', ch: 4, gen: 'm7_summe' },
    { id: 'konstr', title: 'Dreiecke konstruieren', pages: '175–179', ch: 4, gen: 'm7_konstr' },
    { id: 'kongruenz', title: 'Kongruenz', pages: '180–183', ch: 4, gen: 'm7_kongruenz' },
    { id: 'argument', title: 'Mit Kongruenzsätzen argumentieren', pages: '184–187', ch: 4, gen: 'm7_argument' },
    { id: 'wkeit', title: 'Wahrscheinlichkeit', pages: '200–203', ch: 5, gen: 'm7_wkeit' },
    { id: 'laplace', title: 'Laplace-Wahrscheinlichkeit – Summenregel', pages: '204–208', ch: 5, gen: 'm7_laplace' },
    { id: 'baum', title: 'Baumdiagramm und Pfadregel', pages: '209–213', ch: 5, gen: 'm7_baum' },
    { id: 'blick', title: 'Der richtige Blick auf das Baumdiagramm', pages: '214–217', ch: 5, gen: 'm7_blick' },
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
