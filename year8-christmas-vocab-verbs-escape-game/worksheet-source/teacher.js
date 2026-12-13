const { P, I, H1, H2, TITLE, bullet, num, table, C, box, gap, doc, save, W, CREAM, GREEN, RED, AlignmentType, Paragraph } = require('./common');
const URL = 'https://claude.ai/artifact/WdzmXdKKhY4bFR3iLp9ieB';
const pb = () => new Paragraph({ children: [], pageBreakBefore: true });
const ch = [];
ch.push(TITLE('Mission : Sauvez Noël ! · Teacher notes'));
ch.push(I('Year 8 French · One-hour Christmas escape game · Christmas vocabulary, present tense and passé composé of regular -ER verbs · Mixed ability (★ to ★★★)', { after: 160 }));

ch.push(box([
  P('**The code is 4 3 8 6 5.**', { after: 40 }),
  P('Défi 1 = 4 (QUATRE) · Défi 2 = 3 (TROIS) · Défi 3 = 8 (Léa, « huit ») · Défi 4 = 6 (six passé composé verbs) · Défi 5 = 5 (five lines with a mistake)', { after: 40 }),
  P(`Digital padlock to project: ${URL}`, { after: 0 }),
], GREEN));

ch.push(H1('Part 1 · Lesson plan'));
ch.push(H2('Aims'));
ch.push(bullet('Revise Christmas vocabulary: food, decorations, giving and receiving presents.'));
ch.push(bullet('Practise the present tense of regular -ER verbs (je, nous, il/elle, ils/elles; ne … pas).'));
ch.push(bullet('Recognise, correct and produce the passé composé of regular -ER verbs (avoir + -é).'));
ch.push(bullet('CE 13+ skills: reading for detail, answering in English, trouve le français, accuracy in writing.'));

ch.push(H2('Resources and set-up'));
ch.push(bullet('**Pupil pack** (Mission_Sauvez_Noel_pupil_pack.docx): page 1 mission and code card, pages 2–3 toolkit, then one défi per page.'));
ch.push(bullet('**Teams of 3 or 4**, mixed ability. Give roles: _le chef_ (keeps time), _le lecteur_ (reads aloud), _le scribe_ (writes), _le vérificateur_ (checks against the toolkit).'));
ch.push(bullet('**Recommended:** give every team pages 1–3 at the start, then put each défi in a numbered envelope. A team shows you its digit and gets the next envelope only if it is right. This stops teams skipping ahead or guessing, and lets you check work as you go.'));
ch.push(bullet('**Projector:** open the digital padlock. It has a countdown timer (set to 45 minutes; use +1 / −1) and five digit wheels. The right code opens the final page. If the code is wrong it says how many digits are in the right place (you can turn this off under Teacher settings).'));
ch.push(bullet('**No projector?** Print the final page (Part 3 of these notes) and seal it in an envelope with a padlock drawn on it.'));
ch.push(bullet('Optional: a small prize (stickers, sweets) for the first team to open the padlock, and for the best ★★★ work.'));

