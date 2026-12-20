// Kleine Konjugations-Engine für Französisch (Klasse 9).
// Personen: 0 je, 1 tu, 2 il/elle/on, 3 nous, 4 vous, 5 ils/elles.

const ER = ['parler', 'aimer', 'habiter', 'visiter', 'regarder', 'jouer', 'chanter', 'arriver', 'rester', 'entrer', 'tomber', 'rentrer',
  'écouter', 'préparer', 'travailler', 'danser', 'chercher', 'trouver', 'rencontrer', 'raconter', 'montrer', 'décider', 'oublier',
  'quitter', 'penser', 'demander', 'inviter', 'retrouver', 'organiser', 'donner', 'fêter', 'expliquer', 'discuter', 'aider'];
const ETRE_VERBS = ['arriver', 'rester', 'entrer', 'tomber', 'rentrer', 'aller', 'venir', 'revenir', 'partir', 'sortir', 'descendre', 'devenir'];
const IR = ['finir', 'choisir', 'réussir'];
const RE = ['attendre', 'vendre', 'répondre', 'entendre', 'descendre'];
const REFL_ER = ['se laver', 'se coucher', 'se réveiller', "s'habiller", "s'amuser", 'se dépêcher', 'se reposer', 'se doucher', "s'intéresser", "s'entendre"];

