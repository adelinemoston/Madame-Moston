// Shared content and Word helpers for the Year 6 Latin Pompeii escape game.
// Run:  node pupil.js && node teacher.js   (writes into ../worksheets/)
const docx = require('docx');
const { Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle, ShadingType,
  VerticalAlign, LevelFormat, Header, Footer } = docx;

// ---------- style ----------
const FONT = 'Arial';
const RED = '8B1E1E';    // Pompeian red: headings only
const GOLD = 'F6E7C1';   // light parchment boxes
const GREY = 'F2F2F2';
const W = 9906;          // A4 text width with 1000 margins (DXA)

const t = (text, o = {}) => new TextRun({ text, font: FONT, size: 24, ...o });
const P = (runs, o = {}) => new Paragraph({ children: (Array.isArray(runs) ? runs : [runs]).map(r => typeof r === 'string' ? t(r) : r), spacing: { after: 100, line: 300 }, ...o });
const gap = (n = 100) => new Paragraph({ spacing: { after: n }, children: [] });
const line = () => new Paragraph({ spacing: { before: 220, after: 40 }, children: [t('_'.repeat(70), { color: '999999', size: 22 })] });
const thin = { style: BorderStyle.SINGLE, size: 6, color: '888888' };
const B = { top: thin, bottom: thin, left: thin, right: thin };
const nb = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const NB = { top: nb, bottom: nb, left: nb, right: nb };

function cell(content, width, o = {}) {
  const kids = (Array.isArray(content) ? content : [content]).map(c =>
    (c instanceof Paragraph || c instanceof Table) ? c : P(typeof c === 'string' ? [t(c, o.run || {})] : c, { alignment: o.align, spacing: { after: 0 } }));
  return new TableCell({ width: { size: width, type: WidthType.DXA }, borders: o.borders || B, verticalAlign: o.v || VerticalAlign.CENTER,
    shading: o.fill ? { fill: o.fill, type: ShadingType.CLEAR, color: 'auto' } : undefined,
    margins: { top: 70, bottom: 70, left: 110, right: 110 }, columnSpan: o.span, children: kids });
}
const table = (ws, rows) => new Table({ width: { size: ws.reduce((a, b) => a + b, 0), type: WidthType.DXA }, columnWidths: ws, rows });
function box(paras, fill = GOLD, colour = 'C9A227') {
  const b = { style: BorderStyle.SINGLE, size: 12, color: colour };
  return table([W], [new TableRow({ children: [new TableCell({ width: { size: W, type: WidthType.DXA }, borders: { top: b, bottom: b, left: b, right: b },
    shading: { fill, type: ShadingType.CLEAR, color: 'auto' }, margins: { top: 120, bottom: 120, left: 180, right: 180 }, children: paras })] })]);
}
const h1 = (s, brk) => new Paragraph({ pageBreakBefore: !!brk, spacing: { before: 0, after: 120 }, keepNext: true, children: [t(s, { bold: true, size: 40, color: RED })] });
const h2 = (s, brk) => new Paragraph({ pageBreakBefore: !!brk, spacing: { before: 240, after: 100 }, keepNext: true,
  border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: RED, space: 2 } }, children: [t(s, { bold: true, size: 30, color: RED })] });
const h3 = s => new Paragraph({ spacing: { before: 160, after: 80 }, keepNext: true, children: [t(s, { bold: true, size: 26 })] });
const header = s => ({ default: new Header({ children: [P([t(s, { size: 18, color: '888888' })], { alignment: AlignmentType.RIGHT })] }) });
const footer = s => ({ default: new Footer({ children: [P([t(s, { size: 18, color: '888888' })], { alignment: AlignmentType.CENTER })] }) });
const styles = { default: { document: { run: { font: FONT, size: 24 } } } };
const numbering = { config: [{ reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 500, hanging: 280 } } } }] }] };
const page = { size: { width: 11906, height: 16838 }, margin: { top: 900, bottom: 900, left: 1000, right: 1000 } };
const bullet = runs => P(runs, { numbering: { reference: 'bul', level: 0 }, spacing: { after: 40 } });