ch.push(H2('Timings (60 minutes)'));
ch.push(table([1300, 2400, 5938], [
  ['Time', 'Stage', 'What happens'],
  ['0–5', 'Mission briefing', 'Read the mission aloud with the padlock on screen. Form teams, give roles. Quick run through the toolkit: present vs passé composé table (j’ai décoré, nous avons décoré, ils ont décoré). Start the timer.'],
  ['5–13', 'Défi 1 · Les mots mélangés', 'Anagrams of six Christmas words. Letters spell QUATRE → 4.'],
  ['13–22', 'Défi 2 · Le calendrier de l’Avent', 'Choose the present tense verb form. Letters spell TROIS → 3.'],
  ['22–32', 'Défi 3 · Qui fait quoi ?', 'Logic puzzle in the present tense. Léa wraps the presents → « huit » → 8.'],
  ['32–42', 'Défi 4 · Le journal du lutin', 'Reading. Count the passé composé verbs → 6.'],
  ['42–51', 'Défi 5 · La lettre de Léo', 'Proofreading. Count the lines with a passé composé mistake → 5.'],
  ['51–57', 'Unlock and final page', 'Teams type 43865. The final page shows “Le dernier défi du Père Noël”: three sentences in exercise books (★ present, ★★ passé composé, ★★★ negative passé composé).'],
  ['57–60', 'Plenary', 'Two or three pupils read out their ★★★ sentence. Quick-fire: “j’ai décoré or j’ai décorer?” Award the diplôme.'],
], { align: [AlignmentType.CENTER] }));
ch.push(I('Teams work at different speeds: the timings are a guide. A team waiting for the next envelope does the ★★ and ★★★ tasks. If the class is slow, do Défi 5 together on the board as the last challenge.', { before: 60 }));

ch.push(H2('Differentiation'));
ch.push(table([1700, 7938], [
  ['Level', 'How to pitch it'],
  ['★ (support)', 'The ★ task is all a team needs to get the digit. Each défi has a “Coup de pouce” hint. You can also: give the first letter of each anagram (Défi 1); do clue 1 of Défi 3 together; underline the avoir forms in Défi 4 before they count.'],
  ['★★ (core)', 'Translate, answer in English, give genders, copy and correct (CE reading and accuracy).'],
  ['★★★ (stretch)', 'Transform sentences into the passé composé and write their own sentences and thank-you message.'],
]));

ch.push(H2('Common pitfalls to watch for'));
ch.push(table([3400, 3000, 3238], [
  ['Mistake', 'Example', 'Quick fix'],
  ['Infinitive after avoir', 'j’ai décorer', '“After avoir, -é not -er.” It sounds the same, so pupils must check spelling.'],
  ['avoir missing', 'mon frère mangé', 'Passé composé = two parts: avoir + -é.'],
  ['Wrong form of avoir', 'mes cousins avons chanté', 'Find the subject first: mes cousins = ils → ont.'],
  ['ma famille et moi / nous', 'ma sœur et moi, nous ont', '“… et moi” = nous → avons / -ons.'],
  ['Silent -ent', 'ils mangent pronounced “mangent”', 'Model: ils mangent sounds like il mange.'],
  ['avoir in the present', 'j’ai froid counted as passé composé', 'No -é verb after it, so it is the present.'],
  ['acheter', 'j’achete / j’ai achète', 'Present j’achète (accent), past j’ai acheté.'],
]));

// ---------- Answer key
ch.push(pb());
ch.push(H1('Part 2 · Answer key'));
ch.push(H2('Défi 1 · Les mots mélangés → 4'));
ch.push(table([600, 2600, 2400, 1500, 2538], [
  ['N°', 'Anagram', 'Answer', 'Letter n°', 'Letter'],
  ['1', 'le T E U Q A P', 'le paquet (m)', '3', 'Q'],
  ['2', 'la L I R D N A G U E', 'la guirlande (f)', '2', 'U'],
  ['3', 'le N I P A S', 'le sapin (m)', '2', 'A'],
  ['4', 'l’ O L É T I E', 'l’étoile (f)', '2', 'T'],
  ['5', 'le E N N E R', 'le renne (m)', '1', 'R'],
  ['6', 'la D N E I D', 'la dinde (f)', '5', 'E'],
], { align: [AlignmentType.CENTER, null, null, AlignmentType.CENTER, AlignmentType.CENTER] }));
ch.push(P('Letters: **QUATRE = 4**. ★★: genders as above. ★★★: any correct passé composé sentence, e.g. _J’ai acheté un paquet. Nous avons décoré le sapin avec une guirlande._', { before: 60 }));
ch.push(I('Note: N I P A S could also make “pains” (bread); the clue “the Christmas tree” points to sapin.'));

