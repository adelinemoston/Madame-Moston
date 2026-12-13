const { P, I, H1, H2, TITLE, BR, bullet, table, C, box, gap, doc, save, W, CREAM, GREEN, RED, AlignmentType } = require('./common');

const ch = [];
ch.push(TITLE('Mission : Sauvez Noël !'));
ch.push(I('Year 8 French · Christmas escape game · Christmas vocabulary, present tense and passé composé (-ER verbs) · Write all your answers in your exercise book.', { after: 160 }));

ch.push(box([
  P('**Alerte au pôle Nord !** Les lutins du Père Noël ont fermé l’atelier avec un cadenas à cinq chiffres. Sans le code, les cadeaux ne partent pas le 24 décembre ! Réussissez les cinq défis pour trouver les cinq chiffres et ouvrir l’atelier.'),
  I('North Pole alert! Father Christmas’s elves have locked the workshop with a five-digit padlock. Without the code, the presents can’t leave on 24 December! Complete the five challenges to find the five digits and open the workshop.', { after: 0 }),
], CREAM));
ch.push(gap(120));

ch.push(H2('Comment jouer · How to play'));
ch.push(bullet('Work in your team. Each **défi** (challenge) gives you **one digit** (un chiffre).'));
ch.push(bullet('The **★ task** gives you the digit. Show your digit to your teacher, the **lutin en chef**, to get the next défi.'));
ch.push(bullet('Finished early? Do the **★★** and **★★★** tasks in your exercise book while you wait.'));
ch.push(bullet('Use **la boîte à outils** (the toolkit) on the next pages to help you.'));
ch.push(bullet('When you have all five digits, type the code into the padlock. Bonne chance !'));
ch.push(gap(80));
ch.push(H2('La carte du code · The code card'));
ch.push(table([1927, 1927, 1928, 1928, 1928], [
  ['Défi 1', 'Défi 2', 'Défi 3', 'Défi 4', 'Défi 5'],
  [' ', ' ', ' ', ' ', ' '].map(s => C([s, s], { fill: 'FFFFFF' })),
], { align: [AlignmentType.CENTER, AlignmentType.CENTER, AlignmentType.CENTER, AlignmentType.CENTER, AlignmentType.CENTER] }));
ch.push(I('Write each digit in the box, or on your team’s mini whiteboard.', { before: 60 }));

// ---------- Toolkit
ch.push(new (require('docx').Paragraph)({ children: [], pageBreakBefore: true }));
ch.push(H1('Part 1 · La boîte à outils (Toolkit)'));
ch.push(H2('Section A · Le vocabulaire de Noël'));
const vocab = [
  ['La nourriture · Food', 'Les décorations · Decorations', 'Les cadeaux et la fête · Presents and celebrating'],
  ['la dinde – _turkey_', 'le sapin (de Noël) – _Christmas tree_', 'le cadeau – _present_'],
  ['la bûche de Noël – _chocolate log_', 'l’étoile (f) – _star_', 'le paquet – _parcel_'],
  ['le chocolat chaud – _hot chocolate_', 'la guirlande – _tinsel, garland_', 'le papier cadeau – _wrapping paper_'],
  ['les biscuits (m) – _biscuits_', 'les boules (f) – _baubles_', 'le Père Noël – _Father Christmas_'],
  ['les sucreries (f) – _sweets_', 'les lumières (f) – _lights_', 'le lutin – _elf_'],
  ['le saumon fumé – _smoked salmon_', 'la crèche – _nativity scene_', 'le renne – _reindeer_'],
  ['les marrons (m) – _chestnuts_', 'la couronne – _wreath_', 'le traîneau – _sleigh_'],
  ['le repas de Noël – _Christmas meal_', 'la bougie – _candle_', 'les chants de Noël – _carols_'],
  ['le réveillon – _Christmas Eve dinner_', 'la neige – _snow_', 'la messe de minuit – _midnight mass_'],
];
ch.push(table([3212, 3213, 3213], vocab));

ch.push(H2('Section B · Les verbes en -ER'));
ch.push(table([2410, 2409, 2410, 2409], [
  ['Verbe', 'English', 'Verbe', 'English'],
  ['décorer', '_to decorate_', 'chanter', '_to sing_'],
  ['emballer', '_to wrap_', 'regarder', '_to watch_'],
  ['acheter', '_to buy_', 'jouer', '_to play_'],
  ['donner', '_to give_', 'danser', '_to dance_'],
  ['trouver', '_to find_', 'écouter', '_to listen (to)_'],
  ['manger', '_to eat_', 'travailler', '_to work_'],
  ['préparer', '_to prepare, make_', 'aimer / adorer', '_to like / to love_'],
  ['cuisiner', '_to cook_', 'gagner', '_to win_'],
]));
ch.push(P('**Attention !** _To receive_ is **not** an -ER verb. Learn it as a chunk: **je reçois** (I receive) · **j’ai reçu** (I received).', { before: 80 }));