// ---------- content ----------
// ROOM 1: The House of the Poet (code 3841)
const R1 = {
  code: '3841',
  I: { // vocabulary: leftover English word's number is the digit
    latin: ['servus', 'puella', 'ager', 'gladius', 'regina', 'equus', 'liber', 'magister', 'ventus'],
    box: [['field', 0], ['teacher', 1], ['queen', 2], ['wall', 3], ['slave', 4], ['horse', 5], ['wind', 6], ['girl', 7], ['book', 8], ['sword', 9]],
    // display order of the box (shuffled)
    order: ['horse', 'wall', 'sword', 'girl', 'teacher', 'book', 'slave', 'wind', 'queen', 'field'],
    answers: ['slave', 'girl', 'field', 'sword', 'queen', 'horse', 'book', 'teacher', 'wind'],
    partB: [['friend', 'amicus'], ['son', 'filius'], ['man', 'vir'], ['food', 'cibus'], ['island', 'insula'], ['god', 'deus']],
    digit: 3,
  },
  II: { // Caesar cipher adverbs: position of "never" is the digit
    coded: ['VDHSH', 'WDQGHP', 'VXELWR', 'PRA', 'VWDWLP', 'GLX', 'LWHUXP', 'QXPTXDP', 'VHPSHU'],
    latin: ['saepe', 'tandem', 'subito', 'mox', 'statim', 'diu', 'iterum', 'numquam', 'semper'],
    english: ['often', 'at last', 'suddenly', 'soon', 'immediately', 'for a long time', 'again', 'never', 'always'],
    digit: 8,
  },
  III: { // cases: number of genitives is the digit
    items: [
      ['servi ', 'dominum', ' timent.', 'accusative singular'],
      ['equus ', 'agricolae', ' currit.', 'genitive singular'],
      ['', 'Marce', ', cur dormis?', 'vocative singular'],
      ['Marcus ', 'servus', ' est.', 'nominative singular (after est)'],
      ['magister libros ', 'puerorum', ' legit.', 'genitive plural'],
      ['', 'pueri', ' saepe ludunt.', 'nominative plural'],
      ['regina ', 'filias', ' amat.', 'accusative plural'],
      ['turba ', 'virorum', ' venit.', 'genitive plural'],
      ['', 'amici', ', cur ridetis?', 'vocative plural'],
      ['puella cibum ', 'servorum', ' parat.', 'genitive plural'],
    ],
    digit: 4,
  },
  IV: { // translation MC: last digit of the total of the correct numbers
    items: [
      ['servus equum domini spectat.', [['The slave looks at the master’s horse.', 3], ['The master looks at the slave’s horse.', 5], ['The slaves look at the master’s horses.', 8]], 0],
      ['pueri magistrum numquam audiunt.', [['The boy never hears the teacher.', 2], ['The boys never hear the teacher.', 4], ['The teacher never hears the boys.', 6]], 1],
      ['amici reginae sumus.', [['We are friends of the queens.', 1], ['We love the queen’s friends.', 7], ['We are the queen’s friends.', 5]], 2],
      ['subito ventus agros movet.', [['Suddenly the wind moves the fields.', 6], ['The winds suddenly move the field.', 2], ['Suddenly the field moves the wind.', 9]], 0],
      ['domine, servi tandem dormiunt.', [['Master, the slaves are sleeping at last.', 1], ['The master’s slaves are at last sleeping.', 4], ['Master, the slave is sleeping again.', 3]], 0],
      ['filia poetae libros saepe legit.', [['The poet’s daughters often read books.', 8], ['The poet’s daughter often reads books.', 2], ['The daughter often reads the poet’s books.', 9]], 1],
    ],
    digit: 1, // 3+4+5+6+1+2 = 21
  },
  ext: [
    ['The poet’s slaves are building a wall.', 'servi poetae murum aedificant.'],
    ['At last the girls see the queen’s horses.', 'tandem puellae equos reginae vident.'],
    ['Friends, we are not slaves!', 'amici, servi non sumus!'],
    ['Suddenly the boys run and the master laughs.', 'subito pueri currunt et dominus ridet.'],
  ],
  extPuzzle: [
    ['servos   dominos   equi   amicos', 'equi – the others are all accusative plural'],
    ['puer   ager   liber   servus', 'servus – the others have no -us in the nominative (they end in -er)'],
    ['tandem   saepe   gladius   subito', 'gladius – the others are adverbs'],
    ['amant   monet   sunt   regit', 'sunt – the others are not forms of sum (or: the others belong to a conjugation)'],
  ],
};