ch.push(H2('Défi 2 · Le calendrier de l’Avent → 3'));
ch.push(table([600, 5000, 1700, 2338], [
  ['N°', 'Answer', 'Letter', 'Why'],
  ['1', 'ma mère **décore**', 'T', 'elle → -e'],
  ['2', 'nous **chantons**', 'R', 'nous → -ons'],
  ['3', 'mes grands-parents **mangent**', 'O', 'ils → -ent'],
  ['4', 'je **regarde**', 'I', 'je → -e'],
  ['5', 'mon père ne **travaille** pas', 'S', 'il → -e'],
], { align: [AlignmentType.CENTER, null, AlignmentType.CENTER] }));
ch.push(P('Letters: **TROIS = 3**.', { before: 60 }));
ch.push(P('★★ Every year, my mother decorates the tree on 1st December. / On 24 December, we sing Christmas carols. / On Christmas Day, my grandparents eat turkey. / In the evening, I watch Christmas films with my brother. / During the holidays, my father doesn’t work.'));
ch.push(P('★★★ L’année dernière, ma mère a décoré le sapin… / nous avons chanté des chants de Noël / mes grands-parents ont mangé de la dinde / j’ai regardé des films de Noël avec mon frère / mon père n’a pas travaillé.'));

ch.push(H2('Défi 3 · Qui fait quoi ? → 8'));
ch.push(table([2400, 7238], [
  ['Person', 'Job and reasoning'],
  ['Maman · « cinq »', '**prépare la dinde**: clue 1 rules out Papa, clue 2 rules out Léa and Hugo.'],
  ['Papa · « deux »', '**décore le sapin**: clues 3 and 4 rule out Hugo and Léa, and Maman is cooking.'],
  ['Léa · « huit »', '**emballe les cadeaux**: not the bûche (clue 4), not the tree, not the turkey.'],
  ['Hugo · « un »', '**achète la bûche de Noël**: the only job left.'],
]));
ch.push(P('Qui emballe les cadeaux ? **Léa → « huit » = 8.** Ask the team to explain how they know, to rule out a lucky guess.', { before: 60 }));
ch.push(P('★★ Dad decorates the tree, Mum makes the turkey, Léa wraps the presents, Hugo buys the Christmas log. ★★★ L’année dernière, Papa a décoré le sapin, Maman a préparé la dinde, Léa a emballé les cadeaux et Hugo a acheté la bûche de Noël.'));

ch.push(H2('Défi 4 · Le journal du lutin → 6'));
ch.push(P('The six passé composé verbs: (1) j’ai emballé (2) nous avons mangé (3) les rennes ont mangé (4) j’ai chanté (5) nous avons regardé (6) je n’ai pas aimé. **Answer: 6.**'));
ch.push(P('Not passé composé: je m’appelle, je suis, j’habite, je travaille, j’adore, il est, **j’ai froid** (the trap: avoir in the present), je prépare.'));
ch.push(P('★★ 1. 200 presents. 2. Carrots. 3. Sang Christmas carols. 4. It is too sad. 5. Cold.'));
ch.push(P('★★★ last year = l’année dernière · in the evening = le soir · I wrapped = j’ai emballé · we watched = nous avons regardé · I didn’t like = je n’ai pas aimé.'));

ch.push(H2('Défi 5 · La lettre de Léo → 5'));
ch.push(table([1000, 4300, 4338], [
  ['Line', 'Mistake', 'Correct version'],
  ['2', 'j’ai **décorer**', 'j’ai **décoré** le sapin avec Papa.'],
  ['4', 'Mon frère **mangé** (no avoir)', 'Mon frère **a mangé** trop de chocolat !'],
  ['6', 'mes cousins **avons** chanté', 'mes cousins **ont** chanté des chants de Noël.'],
  ['7', 'nous **ont** regardé', 'nous **avons** regardé un film de Noël.'],
  ['9', 'j’ai **gagner**', 'j’ai joué aux cartes et j’ai **gagné** !'],
], { align: [AlignmentType.CENTER] }));
ch.push(P('Lines 1, 3, 5, 8 and 10 are correct. **Answer: 5.** ★★★ thank-you messages: look for j’ai reçu + present, then two or three -ER verbs in the passé composé.', { before: 60 }));