const IRREG = {
  être: { p: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], pp: 'été', fut: 'ser', imp: 'ét', subj: ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'] },
  avoir: { p: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], pp: 'eu', fut: 'aur', subj: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'] },
  aller: { p: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], pp: 'allé', fut: 'ir', subj: ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'] },
  faire: { p: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], pp: 'fait', fut: 'fer', subj: ['fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent'] },
  venir: { p: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], pp: 'venu', fut: 'viendr' },
  revenir: { p: ['reviens', 'reviens', 'revient', 'revenons', 'revenez', 'reviennent'], pp: 'revenu', fut: 'reviendr' },
  devenir: { p: ['deviens', 'deviens', 'devient', 'devenons', 'devenez', 'deviennent'], pp: 'devenu', fut: 'deviendr' },
  prendre: { p: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], pp: 'pris', fut: 'prendr' },
  apprendre: { p: ['apprends', 'apprends', 'apprend', 'apprenons', 'apprenez', 'apprennent'], pp: 'appris', fut: 'apprendr' },
  comprendre: { p: ['comprends', 'comprends', 'comprend', 'comprenons', 'comprenez', 'comprennent'], pp: 'compris', fut: 'comprendr' },
  pouvoir: { p: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], pp: 'pu', fut: 'pourr', subj: ['puisse', 'puisses', 'puisse', 'puissions', 'puissiez', 'puissent'] },
  vouloir: { p: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], pp: 'voulu', fut: 'voudr', subj: ['veuille', 'veuilles', 'veuille', 'voulions', 'vouliez', 'veuillent'] },
  devoir: { p: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], pp: 'dû', fut: 'devr' },
  savoir: { p: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], pp: 'su', fut: 'saur', subj: ['sache', 'saches', 'sache', 'sachions', 'sachiez', 'sachent'] },
  connaître: { p: ['connais', 'connais', 'connaît', 'connaissons', 'connaissez', 'connaissent'], pp: 'connu', fut: 'connaîtr', alt: { connaît: 'connait', connaîtra: 'connaitra' } },
  courir: { p: ['cours', 'cours', 'court', 'courons', 'courez', 'courent'], pp: 'couru', fut: 'courr' },
  vivre: { p: ['vis', 'vis', 'vit', 'vivons', 'vivez', 'vivent'], pp: 'vécu', fut: 'vivr' },
  construire: { p: ['construis', 'construis', 'construit', 'construisons', 'construisez', 'construisent'], pp: 'construit', fut: 'construir' },
  conduire: { p: ['conduis', 'conduis', 'conduit', 'conduisons', 'conduisez', 'conduisent'], pp: 'conduit', fut: 'conduir' },
  ouvrir: { p: ['ouvre', 'ouvres', 'ouvre', 'ouvrons', 'ouvrez', 'ouvrent'], pp: 'ouvert', fut: 'ouvrir' },
  offrir: { p: ['offre', 'offres', 'offre', 'offrons', 'offrez', 'offrent'], pp: 'offert', fut: 'offrir' },
  découvrir: { p: ['découvre', 'découvres', 'découvre', 'découvrons', 'découvrez', 'découvrent'], pp: 'découvert', fut: 'découvrir' },
  dire: { p: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], pp: 'dit', fut: 'dir' },
  lire: { p: ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'], pp: 'lu', fut: 'lir' },
  écrire: { p: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'], pp: 'écrit', fut: 'écrir' },
  voir: { p: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], pp: 'vu', fut: 'verr' },
  mettre: { p: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'], pp: 'mis', fut: 'mettr' },
  partir: { p: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'], pp: 'parti', fut: 'partir' },
  sortir: { p: ['sors', 'sors', 'sort', 'sortons', 'sortez', 'sortent'], pp: 'sorti', fut: 'sortir' },
  dormir: { p: ['dors', 'dors', 'dort', 'dormons', 'dormez', 'dorment'], pp: 'dormi', fut: 'dormir' },
  'se lever': { p: ['lève', 'lèves', 'lève', 'levons', 'levez', 'lèvent'], pp: 'levé', fut: 'lèver' },
  'se promener': { p: ['promène', 'promènes', 'promène', 'promenons', 'promenez', 'promènent'], pp: 'promené', fut: 'promèner' },
  'se souvenir': { p: ['souviens', 'souviens', 'souvient', 'souvenons', 'souvenez', 'souviennent'], pp: 'souvenu', fut: 'souviendr' },
};

function build(inf) {
  const refl = /^(se |s')/.test(inf);
  const base = inf.replace(/^(se |s')/, '');
  let v;
  if (IRREG[inf]) v = { ...IRREG[inf] };
  else if (IRREG[base]) v = { ...IRREG[base] };
  else if (base.endsWith('er')) { const s = base.slice(0, -2); v = { p: [`${s}e`, `${s}es`, `${s}e`, `${s}ons`, `${s}ez`, `${s}ent`], pp: `${s}é`, fut: base }; }
  else if (IR.includes(base)) { const s = base.slice(0, -2); v = { p: [`${s}is`, `${s}is`, `${s}it`, `${s}issons`, `${s}issez`, `${s}issent`], pp: `${s}i`, fut: base }; }
  else if (base.endsWith('re')) { const s = base.slice(0, -2); v = { p: [`${s}s`, `${s}s`, s, `${s}ons`, `${s}ez`, `${s}ent`], pp: `${s}u`, fut: `${s}r` }; }
  else throw new Error(`Unbekanntes Verb: ${inf}`);
  v.inf = inf; v.base = base; v.refl = refl;
  v.aux = refl || ETRE_VERBS.includes(base) ? 'être' : 'avoir';
  return v;
}
export const VERB = (inf) => build(inf);
export const VERBS_ER = ER; export const VERBS_IR = IR; export const VERBS_RE = RE; export const VERBS_REFL = REFL_ER;
export const IRREGULAR = Object.keys(IRREG).filter((k) => !k.startsWith('se '));

const vowel = (w) => /^[aeiouyéèêàâîôûh]/i.test(w);
export const SUBJ = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
const REFLP = ['me', 'te', 'se', 'nous', 'vous', 'se'];
const IMP_END = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];
const FUT_END = ['ai', 'as', 'a', 'ons', 'ez', 'ont'];

// Verbform ohne Subjekt (bei reflexiven Verben mit Pronomen)
export function form(inf, tense, i, { fem = false, subject } = {}) {
  const v = build(inf);
  const withRefl = (f) => (v.refl ? `${vowel(f) && i !== 3 && i !== 4 ? `${REFLP[i][0]}'` : `${REFLP[i]} `}${f}` : f);
  const pres = (vv, k) => vv.p[k];
  if (tense === 'present') return withRefl(pres(v, i));
  if (tense === 'imparfait') { const st = v.imp || pres(v, 3).slice(0, -3); return withRefl(st + IMP_END[i]); }
  if (tense === 'futur') return withRefl(v.fut + FUT_END[i]);
  if (tense === 'conditionnel') return withRefl(v.fut + IMP_END[i]);
  if (tense === 'subjonctif') {
    if (v.subj) return withRefl(v.subj[i]);
    const f = i === 3 || i === 4 ? pres(v, 3).slice(0, -3) + (i === 3 ? 'ions' : 'iez') : pres(v, 5).slice(0, -3) + ['e', 'es', 'e', '', '', 'ent'][i];
    return withRefl(f);
  }
  if (tense === 'pc' || tense === 'pqp') {
    const auxV = build(v.aux);
    const aux = tense === 'pc' ? auxV.p[i] : (auxV.imp || auxV.p[3].slice(0, -3)) + IMP_END[i];
    let pp = v.pp;
    if (v.aux === 'être') pp += (fem ? 'e' : '') + (i >= 3 ? 's' : '');
    const core = `${aux} ${pp}`;
    if (!v.refl) return core;
    return `${vowel(aux) && i !== 3 && i !== 4 ? `${REFLP[i][0]}'` : `${REFLP[i]} `}${core}`;
  }
  throw new Error(`Unbekannte Zeit: ${tense}`);
}

// Subjekt + Verbform, mit Apostroph bei "je"
export function withSubject(subject, f) {
  if (/^je$/i.test(subject) && vowel(f)) return `${subject[0]}'${f}`;
  return `${subject} ${f}`;
}

// Weitere zulässige Schreibweisen (Rechtschreibreform)
export function alternatives(s) {
  const out = [s];
  if (s.includes('connaît')) out.push(s.replace('connaît', 'connait'));
  if (s.includes('connaîtr')) out.push(s.replace('connaîtr', 'connaitr'));
  return out;
}
