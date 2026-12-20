// Prüft die französische Konjugation gegen bekannte Formen.
import assert from 'node:assert/strict';
import { form, withSubject } from '../js/verbs-fr.js';

const cases = [
  ['parler', 'present', 3, 'parlons'], ['finir', 'present', 5, 'finissent'], ['attendre', 'present', 2, 'attend'],
  ['être', 'present', 4, 'êtes'], ['aller', 'present', 5, 'vont'], ['faire', 'present', 4, 'faites'],
  ['se lever', 'present', 0, 'me lève'], ['se lever', 'present', 3, 'nous levons'], ["s'habiller", 'present', 2, "s'habille"],
  ['connaître', 'present', 2, 'connaît'], ['courir', 'present', 1, 'cours'], ['vivre', 'present', 5, 'vivent'],
  ['construire', 'present', 3, 'construisons'], ['conduire', 'present', 5, 'conduisent'], ['ouvrir', 'present', 0, 'ouvre'],
  ['savoir', 'present', 3, 'savons'], ['écrire', 'present', 4, 'écrivez'],
  ['parler', 'imparfait', 0, 'parlais'], ['être', 'imparfait', 3, 'étions'], ['faire', 'imparfait', 5, 'faisaient'], ['finir', 'imparfait', 2, 'finissait'],
  ['parler', 'futur', 3, 'parlerons'], ['aller', 'futur', 0, 'irai'], ['venir', 'futur', 2, 'viendra'], ['être', 'futur', 5, 'seront'], ['attendre', 'futur', 1, 'attendras'],
  ['aimer', 'conditionnel', 0, 'aimerais'], ['pouvoir', 'conditionnel', 4, 'pourriez'], ['vouloir', 'conditionnel', 2, 'voudrait'],
  ['parler', 'subjonctif', 0, 'parle'], ['finir', 'subjonctif', 3, 'finissions'], ['venir', 'subjonctif', 1, 'viennes'], ['venir', 'subjonctif', 3, 'venions'],
  ['être', 'subjonctif', 2, 'soit'], ['avoir', 'subjonctif', 3, 'ayons'], ['aller', 'subjonctif', 5, 'aillent'], ['faire', 'subjonctif', 0, 'fasse'],
  ['pouvoir', 'subjonctif', 1, 'puisses'], ['savoir', 'subjonctif', 4, 'sachiez'], ['prendre', 'subjonctif', 5, 'prennent'], ['partir', 'subjonctif', 3, 'partions'],
  ['regarder', 'pc', 0, 'ai regardé'], ['aller', 'pc', 5, 'sont allés'], ['vivre', 'pc', 2, 'a vécu'], ['courir', 'pc', 3, 'avons couru'],
  ['finir', 'pqp', 0, 'avais fini'], ['partir', 'pqp', 3, 'étions partis'],
];
for (const [v, t, i, want] of cases) assert.equal(form(v, t, i), want, `${v} ${t} ${i}`);
assert.equal(form('se lever', 'pc', 2, { fem: true }), "s'est levée");
assert.equal(form("s'amuser", 'pc', 5, { fem: true }), 'se sont amusées');
assert.equal(withSubject('je', form('habiter', 'present', 0)), "j'habite");
assert.equal(withSubject('je', form('aller', 'pc', 0)), 'je suis allé');
assert.equal(withSubject('je', form('avoir', 'imparfait', 0)), "j'avais");
console.log('Französische Verben in Ordnung.');
