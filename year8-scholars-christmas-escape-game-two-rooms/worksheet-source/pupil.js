const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType,
  BorderStyle, AlignmentType, Footer, PageNumber, ImageRun, PageBreak, LevelFormat, HeadingLevel } = require('docx');

const W = 9638;
const GREY = 'BFBFBF';
const cellBorders = { top: { style: BorderStyle.SINGLE, size: 4, color: GREY }, bottom: { style: BorderStyle.SINGLE, size: 4, color: GREY },
  left: { style: BorderStyle.SINGLE, size: 4, color: GREY }, right: { style: BorderStyle.SINGLE, size: 4, color: GREY } };
const margins = { top: 60, bottom: 60, left: 100, right: 100 };

// rich text: **bold**, *italic*
function runs(s, base = {}) {
  const out = []; const re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g; let last = 0, m;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(new TextRun({ text: s.slice(last, m.index), ...base }));
    const t = m[0];
    if (t.startsWith('**')) out.push(new TextRun({ text: t.slice(2, -2), bold: true, ...base }));
    else out.push(new TextRun({ text: t.slice(1, -1), italics: true, ...base }));
    last = m.index + t.length;
  }
  if (last < s.length) out.push(new TextRun({ text: s.slice(last), ...base }));
  return out;
}
const P = (s, o = {}) => new Paragraph({ children: runs(s, o.run || {}), spacing: { before: 0, after: o.after ?? 80 }, alignment: o.align, keepNext: o.keepNext });
const I = (s, o = {}) => P(s, { ...o, run: { italics: true, ...(o.run || {}) } });
const H1 = s => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(s)] });
const H2 = s => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(s)] });
const H3 = s => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun(s)] });
const bullet = s => new Paragraph({ numbering: { reference: 'b', level: 0 }, children: runs(s), spacing: { after: 40 } });
const num = (s, ref) => new Paragraph({ numbering: { reference: ref, level: 0 }, children: runs(s), spacing: { after: 40 } });
const gap = (n = 80) => new Paragraph({ spacing: { before: 0, after: n }, children: [] });

function cell(content, w, o = {}) {
  const paras = (Array.isArray(content) ? content : [content]).map(c => typeof c === 'string'
    ? new Paragraph({ children: runs(c, o.bold ? { bold: true } : {}), alignment: o.align, spacing: { before: 0, after: 40 } }) : c);
  return new TableCell({ children: paras, width: { size: w, type: WidthType.DXA }, borders: cellBorders, margins,
    shading: o.fill ? { fill: o.fill, type: ShadingType.CLEAR, color: 'auto' } : undefined, verticalAlign: o.v, columnSpan: o.span });
}
function table(widths, rows, o = {}) {
  return new Table({ width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA }, columnWidths: widths,
    rows: rows.map((r, i) => new TableRow({ cantSplit: true, tableHeader: i === 0 && o.header !== false,
      children: r.map((c, j) => cell(c, widths[j], { fill: (i === 0 && o.header !== false) ? 'DCE6F2' : (o.fills && o.fills[j]), bold: i === 0 && o.header !== false, align: o.aligns && o.aligns[j] })) })) });
}
function box(paras, fill) {
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [W],
    rows: [new TableRow({ cantSplit: true, children: [cell(paras, W, { fill })] })] });
}
const bp = (s, o = {}) => new Paragraph({ children: runs(s, o.run || {}), spacing: { before: 0, after: o.after ?? 80 }, alignment: o.align });
const STORY = 'FBF8F1', STAR = 'EAF3EA', WARN = 'F9E3E1';
const star = (main, hint) => [box([bp(main), bp(hint, { run: { italics: true }, after: 0 })], STAR), gap(80)];