ch.push(new (require('docx').Paragraph)({ children: [], pageBreakBefore: true }));
ch.push(H2('Section C · Le présent et le passé composé'));
ch.push(table([2200, 3719, 3719], [
  ['', 'Présent · _every year_', 'Passé composé · _last year_'],
  ['je / j’', 'je décore', 'j’**ai** décor**é**'],
  ['tu', 'tu décor**es**', 'tu **as** décor**é**'],
  ['il / elle / on', 'il décor**e**', 'il **a** décor**é**'],
  ['nous', 'nous décor**ons**', 'nous **avons** décor**é**'],
  ['vous', 'vous décor**ez**', 'vous **avez** décor**é**'],
  ['ils / elles', 'ils décor**ent**', 'ils **ont** décor**é**'],
  ['Négatif', 'je **ne** décore **pas**', 'je **n’**ai **pas** décoré'],
  ['Quand ?', 'chaque année · d’habitude · normalement', 'l’année dernière · Noël dernier · hier'],
]));
ch.push(box([
  P('**Le passé composé = avoir + participe passé.** For -ER verbs: take off -er, add **-é**: manger → mang**é**.', { after: 40 }),
  I('Careful: after avoir, write -é, not -er! Right: j’ai mangé. Wrong: j’ai manger. The -ent of ils décorent is silent.', { after: 0 }),
], GREEN));

ch.push(H2('Section D · Sentence builder: L’année dernière à Noël'));
ch.push(table([2500, 2800, 4338], [
  ['Quand ?', 'Qui ? + avoir', 'Quoi ? (verbe en -é)'],
  [C(['L’année dernière', '_last year_', 'Pendant les vacances de Noël', '_during the Christmas holidays_', 'Le jour de Noël', '_on Christmas Day_', 'Le 24 décembre', '_on 24 December_'], { fill: RED }),
   C(['j’ai – _I have_', 'mon père a / ma mère a', 'ma sœur a / mon frère a', 'ma famille a', 'nous avons – _we have_', 'ma famille et moi avons', 'mes parents ont', 'mes grands-parents ont', 'mes amis ont'], { fill: GREEN }),
   C(['acheté des cadeaux – _bought presents_', 'emballé les cadeaux – _wrapped the presents_', 'donné des cadeaux – _gave presents_', 'décoré la maison / le sapin – _decorated the house / tree_', 'chanté des chants de Noël – _sang carols_', 'mangé de la dinde / des sucreries – _ate turkey / sweets_', 'préparé des biscuits – _made biscuits_', 'regardé des films de Noël – _watched Christmas films_', 'joué à des jeux de société – _played board games_', 'pratiqué mon français – _practised my French_'], { fill: GREEN })],
  [C(['Par contre – _however_', 'Et surtout – _and most of all_'], { fill: RED }),
   C(['je n’ai pas', 'il / elle n’a pas', 'nous n’avons pas'], { fill: GREEN }),
   C(['travaillé – _worked_', 'porté l’uniforme scolaire – _worn school uniform_', 'écouté le prof – _listened to the teacher_'], { fill: GREEN })],
]));

// ---------- Défis
const Pg = require('docx').Paragraph;
const pb = () => new Pg({ children: [], pageBreakBefore: true });
ch.push(pb());
ch.push(H1('Part 2 · Les défis (Challenges)'));
ch.push(H2('Défi 1 · Les mots mélangés (Christmas vocabulary)'));
ch.push(P('Remets les lettres dans l’ordre pour trouver les mots de Noël. Écris les mots dans ton cahier.', { after: 20 }));
ch.push(I('Unscramble the letters to find six Christmas words. Write them in your exercise book.'));
ch.push(table([700, 2600, 3138, 3200], [
  ['N°', 'Mot mélangé', 'English clue', 'Prends la lettre n° …'],
  ['1', 'le  T E U Q A P', 'a parcel', '3'],
  ['2', 'la  L I R D N A G U E', 'tinsel, a garland', '2'],
  ['3', 'le  N I P A S', 'the Christmas tree', '2'],
  ['4', 'l’  O L É T I E', 'the star', '2'],
  ['5', 'le  E N N E R', 'the reindeer', '1'],
  ['6', 'la  D N E I D', 'the turkey (food!)', '5'],
], { align: [AlignmentType.CENTER, null, null, AlignmentType.CENTER] }));
ch.push(box([
  P('**★ Ton chiffre secret :** for each word, take the letter in the position shown (letter 3 of word 1, letter 2 of word 2…). Read the six letters in order: they spell a **number in French**. Write it as a digit on your code card.', { after: 40 }),
  I('Coup de pouce (hint): all six words are in Section A of the toolkit.', { after: 0 }),
], GREEN));
ch.push(P('**★★** Write each word with its English meaning and its gender (masculine or feminine).', { before: 100 }));
ch.push(P('**★★★** Use three of the words in sentences in the passé composé, e.g. _L’année dernière, j’ai décoré le sapin._'));

