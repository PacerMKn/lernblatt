// Aufgaben Französisch Klasse 9, angelehnt an den Aufbau von "À plus ! 3" (Cornelsen).
// Eigene Übungssätze und Wortschatz; keine Texte aus dem Buch.
import { util } from './gen9.js';
import { form, withSubject, SUBJ, alternatives } from './verbs-fr.js';

const { r, pick, shuffle, mc } = util;
const L = (l, ...v) => v[Math.min(l, v.length - 1)];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// Texteingabe: mehrere richtige Schreibweisen möglich
function text(prompt, answers, explain) {
  const list = [...new Set(answers.flatMap(alternatives))];
  return { type: 'text', prompt, answer: list[0], answers: list, explain };
}
// Ganzer Ausdruck mit Subjekt oder nur die Verbform zählen beide
const both = (subj, f) => [withSubject(subj, f), f];

const SUBJ_LABEL = ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'];
const pers = () => r(0, 5);
const subjOf = (i) => (i === 2 ? pick(['il', 'elle', 'on']) : i === 5 ? pick(['ils', 'elles']) : SUBJ[i]);

// Konjugationsaufgabe: Basis = Auswahl, Training/Extra = selbst schreiben
function conj(l, inf, tense, label, i = pers(), extra = '') {
  const s = subjOf(i);
  const right = form(inf, tense, i, { fem: s === 'elle' || s === 'elles' });
  const full = withSubject(s, right);
  if (l === 0) {
    const others = shuffle([0, 1, 2, 3, 4, 5].filter((k) => k !== i).map((k) => form(inf, tense, k))).filter((f) => f !== right);
    return mc(`${label}: ${s} … (${inf})${extra}`, right, others, `${full}.`);
  }
  const answers = both(s, right);
  if (tense === 'pc' || tense === 'pqp') {
    if (['je', 'tu', 'nous', 'vous'].includes(s)) answers.push(...both(s, form(inf, tense, i, { fem: true })));
  }
  return text(`${label}: ${s} … (${inf})${extra}`, answers, `${full}.`);
}

/* ================= Wiederholung: Mon calendrier perso ================= */

const wdh = [
  (l) => conj(l, pick(['parler', 'habiter', 'regarder', 'jouer', 'écouter', 'aimer', 'chercher']), 'present', 'Présent'),
  (l) => conj(l, pick(['être', 'avoir', 'aller', 'faire', 'prendre', 'vouloir', 'pouvoir', 'venir']), 'present', 'Présent'),
  (l) => conj(l, pick(['regarder', 'parler', 'jouer', 'faire', 'prendre', 'voir', 'finir']), 'pc', 'Passé composé'),
  () => { const v = pick(['aller', 'arriver', 'partir', 'rester', 'venir', 'tomber', 'sortir', 'rentrer', 'faire', 'manger', 'regarder', 'prendre', 'voir', 'lire']); const etre = ['aller', 'arriver', 'partir', 'rester', 'venir', 'tomber', 'sortir', 'rentrer'].includes(v); return mc(`Welches Hilfsverb hat „${v}“ im passé composé?`, etre ? 'être' : 'avoir', [etre ? 'avoir' : 'être'], etre ? 'Verben der Bewegung bzw. Zustandsänderung bilden das passé composé mit être.' : 'Die meisten Verben bilden das passé composé mit avoir.'); },
  (l) => { const s = pick(['Elle', 'Léa', 'Ma sœur']); return l === 0 ? mc(`${s} … à Paris hier. (aller, passé composé)`, 'est allée', ['est allé', 'a allé', 'a allée'], 'Mit être richtet sich das Partizip nach dem Subjekt: allée.') : text(`${s} … à Paris hier. (aller, passé composé)`, ['est allée'], 'Mit être: est allée (weiblich).'); },
];

/* ================= Unité 1 ================= */