const C = [];
// ---------- COVER ----------
C.push(new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun('Mission : Sauvez Noël ! · Salle 2')] }));
C.push(I('Year 8 Scholars · Christmas escape game, part 2 · futur simple, imparfait, passé composé (avoir and être), conditionnel and si clauses · Write all your answers in your exercise book.', { after: 160 }));
C.push(box([
  bp('**Les cadeaux sont sauvés… mais catastrophe !** Le traîneau est chargé, mais l’écurie est vide : les rennes ont disparu ! Gaston, le lutin grincheux, les a cachés quelque part au pôle Nord et il a fermé la porte de leur cachette avec un deuxième cadenas. Sans les rennes, le traîneau ne peut pas s’envoler. Réussissez les cinq nouveaux défis pour trouver le code, libérer les rennes et vraiment sauver Noël !'),
  bp('*The presents are saved… but disaster! The sleigh is loaded, but the stable is empty: the reindeer have disappeared! Gaston, the grumpy elf, has hidden them somewhere at the North Pole and locked the door of their hiding place with a second padlock. Without the reindeer, the sleigh can’t take off. Complete the five new challenges to find the code, free the reindeer and really save Christmas!*', { after: 0 }),
], STORY));
C.push(H2('Comment jouer · How to play'));
['Same rules as Salle 1: each **défi** gives you **one digit**. Show it to the **lutin en chef** to get the next défi.',
 'This time the défis are numbered **6 to 10**. Every défi uses a different tense, so check **la boîte à outils 2** on the next pages.',
 'Finished early? Do the **★★** and **★★★** tasks in your exercise book while you wait.',
 'When you have all five digits, type the code into the second padlock, **le cadenas de la cachette**. Bonne chance !'].forEach(s => C.push(bullet(s)));
C.push(H2('La carte du code · The code card'));
C.push(new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: Array(5).fill(W / 5 | 0).map((x, i) => i === 4 ? W - 4 * (W / 5 | 0) : x),
  rows: [new TableRow({ children: [6, 7, 8, 9, 10].map((n, i) => cell(`Défi ${n}`, i === 4 ? W - 4 * (W / 5 | 0) : (W / 5 | 0), { fill: 'DCE6F2', bold: true, align: AlignmentType.CENTER })) }),
         new TableRow({ height: { value: 900, rule: 'atLeast' }, children: [0, 1, 2, 3, 4].map(i => cell('', i === 4 ? W - 4 * (W / 5 | 0) : (W / 5 | 0))) })] }));
C.push(I('Write each digit in the box, or on your team’s mini whiteboard.'));

// ---------- TOOLKIT ----------
C.push(new Paragraph({ children: [new PageBreak()] }));
C.push(H1('Part 1 · La boîte à outils 2 (Toolkit)'));
C.push(H2('Section E · Le vocabulaire du traîneau'));
C.push(table([3213, 3213, 3212], [
  ['**Au pôle Nord · At the North Pole**', '**L’enquête · The investigation**', '**Des verbes utiles · Useful verbs**'],
  ['l’écurie (f) – *stable*', 'le lutin grincheux – *grumpy elf*', 'cacher – *to hide*'],
  ['le renne de tête – *lead reindeer*', 'le / la complice – *accomplice*', 'disparaître – *to disappear* (pp: disparu)'],
  ['les clochettes (f) – *sleigh bells*', 'le témoin – *witness*', 's’envoler – *to take off, fly away*'],
  ['la cachette – *hiding place*', 'l’indice (m) – *clue*', 'mentir – *to lie* (pp: menti)'],
  ['la cour – *courtyard*', 'le badge – *badge*', 'suivre – *to follow* (pp: suivi)'],
  ['la cabane – *hut*', 'la vérité – *the truth*', 'traverser – *to cross*'],
  ['le pont – *bridge*', 'le mensonge – *lie*', 'rire – *to laugh* (futur: je rirai)'],
  ['la grotte – *cave*', 'la tête – *head, face*', 'emmener – *to take (someone)*'],
], { header: true }));

