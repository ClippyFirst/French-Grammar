import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const contentDir = fileURLToPath(new URL('../src/content/fr/', import.meta.url));

test('canonical capitalization article preserves the Ukrainian-L1 contrast from its legacy overview', () => {
  const source = fs.readFileSync(path.join(contentDir, 'capitalization.md'), 'utf8');
  assert.match(source, /^contrastive_uk: high$/m);
  assert.match(source, /^## Український контраст$/m);
  assert.match(source, /un Français/);
  assert.match(source, /француз/);
  assert.match(source, /lundi/);
  assert.match(source, /Académie française/);
});

test('reported-narrative preserves the direct-speech referent ambiguity diagnostic', () => {
  const source = fs.readFileSync(path.join(contentDir, 'reported-narrative.md'), 'utf8');
  assert.match(source, /Paul a dit\s*:\s*[«"]\s*Il viendra demain/);
  assert.match(source, /il[^\n]*(?:не можна|не слід|не треба)[^\n]*(?:Поля|мовця|референт)/i);
});

test('indirect-question canonical owner distinguishes embedded si from direct est-ce que', () => {
  const source = fs.readFileSync(path.join(contentDir, 'indirect-question.md'), 'utf8');
  assert.match(source, /Je demande s'il vient/);
  assert.match(source, /не переносіть до підрядної частини всю форму \*\*est-ce que\*\*/i);
  assert.match(source, /нейтральному стандартному письмі уникайте/i);
});


test('FR-726 consolidates body-part and clothing possession diagnostics and retires the legacy overview', () => {
  const source = fs.readFileSync(path.join(contentDir, 'body-parts-definite-contrast.md'), 'utf8');
  for (const phrase of [
    'son manteau',
    'le manteau sur le dos',
    'Elle a les yeux fermés.',
    'Elle a les cheveux mouillés.',
    'Il a les manches retroussées.',
    'Je lave mes mains, pas les tiennes.',
    'Ils se sont lavé les mains.',
    'participe passé',
    'pronominal-participle-agreement',
  ]) assert.ok(source.includes(phrase), `FR-726 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'possession-body-parts-clothes.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[body-parts-definite-contrast\]$/m);
  assert.ok(legacy.includes('canonical_ids: []'));
});


test('concession canonical owner preserves avoir beau tense contrasts from the legacy page', () => {
  const source = fs.readFileSync(path.join(contentDir, 'concession.md'), 'utf8');
  assert.match(source, /J[’']avais beau chercher/);
  assert.match(source, /J[’']aurai beau chercher/);
  assert.match(source, /J[’']ai beau travailler/);
  assert.match(source, /інфінітив/);
});


test('FR-618 preserves the futur antérieur to conditionnel passé contrast from the legacy article', () => {
  const source = fs.readFileSync(path.join(contentDir, 'reported-speech-conditionnel.md'), 'utf8');
  assert.match(source, /J[’']aurai terminé avant midi/);
  assert.match(source, /Il a dit qu[’']il aurait terminé avant midi/);
  assert.match(source, /futur antérieur/);
  assert.match(source, /conditionnel passé/);
});


test('FR-611 preserves the distinct free-indirect-discourse explanation from the legacy overview', () => {
  const source = fs.readFileSync(path.join(contentDir, 'reported-narrative.md'), 'utf8');
  assert.match(source, /discours indirect libre/i);
  assert.match(source, /не потребує обов'язкового дієслова введення та підрядного сполучника/i);
  assert.match(source, /подвійна перспектива/i);
  assert.match(source, /Pourquoi avait-elle encore laissé la lumière allumée/);
});


test('FR-721 consolidates perception-infinitive diagnostics and retires both legacy pages', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'perception-infinitive-complement.md'), 'utf8');
  for (const phrase of [
    'Je vois Paul sortir',
    'Je vois sortir Paul',
    'Je vois que Paul sort',
    'Je veux partir',
    'J\'entends les enfants rire',
    'Je le vois sortir',
    'Les personnes que j\'ai vues sortir',
    'Les chansons que j\'ai entendu chanter',
    'Українська природно використовує підрядну модель',
    'виконавцем інфінітивної дії',
    'не як уже затверджене урядом Квебеку правило',
  ]) assert.ok(canonical.includes(phrase), `FR-721 must preserve: ${phrase}`);

  for (const legacySlug of ['perception-infinitive', 'perception-verbs-infinitive']) {
    const legacy = fs.readFileSync(path.join(contentDir, `${legacySlug}.md`), 'utf8');
    assert.match(legacy, /^status: deprecated$/m);
    assert.match(legacy, /^related: \[perception-infinitive-complement\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));
  }

  for (const ownerSlug of ['infinitive-control', 'causative-faire-infinitive']) {
    const owner = fs.readFileSync(path.join(contentDir, `${ownerSlug}.md`), 'utf8');
    assert.match(owner, /^related:.*perception-infinitive-complement/m);
    assert.doesNotMatch(owner, /perception-verbs-infinitive/);
  }
});


test('FR-724 consolidates validated control diagnostics and retires the legacy support page', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'infinitive-control.md'), 'utf8');
  for (const phrase of [
    'Paul promet de revenir',
    'Marie décide de partir',
    'Nous refusons de répondre',
    'Marie demande à Paul de venir',
    'Je veux [PRO partir]',
    'Marie demande à Paul [PRO de venir]',
    'Avant de partir, Marie a fermé la porte',
    'Pour réussir, il faut travailler',
    'Sans regarder derrière elle, Marie est sortie',
    'Це **не французьке слово**',
    'хто є виконавцем або учасником інфінітивної події',
  ]) assert.ok(canonical.includes(phrase), `FR-724 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'control-infinitive.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[infinitive-control\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-484 consolidates avoir beau diagnostics and retires the legacy support page', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'concession.md'), 'utf8');
  for (const phrase of [
    'J’ai beau expliquer, il ne comprend pas.',
    'Elle a beau essayer, rien ne change.',
    'Il a beau courir, il n’arrive pas à l’heure.',
    'J’avais beau chercher, je ne trouvais rien.',
    'J’aurai beau chercher, je ne trouverai pas la solution.',
    'J’ai beau que je travaille.',
    'J’ai belle travailler.',
    'хоч як',
    'Слово *beau* тут не має звичайного прикметникового значення',
  ]) assert.ok(canonical.includes(phrase), `FR-484 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'avoir-beau.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[concession\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-048 consolidates capitalization diagnostics and retires the legacy overview', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'capitalization.md'), 'utf8');
  for (const phrase of [
    'un Français',
    'un auteur français',
    'lundi',
    'le français',
    'le président Macron',
    'La Condition humaine',
    'не кожне слово всередині назви автоматично пишеться з великої літери',
    'граматичний статус',
  ]) assert.ok(canonical.includes(phrase), `FR-048 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'capital-letters.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[capitalization\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-719 consolidates the complex verbal expressions guide and retires its legacy overview', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'verbal-periphrases.md'), 'utf8');
  for (const phrase of [
    'Elle commence à parler.',
    'Il continue à travailler.',
    'Nous cessons de discuter.',
    'commencer à faire',
    'cesser de faire',
    'Je vais à Paris.',
    'Je vais travailler.',
    'Elle vient de Lyon.',
    'Elle vient de partir.',
    'prendre une décision',
    'être en train de travailler',
    'Je ne vais pas le faire.',
    'Il venait de partir.',
    'функцію всієї конструкції',
    'Не кожне поєднання двох дієслів слід автоматично називати перифразою',
  ]) assert.ok(canonical.includes(phrase), `FR-719 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'complex-verbal-expressions.md'), 'utf8');
  assert.match(legacy, /^category: verbs$/m);
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[verbal-periphrases\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));
  assert.match(legacy, /Канонічній статті|канонічній статті/);
});


test('FR-188 consolidates the indefinite-pronoun reference and retires its legacy overview', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'indefinite-pronouns.md'), 'utf8');
  for (const phrase of [
    'Quelqu’un a laissé un message.',
    'Quelqu’un est venu.',
    'Personne n’est venu.',
    'C’est une personne sympathique',
    'quelque chose d’intéressant',
    'Rien n’est impossible.',
    'Chacun a son rôle.',
    'Aucun candidat n’a répondu.',
    'Plusieurs étudiants sont venus.',
    'Certains étudiants sont partis.',
    'Tous les étudiants sont venus',
    'Je ne vois personne.',
    'J’ai ___ à te dire.',
    'граматичний рід форми',
  ]) assert.ok(canonical.includes(phrase), `FR-188 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'pronouns-indefinite.md'), 'utf8');
  assert.match(legacy, /^category: pronouns$/m);
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[indefinite-pronouns\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-619 consolidates reported modality distinctions and retires the legacy support page', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'reported-speech-modality.md'), 'utf8');
  for (const phrase of [
    'Il a dit qu’il devait partir.',
    'Elle a dit qu’il devait être chez lui.',
    'Elle a dit qu’elle pouvait venir.',
    'Il a dit qu’il voulait partir.',
    'Il demande s’il faut que Marie vienne.',
    'Il a dit qu’il pourrait venir',
    'Le journal rapporte qu’il aurait démissionné.',
    'не доводить, що подія неправдива',
    'хто є джерелом модальної оцінки',
  ]) assert.ok(canonical.includes(phrase), `FR-619 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'modality-reported.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[reported-speech-modality\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-139 consolidates subject pronoun diagnostics and retires the dedicated legacy overview', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'pronouns-personal.md'), 'utf8');
  for (const phrase of [
    'Je travaille et après je vais à la maison.',
    'On est prêts',
    'On est prêtes',
    'On sommes prêts',
    'Vous êtes prêt, Monsieur.',
    'форма 3-ї особи однини',
    'реальною групою референтів',
  ]) assert.ok(canonical.includes(phrase), `FR-139 must preserve: ${phrase}`);

  assert.doesNotMatch(canonical, /\bpronouns-subject\b/);
  const legacy = fs.readFileSync(path.join(contentDir, 'pronouns-subject.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[pronouns-personal\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-422 consolidates ne-dropping boundaries and retires its legacy overview', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'spoken-ne-dropping.md'), 'utf8');
  for (const phrase of [
    'Je sais pas.',
    'Je ne sais pas.',
    'Je ne sais rien.',
    'Personne ne répond.',
    'Je ne vois personne.',
    'Je crains qu’il ne vienne.',
    'ne omission',
    'ne explétif',
    'рецептивна навичка',
    'J’ai pas vu le film.',
  ]) assert.ok(canonical.includes(phrase), `FR-422 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'ne-dropping.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[spoken-ne-dropping\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-740 consolidates hesitation, repair and interruption examples and retires the legacy overview', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'spoken-disfluency.md'), 'utf8');
  for (const phrase of [
    'Je voulais… est-ce que tu peux m’aider ?',
    'Je pense que… je crois plutôt que nous devrions partir.',
    'C’était à Lyon… enfin, près de Lyon.',
    'Il est arrivé mardi… non, mercredi.',
    'enfin, je veux dire',
    'Oui, je sais.',
    'не універсальні правила французької пунктуації',
    'черговості реплік',
  ]) assert.ok(canonical.includes(phrase), `FR-740 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'hesitation-self-correction.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[spoken-disfluency\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-616 consolidates temporal deixis examples and retires the legacy support page', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'reported-speech-time-markers.md'), 'utf8');
  for (const phrase of [
    'Il a dit qu’il était occupé à ce moment-là.',
    'Il a dit qu’il partirait lundi.',
    'Paul a dit lundi qu’il viendrait demain.',
    'aujourd’hui',
    'ce jour-là',
    'le lendemain',
    'la veille',
    'à ce moment-là',
    'точку відліку',
    'а не обов\'язкова таблиця',
  ]) assert.ok(canonical.includes(phrase), `FR-616 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'temporal-markers-reported.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[reported-speech-time-markers\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-614 consolidates the reported sequence guide while FR-601 retains general temporal concordance', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'reported-speech-sequence-of-tenses.md'), 'utf8');
  for (const phrase of [
    'Il dit qu’il travaille.',
    'Il a dit qu’il travaillait.',
    'Il dit qu’il a terminé.',
    'Il a dit qu’il avait terminé.',
    'Il dit qu’il viendra.',
    'Il a dit qu’il viendrait.',
    'futur dans le passé',
    'Il a dit que Paris est la capitale de la France.',
    'reported-speech-time-markers',
  ]) assert.ok(canonical.includes(phrase), `FR-614 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'reported-sequence.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[reported-speech-sequence-of-tenses\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));

  const temporal = fs.readFileSync(path.join(contentDir, 'temporal-concordance.md'), 'utf8');
  assert.match(temporal, /^title_uk: "Часова відповідність"$/m);
  assert.match(temporal, /^title_fr: "La concordance temporelle"$/m);
  assert.match(temporal, /^category: tense-aspect$/m);
  assert.match(temporal, /Визнач головну точку відліку/);
  assert.doesNotMatch(temporal, /Визнач модальне значення/);
});


test('FR-010 consolidates COD/COI and wider complément distinctions from the legacy guide', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'cod-coi-complements.md'), 'utf8');
  for (const phrase of [
    'Il se souvient de cette histoire.',
    'Je parle à Marie.',
    'Je lui parle.',
    'la maison de Pierre',
    'très rapidement',
    'J’aide Marie.',
    'Je l’aide.',
    'Je vais à Paris.',
    'доповнює іменник',
    'український відмінок не можна механічно переносити',
  ]) assert.ok(canonical.includes(phrase), `FR-010 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'grammatical-functions-cod-coi-complement.md'), 'utf8');
  assert.match(legacy, /^status: "deprecated"$/m);
  assert.match(legacy, /^related: \[cod-coi-complements\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-615 consolidates reported-pronoun reference diagnostics and retires the legacy support page', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'reported-speech-pronoun-shift.md'), 'utf8');
  for (const phrase of [
    'Marie a dit à Paul qu’**il** avait raison.',
    'Le professeur a dit aux étudiants',
    'Les étudiants ont dit qu’**ils** avaient compris.',
    'Marie m’a dit qu’**elle m’aiderait**.',
    'Marie a dit à Paul qu’**elle l’aiderait**.',
    'Paul a dit que c’était **son** livre.',
    'Quant à lui, il partirait',
    '## 4. Об\'єктні займенники',
    'присвійні форми',
    'склад групи',
  ]) assert.ok(canonical.includes(phrase), `FR-615 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'pronoun-shift-reported.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[reported-speech-pronoun-shift\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-618 separates future-in-the-past, conditional meaning and evidential conditionnel', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'reported-speech-conditionnel.md'), 'utf8');
  for (const phrase of [
    'Il dit qu’il partira demain.',
    'Il a dit qu’il partirait le lendemain.',
    'Il a dit qu’il aurait terminé avant midi.',
    'Il a dit qu’il aurait terminé s’il avait eu le temps.',
    'Le ministre aurait annoncé sa démission.',
    'не доказ неправдивості повідомлення',
    'conditionnel-evidential',
    'час дієслова введення',
  ]) assert.ok(canonical.includes(phrase), `FR-618 must preserve: ${phrase}`);

  const evidential = fs.readFileSync(path.join(contentDir, 'conditionnel-evidential.md'), 'utf8');
  assert.match(evidential, /^canonical_ids: \[FR-608\]$/m);
  assert.match(evidential, /Le ministre aurait démissionné/);

  const legacy = fs.readFileSync(path.join(contentDir, 'conditionnel-reported.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[reported-speech-conditionnel\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-724 control-infinitive legacy page has a single canonical disposition', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'infinitive-control.md'), 'utf8');
  for (const phrase of [
    'Marie demande à Paul de venir.',
    'Paul promet de revenir.',
    'J\'entends Paul chanter.',
    'Je laisse Paul entrer.',
    'Je fais travailler Paul.',
    'Avant de partir, Marie a fermé la porte.',
    'семантичним учасником інфінітивної події',
    'object control',
  ]) assert.ok(canonical.includes(phrase), `FR-724 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'control-infinitive.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[infinitive-control\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-457 consolidates non-interrogative inversion patterns and retires the legacy overview', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'inversion-outside-questions.md'), 'utf8');
  for (const phrase of [
    'Ainsi commence l’histoire.',
    'Peut-être viendra-t-il demain.',
    'Alors arriva le moment décisif.',
    'Sur la colline se dressait un vieux château.',
    '« Je reviendrai demain », dit Marie.',
    '« Attendez ! », cria-t-il.',
    'інформаційної структури',
    't euphonique',
  ]) assert.ok(canonical.includes(phrase), `FR-457 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'inversion.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[inversion-outside-questions\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));
});



test('FR-722 consolidates the faire-infinitive tutorial and retires its legacy page', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'causative-faire-infinitive.md'), 'utf8');
  for (const phrase of [
    'Je fais un gâteau.',
    'Je fais cuire un gâteau.',
    'Je fais réparer la voiture chez un spécialiste.',
    'Le directeur fait réparer la voiture par Paul.',
    'Je ferai réparer la voiture.',
    'Je faisais réparer la voiture.',
    'Les voitures que j’ai fait réparer.',
    'Les chansons que j’ai fait enregistrer.',
    '## Додаткові діагностики для faire + infinitif',
    '## Не всі каузативні значення = faire',
    '## Швидка перевірка',
  ]) assert.ok(canonical.includes(phrase), `FR-722 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'faire-infinitive.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[causative-faire-infinitive\]$/m);
  assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-735 consolidates both extraction overviews and preserves their distinct core examples', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'extraction-constructions.md'), 'utf8');
  for (const phrase of [
    'Tu as acheté quel livre ?',
    'Quel livre as-tu acheté ?',
    'La personne qui arrive est ma collègue.',
    'Le livre que j\'ai acheté',
    '## Додаткові базові приклади',
    '## 12. Відносні залежності з прийменником',
    '## 13. Порівняльні конструкції',
  ]) assert.ok(canonical.includes(phrase), `FR-735 must preserve: ${phrase}`);

  for (const slug of ['extraction', 'extraction-long-distance']) {
    const legacy = fs.readFileSync(path.join(contentDir, `${slug}.md`), 'utf8');
    assert.match(legacy, /^status: deprecated$/m);
    assert.ok(legacy.includes('related: [extraction-constructions]'));
    assert.ok(legacy.includes('canonical_ids: []'));
  }
});


test('FR-734 consolidates nominal and verbless utterance overviews without absorbing FR-733 terminology', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'elliptical-utterances.md'), 'utf8');
  for (const phrase of [
    'Deux billets pour Paris.',
    'Qui a appelé ?',
    'Après le déjeuner.',
    'Pas maintenant.',
    'Quelle surprise !',
    'Comme c’est beau !',
    'контекст та інтонація',
    'Не перетворюйте кожен фрагмент на повне речення',
  ]) assert.ok(canonical.includes(phrase), `FR-734 must preserve: ${phrase}`);

  const terminology = fs.readFileSync(path.join(contentDir, 'phrase-enonce.md'), 'utf8');
  assert.match(terminology, /syntagme/);
  assert.match(terminology, /énonciation/);

  for (const slug of ['nominal-utterances', 'verbless-nominal-utterances']) {
    const legacy = fs.readFileSync(path.join(contentDir, `${slug}.md`), 'utf8');
    assert.match(legacy, /^status: deprecated$/m);
    assert.match(legacy, /^related: \[elliptical-utterances\]$/m);
    assert.ok(legacy.includes('canonical_ids: []'));
  }
});