// ---------- Final page
ch.push(pb());
ch.push(H1('Part 3 · Final page (print and seal in an envelope)'));
ch.push(I('Use this if you are not using the digital padlock. It matches the page that opens on screen.', { after: 120 }));
ch.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200, after: 120 }, children: require('./common').runs('**Bravo ! Vous avez sauvé Noël !**', { size: 48, color: 'C0392B' }) }));
ch.push(P('L’atelier est ouvert et le Père Noël dit : « Merci, les lutins ! »', { align: AlignmentType.CENTER, after: 20 }));
ch.push(I('The workshop is open and Father Christmas says: “Thank you, elves!”', { align: AlignmentType.CENTER, after: 200 }));
ch.push(box([
  P('**Le dernier défi du Père Noël** · _Father Christmas’s last challenge (in your exercise book)_', { after: 100 }),
  P('**★ Le présent :** Chaque année à Noël, je … _(e.g. je décore le sapin)_'),
  P('**★★ Le passé composé :** L’année dernière, j’ai … _(e.g. j’ai mangé de la dinde)_'),
  P('**★★★ Le passé composé négatif :** Par contre, je n’ai pas … _(e.g. je n’ai pas travaillé)_', { after: 0 }),
], GREEN));
ch.push(gap(240));
ch.push(box([
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 }, children: require('./common').runs('**Diplôme de lutin expert**', { size: 36, color: '1F3A5F' }) }),
  P('Félicitations ! Vous êtes maintenant des lutins experts en français.', { align: AlignmentType.CENTER, after: 20 }),
  I('Congratulations! You are now expert French elves.', { align: AlignmentType.CENTER, after: 160 }),
  P('Équipe : …………………………………………', { align: AlignmentType.CENTER, after: 160 }),
  P('**Joyeux Noël et bonnes vacances !**', { align: AlignmentType.CENTER, after: 0 }),
], RED));

// ---------- Notes
ch.push(pb());
ch.push(H1('Notes and assumptions'));
ch.push(bullet('Vocabulary is built on your Year 6 sentence builder (acheter des cadeaux, décorer la maison / le sapin, chanter des chants de Noël, manger des sucreries, regarder des films de Noël, faire des biscuits, pratiquer mon français, travailler, porter mon uniforme), moved from aller + infinitive into the present and the passé composé.'));
ch.push(bullet('Every verb pupils must form is a regular -ER verb. “Faire des biscuits” became “préparer des biscuits”, and “recevoir” is given only as the chunk j’ai reçu, flagged in the toolkit as not -ER.'));
ch.push(bullet('Agreement with être verbs and the preceding direct object are left out on purpose. Aller à l’église from the original builder is left out because aller takes être in the passé composé.'));
ch.push(bullet('Défis 1 and 2 spell French number words, so pupils also revise numbers. A wrong answer gives a nonsense word, so teams can check themselves.'));
ch.push(bullet('Défi 3 has only four possible answers, so ask teams to justify their answer before giving the next envelope.'));
ch.push(bullet('The digital padlock: the code 43865 is stored in the page itself and is not secret from anyone who reads the page’s code, which is fine for a classroom. Under Teacher settings you can change the code (saved in that browser only), turn off the “how many digits are right” hint, and lock it again for the next class.'));
ch.push(bullet('Pupils write in exercise books, as usual. The only exceptions are the code card on page 1 and the logic grid in Défi 3, which they can fill in in pencil or copy.'));

save(doc('Mission : Sauvez Noël ! · Teacher notes', ch), process.argv[2]).then(() => console.log('ok'));