C.push(H2('Section F · Les temps du verbe'));
C.push(table([1750, 2550, 2800, 2538], [
  ['**Temps**', '**Quand ? · When?**', '**Comment ? · How?**', '**Exemples**'],
  ['**Imparfait**', 'was doing, used to, description: *à 21 heures, quand j’étais petit, il faisait froid*', '**nous** form − **-ons** + -ais, -ais, -ait, -ions, -iez, -aient. Only exception: **être → ét-**', 'je regard**ais** · il dorm**ait** · nous **étions**'],
  ['**Passé composé**', 'one completed action: *hier, à minuit, soudain*', '**avoir** or **être** + past participle. With être, the participle **agrees** with the subject.', 'j’**ai** caché · elle **est** tombé**e** · ils **sont** parti**s**'],
  ['**Futur simple**', 'will: *demain, l’année prochaine, bientôt*', '**infinitive** (-re verbs drop the -e) + -ai, -as, -a, -ons, -ez, -ont', 'je part**irai** · tu prend**ras** · ils **seront**'],
  ['**Conditionnel**', 'would: *à ta place, si j’étais…*', '**future stem** + **imparfait endings** -ais, -ais, -ait, -ions, -iez, -aient', 'je part**irais** · on **pourrait** · ils **seraient**'],
]));
C.push(gap(120));
C.push(P('**Irregular stems (futur and conditionnel)**', { keepNext: true }));
C.push(table([2410, 2409, 2410, 2409], [
  ['être → **ser-**', 'avoir → **aur-**', 'aller → **ir-**', 'faire → **fer-**'],
  ['voir → **verr-**', 'pouvoir → **pourr-**', 'venir → **viendr-**', 'devoir → **devr-**'],
  ['vouloir → **voudr-**', 'savoir → **saur-**', 'envoyer → **enverr-**', 'recevoir → **recevr-**'],
], { header: false, fills: ['FFFFFF', 'FFFFFF', 'FFFFFF', 'FFFFFF'] }));
C.push(gap(120));
C.push(box([
  bp('**Le passé composé avec être.** These verbs (and all reflexive verbs) take **être**: aller, venir, arriver, partir, entrer, sortir, monter, descendre, tomber, rester, retourner, naître, mourir, devenir, revenir, rentrer, passer *(= to go past)*.'),
  bp('*The past participle agrees with the subject, like an adjective: Gaston est sorti · Comète est sortie · les rennes sont sortis · Comète et Danseuse sont sorties.*', { after: 0 }),
], WARN));

C.push(H2('Section G · Imparfait ou passé composé ?'));
C.push(box([
  bp('**L’imparfait** sets the scene: what was going on, what someone **was doing**. **Le passé composé** tells you what **happened**: an event that interrupts.'),
  bp('**Je dormais** quand Gaston **est sorti.** – *I was sleeping when Gaston went out.*'),
  bp('*Careful: « Gaston partait » means he was (in the middle of) leaving. « Gaston est parti » means he left: he is gone.*', { after: 0 }),
], STORY));

C.push(H2('Section H · Les phrases avec si'));
C.push(table([3213, 3213, 3212], [
  ['**Type**', '**Si + …**', '**Main clause**'],
  ['**Type 1** · real possibility', 'si + **présent**', '**futur**: *Si tu cherches, tu trouveras.*'],
  ['**Type 2** · imagined situation', 'si + **imparfait**', '**conditionnel**: *Si j’avais des ailes, je volerais.*'],
]));
C.push(P('*Golden rule: never put the futur or the conditionnel straight after si. **si + il = s’il**, but si elle stays as two words.*', { after: 0 }));