test('FR-705 preserves the unique passé composé / imparfait contrast and retires the orphan overview', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'tense-vs-aspect-ukrainian.md'), 'utf8');
  for (const phrase of [
    'Hier, j\'ai lu le livre.',
    'Quand j\'étais enfant, je lisais beaucoup.',
    'конкретне читання як цілісну подію',
    'звичку в минулому',
    'Короткий алгоритм',
    'часовий інтервал',
  ]) assert.ok(canonical.includes(phrase), `FR-705 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'passe-compose-vs-aspect.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[tense-vs-aspect-ukrainian\]$/m);
  assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-555 preserves pronominal participle agreement diagnostics and retires the legacy guide', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'pronominal-participle-agreement.md'), 'utf8');
  for (const phrase of [
    'Ils se sont succédé.',
    'L’action qu’elles se sont reprochée.',
    'Ils se sont souvenus de cette histoire.',
    'Elles se sont évanouies.',
    'La porte s’est ouverte.',
    'Український постфікс **-ся**',
    'se voir / se laisser',
  ]) assert.ok(canonical.includes(phrase), `FR-555 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'pronominal-participe-agreement.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[pronominal-participle-agreement\]$/m);
  assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-098 and FR-182 absorb the demonstrative overview with one legacy destination', () => {
  const determiners = fs.readFileSync(path.join(contentDir, 'demonstrative-determiners.md'), 'utf8');
  for (const phrase of [
    'ce héros',
    'ce livre-ci / ce livre-là',
    'не завжди є буквальним показником фізичної відстані',
  ]) assert.ok(determiners.includes(phrase), `FR-098 must preserve: ${phrase}`);

  const pronouns = fs.readFileSync(path.join(contentDir, 'demonstrative-pronouns.md'), 'utf8');
  for (const phrase of [
    'Je sais ce que tu veux.',
    'Je sais ce dont tu as besoin.',
    'Je comprends ce qui est important.',
    'Je prends celui qui est sur la table.',
    'Cela me paraît important',
    'Ça va; je n\'aime pas ça',
    'Ceci explique la différence',
  ]) assert.ok(pronouns.includes(phrase), `FR-182 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'pronouns-demonstrative.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[demonstrative-pronouns\]$/m);
  assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-446 and FR-178 preserve infinitive clitic placement and retire the combined overview', () => {
  const position = fs.readFileSync(path.join(contentDir, 'object-pronoun-position.md'), 'utf8');
  for (const phrase of [
    'Je vais la voir.',
    'Je veux lui parler.',
    'Je lui conseille de le lire',
    'Je vais le lui donner',
    'Je préfère ne pas le dire',
    'Je vais me lever',
    'Не узагальнюйте',
  ]) assert.ok(position.includes(phrase), `FR-446 must preserve: ${phrase}`);
  assert.ok(!position.includes('\\n'), 'FR-446 must use real Markdown line breaks');

  const yEn = fs.readFileSync(path.join(contentDir, 'y-en-infinitive.md'), 'utf8');
  for (const phrase of [
    'Je vais m\'y intéresser.',
    'Je vais en parler.',
    'Nous voulons y réfléchir.',
    'J\'y pense.',
    'Je pense partir demain',
  ]) assert.ok(yEn.includes(phrase), `FR-178 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'pronouns-infinitive.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[object-pronoun-position\]$/m);
  assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-610 preserves citation integrity diagnostics and retires the duplicate quoting overview', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'quotation.md'), 'utf8');
  for (const phrase of [
    'Il écrit : « Nous partirons demain. »',
    'Il écrit qu\'ils partiront le lendemain.',
    'Elle précise : « Le projet commence lundi. »',
    'Il qualifie cette décision de « nécessaire ».',
    'Не подавайте редакційну адаптацію як буквальну цитату',
  ]) assert.ok(canonical.includes(phrase), `FR-610 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'quoting.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[quotation\]$/m);
  assert.ok(legacy.includes('canonical_ids: []'));
});


test('indirect-speech remains a navigational hub for its specialized canonical owners', () => {
  const hub = fs.readFileSync(path.join(contentDir, 'indirect-speech.md'), 'utf8');
  for (const phrase of [
    '## Карта спеціалізованих довідників',
    './reported-narrative',
    './reported-speech-pronoun-shift',
    './reported-speech-sequence-of-tenses',
    './reported-speech-conditionnel',
    './reported-speech-modality',
    './reported-speech-time-markers',
    './reported-speech-place-markers',
    './indirect-questions',
    './direct-indirect-speech-punctuation',
    './quotation-punctuation',
  ]) assert.ok(hub.includes(phrase), `indirect-speech hub must link: ${phrase}`);
  assert.match(hub, /^status: review$/m);
  assert.ok(hub.includes('canonical_ids: []'));
});


test('FR-492 to FR-505 preserve relative-clause diagnostics and retire the legacy overview', () => {
  const structure = fs.readFileSync(path.join(contentDir, 'relative-clause-structure.md'), 'utf8');
  for (const phrase of [
    'Le livre dont je parle',
    'C’est cette affaire dont je parle',
    'C’est l’hôpital où il travaille',
    'Il a refusé de venir, ce qui nous a surpris.',
    './defining-relatives',
    './nonrestrictive-relatives',
    './relative-antecedent',
  ]) assert.ok(structure.includes(phrase), `FR-492 must preserve: ${phrase}`);

  const defining = fs.readFileSync(path.join(contentDir, 'defining-relatives.md'), 'utf8');
  assert.ok(defining.includes('Les étudiants qui ont réussi continueront.'));
  assert.ok(defining.includes('Le dossier qui contient les résultats'));

  const explanatory = fs.readFileSync(path.join(contentDir, 'nonrestrictive-relatives.md'), 'utf8');
  assert.ok(explanatory.includes('Paul, qui travaille à Lyon, vient demain.'));
  assert.ok(explanatory.includes('Пунктуація відображає різницю'));

  const antecedent = fs.readFileSync(path.join(contentDir, 'relative-antecedent.md'), 'utf8');
  for (const phrase of [
    'Le livre de mon professeur, que j’ai rencontré hier',
    'lequel semblait très inquiet',
    'ce qui nous a surpris',
    'Коли краще перебудувати речення',
  ]) assert.ok(antecedent.includes(phrase), `FR-505 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'relative-clauses.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[relative-clause-structure\]$/m);
  assert.ok(legacy.includes('canonical_ids: []'));
});


test('questions overview remains a navigational hub for FR-424–438', () => {
  const hub = fs.readFileSync(path.join(contentDir, 'questions.md'), 'utf8');
  for (const slug of ["questions-intonation","est-ce-que","inversion-questions","t-euphonique","qui-que-quoi-questions","quel-lequel","combien","comment","pourquoi","quand","ou-interrogative","questions-prepositions","indirect-questions","spoken-questions","rhetorical-questions"]) {
    assert.ok(hub.includes(`./${slug}`), `questions hub must link: ${slug}`);
  }
  assert.match(hub, /^status: review$/m);
  assert.ok(hub.includes('canonical_ids: []'));
});


test('complex-sentences remains a navigational hub for FR-463–494 and punctuation', () => {
  const hub = fs.readFileSync(path.join(contentDir, 'complex-sentences.md'), 'utf8');
  for (const slug of ["coordination","subordinate-after-verb","subordinate-after-adjective","subordinate-after-noun","cause","consequence","purpose","condition","time-clauses","opposition","concession","comparison-clauses","manner-clauses","restriction-clauses","quantity-clauses","tense-selection-subordinate","mood-selection-subordinate","temporal-agreement-subordinate","relative-clause-structure","defining-relatives","nonrestrictive-relatives","complex-sentence-punctuation"]) {
    assert.ok(hub.includes(`./${slug}`), `complex-sentences hub must link: ${slug}`);
  }
  assert.match(hub, /^status: review$/m);
  assert.ok(hub.includes('canonical_ids: []'));
});


test('FR-482 preserves temporal conjunction contrasts and retires the legacy overview', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'time-clauses.md'), 'utf8');
  for (const phrase of [
    'Quand tu arriveras, nous commencerons.',
    'Quand tu auras fini, nous partirons.',
    'Pendant que tu seras à Paris, je resterai ici.',
    'Avant que tu partes, préviens-moi.',
    'Après que tu auras fini, nous partirons.',
    'Si tu viens, nous parlerons.',
    'Depuis qu\'il est parti, je travaille seul.',
  ]) assert.ok(canonical.includes(phrase), `FR-482 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'temporal-conjunctions.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[time-clauses\]$/m);
  assert.ok(legacy.includes('canonical_ids: []'));
});


test('subordination remains a navigational hub for FR-475–494 and FR-511', () => {
  const hub = fs.readFileSync(path.join(contentDir, 'subordination.md'), 'utf8');
  for (const slug of ["subordinate-after-verb","subordinate-after-adjective","subordinate-after-noun","cause","consequence","purpose","condition","time-clauses","opposition","concession","comparison-clauses","manner-clauses","restriction-clauses","quantity-clauses","tense-selection-subordinate","mood-selection-subordinate","temporal-agreement-subordinate","relative-clause-structure","defining-relatives","nonrestrictive-relatives","infinitive-subordination"]) {
    assert.ok(hub.includes(`./${slug}`), `subordination hub must link: ${slug}`);
  }
  assert.match(hub, /^status: review$/m);
  assert.ok(hub.includes('canonical_ids: []'));
});


test('sentence-structure remains a hub and word-order content is consolidated into canonical owners', () => {
  const hub = fs.readFileSync(path.join(contentDir, 'sentence-structure.md'), 'utf8');
  for (const slug of ['subject-predicate-object', 'basic-word-order', 'svo-word-order', 'subject-predicate', 'nominal-predicate', 'cod-coi-cc-position', 'object-pronoun-position', 'adverb-position', 'circumstantial-position', 'noun-group-expansion', 'verb-group-expansion']) {
    assert.ok(hub.includes(`./${slug}`), `sentence-structure hub must link: ${slug}`);
  }
  assert.ok(hub.includes('./information-structure'));
  assert.ok(hub.includes('./dislocation'));
  assert.match(hub, /^status: review$/m);
  assert.ok(hub.includes('canonical_ids: []'));

  const nominal = fs.readFileSync(path.join(contentDir, 'nominal-predicate.md'), 'utf8');
  assert.ok(nominal.includes('C\'est mon frère.'));
  assert.ok(nominal.includes('Il est médecin.'));
  const clitics = fs.readFileSync(path.join(contentDir, 'object-pronoun-position.md'), 'utf8');
  for (const phrase of ['Je ne le vois pas.', 'Je l\'ai vue.', 'Je veux le voir.', 'Je veux lui parler.']) {
    assert.ok(clitics.includes(phrase), `FR-446 must preserve: ${phrase}`);
  }
  const circumstances = fs.readFileSync(path.join(contentDir, 'circumstantial-position.md'), 'utf8');
  assert.ok(circumstances.includes('Hier, nous avons travaillé jusqu\'à minuit.'));
  assert.ok(circumstances.includes('À Paris, je prends souvent le métro.'));

  for (const slug of ['basic-word-order', 'subject-predicate', 'svo-word-order', 'nominal-predicate', 'object-pronoun-position', 'adverb-position', 'circumstantial-position']) {
    const content = fs.readFileSync(path.join(contentDir, `${slug}.md`), 'utf8');
    assert.ok(!content.includes('\\n'), `${slug} must use real Markdown line breaks`);
  }

  const legacy = fs.readFileSync(path.join(contentDir, 'word-order.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[basic-word-order\]$/m);
  assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-014, FR-059–060 and FR-696 preserve semantic-gender distinctions and retire the legacy overview', () => {
  const grammatical = fs.readFileSync(path.join(contentDir, 'grammatical-gender-number.md'), 'utf8');
  for (const phrase of ['la table', 'le soleil', 'une personne', 'un étudiant / une étudiante', 'un collègue / une collègue']) {
    assert.ok(grammatical.includes(phrase), `FR-014 must preserve: ${phrase}`);
  }

  const nouns = fs.readFileSync(path.join(contentDir, 'noun-gender.md'), 'utf8');
  for (const phrase of ['un journaliste / une journaliste', 'un acteur / une actrice', 'Назви професій і функцій']) {
    assert.ok(nouns.includes(phrase), `FR-059/060 must preserve: ${phrase}`);
  }

  const contrast = fs.readFileSync(path.join(contentDir, 'fr-gender-vs-ukrainian-gender.md'), 'utf8');
  for (const phrase of ['le problème', 'une personne', 'біологічної статі']) {
    assert.ok(contrast.includes(phrase), `FR-696 must preserve: ${phrase}`);
  }

  const legacy = fs.readFileSync(path.join(contentDir, 'semantic-gender.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[grammatical-gender-number\]$/m);
  assert.ok(legacy.includes('canonical_ids: []'));
});


test('reading-rules remains an umbrella navigation page for FR-018–032', () => {
  const hub = fs.readFileSync(path.join(contentDir, 'reading-rules.md'), 'utf8');
  for (const slug of ["grapheme-phoneme","vowels-consonants","open-closed-vowels","nasal-vowels","semivowels","french-r","syllable-structure","stress-prosody","intonation-contours","schwa","final-silent-vowels","final-silent-consonants","liaison","enchainement","elision"]) {
    assert.ok(hub.includes(`./${slug}`), `reading-rules hub must link: ${slug}`);
  }
  assert.match(hub, /^status: review$/m);
  assert.ok(hub.includes('canonical_ids: []'));
});


test('FR-028 and FR-029 preserve the silent-final-letter contrasts and retire both legacy overviews', () => {
  const consonants = fs.readFileSync(path.join(contentDir, 'final-silent-consonants.md'), 'utf8');
  for (const phrase of ['petit* [pəti]', 'grand* [ɡʁɑ̃]', 'il parle* / *ils parlent', 'C, R, F, L']) {
    assert.ok(consonants.includes(phrase), `FR-029 must preserve: ${phrase}`);
  }

  const vowels = fs.readFileSync(path.join(contentDir, 'final-silent-vowels.md'), 'utf8');
  for (const phrase of ['petite* [pətit]', 'grande* [ɡʁɑ̃d]', 'schwa /ə/', 'морфологічно значущою']) {
    assert.ok(vowels.includes(phrase), `FR-028 must preserve: ${phrase}`);
  }

  for (const [slug, target] of [
    ['silent-final-consonants', 'final-silent-consonants'],
    ['silent-final-vowels', 'final-silent-vowels'],
  ]) {
    const legacy = fs.readFileSync(path.join(contentDir, `${slug}.md`), 'utf8');
    assert.match(legacy, /^status: deprecated$/m);
    assert.ok(legacy.includes(`related: [${target}]`));
    assert.ok(legacy.includes('canonical_ids: []'));
  }
});


test('FR-617 preserves spatial deixis contrasts and retires the legacy overview', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'reported-speech-place-markers.md'), 'utf8');
  for (const phrase of [
    'Il a dit qu\'il habitait là-bas.',
    'Je travaille dans ce bâtiment.',
    'deixis',
    'anaphore',
    'là-bas',
  ]) assert.ok(canonical.includes(phrase), `FR-617 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'spatial-markers-reported.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[reported-speech-place-markers\]$/m);
  assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-068 to FR-070 preserve regular and irregular plural examples and retire the combined overview', () => {
  const regular = fs.readFileSync(path.join(contentDir, 'regular-plural.md'), 'utf8');
  for (const phrase of ['un pays → des pays', 'un prix → des prix', 'un nez → des nez', 'un grand livre → de grands livres', './irregular-plurals']) {
    assert.ok(regular.includes(phrase), `FR-068 must preserve: ${phrase}`);
  }

  const irregular = fs.readFileSync(path.join(contentDir, 'irregular-plurals.md'), 'utf8');
  for (const phrase of ['un pneu → des pneus', 'un bal → des bals', 'un festival → des festivals', 'un œil → des yeux', 'monsieur → messieurs', 'madame → mesdames']) {
    assert.ok(irregular.includes(phrase), `FR-069/070 must preserve: ${phrase}`);
  }

  const legacy = fs.readFileSync(path.join(contentDir, 'singular-plural.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[regular-plural\]$/m);
  assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-027 preserves schwa rhythm diagnostics and retires the legacy e-caduc overview', () => {
  const canonical = fs.readFileSync(path.join(contentDir, 'schwa.md'), 'utf8');
  for (const phrase of [
    '## Ритм і слухова перевірка варіантів',
    'Прослухайте ту саму фразу в повільному й природному темпі.',
    'petite',
    'фонологічну варіативність',
  ]) assert.ok(canonical.includes(phrase), `FR-027 must preserve: ${phrase}`);

  const legacy = fs.readFileSync(path.join(contentDir, 'schwa-e-caduc.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[schwa\]$/m);
  assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-016, FR-653 and FR-665 preserve register and variation diagnostics and retire the legacy overview', () => {
  const parameters = fs.readFileSync(path.join(contentDir, 'register-variation-parameters.md'), 'utf8');
  for (const phrase of ['Je ne sais pas.', 'Je sais pas.', 'Канал, соціальна ситуація та жанр', './grammatical-variation', './norm-vs-variation']) {
    assert.ok(parameters.includes(phrase), `FR-016 must preserve: ${phrase}`);
  }

  const variation = fs.readFileSync(path.join(contentDir, 'grammatical-variation.md'), 'utf8');
  for (const phrase of ['Nous allons partir.', 'On va partir.', 'Варіант ≠ помилка']) {
    assert.ok(variation.includes(phrase), `FR-653 must preserve: ${phrase}`);
  }

  const norm = fs.readFileSync(path.join(contentDir, 'norm-vs-variation.md'), 'utf8');
  for (const phrase of ['soixante-dix', 'septante', 'частотність', 'Окремий приклад мовця']) {
    assert.ok(norm.includes(phrase), `FR-665 must preserve: ${phrase}`);
  }

  const legacy = fs.readFileSync(path.join(contentDir, 'register-variation.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[register-variation-parameters\]$/m);
  assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-292–294 preserve the three conjugation-group overview and retire the legacy verb-groups page', () => {
  const first = fs.readFileSync(path.join(contentDir, 'first-group-er.md'), 'utf8');
  const second = fs.readFileSync(path.join(contentDir, 'second-group-ir.md'), 'utf8');
  const third = fs.readFileSync(path.join(contentDir, 'third-group.md'), 'utf8');
  for (const phrase of ['II групою на -ir', 'III групою', 'групу дієвідміни']) {
    assert.ok(first.includes(phrase), `FR-292 must preserve: ${phrase}`);
  }
  assert.ok(second.includes('finir → nous finissons → finissant'));
  assert.ok(second.includes('partir → nous partons → partant'));
  assert.ok(third.includes('III група не має єдиної парадигми'));
  assert.ok(third.includes('être, avoir, aller, faire'));

  const legacy = fs.readFileSync(path.join(contentDir, 'verb-groups.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[first-group-er\]$/m);
  assert.ok(legacy.includes('canonical_ids: []'));
});


test('FR-177–179 and FR-703 preserve y/en overview diagnostics and retire the legacy page', () => {
  const cod = fs.readFileSync(path.join(contentDir, 'y-en-cod-coi.md'), 'utf8');
  for (const phrase of ['J\'en ai trois.', 'Il y en a.', 'Je parle à Marie.', 'Je parle de ce problème.']) {
    assert.ok(cod.includes(phrase), `FR-177 must preserve: ${phrase}`);
  }

  const spoken = fs.readFileSync(path.join(contentDir, 'y-en-spoken.md'), 'utf8');
  for (const phrase of ['J\'y vais.', 'J\'en veux.', 'Il y en a trois.', 'ритмічну структуру дієслівної групи']) {
    assert.ok(spoken.includes(phrase), `FR-179 must preserve: ${phrase}`);
  }

  const contrast = fs.readFileSync(path.join(contentDir, 'y-en-contrast.md'), 'utf8');
  for (const phrase of ['J\'y vais.', 'J\'y pense.', 'J\'en parle.', 'J\'en ai trois.', 'Il y en a trois.', 'не мають одного сталого перекладу']) {
    assert.ok(contrast.includes(phrase), `FR-703 must preserve: ${phrase}`);
  }

  const infinitive = fs.readFileSync(path.join(contentDir, 'y-en-infinitive.md'), 'utf8');
  assert.ok(infinitive.includes('Je vais m\'y intéresser.'));
  assert.ok(infinitive.includes('Je pense partir demain'));

  const legacy = fs.readFileSync(path.join(contentDir, 'y-en.md'), 'utf8');
  assert.match(legacy, /^status: deprecated$/m);
  assert.match(legacy, /^related: \[y-en-cod-coi\]$/m);
  assert.ok(legacy.includes('canonical_ids: []'));
});


test('movement verbs plus infinitive remains a distinct motion-and-purpose construction', () => {
  const movement = fs.readFileSync(path.join(contentDir, 'movement-verbs-infinitive.md'), 'utf8');
  for (const phrase of [
    'Ils sont partis chercher de l\'aide.',
    'Je vais à la gare prendre le train.',
    'Il vient nous aider.',
    'aller + infinitif не слід автоматично перекладати як «буду»',
    'futur proche',
    'фізичного руху',
  ]) assert.ok(movement.includes(phrase), `movement-infinitive guide must preserve: ${phrase}`);
  assert.match(movement, /^status: review$/m);
  assert.ok(movement.includes('infinitive-after-verb'));
  assert.ok(movement.includes('object-pronoun-position'));

  const periphrases = fs.readFileSync(path.join(contentDir, 'verbal-periphrases.md'), 'utf8');
  assert.ok(periphrases.includes('movement-verbs-infinitive'));
  const infinitive = fs.readFileSync(path.join(contentDir, 'infinitive-after-verb.md'), 'utf8');
  assert.ok(infinitive.includes('movement-verbs-infinitive'));
});


test('FR-609 and FR-610 retain distinct direct-speech and citation ownership with explicit cross-links', () => {
  const direct = fs.readFileSync(path.join(contentDir, 'direct-speech.md'), 'utf8');
  const quotation = fs.readFileSync(path.join(contentDir, 'quotation.md'), 'utf8');
  assert.match(direct, /^canonical_ids: \["FR-609"\]$/m);
  assert.match(quotation, /^canonical_ids: \["FR-610"\]$/m);
  for (const slug of ['quotation', 'reported-narrative', 'direct-indirect-speech-punctuation', 'quotation-punctuation']) {
    assert.ok(direct.includes(`./${slug}`), `FR-609 must link: ${slug}`);
    assert.ok(quotation.includes(`./${slug}`), `FR-610 must link: ${slug}`);
  }
  assert.ok(quotation.includes('збереженні перспективи цитованого мовця'));
});