ch.push(pb());
ch.push(H2('Défi 2 · Le calendrier de l’Avent (present tense)'));
ch.push(P('Choisis la bonne forme du verbe au présent. Note la lettre de chaque bonne réponse.', { after: 20 }));
ch.push(I('Choose the correct present tense form of the verb. Note the letter of each correct answer.'));
ch.push(table([600, 4838, 1400, 1400, 1400], [
  ['N°', 'Phrase', 'Choix 1', 'Choix 2', 'Choix 3'],
  ['1', 'Chaque année, ma mère ______ le sapin le 1er décembre.', '**A** décorons', '**T** décore', '**M** décorent'],
  ['2', 'Le 24 décembre, nous ______ des chants de Noël.', '**B** chante', '**L** chantez', '**R** chantons'],
  ['3', 'Le jour de Noël, mes grands-parents ______ de la dinde.', '**O** mangent', '**P** mange', '**S** mangez'],
  ['4', 'Le soir, je ______ des films de Noël avec mon frère.', '**U** regardes', '**D** regardons', '**I** regarde'],
  ['5', 'Pendant les vacances, mon père ne ______ pas.', '**G** travailles', '**S** travaille', '**C** travaillent'],
], { align: [AlignmentType.CENTER] }));
ch.push(box([
  P('**★ Ton chiffre secret :** write the five letters in order. They spell a **number in French**. Write it as a digit on your code card.', { after: 40 }),
  I('Coup de pouce: look at Section C of the toolkit. Who is doing the action? je → -e, nous → -ons, ils → -ent.', { after: 0 }),
], GREEN));
ch.push(P('**★★** Translate the five sentences into English.', { before: 100 }));
ch.push(P('**★★★** Rewrite the five sentences in the passé composé. Start with _L’année dernière…_, e.g. _L’année dernière, ma mère a décoré le sapin._'));

ch.push(pb());
ch.push(H2('Défi 3 · Qui fait quoi ? (present tense reading)'));
ch.push(P('Lis les indices. Qui fait quoi pour préparer Noël ?', { after: 20 }));
ch.push(I('Read the clues. Who does which job to get ready for Christmas? Each person does one job.'));
ch.push(box([
  P('Le 24 décembre, la famille Martin prépare Noël. Il y a quatre choses à faire : **décorer le sapin**, **préparer la dinde**, **emballer les cadeaux** et **acheter la bûche de Noël**. Chaque personne fait une chose.'),
  P('**Indice 1 :** Papa déteste cuisiner : il ne prépare pas la dinde.'),
  P('**Indice 2 :** Léa et Hugo ne cuisinent pas non plus.'),
  P('**Indice 3 :** Hugo ne décore pas le sapin : il est trop petit !'),
  P('**Indice 4 :** Léa n’achète pas la bûche de Noël et elle ne décore pas le sapin.', { after: 0 }),
], CREAM));
ch.push(I('déteste = hates · cuisiner = to cook · non plus = either · trop petit = too small · l’étiquette = gift tag', { before: 40, after: 100 }));
ch.push(table([2238, 1850, 1850, 1850, 1850], [
  ['Personne · étiquette', 'décorer le sapin', 'préparer la dinde', 'emballer les cadeaux', 'acheter la bûche'],
  ['Papa · « deux »', '', '', '', ''],
  ['Maman · « cinq »', '', '', '', ''],
  ['Léa · « huit »', '', '', '', ''],
  ['Hugo · « un »', '', '', '', ''],
]));
ch.push(I('Logic grid: copy it into your book (or tick in pencil). Put a tick or a cross in each box.', { before: 40 }));
ch.push(box([
  P('**★ Ton chiffre secret :** Qui emballe les cadeaux ? The number on that person’s gift tag (étiquette) is your digit.', { after: 40 }),
  I('Coup de pouce: start with the dinde. Who is left after clues 1 and 2?', { after: 0 }),
], GREEN));
ch.push(P('**★★** In English, write what each person does.', { before: 100 }));
ch.push(P('**★★★** Write four sentences in the passé composé, e.g. _L’année dernière, Papa a décoré le sapin._'));