// ---------- DÉFIS ----------
C.push(new Paragraph({ children: [new PageBreak()] }));
C.push(H1('Part 2 · Les défis (Challenges)'));
C.push(H2('Défi 6 · Le message de Gaston (futur simple)'));
C.push(P('Sur la porte de l’écurie, il y a un message. Mets les verbes au futur simple.'));
C.push(I('On the stable door there is a message. Put the verbs into the futur simple.'));
C.push(box([
  bp('« Ha ha ha ! J’ai caché tes rennes, Père Noël ! Cette année, ton traîneau ne **(1 partir)** pas. Les enfants **(2 être)** très tristes, et nous, les lutins, **(3 avoir)** enfin des vacances ! Demain matin, je **(4 voir)** ta tête et je *(rire)* ! Et toi, tu ne **(5 faire)** plus jamais le tour du monde ! Si tu veux tes rennes, tu *(devoir)* trouver le code.'),
  bp('Gaston, le lutin grincheux »', { align: AlignmentType.RIGHT, after: 0 }),
], STORY));
C.push(gap(100));
C.push(table([900, 2700, 2700, 3338], [
  ['**N°**', '**Verbe**', '**Sujet**', '**Prends la lettre n° …**'],
  ['1', 'partir', 'ton traîneau', '4'],
  ['2', 'être', 'les enfants', '3'],
  ['3', 'avoir', 'nous', '4'],
  ['4', 'voir', 'je', '6'],
  ['5', 'faire', 'tu', '5'],
], { aligns: [AlignmentType.CENTER, null, null, AlignmentType.CENTER] }));
C.push(gap(100));
C.push(...star('**★ Ton chiffre secret :** write the five verbs in the futur (the verb only: no subject, no ne … pas). From each one, take the letter in the position shown. The five letters spell a **number in French**. Write it as a digit on your code card.',
  'Coup de pouce: four of the five verbs have an irregular future stem. Check Section F!'));
C.push(P('**★★** Put the two other verbs in brackets *(rire, devoir)* into the futur, then translate the whole message into English.'));
C.push(P('**★★★** Write the Père Noël’s reply to Gaston in the futur (5 sentences, at least three irregular verbs), e.g. *Mes lutins trouveront le code et le traîneau partira à minuit !*'));

C.push(new Paragraph({ children: [new PageBreak()] }));
C.push(H2('Défi 7 · Les témoins (imparfait and passé composé)'));
C.push(P('Gaston a un complice ! Hier soir, à 21 heures, quelqu’un a apporté des carottes à l’écurie. Quatre lutins témoignent. **Attention : le complice ment, mais les trois autres disent la vérité.**'));
C.push(I('Gaston has an accomplice! Last night at 9 pm, someone took carrots to the stable. Four elves give evidence. Careful: the accomplice is lying, but the other three are telling the truth.'));
C.push(table([2500, 7138], [
  ['**Témoin · badge**', '**Témoignage**'],
  ['**Lulu** · badge n° 2', '« Le film a commencé à 21 heures. Pépin et moi, nous regardions le film dans la salle de jeux. Pendant le film, Pépin n’est pas sorti : il mangeait du pop-corn ! Vers 21 h 10, je suis sortie chercher des boissons. Dans le couloir, Flocon rentrait dans sa chambre. Il y avait de la neige sur ses bottes ! »'],
  ['**Pépin** · badge n° 6', '« C’est vrai, je regardais le film avec Lulu. Quand le film a commencé, Mirabelle préparait du chocolat chaud dans la cuisine. Elle est restée dans la cuisine toute la soirée. »'],
  ['**Mirabelle** · badge n° 4', '« Oui, j’étais dans la cuisine. À 21 heures, quand j’ai regardé par la fenêtre, Flocon traversait la cour. Il portait un gros sac de carottes et il allait vers l’écurie ! »'],
  ['**Flocon** · badge n° 9', '« Moi ? Je suis innocent ! À 21 heures, j’étais dans mon lit et je dormais déjà. Je ne suis pas sorti de ma chambre de la soirée. »'],
]));
C.push(I('le couloir = corridor · les boissons = drinks · les bottes = boots · déjà = already · de la soirée = all evening'));
C.push(...star('**★ Ton chiffre secret :** qui ment ? The number on that elf’s badge is your digit.',
  'Coup de pouce: the imparfait tells you what each elf was doing at that moment. Which two witnesses saw the same elf doing something? Does his story match?'));
C.push(P('**★★** Copy and complete a two-column table: find **six verbs in the imparfait** and **six in the passé composé** in the witness statements. For three of them, explain in English why that tense is used.'));
C.push(P('**★★★** Write the accomplice’s confession (6 sentences) using both tenses, e.g. *À 21 heures, il neigeait et tout le monde regardait le film. Je suis sorti…*'));