// ROOM 2: The Streets of Pompeii (code 7536)
const NUMS = [['unus', 1], ['duo', 2], ['tres', 3], ['quattuor', 4], ['quinque', 5], ['sex', 6], ['septem', 7], ['octo', 8], ['novem', 9], ['decem', 10]];
const R2 = {
  code: '7536',
  V: { // noun forms; first letters spell a Latin number word (SEPTEM)
    main: [['servus', 'genitive plural', 'servorum'], ['equus', 'accusative plural', 'equos'], ['puer', 'genitive plural', 'puerorum'],
      ['turba', 'genitive singular', 'turbae'], ['epistula', 'nominative plural', 'epistulae'], ['magister', 'accusative singular', 'magistrum']],
    extra: [['ager', 'accusative singular', 'agrum'], ['vir', 'genitive plural', 'virorum'], ['liber', 'nominative plural', 'libri'],
      ['dominus', 'vocative singular', 'domine'], ['puella', 'genitive plural', 'puellarum'], ['filius', 'genitive singular', 'filii']],
    word: 'SEPTEM', digit: 7,
  },
  VI: { // verbs: number of 3rd conjugation verbs
    items: [['amant', 'they love', '1st'], ['monetis', 'you (pl) warn', '2nd'], ['regit', 'he/she rules', '3rd'], ['audimus', 'we hear', '4th'],
      ['sunt', 'they are', 'sum'], ['laboras', 'you (sg) work', '1st'], ['ducunt', 'they lead', '3rd'], ['videt', 'he/she sees', '2nd'],
      ['currit', 'he/she runs', '3rd'], ['scribimus', 'we write', '3rd'], ['estis', 'you (pl) are', 'sum'], ['legis', 'you (sg) read', '3rd']],
    digit: 5,
  },
  VII: { // spot the mistake: number of CORRECT sentences
    items: [
      ['servi dominum timent.', 'The slaves fear the master.', null],
      ['puella regina videt.', 'The girl sees the queen.', 'regina → reginam (object, so accusative)'],
      ['Marcus servum est.', 'Marcus is a slave.', 'servum → servus (after est the noun stays nominative)'],
      ['pueri libros magistri legunt.', 'The boys read the teacher’s books.', null],
      ['equi agricola sunt.', 'They are the farmer’s horses.', 'agricola → agricolae (“of the farmer”, genitive)'],
      ['domine, cur ridet?', 'Master, why are you laughing?', 'ridet → rides (“you”, 2nd person singular)'],
      ['amici poetae saepe cantat.', 'The poet’s friends often sing.', 'cantat → cantant (plural subject)'],
      ['regina filios virum laudat.', 'The queen praises the sons of the man.', 'virum → viri (“of the man”, genitive)'],
      ['tandem nuntius venit.', 'At last the messenger comes.', null],
    ],
    digit: 3,
  },
  VIII: { // story: number of people who sail away
    lines: [
      'Vesuvius fumat et incolae Pompeiorum magnopere timent.',
      'Iulia et Flavia, filiae poetae, portum statim petunt.',
      'Marcus, servus poetae, puellas videt et clamat: “puellae, ubi est poeta?”',
      'puellae respondent: “poeta libros servat!”',
      'tandem poeta et uxor veniunt; poeta libros portat.',
      'nauta navem parat et clamat: “festinate!”',
      'Marcus et puellae et poeta et uxor navem intrant.',
      'itaque nauta navigat et omnes Vesuvium spectant.',
    ],
    gloss: [['Vesuvius, -i', 'Vesuvius (the volcano)'], ['fumat', 'is smoking'], ['Pompeiorum', 'of Pompeii'], ['Iulia, Flavia', 'girls’ names'],
      ['portum', 'the harbour'], ['petunt', 'they head for'], ['ubi?', 'where?'], ['servat', 'is saving'], ['uxor', 'wife'],
      ['navem', 'the ship'], ['festinate!', 'hurry!'], ['omnes', 'everyone']],
    english: [
      'Vesuvius is smoking and the inhabitants of Pompeii are very afraid.',
      'Julia and Flavia, the poet’s daughters, immediately head for the harbour.',
      'Marcus, the poet’s slave, sees the girls and shouts: “Girls, where is the poet?”',
      'The girls reply: “The poet is saving (his) books!”',
      'At last the poet and his wife come; the poet is carrying the books.',
      'The sailor prepares the ship and shouts: “Hurry!”',
      'Marcus and the girls and the poet and his wife enter the ship.',
      'And so the sailor sails and everyone watches Vesuvius.',
    ],
    questions: [
      ['Line 1: Why are the inhabitants of Pompeii afraid?', 'Vesuvius (the volcano) is smoking.'],
      ['Line 2: Who are Julia and Flavia?', 'The poet’s daughters.'],
      ['Line 3: What does Marcus shout?', '“Girls, where is the poet?”'],
      ['Lines 4–5: What is the poet doing? Why is he late?', 'He is saving / carrying his books.'],
      ['Line 2: poetae. Give the case of this word.', 'Genitive (singular): “of the poet”.'],
      ['Line 3: puellae. Give the case and explain why it is used.', 'Vocative (plural): Marcus is speaking to the girls.'],
    ],
    digit: 6, // Marcus, Julia, Flavia, poet, wife + sailor
  },
  derivs: [['servus', 'servant'], ['liber', 'library'], ['ager', 'agriculture'], ['magister', 'magistrate'], ['navigat', 'navigate'], ['puer', 'puerile']],
};

module.exports = { docx, t, P, gap, line, cell, table, box, h1, h2, h3, header, footer, styles, numbering, page, bullet, W, RED, GOLD, GREY, NB, B, R1, R2, NUMS };