const COUNTRIES = [
  ['la France', 'en', 'de'], ['la Belgique', 'en', 'de'], ['la Suisse', 'en', 'de'], ["l'Allemagne", 'en', "d'"], ["l'Italie", 'en', "d'"],
  ["l'Espagne", 'en', "d'"], ["l'Autriche", 'en', "d'"], ['le Luxembourg', 'au', 'du'], ['le Portugal', 'au', 'du'], ['le Danemark', 'au', 'du'],
  ['le Canada', 'au', 'du'], ['le Maroc', 'au', 'du'], ['le Sénégal', 'au', 'du'], ['les Pays-Bas', 'aux', 'des'], ['les États-Unis', 'aux', 'des'],
];
const CITIES = ['Paris', 'Bruxelles', 'Genève', 'Lyon', 'Montréal', 'Marseille', 'Luxembourg'];
const bare = (c) => c.replace(/^(la |le |les |l')/, '');

const laender = [
  (l) => { const [c, p] = pick(COUNTRIES); const s = `Cet été, je vais … ${bare(c)}.`; return l === 0 ? mc(s, p, ['en', 'au', 'aux', 'à'].filter((x) => x !== p), `${c}: ${p === 'en' ? 'weiblich oder Vokal → en' : p === 'au' ? 'männlich → au' : 'Plural → aux'}.`) : text(s, [p], `${c} → ${p} ${bare(c)}.`); },
  () => { const c = pick(CITIES); return mc(`J'habite … ${c}.`, 'à', ['en', 'au', 'aux'], 'Vor Städten steht à.'); },
  () => { const [q, a, w] = pick([['Belgique', 'belge', ['belgien', 'belgois']], ['Suisse', 'suisse', ['suissois', 'suisseur']], ['Luxembourg', 'luxembourgeois', ['luxembourgien', 'luxembourgais']], ['France', 'français', ['francien', 'francois']], ['Allemagne', 'allemand', ['allemagnais', 'germanois']]]); return mc(`Wie heißt das Adjektiv zu „${q}“ (männlich)?`, a, w.concat(['belge', 'suisse', 'français', 'allemand'].filter((x) => x !== a)).slice(0, 3), `${q} → ${a}.`); },
  () => { const [c, cap2, w] = pick([['la Belgique', 'Bruxelles', ['Liège', 'Anvers', 'Namur']], ['la Suisse', 'Berne', ['Genève', 'Zurich', 'Lausanne']], ['le Luxembourg', 'Luxembourg', ['Esch-sur-Alzette', 'Bruxelles', 'Metz']], ['la France', 'Paris', ['Lyon', 'Marseille', 'Bordeaux']]]); return mc(`Quelle est la capitale ${c.startsWith('le ') ? `du ${bare(c)}` : `de ${c}`} ?`, cap2, w, `La capitale : ${cap2}.`); },
  () => mc('En Suisse, on parle français, allemand, italien et …', 'romanche', ['espagnol', 'néerlandais', 'luxembourgeois'], 'Die vierte Landessprache der Schweiz ist Rätoromanisch (le romanche).'),
  (l) => { const [c, p] = pick(COUNTRIES.filter((x) => x[1] !== 'aux')); return l === 0 ? mc(`Mon correspondant est … ${bare(c)}.`, p, ['en', 'au', 'à'].filter((x) => x !== p), `être + ${p} ${bare(c)}.`) : text(`Mon correspondant est … ${bare(c)}.`, [p], `être + ${p} ${bare(c)}.`); },
];

const reflexiv = [
  (l) => conj(l, pick(['se lever', 'se laver', 'se coucher', 'se réveiller', "s'habiller", 'se dépêcher', 'se promener']), 'present', 'Présent'),
  () => { const i = pers(); const v = pick(['se lever', 'se coucher', 'se promener', 'se reposer']); const right = ['me', 'te', 'se', 'nous', 'vous', 'se'][i]; return mc(`${cap(SUBJ[i])} … ${form(v, 'present', i).split(' ').slice(1).join(' ')} tôt. Welches Pronomen fehlt?`, right, ['me', 'te', 'se', 'nous', 'vous'].filter((x) => x !== right), `${SUBJ[i]} → ${right}.`); },
  (l) => conj(l, pick(['ouvrir', 'découvrir', 'offrir']), 'present', 'Présent'),
  () => { const v = pick(['ouvrir', 'offrir', 'découvrir']); return mc(`Wie heißt das participe passé von „${v}“?`, form(v, 'pc', 2).split(' ')[1], [v.replace('ir', 'i'), v.replace('ir', 'é'), v.replace('rir', 'ru')], `${v} → ${form(v, 'pc', 2).split(' ')[1]}.`); },
  () => { const [de, fr, w] = pick([['sich beeilen', 'se dépêcher', ['se reposer', 'se promener', 'se coucher']], ['aufstehen', 'se lever', ['se laver', 'se réveiller', "s'habiller"]], ['sich anziehen', "s'habiller", ['se laver', 'se lever', 'se doucher']], ['spazieren gehen', 'se promener', ['se dépêcher', 'se reposer', 's’amuser']], ['sich ausruhen', 'se reposer', ['se réveiller', 'se dépêcher', 'se coucher']]]); return mc(`„${de}“ heißt auf Französisch …`, fr, w, `${de} = ${fr}.`); },
];

const pronomY = [
  () => { const [q, a, w] = pick([
    ['Tu vas à la piscine ?', "Oui, j'y vais.", ["Oui, j'en vais.", 'Oui, je la vais.', 'Oui, je vais y.']],
    ['Vous êtes à Bruxelles ?', 'Oui, nous y sommes.', ['Oui, nous en sommes.', 'Oui, nous sommes y.', 'Oui, y nous sommes.']],
    ['Elle pense à la fête ?', 'Oui, elle y pense.', ['Oui, elle en pense.', 'Oui, elle la pense.', 'Oui, elle pense y.']],
    ['Ils vont au Luxembourg ?', 'Oui, ils y vont.', ['Oui, ils en vont.', 'Oui, ils le vont.', 'Oui, ils vont y.']],
    ['Tu habites à Genève ?', "Oui, j'y habite.", ["Oui, j'en habite.", 'Oui, je la habite.', 'Oui, je habite y.']]]);
    return mc(`${q} – Antworte mit y.`, a, w, 'y ersetzt Ortsangaben und Ergänzungen mit à und steht vor dem Verb.'); },
  () => mc('Was ersetzt das Pronomen y?', 'eine Ortsangabe oder eine Ergänzung mit à', ['eine Person', 'eine Mengenangabe mit de', 'das direkte Objekt'], 'Beispiel: Je vais à Nice. → J’y vais.'),
  () => mc('Wo steht y im Satz „Je ne vais pas à la plage.“?', "Je n'y vais pas.", ['Je ne vais y pas.', 'Je ne vais pas y.', "Y je ne vais pas."], 'y steht direkt vor dem konjugierten Verb, innerhalb der Verneinung.'),
  (l) => { const v = pick(['se lever', 'se coucher', "s'amuser", 'se promener', 'se reposer', "s'habiller"]); const fem = Math.random() < 0.5; const i = pick([2, 5]); const s = i === 2 ? (fem ? 'elle' : 'il') : (fem ? 'elles' : 'ils'); const right = form(v, 'pc', i, { fem }); return l === 0 ? mc(`Passé composé: ${s} … (${v}) hier`, right, [form(v, 'pc', i, { fem: !fem }), right.replace(/(est|sont)/, (m) => (m === 'est' ? 'a' : 'ont')), form(v, 'present', i)], `Reflexive Verben: être + Angleichung an ${s}.`) : text(`Passé composé: ${s} … (${v}) hier`, both(s, right), `${withSubject(s, right)}.`); },
  (l) => { const i = pick([0, 1, 3, 4]); const v = pick(['se lever', 'se coucher', "s'amuser"]); return conj(Math.max(l, 1), v, 'pc', 'Passé composé', i); },
];

/* ================= Unité 2 ================= */

const VOC_BILD = [['im Vordergrund', 'au premier plan'], ['im Hintergrund', "à l'arrière-plan"], ['in der Mitte', 'au milieu'], ['links', 'à gauche'], ['rechts', 'à droite'], ['oben', 'en haut'], ['unten', 'en bas']];
const VOC_LAND = [['der Hügel', 'la colline'], ['der Berg', 'la montagne'], ['die Küste', 'la côte'], ['das Feld', 'le champ'], ['der Fluss', 'la rivière'], ['der Wald', 'la forêt'], ['der Felsen', 'le rocher'], ['das Dorf', 'le village'], ['der Strand', 'la plage'], ['der Himmel', 'le ciel'], ['das Meer', 'la mer'], ['der Lavendel', 'la lavande']];
function vocab(list, l, dir = 'de') {
  const [d, f] = pick(list);
  const others = shuffle(list.filter((x) => x[1] !== f)).slice(0, 3);
  if (l === 0) return dir === 'de' ? mc(`Was heißt „${d}“ auf Französisch?`, f, others.map((x) => x[1]), `${d} = ${f}.`) : mc(`Was bedeutet „${f}“?`, d, others.map((x) => x[0]), `${f} = ${d}.`);
  return text(`Übersetze ins Französische: ${d}`, [f, f.replace(/^(la |le |les |l')/, '')], `${d} = ${f}.`);
}
const bild = [
  (l) => vocab(VOC_BILD, l), (l) => vocab(VOC_LAND, l), (l) => vocab(VOC_LAND, 0, 'fr'), (l) => vocab(VOC_BILD, 0, 'fr'),
  () => mc('Wie beginnst du eine Bildbeschreibung?', 'Sur la photo, on voit …', ['Hier, j’ai vu …', 'Je voudrais voir …', 'On va voir …'], 'Sur la photo / Sur l’image, on voit … ist der typische Einstieg.'),
];

const imparfait = [
  (l) => conj(l, pick(['habiter', 'jouer', 'regarder', 'aimer', 'parler', 'finir', 'attendre']), 'imparfait', 'Imparfait'),
  (l) => conj(l, pick(['être', 'avoir', 'faire', 'aller', 'prendre', 'vouloir']), 'imparfait', 'Imparfait'),
  (l) => conj(l, 'connaître', 'present', 'Présent'),
  () => mc('Wofür benutzt man das imparfait?', 'für Beschreibungen, Gewohnheiten und Zustände in der Vergangenheit', ['für einmalige, abgeschlossene Handlungen', 'für die Zukunft', 'für Befehle'], 'Imparfait = Hintergrund: wie es war, was man immer tat.'),
  () => { const i = pers(); const st = 'ét'; return mc(`Imparfait von être: ${SUBJ[i]} …`, form('être', 'imparfait', i), ['suis', 'serai', 'été', 'soit'].filter((x) => x !== form('être', 'imparfait', i)), `Der Stamm von être im imparfait ist unregelmäßig: ${st}-.`); },
];

const pcImp = [
  () => { const [s, a, b, ok] = pick([['Il … quand nous sommes sortis.', 'pleuvait', 'a plu', 0], ['Hier, je … Léa au cinéma.', 'rencontrais', 'ai rencontré', 1], ['Quand j’étais petit, je … souvent au foot.', 'jouais', 'ai joué', 0], ['Soudain, le téléphone … .', 'sonnait', 'a sonné', 1], ['Il … beau et le ciel était bleu.', 'faisait', 'a fait', 0], ['Samedi dernier, nous … à Marseille.', 'allions', 'sommes allés', 1]]); const right = ok ? b : a; return mc(s, right, [ok ? a : b], ok ? 'Einmaliges Ereignis → passé composé.' : 'Beschreibung, Hintergrund oder Gewohnheit → imparfait.'); },
  (l) => conj(l, 'courir', pick(['present', 'pc']), 'Verb courir'),
  () => mc('„Ich sehe niemanden.“ heißt …', 'Je ne vois personne.', ['Je vois personne ne.', 'Je ne vois pas personne.', 'Personne je ne vois.'], 'ne … personne: ne vor dem Verb, personne danach (ohne pas).'),
  () => mc('„Niemand ist gekommen.“ heißt …', 'Personne n’est venu.', ['Personne est venu.', 'Ne personne est venu.', 'Personne n’est pas venu.'], 'Als Subjekt: Personne ne … (ohne pas).'),
  () => { const v = pick(['rencontrer', 'voir', 'inviter', 'attendre', 'connaître']); const i = pick([0, 2, 3]); const sj = subjOf(i); const pres = form(v, 'present', i); const neg = `${sj} ${vowel(pres) ? "n'" : 'ne '}${pres} personne`; return text(`Verneine mit ne … personne: ${cap(withSubject(sj, pres))} quelqu’un.`, [neg], `${cap(neg)}.`); },
  Object.assign(() => { const [d, f, w] = pick([['Es regnete, als ich das Haus verließ.', 'Il pleuvait quand j’ai quitté la maison.', ['Il a plu quand je quittais la maison.', 'Il pleut quand j’ai quitté la maison.']], ['Als ich klein war, wohnte ich in Lyon.', 'Quand j’étais petit, j’habitais à Lyon.', ['Quand j’ai été petit, j’ai habité à Lyon.', 'Quand je suis petit, j’habitais à Lyon.']]]); return mc(`Welche Übersetzung passt? „${d}“`, f, w, 'Hintergrund im imparfait, einmaliges Ereignis im passé composé.'); }, { min: 1 }),
];
function vowel(w) { return /^[aeiouyéèêàâîôûh]/i.test(w); }

/* ================= Unité 3 ================= */

const objekte = [
  () => { const [d, a, w] = pick([['C’est un objet qui sert à ouvrir une porte.', 'une clé', ['un stylo', 'une lampe', 'un sac']], ['C’est un truc pour écrire.', 'un stylo', ['une clé', 'un verre', 'une chaise']], ['C’est une machine qui sert à laver le linge.', 'une machine à laver', ['un frigo', 'un four', 'un aspirateur']], ['C’est un objet qui sert à voir l’heure.', 'une montre', ['un miroir', 'une clé', 'un parapluie']], ['C’est un objet qu’on utilise quand il pleut.', 'un parapluie', ['une montre', 'un ballon', 'une valise']]]); return mc(d, a, w, `Gesucht: ${a}.`); },
  () => mc('Wie sagst du „Es ist aus Holz.“?', 'C’est en bois.', ['C’est de bois.', 'C’est à bois.', 'C’est du bois en.'], 'Material: en + Stoff (en bois, en métal, en plastique).'),
  () => { const [d, f] = pick([['rund', 'rond'], ['eckig/viereckig', 'carré'], ['schwer', 'lourd'], ['leicht', 'léger'], ['weich', 'doux'], ['hart', 'dur']]); return mc(`Was heißt „${d}“?`, f, shuffle(['rond', 'carré', 'lourd', 'léger', 'doux', 'dur'].filter((x) => x !== f)).slice(0, 3), `${d} = ${f}.`); },
  (l) => { const [d, f] = pick([['Das ist ein Ding, mit dem man …', 'C’est un truc avec lequel on …'], ['Das dient zum …', 'Ça sert à …'], ['Man benutzt es, um …', 'On l’utilise pour …']]); return mc(`Wie umschreibst du: „${d}“?`, f, ['C’est un truc avec lequel on …', 'Ça sert à …', 'On l’utilise pour …', 'Je ne sais pas …'].filter((x) => x !== f), `${d} = ${f}`); },
  Object.assign(() => text('Übersetze: Das dient zum Schreiben.', ['ça sert à écrire', "ça sert à écrire."], 'Ça sert à écrire.'), { min: 1 }),
];

const indirekt = [
  () => { const [q, a, w] = pick([['« Où est-ce que tu habites ? »', 'Il me demande où j’habite.', ['Il me demande où est-ce que j’habite.', 'Il me demande si j’habite.', 'Il me demande ce que j’habite.']], ['« Qu’est-ce que tu fais ? »', 'Il me demande ce que je fais.', ['Il me demande qu’est-ce que je fais.', 'Il me demande si je fais.', 'Il me demande que je fais.']], ['« Est-ce que tu viens ? »', 'Il me demande si je viens.', ['Il me demande est-ce que je viens.', 'Il me demande ce que je viens.', 'Il me demande que je viens.']], ['« Quand est-ce que tu pars ? »', 'Il me demande quand je pars.', ['Il me demande si je pars.', 'Il me demande quand est-ce que je pars.', 'Il me demande ce que je pars.']]]); return mc(`Indirekte Frage: Il me demande : ${q}`, a, w, 'Est-ce que → si, qu’est-ce que → ce que, Fragewörter bleiben; kein est-ce que.'); },
  () => { const [s, p] = pick([['J’ai envie … partir.', 'de'], ['Je commence … comprendre.', 'à'], ['Il apprend … nager.', 'à'], ['Elle a décidé … rester.', 'de'], ['Nous essayons … parler français.', 'de'], ['Tu réussis … finir ?', 'à'], ['J’ai oublié … t’appeler.', 'de']]); return mc(s, p, ['à', 'de', '—'].filter((x) => x !== p), `Feste Verbindung: ${s.replace('…', p)}`); },
  () => { const s = pick(['J’aime … danser.', 'Je veux … venir.', 'Elle doit … partir.', 'Nous pouvons … aider.']); return mc(s, '—', ['à', 'de'], 'Nach aimer, vouloir, devoir, pouvoir folgt der Infinitiv direkt.'); },
  (l) => conj(l, 'savoir', 'present', 'Présent'),
  () => { const [s, a] = pick([['Je … nager. (ich habe es gelernt)', 'sais'], ['Je ne … pas venir demain. (ich habe keine Zeit)', 'peux'], ['Tu … parler allemand ? (gelernt)', 'sais'], ['Tu … m’aider ? (möglich)', 'peux']]); return mc(s, a, [a === 'sais' ? 'peux' : 'sais', a === 'sais' ? 'connais' : 'sait'], 'savoir = etwas gelernt haben, pouvoir = möglich sein / dürfen.'); },
];

const ADV = [['lent', 'lentement'], ['rapide', 'rapidement'], ['facile', 'facilement'], ['heureux', 'heureusement'], ['vrai', 'vraiment'], ['évident', 'évidemment'], ['courant', 'couramment'], ['gentil', 'gentiment'], ['seul', 'seulement'], ['sérieux', 'sérieusement'], ['simple', 'simplement'], ['patient', 'patiemment']];
const adverb = [
  (l) => { const [a, b] = pick(ADV); if (l === 0) { const w = [`${a}ment`, `${a}emment`, `${a.replace(/e?$/, '')}ament`].filter((x) => x !== b); return mc(`Bilde das Adverb zu „${a}“.`, b, w, `${a} → ${b}.`); } return text(`Bilde das Adverb zu „${a}“.`, [b], `${a} → ${b}.`); },
  () => mc('Wie heißt das Adverb zu „bon“?', 'bien', ['bonnement', 'bonement', 'mieux'], 'bon → bien (unregelmäßig).'),
  () => { const [q, a, w] = pick([['Tu viens ?', 'Viens-tu ?', ['Tu-viens ?', 'Viens tu-tu ?', 'Est-tu viens ?']], ['Il parle français ?', 'Parle-t-il français ?', ['Parle-il français ?', 'Il-parle français ?', 'Parle il français ?']], ['Vous habitez où ?', 'Où habitez-vous ?', ['Où vous-habitez ?', 'Où habitez vous-vous ?', 'Habitez où vous ?']], ['Elle a un frère ?', 'A-t-elle un frère ?', ['A-elle un frère ?', 'Elle-a un frère ?', 'Elle a-t-elle un frère ?']]]); return mc(`Inversionsfrage zu „${q}“`, a, w, 'Verb und Subjektpronomen tauschen, mit Bindestrich; -t- zwischen zwei Vokalen.'); },
  () => mc('Warum steht in „Parle-t-il ?“ ein -t-?', 'damit zwei Vokale nicht direkt aufeinandertreffen', ['weil il immer -t- braucht', 'weil es ein Fehler ist', 'wegen der Vergangenheit'], 'Endet das Verb auf Vokal und folgt il/elle/on, wird -t- eingeschoben.'),
  Object.assign(() => { const [s, b] = pick([['Il parle … (lent).', 'lentement'], ['Elle répond … (gentil).', 'gentiment'], ['Nous travaillons … (sérieux).', 'sérieusement']]); return text(`Ergänze das Adverb: ${s}`, [b], `${s.replace(/… \(.*\)/, b)}`); }, { min: 1 }),
];

/* ================= Unité 4 ================= */

const quebec = [
  (l) => { const [c, , p] = pick(COUNTRIES); const s = `Elle vient … ${bare(c)}.`; return l === 0 ? mc(s, p, ['de', "d'", 'du', 'des'].filter((x) => x !== p), `venir de + Land: ${p}${p.endsWith("'") ? '' : ' '}${bare(c)}.`) : text(s, [p], `${p}${p.endsWith("'") ? '' : ' '}${bare(c)}.`); },
  () => mc('Quelle est la plus grande ville du Québec ?', 'Montréal', ['Québec', 'Ottawa', 'Toronto'], 'Montréal ist die größte Stadt, die Hauptstadt der Provinz ist Québec.'),
  () => mc('Quelle est la langue officielle du Québec ?', 'le français', ['l’anglais', 'le français et l’espagnol', 'le portugais'], 'Amtssprache in Québec ist Französisch.'),
  () => mc('Comment s’appelle le grand fleuve du Québec ?', 'le Saint-Laurent', ['la Seine', 'le Rhône', 'le Mississippi'], 'Der Sankt-Lorenz-Strom (le fleuve Saint-Laurent).'),
  (l) => vocab([['der Strom', 'le fleuve'], ['der See', 'le lac'], ['die Provinz', 'la province'], ['der Norden', 'le nord'], ['der Süden', 'le sud'], ['der Wald', 'la forêt'], ['die Insel', "l'île"], ['der Winter', "l'hiver"]], l),
  () => mc('Im Québec sagt man oft „magasiner“. Was bedeutet das?', 'einkaufen gehen', ['Zeitschriften lesen', 'aufräumen', 'kochen'], 'Québec-Französisch: magasiner = faire du shopping.'),
];

const relief = [
  () => { const [s, a] = pick([['C’est … Montréal que j’habite.', 'à'], ['C’est … mon frère que je pense.', 'à'], ['C’est … le train que nous partons.', 'avec'], ['C’est … mes amis que je vais.', 'chez']]); return mc(s, a, ['à', 'avec', 'chez', 'de'].filter((x) => x !== a), 'Mise en relief: C’est … que hebt einen Satzteil hervor; die Präposition bleibt.'); },
  () => { const i = pick([0, 1, 3, 4]); const p = ['moi', 'toi', '', 'nous', 'vous'][i]; const f = form('avoir', 'present', i); return mc(`C’est ${p} qui … raison.`, f, ['a', 'ai', 'as', 'avons', 'avez'].filter((x) => x !== f).slice(0, 3), `Nach „C’est ${p} qui“ richtet sich das Verb nach ${p}: ${f}.`); },
  () => { const [q, a] = pick([['… qui est-ce que tu pars en vacances ?', 'Avec'], ['… quoi est-ce que tu parles ?', 'De'], ['… qui est-ce que tu dors ce soir ?', 'Chez'], ['… quoi est-ce que tu penses ?', 'À']]); return mc(`Welche Präposition passt? ${q}`, a, ['Avec', 'De', 'Chez', 'À'].filter((x) => x !== a), `${a} + Fragewort: ${q.replace('…', a)}`); },
  (l) => conj(l, 'vivre', pick(['present', 'pc']), 'Verb vivre'),
  () => mc('Wie hebst du „mein Bruder“ hervor? „Mon frère a gagné.“', 'C’est mon frère qui a gagné.', ['C’est mon frère que a gagné.', 'C’est qui mon frère a gagné.', 'Mon frère, c’est qui a gagné.'], 'Subjekt hervorheben: C’est … qui.'),
];

const vergleich = [
  () => { const [s, a, why] = pick([['Léa court … vite que Tom. (+)', 'plus', 'mehr: plus … que'], ['Tom court … vite que Léa. (−)', 'moins', 'weniger: moins … que'], ['Paul court … vite que Hugo. (=)', 'aussi', 'gleich: aussi … que']]); return mc(s, a, ['plus', 'moins', 'aussi', 'autant'].filter((x) => x !== a), `${why}.`); },
  () => mc('Komparativ von „bien“: Elle chante … que moi.', 'mieux', ['plus bien', 'meilleur', 'plus bon'], 'bien → mieux (unregelmäßig).'),
  () => { const [s, a] = pick([['Il y a … neige au Québec qu’en France. (+)', 'plus de'], ['Il y a … touristes à Québec qu’à Montréal. (−)', 'moins de'], ['J’ai … livres que toi. (=)', 'autant de']]); return mc(s, a, ['plus de', 'moins de', 'autant de', 'aussi de'].filter((x) => x !== a), 'Mengen vergleichen: plus de / moins de / autant de + Nomen.'); },
  (l) => conj(l, pick(['construire', 'conduire']), 'present', 'Présent'),
  () => mc('Superlativ: C’est Hugo qui court … .', 'le plus vite', ['le plus vitement', 'plus vite', 'la plus vite'], 'Superlativ beim Adverb: le plus + Adverb (immer le).'),
  Object.assign((l) => conj(1, pick(['construire', 'conduire']), 'pc', 'Passé composé'), { min: 1 }),
];

/* ================= Unité 5 ================= */

const diskussion = [
  () => { const [d, f] = pick([['Ich bin einverstanden.', 'Je suis d’accord.'], ['Meiner Meinung nach …', 'À mon avis, …'], ['Ich bin nicht deiner Meinung.', 'Je ne suis pas de ton avis.'], ['Da hast du recht.', 'Tu as raison.'], ['Im Gegenteil!', 'Au contraire !'], ['Ich finde, dass …', 'Je trouve que …'], ['Das stimmt nicht.', 'Ce n’est pas vrai.']]); const pool = ['Je suis d’accord.', 'À mon avis, …', 'Je ne suis pas de ton avis.', 'Tu as raison.', 'Au contraire !', 'Je trouve que …', 'Ce n’est pas vrai.']; return mc(`Wie sagst du: „${d}“`, f, shuffle(pool.filter((x) => x !== f)).slice(0, 3), `${d} = ${f}`); },
  () => mc('Wie bringst du ein Gegenargument ein?', 'D’un côté …, de l’autre côté …', ['Bonjour, ça va ?', 'À bientôt !', 'Je m’appelle …'], 'Einerseits …, andererseits …'),
  () => mc('Welcher Ausdruck zeigt Zustimmung?', 'Tu as tout à fait raison.', ['Je ne suis pas d’accord.', 'Au contraire.', 'C’est faux.'], 'tout à fait = völlig.'),
  (l) => text('Übersetze: Ich bin einverstanden.', ['je suis d’accord', "je suis d'accord"], 'Je suis d’accord.'),
  () => mc('„Tu as tort.“ bedeutet …', 'Du hast unrecht.', ['Du hast recht.', 'Du hast Hunger.', 'Du bist müde.'], 'avoir tort = unrecht haben, avoir raison = recht haben.'),
];

const subjonctif = [
  (l) => conj(l, pick(['parler', 'finir', 'attendre', 'partir', 'venir', 'prendre']), 'subjonctif', 'Subjonctif', pers(), ' – il faut que …'),
  (l) => conj(l, pick(['être', 'avoir', 'aller', 'faire', 'pouvoir', 'savoir', 'vouloir']), 'subjonctif', 'Subjonctif', pers(), ' – il faut que …'),
  () => { const [s, a] = pick([['Il faut que …', 'Subjonctif'], ['Je veux que …', 'Subjonctif'], ['Je pense que …', 'Indikativ'], ['Il est important que …', 'Subjonctif'], ['Je sais que …', 'Indikativ'], ['J’aimerais que …', 'Subjonctif']]); return mc(`Welcher Modus folgt auf „${s}“?`, a, [a === 'Subjonctif' ? 'Indikativ' : 'Subjonctif'], a === 'Subjonctif' ? 'Nach Ausdrücken von Notwendigkeit, Wunsch oder Wille steht der subjonctif.' : 'Nach Meinung und Wissen (penser, savoir) steht der Indikativ.'); },
  () => { const i = pers(); const v = pick(['venir', 'faire', 'aller', 'être']); const right = form(v, 'subjonctif', i); return mc(`Il faut que ${SUBJ[i] === 'je' && vowel(right) ? "j'" : `${SUBJ[i]} `}… (${v}) à l’heure.`, right, [form(v, 'present', i), form(v, 'futur', i), form(v, 'imparfait', i)].filter((x) => x !== right), `subjonctif von ${v}: ${right}.`); },
  Object.assign(() => { const [d, f] = pick([['Es ist nötig, dass du kommst.', 'Il faut que tu viennes.'], ['Ich will, dass ihr zuhört.', 'Je veux que vous écoutiez.'], ['Es ist wichtig, dass wir gehen.', 'Il est important que nous partions.']]); return text(`Übersetze: ${d}`, [f, f.replace(/\.$/, '')], f); }, { min: 2 }),
];

const film = [
  (l) => vocab([['der Regisseur', 'le réalisateur'], ['die Schauspielerin', "l'actrice"], ['das Drehbuch', 'le scénario'], ['die Untertitel', 'les sous-titres'], ['der Trailer', 'la bande-annonce'], ['die Szene', 'la scène'], ['die Figur', 'le personnage'], ['der Kurzfilm', 'le court-métrage']], l),
  (l) => vocab([['der Regisseur', 'le réalisateur'], ['die Untertitel', 'les sous-titres'], ['der Trailer', 'la bande-annonce'], ['die Figur', 'le personnage'], ['die Kamera', 'la caméra'], ['der Spielfilm', 'le long-métrage']], 0, 'fr'),
  () => mc('Wie sagst du: „Der Film handelt von …“?', 'Le film parle de …', ['Le film fait de …', 'Le film est à …', 'Le film va de …'], 'Le film parle de … / raconte l’histoire de …'),
  () => mc('Wie sagst du: „Mir hat besonders gefallen, dass …“?', 'Ce qui m’a surtout plu, c’est que …', ['Je n’ai pas aimé …', 'Le film est nul.', 'Je vais voir …'], 'Ce qui m’a plu, c’est …'),
  () => mc('„en version originale“ bedeutet …', 'in der Originalsprache', ['auf Deutsch synchronisiert', 'in 3D', 'ohne Ton'], 'VO = version originale, oft mit sous-titres.'),
];

/* ================= Module A–D ================= */

const modEn = [
  () => { const [q, a, w] = pick([['Tu veux du pain ?', 'Oui, j’en veux.', ['Oui, j’y veux.', 'Oui, je le veux.', 'Oui, je veux en.']], ['Il a trois frères ?', 'Oui, il en a trois.', ['Oui, il y a trois.', 'Oui, il les a trois.', 'Oui, il a en trois.']], ['Vous mangez des fruits ?', 'Oui, nous en mangeons.', ['Oui, nous y mangeons.', 'Oui, nous les en mangeons.', 'Oui, nous mangeons en.']]]); return mc(`${q} – Antworte mit en.`, a, w, 'en ersetzt Ergänzungen mit de/du/des und Mengen.'); },
  () => mc('„Ich habe nichts gesehen.“ heißt …', 'Je n’ai rien vu.', ['Je n’ai vu rien.', 'Je n’ai pas rien vu.', 'Je rien n’ai vu.'], 'ne … rien umschließt im passé composé das Hilfsverb.'),
  () => mc('„Ich habe niemanden gesehen.“ heißt …', 'Je n’ai vu personne.', ['Je n’ai personne vu.', 'Je n’ai pas vu personne.', 'Je personne n’ai vu.'], 'personne steht nach dem Partizip.'),
  () => { const [s, a] = pick([['Je suis content que tu … (venir).', 'viennes'], ['J’ai peur qu’il … (pleuvoir).', 'pleuve'], ['Bien que nous … (être) fatigués, nous continuons.', 'soyons']]); return mc(s, a, [a === 'viennes' ? 'viens' : a === 'pleuve' ? 'pleut' : 'sommes', a === 'viennes' ? 'viendras' : a === 'pleuve' ? 'pleuvra' : 'serons'], 'Gefühle, Angst und bien que lösen den subjonctif aus.'); },
];
const modFutur = [
  (l) => conj(l, pick(['parler', 'finir', 'attendre', 'être', 'avoir', 'aller', 'faire', 'venir', 'pouvoir']), 'futur', 'Futur simple'),
  () => { const [sent, a, w] = pick([['Si tu viens, nous … (aller) au cinéma.', 'irons', ['irions', 'allons', 'allions']], ['S’il fait beau, je … (faire) du vélo.', 'ferai', ['ferais', 'fais', 'faisais']], ['Si vous avez le temps, vous … (pouvoir) nous aider.', 'pourrez', ['pourriez', 'pouvez', 'pouviez']]]); return mc(sent, a, w, 'Realer Bedingungssatz: si + présent, Hauptsatz im futur simple.'); },
];
const modCond = [
  (l) => conj(l, pick(['aimer', 'vouloir', 'pouvoir', 'être', 'avoir', 'aller', 'faire', 'devoir']), 'conditionnel', 'Conditionnel présent'),
  () => { const [sent, a, w] = pick([['Si j’avais le temps, je … (venir).', 'viendrais', ['viendrai', 'venais', 'viens']], ['Si nous étions riches, nous … (voyager) partout.', 'voyagerions', ['voyagerons', 'voyagions', 'voyageons']], ['Si tu étais à ma place, qu’est-ce que tu … (faire) ?', 'ferais', ['feras', 'faisais', 'fais']]]); return mc(sent, a, w, 'Irrealer Bedingungssatz: si + imparfait, Hauptsatz im conditionnel.'); },
  () => mc('Wie bittest du höflich? „Ich hätte gern …“', 'Je voudrais …', ['Je veux …', 'Je voulais …', 'Je voudrai …'], 'Conditionnel macht Bitten höflich: je voudrais.'),
];
const modPqp = [
  (l) => { const v = pick(['finir', 'parler', 'partir', 'arriver', 'voir', 'faire', 'oublier']); const i = pick([0, 2, 3, 5]); return conj(l, v, 'pqp', 'Plus-que-parfait', i); },
  () => mc('Wofür braucht man das plus-que-parfait?', 'für etwas, das vor einem anderen Ereignis in der Vergangenheit passiert war', ['für die Zukunft', 'für Gewohnheiten in der Gegenwart', 'für höfliche Bitten'], 'Vorvergangenheit: Quand je suis arrivé, le film avait déjà commencé.'),
  () => mc('Quand je suis arrivé, le film … déjà … (commencer).', 'avait … commencé', ['a … commencé', 'était … commencé', 'aura … commencé'], 'Vorzeitigkeit in der Vergangenheit: avait commencé.'),
];

/* ================= Grammatik-Training: passé composé und imparfait ================= */

const PC_AVOIR_REG = ['regarder', 'parler', 'jouer', 'écouter', 'chercher', 'trouver', 'rencontrer', 'visiter', 'préparer', 'travailler', 'finir', 'choisir', 'réussir', 'attendre', 'vendre', 'répondre', 'entendre'];
const PC_AVOIR_IRR = ['faire', 'prendre', 'apprendre', 'comprendre', 'voir', 'lire', 'écrire', 'dire', 'mettre', 'ouvrir', 'offrir', 'vivre', 'courir', 'avoir', 'être', 'pouvoir', 'vouloir', 'devoir', 'savoir', 'connaître', 'construire', 'conduire'];
const PC_ETRE = ['aller', 'venir', 'partir', 'arriver', 'rester', 'tomber', 'sortir', 'rentrer', 'descendre', 'revenir', 'entrer'];
const WHEN = ['Hier', 'Samedi dernier', 'L’année dernière', 'Ce matin', 'Le week-end dernier', 'Pendant les vacances'];
const OBJ = { regarder: 'un film', parler: 'avec Léa', jouer: 'au foot', écouter: 'de la musique', chercher: 'les clés', trouver: 'un portable', rencontrer: 'Hugo', visiter: 'Marseille', préparer: 'le dîner', travailler: 'beaucoup', finir: 'les devoirs', choisir: 'un cadeau', réussir: 'l’examen', attendre: 'le bus', vendre: 'le vélo', répondre: 'à la question', entendre: 'un bruit', faire: 'une randonnée', prendre: 'le train', apprendre: 'un poème', comprendre: 'la leçon', voir: 'la mer', lire: 'un roman', écrire: 'une lettre', dire: 'bonjour', mettre: 'un pull', ouvrir: 'la fenêtre', offrir: 'des fleurs', vivre: 'à Lyon', courir: 'dix kilomètres', avoir: 'de la chance', être: 'malade', pouvoir: 'venir', vouloir: 'partir', devoir: 'rester', savoir: 'la réponse', connaître: 'des problèmes', construire: 'une cabane', conduire: 'la voiture', aller: 'à la plage', venir: 'chez nous', partir: 'en vacances', arriver: 'à la gare', rester: 'à la maison', tomber: 'dans la rue', sortir: 'avec des amis', rentrer: 'tard', descendre: 'du bus', devenir: 'célèbre', revenir: 'de Paris', entrer: 'dans le magasin' };
const NAMES_F = [['Léa', 2, true], ['Paul', 2, false], ['Ma sœur', 2, true], ['Mon frère', 2, false], ['Léa et Emma', 5, true], ['Tom et Hugo', 5, false], ['Mes parents', 5, false], ['Mes copines', 5, true]];

// Satzaufgabe: Subjekt + Lücke + Ergänzung
function sentenceTask(l, inf, tense, { subj, i, fem, lead = '' } = {}) {
  const f = form(inf, tense, i, { fem });
  const sTxt = subj;
  const lower = /^(je|tu|il|elle|on|nous|vous|ils|elles)$/.test(sTxt);
  const pre = lead ? `${lead}, ${/^(Ma|Mon|Mes) /.test(sTxt) ? sTxt[0].toLowerCase() + sTxt.slice(1) : sTxt}` : cap(sTxt);
  const prompt = `${pre} … (${inf}) ${OBJ[inf.replace(/^(se |s')/, '')] || ''}.`.replace(' .', '.');
  const full = lower ? withSubject(sTxt, f) : `${sTxt} ${f}`;
  const label = tense === 'pc' ? 'Passé composé' : 'Imparfait';
  if (l === 0) {
    const others = tense === 'pc'
      ? [form(inf, 'pc', i, { fem: !fem }), form(inf, 'present', i), form(inf, 'imparfait', i), ...[0, 1, 3, 4, 5].map((k) => form(inf, 'pc', k, { fem }))]
      : [form(inf, 'present', i), form(inf, 'pc', i, { fem }), ...[0, 1, 2, 3, 4, 5].filter((k) => k !== i).map((k) => form(inf, 'imparfait', k))];
    return mc(`${label}: ${prompt}`, f, shuffle([...new Set(others)].filter((x) => x !== f)), `${cap(full)} ${OBJ[inf.replace(/^(se |s')/, '')] || ''}.`.replace(' .', '.'));
  }
  const answers = lower ? both(sTxt, f) : [f, `${sTxt} ${f}`];
  if (tense === 'pc' && lower && ['je', 'tu', 'nous', 'vous'].includes(sTxt)) answers.push(...both(sTxt, form(inf, 'pc', i, { fem: !fem })));
  return text(`${label}: ${prompt}`, answers, `${cap(full)} ${OBJ[inf.replace(/^(se |s')/, '')] || ''}.`.replace(' .', '.'));
}
const pronSubj = () => { const i = pers(); const s = subjOf(i); return { subj: s, i, fem: s === 'elle' || s === 'elles' }; };
const nameSubj = () => { const [n, i, fem] = pick(NAMES_F); return { subj: n, i, fem }; };

const passeCompose = [
  (l) => sentenceTask(l, pick(PC_AVOIR_REG), 'pc', { ...pronSubj(), lead: pick(WHEN) }),
  (l) => sentenceTask(l, pick(PC_AVOIR_IRR), 'pc', { ...pronSubj(), lead: pick(WHEN) }),
  (l) => sentenceTask(l, pick(PC_ETRE), 'pc', { ...nameSubj(), lead: pick(WHEN) }),
  (l) => sentenceTask(l, pick(['se lever', 'se coucher', "s'amuser", 'se promener', 'se reposer', "s'habiller", 'se dépêcher']), 'pc', { ...(Math.random() < 0.5 ? nameSubj() : pronSubj()), lead: pick(WHEN) }),
  (l) => { const v = pick(PC_AVOIR_IRR.concat(['aller', 'venir', 'partir', 'naître'].filter((x) => x !== 'naître'))); const pp = form(v, 'pc', 2).split(' ').pop(); if (l === 0) { let b = v.slice(0, -2); if (/[aeiou]$/.test(b)) b = b.slice(0, -1); return mc(`Wie heißt das participe passé von „${v}“?`, pp, [`${b}é`, `${b}u`, `${b}is`, `${b}i`].filter((x) => x !== pp && !/(uu|ii)$/.test(x)), `${v} → ${pp}.`); } return text(`Wie heißt das participe passé von „${v}“?`, [pp], `${v} → ${pp}.`); },
  () => { const v = pick([...PC_AVOIR_REG.slice(0, 8), ...PC_AVOIR_IRR.slice(0, 10), ...PC_ETRE]); const etre = PC_ETRE.includes(v); return mc(`Welches Hilfsverb braucht „${v}“ im passé composé?`, etre ? 'être' : 'avoir', [etre ? 'avoir' : 'être'], etre ? 'Verben der Bewegung und Zustandsänderung (aller, venir, partir, arriver, rester …) und alle reflexiven Verben bilden das passé composé mit être.' : 'Die meisten Verben bilden das passé composé mit avoir.'); },
  (l) => {
    const v = pick(['regarder', 'faire', 'voir', 'finir', 'prendre', 'lire', 'aller', 'partir']); const i = pick([0, 2, 3]); const s = i === 2 ? pick(['il', 'elle']) : SUBJ[i]; const fem = s === 'elle';
    const [aux, pp] = form(v, 'pc', i, { fem }).split(' ');
    const o = OBJ[v]; const no = o.replace(/^(un|une|des) (\S)/, (m, a, c) => (/[aeiouéèh]/i.test(c) ? `d'${c}` : `de ${c}`));
    const neg = `${s === 'je' ? 'je' : s} ${/^[aeiouéèêh]/.test(aux) ? "n'" : 'ne '}${aux} pas ${pp}`;
    const pos = withSubject(s, `${aux} ${pp}`);
    const why = `Im passé composé umschließt ne … pas das Hilfsverb.${no !== o ? ' Nach der Verneinung wird un/une/des zu de.' : ''}`;
    if (l === 0) return mc(`Verneine: ${cap(pos)} ${o}.`, `${cap(neg)} ${no}.`, [`${cap(s)} ${/^[aeiouéèêh]/.test(aux) ? "n'" : 'ne '}${aux} ${pp} pas ${no}.`, `${cap(s)} ne pas ${aux} ${pp} ${no}.`, no !== o ? `${cap(neg)} ${o}.` : `${cap(pos)} pas ${o}.`], why);
    return text(`Verneine: ${cap(pos)} ${o}.`, [`${cap(neg)} ${no}`], `${cap(neg)} ${no}. ${why}`);
  },
  Object.assign(() => { const [d, f] = pick([['Ich habe einen Film gesehen.', 'J’ai vu un film.'], ['Wir sind ins Kino gegangen.', 'Nous sommes allés au cinéma.'], ['Sie (Léa) ist spät nach Hause gekommen.', 'Léa est rentrée tard.'], ['Hast du das Buch gelesen?', 'Tu as lu le livre ?'], ['Ich habe meine Hausaufgaben gemacht.', 'J’ai fait mes devoirs.'], ['Sie (Plural, männlich) sind um 8 Uhr aufgestanden.', 'Ils se sont levés à huit heures.']]); const extra = f.includes('Nous sommes allés') ? ['Nous sommes allées au cinéma.', 'On est allés au cinéma.'] : f.includes('Tu as lu') ? ['Est-ce que tu as lu le livre ?', 'As-tu lu le livre ?'] : f.includes('à huit heures') ? ['Ils se sont levés à 8 heures.', 'Ils se sont levés à 8 h.'] : []; return text(`Übersetze: ${d}`, [f, ...extra], f); }, { min: 2 }),
];

const IMP_REG = ['habiter', 'jouer', 'regarder', 'aimer', 'parler', 'écouter', 'travailler', 'chanter', 'danser', 'finir', 'attendre', 'entendre'];
const IMP_IRR = ['être', 'avoir', 'faire', 'aller', 'prendre', 'voir', 'lire', 'écrire', 'dire', 'connaître', 'vivre', 'pouvoir', 'vouloir', 'savoir', 'venir', 'dormir', 'partir'];
const HABIT = ['Autrefois', 'D’habitude', 'Chaque été', 'Tous les dimanches', 'À cette époque', 'Avant'];
const imparfaitTopic = [
  (l) => sentenceTask(l, pick(IMP_REG), 'imparfait', { ...pronSubj(), lead: pick(HABIT) }),
  (l) => sentenceTask(l, pick(IMP_IRR), 'imparfait', { ...pronSubj(), lead: pick(HABIT) }),
  () => { const i = pers(); const endings = ['-ais', '-ais', '-ait', '-ions', '-iez', '-aient']; return mc(`Welche Imparfait-Endung gehört zu „${SUBJ_LABEL[i]}“?`, endings[i], [...new Set(endings)].filter((x) => x !== endings[i]), 'Endungen: -ais, -ais, -ait, -ions, -iez, -aient.'); },
  (l) => { const v = pick(['faire', 'prendre', 'boire', 'finir', 'voir', 'lire', 'écrire', 'dire', 'vivre', 'connaître'].filter((x) => x !== 'boire')); const nous = form(v, 'present', 3); const st = nous.slice(0, -3); const wrong = [v.replace(/(er|ir|re|oir|tre)$/, ''), form(v, 'present', 0).replace(/s$|t$/, ''), v.slice(0, -1)].filter((x) => x !== st); return l === 0 ? mc(`Wie heißt der Imparfait-Stamm von „${v}“? (Tipp: nous ${nous})`, `${st}-`, [...new Set(wrong)].map((x) => `${x}-`), `nous ${nous} → Stamm ${st}-.`) : text(`Wie heißt der Imparfait-Stamm von „${v}“? (ohne Bindestrich)`, [st, `${st}-`], `Von der nous-Form: nous ${nous} → ${st}-.`); },
  () => { const i = pers(); const f = form('être', 'imparfait', i); return mc(`Imparfait von être: ${SUBJ_LABEL[i]} …`, f, [form('être', 'present', i), form('être', 'futur', i), `ét${['e', 'es', 'e', 'ons', 'ez', 'ent'][i]}`].filter((x) => x !== f), 'être ist die einzige Ausnahme: Stamm ét-.'); },
  () => { const [sit, ans] = pick([['eine Gewohnheit in der Vergangenheit („jeden Sonntag …“)', 'imparfait'], ['eine Beschreibung („das Wetter war schön“)', 'imparfait'], ['ein einmaliges Ereignis („plötzlich klingelte es“)', 'passé composé'], ['eine Handlung, die gerade lief, als etwas passierte', 'imparfait'], ['eine abgeschlossene Handlung („gestern habe ich …“)', 'passé composé'], ['eine Aufzählung aufeinanderfolgender Handlungen', 'passé composé']]); return mc(`Welche Zeit passt für ${sit}?`, ans, [ans === 'imparfait' ? 'passé composé' : 'imparfait'], ans === 'imparfait' ? 'Imparfait: Hintergrund, Beschreibung, Gewohnheit, laufende Handlung.' : 'Passé composé: einmalige oder abgeschlossene Ereignisse, Handlungskette.'); },
  (l) => {
    const t = pick([
      ['Tous les jours, je … (jouer) au tennis.', 'jouer', 0, 'imparfait', 'je'], ['Soudain, le téléphone … (sonner).', 'parler', 2, 'pc', 'il', 'a sonné', 'sonnait'],
      ['Hier soir, nous … (regarder) un film.', 'regarder', 3, 'pc', 'nous'], ['Il … (faire) beau et le ciel était bleu.', 'faire', 2, 'imparfait', 'il'],
      ['Pendant que je lisais, mon frère … (arriver).', 'arriver', 2, 'pc', 'il'], ['D’habitude, elles … (prendre) le bus.', 'prendre', 5, 'imparfait', 'elles'],
      ['Quand j’étais petit, j’… (avoir) un chien.', 'avoir', 0, 'imparfait', 'je'], ['Un jour, Léa … (tomber) dans la rue.', 'tomber', 2, 'pc', 'elle'],
    ]);
    const [sent, v, i, tense, s, fixedPc, fixedImp] = t;
    const right = fixedPc ? (tense === 'pc' ? fixedPc : fixedImp) : form(v, tense, i, { fem: s === 'elle' || s === 'elles' });
    const other = fixedPc ? (tense === 'pc' ? fixedImp : fixedPc) : form(v, tense === 'pc' ? 'imparfait' : 'pc', i, { fem: s === 'elle' || s === 'elles' });
    const why = tense === 'pc' ? 'Einmaliges Ereignis (Signal: soudain, hier, un jour …) → passé composé.' : 'Gewohnheit oder Beschreibung (Signal: tous les jours, d’habitude, quand j’étais …) → imparfait.';
    const display = right.startsWith('a') && s === 'je' ? right : right;
    if (l < 2) return mc(sent, display, [other], why);
    return text(sent, [right, right.replace(/^ai /, "j'ai ")], why);
  },
  Object.assign(() => { const [d, f] = pick([['Als ich klein war, spielte ich oft Fußball.', 'Quand j’étais petit, je jouais souvent au foot.'], ['Es war kalt und es regnete.', 'Il faisait froid et il pleuvait.'], ['Früher wohnten wir in Lyon.', 'Avant, nous habitions à Lyon.']]); const extra = f.includes('petit') ? ['Quand j’étais petite, je jouais souvent au foot.', 'Quand j’étais petit, je jouais souvent au football.'] : f.includes('Avant') ? ['Autrefois, nous habitions à Lyon.'] : []; return text(`Übersetze: ${d}`, [f, ...extra], f); }, { min: 2 }),
];

export const PATTERNS_FR9 = {
  f9_wdh: wdh, f9_laender: laender, f9_reflexiv: reflexiv, f9_y: pronomY,
  f9_bild: bild, f9_imparfait: imparfait, f9_pcimp: pcImp,
  f9_objekte: objekte, f9_indirekt: indirekt, f9_adverb: adverb,
  f9_quebec: quebec, f9_relief: relief, f9_vergleich: vergleich,
  f9_diskussion: diskussion, f9_subjonctif: subjonctif, f9_film: film,
  f9_en: modEn, f9_futur: modFutur, f9_cond: modCond, f9_pqp: modPqp,
  f9_passecompose: passeCompose, f9_imparfait2: imparfaitTopic,
};