C.push(new Paragraph({ children: [new PageBreak()] }));
C.push(H2('Défi 8 · La cachette des rennes (passé composé avec être)'));
C.push(P('Vous avez trouvé le journal de Gaston ! Lis-le avec la carte. Où sont les rennes maintenant ?'));
C.push(I('You have found Gaston’s diary! Read it with the map. Where are the reindeer now?'));
C.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [new ImageRun({ type: 'png', data: fs.readFileSync(require('path').join(__dirname, 'carte.png')), transformation: { width: 600, height: 368 } })] }));
C.push(box([
  bp('**Le 24 décembre.** À 21 heures, Flocon est arrivé à l’écurie avec les carottes, puis il est reparti se coucher. Les rennes adorent les carottes, alors ils m’ont suivi sans problème ! D’abord, nous sommes passés sur le pont. Ensuite, je voulais aller à la grotte de glace, mais il faisait trop froid. Alors nous sommes montés sur la colline. De là, nous sommes descendus jusqu’au lac gelé. Comète, la chef des rennes, est tombée sur la glace : ha ha !'),
  bp('Je n’ai pas pris le chemin de la patinoire, parce que si nous allions à la patinoire, tout le monde nous verrait. Nous sommes entrés dans la forêt de sapins et nous y sommes restés une heure. Si j’avais plus de temps, j’emmènerais les rennes au vieux moulin, mais c’est trop loin. Vers minuit, nous sommes arrivés à la cabane du bûcheron. J’ai mis les rennes dedans et j’ai fermé la porte avec mon cadenas. Moi, je suis rentré à l’atelier. Demain, j’irai à la tour de l’horloge pour regarder le traîneau qui ne part pas !', { after: 0 }),
], STORY));
C.push(I('le chemin = the path, the way · dedans = inside · y = there'));
C.push(...star('**★ Ton chiffre secret :** follow only the journeys that **really happened** to the reindeer. Where are they now? The number of that place on the map is your digit.',
  'Coup de pouce: a place in the futur (will), the conditionnel (would), the imparfait (je voulais = I wanted to), a si clause or a negative is NOT a place they went to. And who went back to the workshop: Gaston, or the reindeer?'));
C.push(P('**★★** List every passé composé with **être** in the diary. For each one, write the subject and explain the ending of the participle (e.g. *Comète est tombée: feminine singular, so -e*).'));
C.push(P('**★★★** Write Comète’s version of the night in the first person (6 sentences, at least four verbs with être). Comète is female, so be careful: *Je suis sortie de l’écurie…*'));

C.push(new Paragraph({ children: [new PageBreak()] }));
C.push(H2('Défi 9 · Si j’étais le Père Noël… (conditionnel – find the mistakes)'));
C.push(P('Dans la cabane, vous trouvez une lettre de Gaston. Il rêve d’être le Père Noël… mais il fait des erreurs !'));
C.push(I('In the hut you find a letter from Gaston. He dreams of being Father Christmas… but he makes mistakes!'));
C.push(table([1000, 8638], [
  ['**Ligne**', '**Si j’étais le Père Noël…**'],
  ['1', 'Si j’étais le Père Noël, je ne travaillerais jamais le 24 décembre.'],
  ['2', 'Je dormirai toute la journée et je mangerais des bûches de Noël.'],
  ['3', 'Si j’aurais un traîneau, je voyagerais au soleil.'],
  ['4', 'Les rennes feraient tout le travail pour moi.'],
  ['5', 'Mes amis lutins venraient me rendre visite.'],
  ['6', 'Nous allerions à la plage ensemble.'],
  ['7', 'Tu pourrais venir avec nous, si tu voulais.'],
  ['8', 'Les enfants m’écriveraient des lettres très gentilles.'],
  ['9', 'Le Père Noël voudrait être mon lutin et il m’apporterait mon petit-déjeuner.'],
  ['10', 'Ce serait le plus beau Noël du monde !'],
], { aligns: [AlignmentType.CENTER, null] }));
C.push(I('rendre visite à = to visit (a person) · le petit-déjeuner = breakfast'));
C.push(...star('**★ Ton chiffre secret :** how many lines have a mistake? (There is never more than one mistake in a line.) That number is your digit.',
  'Coup de pouce: check three things. After si: imparfait, never conditionnel. Conditionnel endings: -ais, -ait, -aient (not the futur!). Stems: look at the irregular stems in Section F, and remember that -re verbs drop the final -e.'));