ch.push(pb());
ch.push(H2('Défi 4 · Le journal du lutin (passé composé reading)'));
ch.push(P('Lis le journal de Lulu le lutin.', { after: 20 }));
ch.push(I('Read Lulu the elf’s diary.'));
ch.push(box([
  P('Bonjour ! Je m’appelle Lulu et je suis un lutin. J’habite au pôle Nord avec le Père Noël. En décembre, je travaille beaucoup, mais j’adore Noël !'),
  P('L’année dernière, le 24 décembre, j’ai emballé deux cents cadeaux. Le soir, le Père Noël et moi, nous avons mangé une énorme pizza. Les rennes ont mangé des carottes. Ensuite, j’ai chanté des chants de Noël avec les autres lutins.'),
  P('Le jour de Noël, nous avons regardé un film à la télévision, mais je n’ai pas aimé le film : il est trop triste !'),
  P('Maintenant, j’ai froid et je prépare les cadeaux pour cette année. Vive Noël !', { after: 0 }),
], CREAM));
ch.push(I('le lutin = elf · deux cents = two hundred · énorme = huge · les rennes = reindeer · triste = sad · j’ai froid = I am cold · maintenant = now', { before: 40, after: 100 }));
ch.push(box([
  P('**★ Ton chiffre secret :** count the verbs in the **passé composé** (avoir + a verb ending in **-é**, e.g. _j’ai mangé_). How many are there? That number is your digit.', { after: 40 }),
  I('Coup de pouce: negatives count too (je n’ai pas …é). But avoir on its own is not the passé composé: j’ai froid = I am cold, now.', { after: 0 }),
], GREEN));
ch.push(P('**★★ Answer in English.**', { before: 100 }));
['How many presents did Lulu wrap?', 'What did the reindeer eat?', 'What did Lulu do with the other elves?', 'Why didn’t Lulu like the film?', 'How does Lulu feel now?'].forEach(q => ch.push(require('./common').num(q, 'n2')));
ch.push(P('**★★★ Trouve le français.** Find the French in the text for: _last year_ · _in the evening_ · _I wrapped_ · _we watched_ · _I didn’t like_.', { before: 80 }));

ch.push(pb());
ch.push(H2('Défi 5 · La lettre de Léo (find the mistakes)'));
ch.push(P('Léo écrit à sa grand-mère après Noël, mais il fait des erreurs au passé composé !', { after: 20 }));
ch.push(I('Léo writes to his grandmother after Christmas, but he makes mistakes in the passé composé!'));
ch.push(table([1000, 8638], [
  ['Ligne', 'Chère Mamie,'],
  ['1', 'Merci beaucoup pour le pull rouge : je l’adore !'],
  ['2', 'Le 24 décembre, j’ai décorer le sapin avec Papa.'],
  ['3', 'Maman a préparé une bûche de Noël délicieuse.'],
  ['4', 'Mon frère mangé trop de chocolat !'],
  ['5', 'Le jour de Noël, j’ai trouvé mes cadeaux sous le sapin.'],
  ['6', 'L’après-midi, mes cousins avons chanté des chants de Noël.'],
  ['7', 'Ma sœur et moi, nous ont regardé un film de Noël.'],
  ['8', 'Le soir, Papa a dansé avec Maman.'],
  ['9', 'Après le repas, j’ai joué aux cartes et j’ai gagner !'],
  ['10', 'C’était un Noël super ! Je t’embrasse. Léo'],
], { fills: [null, CREAM], align: [AlignmentType.CENTER] }));
ch.push(I('le pull = jumper · trop de = too much · sous = under · gagner = to win · c’était = it was · je t’embrasse = love from', { before: 40, after: 100 }));
ch.push(box([
  P('**★ Ton chiffre secret :** how many lines have a mistake? (There is never more than one mistake in a line.) That number is your digit.', { after: 40 }),
  I('Coup de pouce: check every passé composé. Is avoir there? Is it the right form of avoir (ai, a, avons, ont)? Does the verb end in -é?', { after: 0 }),
], GREEN));
ch.push(P('**★★** Copy the letter into your book with the mistakes corrected.', { before: 100 }));
ch.push(P('**★★★** Write your own thank-you message to a relative (4 sentences). Say what you received (_j’ai reçu…_) and what you did at Christmas.'));

ch.push(gap(160));
ch.push(box([
  P('**Le cadenas · The padlock**', { after: 40 }),
  P('Vous avez les cinq chiffres ? Écrivez le code et montrez-le au lutin en chef !', { after: 20 }),
  I('Have you got all five digits? Write the code in order (Défi 1 → Défi 5) and show it to the lutin en chef to open the workshop.', { after: 0 }),
], RED));

save(doc('Mission : Sauvez Noël ! · Pupil pack', ch), process.argv[2]).then(() => console.log('ok'));