C.push(P('**★★** Copy the letter into your book with the mistakes corrected.'));
C.push(P('**★★★** Et toi ? *Si tu étais le Père Noël, que ferais-tu ?* Write 6 sentences with at least two si clauses and three different irregular verbs in the conditionnel.'));

C.push(new Paragraph({ children: [new PageBreak()] }));
C.push(H2('Défi 10 · Les conditions du Père Noël (si clauses)'));
C.push(P('Le Père Noël vous envoie un dernier message. Relie le début et la fin de chaque phrase. Note la lettre de chaque bonne fin.'));
C.push(I('Father Christmas sends you one last message. Match the start and the end of each sentence. Note the letter of each correct ending. Careful: there are two endings too many!'));
C.push(table([4819, 4819], [
  ['**Le début · Start**', '**La fin · End**'],
  ['1  Si vous trouvez le code, …', '**A** … nous arriverons à temps.'],
  ['2  Si Gaston était gentil, …', '**M** … les rennes seraient libres.'],
  ['3  Si nous partons à minuit, …', '**R** … le traîneau glissera plus vite.'],
  ['4  Si j’avais un GPS, …', '**U** … il aurait des cadeaux, lui aussi.'],
  ['5  S’il neige ce soir, …', '**E** … ils voleraient plus vite.'],
  ['6  Si les rennes mangeaient moins de carottes, …', '**O** … il aura des cadeaux, lui aussi.'],
  ['', '**Q** … les rennes seront libres.'],
  ['', '**T** … je ne me perdrais jamais.'],
]));
C.push(I('glisser = to slide · à temps = in time · se perdre = to get lost · lui aussi = him too'));
C.push(...star('**★ Ton chiffre secret :** write the six letters in order (sentence 1 → 6). They spell a **number in French**. Write it as a digit on your code card.',
  'Coup de pouce: si + présent → futur; si + imparfait → conditionnel (Section H). Then check the meaning: who is the sentence about?'));
C.push(P('**★★** Translate the six sentences into English.'));
C.push(P('**★★★** Finish these sentences with your own ideas: *Si les rennes sont libres, … · Si j’étais un renne, … · Si Gaston s’excuse, … · Si le Père Noël n’existait pas, …*'));
C.push(gap(120));
C.push(box([
  bp('**Le cadenas de la cachette · The hiding-place padlock**'),
  bp('Vous avez les cinq chiffres ? Écrivez le code et montrez-le au lutin en chef !'),
  bp('*Have you got all five digits? Write the code in order (Défi 6 → Défi 10) and show it to the lutin en chef to free the reindeer.*', { after: 0 }),
], STORY));

const doc = new Document({
  styles: {
    default: { document: { run: { font: 'Arial', size: 22 } } },
    paragraphStyles: [
      { id: 'Title', name: 'Title', basedOn: 'Normal', next: 'Normal', run: { font: 'Arial', size: 56, bold: true, color: '1F3864' }, paragraph: { spacing: { before: 0, after: 60 }, keepNext: true } },
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: 'Arial', size: 32, bold: true, color: '2E74B5' }, paragraph: { spacing: { before: 120, after: 120 }, keepNext: true, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: 'Arial', size: 26, bold: true, color: '2E74B5' }, paragraph: { spacing: { before: 240, after: 80 }, keepNext: true, outlineLevel: 1 } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: 'Arial', size: 24, bold: true, color: '1F4D78' }, paragraph: { spacing: { before: 160, after: 60 }, keepNext: true, outlineLevel: 2 } },
    ],
  },
  numbering: { config: [{ reference: 'b', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 260 } } } }] }] },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1000, right: 1134, bottom: 1000, left: 1134 } } },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
      new TextRun({ text: 'Mission : Sauvez Noël ! · Salle 2 · Pupil pack · page ', size: 16, color: '777777' }), new TextRun({ children: [PageNumber.CURRENT], size: 16, color: '777777' })] })] }) },
    children: C,
  }],
});
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written'); });
