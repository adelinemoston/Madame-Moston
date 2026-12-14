const fs = require('fs');
const C = require('./common');
const { docx, t, P, gap, line, cell, table, box, h1, h2, h3, header, footer, styles, numbering, page, W, RED, GREY, NB, R1, R2, NUMS } = C;
const { Document, Packer, Paragraph, TableRow, AlignmentType, BorderStyle, VerticalAlign } = docx;

const s22 = (x, o = {}) => t(x, { size: 22, ...o });
const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

// "Digit = [ ]" box at the end of each puzzle
function digitBox(n, rule) {
  const thick = { style: BorderStyle.SINGLE, size: 18, color: RED };
  return table([7706, 2200], [new TableRow({ children: [
    cell([[s22('🔑  ', {}), s22(rule, { italics: true })]], 7706, { borders: NB }),
    new docx.TableCell({ width: { size: 2200, type: docx.WidthType.DXA }, borders: { top: thick, bottom: thick, left: thick, right: thick }, verticalAlign: VerticalAlign.CENTER,
      margins: { top: 100, bottom: 100, left: 100, right: 100 },
      children: [P([t(`Digit ${n} =`, { bold: true, size: 24 })], { alignment: AlignmentType.CENTER, spacing: { after: 260 } }), P([t('', {})], { spacing: { after: 0 } })] }),
  ] })]);
}
// numbered rows: prompt | answer space
function answerTable(rows, ws = [700, 4000, 5206], head) {
  const out = [];
  if (head) out.push(new TableRow({ children: head.map((h, i) => cell([[s22(h, { bold: true })]], ws[i], { fill: 'E6E6E6' })) }));
  rows.forEach((r, i) => out.push(new TableRow({ height: { value: 500, rule: 'atLeast' }, children: [
    cell([[s22(`${i + 1}.`, { bold: true })]], ws[0]), cell([Array.isArray(r) ? r : [t(r)]], ws[1]), ...ws.slice(2).map(w => cell('', w)) ] })));
  return table(ws, out);
}
function codeCard(room, nums) {
  const w = Math.floor(W / 4);
  const thick = { style: BorderStyle.SINGLE, size: 18, color: RED };
  return box([
    P([t(`🔒  ${room}: your padlock code`, { bold: true, size: 28, color: RED })], { alignment: AlignmentType.CENTER }),
    P([s22('Write your digits in order, then ask your teacher if you can try the padlock on the board.')], { alignment: AlignmentType.CENTER }),
    table([w, w, w, W - 3 * w - 360], [
      new TableRow({ children: nums.map((n, i) => cell([[t(`Aenigma ${n}`, { bold: true, size: 22 })]], i < 3 ? w : W - 3 * w - 360, { align: AlignmentType.CENTER, fill: 'FFFFFF' })) }),
      new TableRow({ height: { value: 1000, rule: 'exact' }, children: nums.map((n, i) => new docx.TableCell({ width: { size: i < 3 ? w : W - 3 * w - 360, type: docx.WidthType.DXA },
        borders: { top: thick, bottom: thick, left: thick, right: thick }, shading: { fill: 'FFFFFF', type: docx.ShadingType.CLEAR, color: 'auto' }, children: [P('')] })) }),
    ]),
    P('', { spacing: { after: 0 } }),
  ]);
}

// ======================= ROOM 1 =======================
const r1 = [];
r1.push(h1('Escape from Pompeii! · Room 1: The House of the Poet'));
r1.push(P([s22('Team: _______________________     Names: ___________________________________________')], { spacing: { after: 160 } }));
r1.push(box([
  P([t('Pompeii, AD 79.', { bold: true })]),
  P([s22('You are staying in the house of a famous poet. Suddenly the ground shakes and smoke pours from the top of Vesuvius! You run to the front door, but the poet’s grumpy old slave has locked it with a padlock and run away. Four puzzles are hidden around the house. Each one gives you '), s22('one digit', { bold: true }), s22(' of the padlock code. Hurry!')]),
  P([s22('Rules: ', { bold: true }), s22('work as a team • no notes, books or vocabulary lists • write all your answers on this sheet • when you have all four digits, ask your teacher to try the padlock.')], { spacing: { after: 0 } }),
]));

// I
r1.push(h2('Aenigma I · The Atrium (vocabulary)'));
r1.push(P([s22('The floor of the atrium is a mosaic of words. Write the English for each Latin word, choosing from the box. Each English word in the box has a number. '), s22('One English word is not used.', { bold: true })]));
const bw = Math.floor(W / 5);
const boxRows = [0, 1].map(r => new TableRow({ children: R1.I.order.slice(r * 5, r * 5 + 5).map((e, i) => {
  const n = R1.I.box.find(b => b[0] === e)[1];
  return cell([[t(e, { size: 24 }), t(`   ${n}`, { size: 20, bold: true, color: RED })]], i < 4 ? bw : W - 4 * bw, { align: AlignmentType.CENTER, fill: 'FBF6EA' });
}) }));
r1.push(table([bw, bw, bw, bw, W - 4 * bw], boxRows));
r1.push(gap(80));
r1.push(answerTable(R1.I.latin.map(l => [t(l, { bold: true })]), [700, 3000, 6206], ['', 'Latin', 'English']));
r1.push(gap(60));
r1.push(digitBox('I', 'Which English word in the box is left over? Its number is Digit I.'));
r1.push(h3('Bonus (not part of the code): give the Latin for these words.'));
r1.push(table([1651, 1651, 1651, 1651, 1651, 1651], [new TableRow({ height: { value: 700, rule: 'atLeast' }, children: R1.I.partB.map(([e]) => cell([[s22(e, { bold: true })], [s22(' ')]], 1651, { v: VerticalAlign.TOP })) })]));

// II
r1.push(h2('Aenigma II · The Study (Caesar’s code)', true));
r1.push(P([s22('On the poet’s desk is a scroll written in '), s22('Caesar’s secret code', { bold: true }), s22('. Every letter has been moved '), s22('3 places forward', { bold: true }), s22(' in the alphabet (A → D, B → E, C → F …). The scroll lists nine Latin adverbs. Decode each one, then give its English meaning.')]));
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const cw = Math.floor((W - 900) / 26);
r1.push(table([900, ...Array(26).fill(cw)], [
  new TableRow({ children: [cell([[t('code', { size: 18, bold: true })]], 900, { fill: '2B1D0E', run: {} }), ...[...A].map((c, i) => cell([[t(A[(i + 3) % 26], { size: 20, bold: true, color: 'F3D77A' })]], cw, { fill: '2B1D0E', align: AlignmentType.CENTER }))] }),
  new TableRow({ children: [cell([[t('real', { size: 18, bold: true })]], 900), ...[...A].map(c => cell([[t(c, { size: 20, bold: true, color: RED })]], cw, { align: AlignmentType.CENTER }))] }),
]));
r1.push(P([s22('Find the code letter in the dark row; the real letter is underneath it.', { italics: true, size: 20 })], { alignment: AlignmentType.CENTER, spacing: { before: 60 } }));
r1.push(answerTable(R1.II.coded.map(c => [t(c, { bold: true, font: 'Courier New', size: 26 })]), [700, 3000, 3103, 3103], ['', 'Code', 'Latin adverb', 'English meaning']));
r1.push(gap(60));
r1.push(digitBox('II', 'Which number on the list is the adverb that means “never”? That number is Digit II.'));

// III
r1.push(h2('Aenigma III · The Kitchen (cases)', true));
r1.push(P([s22('The cook has written ten sentences on the kitchen wall. For each word in '), s22('bold', { bold: true }), s22(', write its case (nominative, vocative, accusative or genitive) and its number (singular or plural).')]));
r1.push(answerTable(R1.III.items.map(([a, b, c]) => [t(a), t(b, { bold: true }), t(c)]), [700, 4400, 2403, 2403], ['', 'Sentence', 'Case', 'Singular / plural']));
r1.push(gap(60));
r1.push(digitBox('III', 'How many of the bold words are in the genitive case? That number is Digit III.'));

// IV
r1.push(h2('Aenigma IV · The Dining Room (translation)', true));
r1.push(P([s22('Six sentences are painted on the dining-room wall. For each one, tick the correct translation. Each translation has a number.')]));
R1.IV.items.forEach(([lat, opts], i) => {
  r1.push(P([t(`${i + 1}.  `, { bold: true }), t(lat, { bold: true, size: 26 })], { spacing: { before: 140, after: 40 }, keepNext: true }));
  opts.forEach(([e, n], k) => r1.push(P([s22('☐  '), s22(e), s22(`   (${n})`, { bold: true, color: RED })], { indent: { left: 500 }, spacing: { after: 20 }, keepNext: k < 2 })));
});
r1.push(gap(80));
r1.push(P([s22('Total of the numbers of your six correct translations:  ________')]));
r1.push(digitBox('IV', 'The LAST digit of your total is Digit IV. (For example, a total of 37 would give 7.)'));
r1.push(gap(120));
r1.push(codeCard('Room 1', ['I', 'II', 'III', 'IV']));

// Room 1 extension
r1.push(h2('★ Room 1 extension: The Poet’s Notebook', true));
r1.push(P([s22('Finished early? The poet has left some unfinished work. These tasks are not needed for the code.', { italics: true })]));
r1.push(h3('A. Translate into Latin'));
R1.ext.forEach(([e], i) => { r1.push(P([t(`${i + 1}.  `, { bold: true }), s22(e)], { spacing: { before: 100, after: 0 }, keepNext: true })); r1.push(line()); });
r1.push(h3('B. Odd one out: circle it and explain why'));
R1.extPuzzle.forEach(([q], i) => { r1.push(P([t(`${i + 1}.  `, { bold: true }), t(q, { bold: true })], { spacing: { before: 100, after: 0 }, keepNext: true })); r1.push(line()); });
r1.push(h3('C. Write your own'));
r1.push(P([s22('Write a Latin sentence that uses a genitive, an adverb and a verb from the 4th conjugation. Translate it.')]));
r1.push(line()); r1.push(line());

// ======================= ROOM 2 =======================
const r2 = [];
r2.push(h1('Escape from Pompeii! · Room 2: The Streets of Pompeii'));
r2.push(P([s22('Team: _______________________     Names: ___________________________________________')], { spacing: { after: 160 } }));
r2.push(box([
  P([t('You are out of the house… but ash is falling!', { bold: true })]),
  P([s22('You race through the streets towards the harbour, where a ship is waiting. But the city gate to the harbour is locked, and a second padlock hangs on it. Four more puzzles will give you the code. Find them before Vesuvius erupts!')]),
  P([s22('Same rules: ', { bold: true }), s22('work as a team, no notes, and write all your answers on this sheet.')], { spacing: { after: 0 } }),
]));

// V
r2.push(h2('Aenigma V · The Bakery (noun endings)'));
r2.push(P([s22('The baker has stamped Latin words onto his loaves, but the endings have burnt off. Write the form asked for.')]));
r2.push(answerTable(R2.V.main.map(([n, f]) => [t(n, { bold: true }), t(`  →  ${f}`)]), [700, 5000, 4206], ['', 'Noun and form', 'Your answer']));
r2.push(gap(60));
r2.push(box([
  P([s22('Now write the '), s22('first letter', { bold: true }), s22(' of each of your six answers in order:   ___  ___  ___  ___  ___  ___')]),
  P([s22('They spell a Latin number. Use the key to turn it into a digit:')], { spacing: { after: 40 } }),
  P([s22(NUMS.map(([w, n]) => `${w} = ${n}`).join('   •   '), { size: 20 })], { spacing: { after: 0 } }),
], GREY, '888888'));
r2.push(gap(60));
r2.push(digitBox('V', 'The number your letters spell is Digit V.'));
r2.push(h3('More loaves (not part of the code): write these forms too.'));
{ const ew = [2600, 2353, 2600, 2353]; const ex = R2.V.extra;
  r2.push(table(ew, [0, 1, 2].map(r => new TableRow({ height: { value: 480, rule: 'atLeast' }, children: [ex[r], ex[r + 3]].flatMap(([n, f]) => [cell([[s22(n, { bold: true }), s22(` → ${f}`)]], 2600), cell('', 2353)]) })))); }

// VI
r2.push(h2('Aenigma VI · The Forum (verbs)', true));
r2.push(P([s22('Market traders are shouting Latin verbs. Translate each verb, then write which conjugation it belongs to: '), s22('1st, 2nd, 3rd, 4th', { bold: true }), s22(' or '), s22('sum', { bold: true }), s22(' (sum is irregular, so it has its own column).')]));
r2.push(answerTable(R2.VI.items.map(([v]) => [t(v, { bold: true })]), [700, 2200, 4806, 2200], ['', 'Verb', 'English', 'Conjugation']));
r2.push(gap(60));
r2.push(digitBox('VI', 'How many of the verbs belong to the 3rd conjugation? That number is Digit VI.'));

// VII
r2.push(h2('Aenigma VII · The Temple (spot the mistake)', true));
r2.push(P([s22('A careless priest has carved these sentences on the temple wall. Each Latin sentence should mean the English beside it. '), s22('Some are correct, but some have ONE mistake.', { bold: true }), s22(' Write ✓ if a sentence is correct. If it is wrong, write the correction.')]));
r2.push(answerTable(R2.VII.items.map(([l, e]) => [t(l, { bold: true }), t(`   (${e})`, { italics: true, size: 20 })]), [700, 5400, 3806], ['', 'Sentence', '✓ or correction']));
r2.push(gap(60));
r2.push(digitBox('VII', 'How many of the nine sentences are completely CORRECT? That number is Digit VII.'));

// VIII
r2.push(h2('Aenigma VIII · The Harbour (story)', true));
r2.push(P([s22('You reach the harbour. A message has been left for you on the quay. Translate it in your exercise book or on the back of this sheet, then answer the questions.')]));
r2.push(P([t('Fuga  (The Escape)', { bold: true, size: 26 })], { alignment: AlignmentType.CENTER, spacing: { before: 120 } }));
R2.VIII.lines.forEach((l, i) => r2.push(P([t(`${i + 1}   `, { bold: true, color: RED, size: 22 }), t(l, { size: 24 })], { indent: { left: 300 }, spacing: { after: 40, line: 320 } })));
const gw = Math.floor(W / 3);
const gl = R2.VIII.gloss;
r2.push(gap(60));
r2.push(table([gw, gw, W - 2 * gw], Array.from({ length: Math.ceil(gl.length / 3) }, (_, r) => new TableRow({ children: [0, 1, 2].map(c => {
  const g = gl[r * 3 + c]; return cell(g ? [[s22(g[0], { bold: true }), s22(` = ${g[1]}`)]] : '', c < 2 ? gw : W - 2 * gw, { borders: NB, fill: 'FBF6EA' });
}) }))));
r2.push(h3('Questions'));
R2.VIII.questions.forEach(([q], i) => { r2.push(P([t(`${i + 1}.  `, { bold: true }), s22(q)], { spacing: { before: 80, after: 0 }, keepNext: true })); r2.push(line()); });
r2.push(gap(60));
r2.push(digitBox('VIII', 'How many people sail away on the ship? Count everyone on board, including the sailor. That number is Digit VIII.'));
r2.push(new Paragraph({ pageBreakBefore: true, children: [] }));
r2.push(codeCard('Room 2', ['V', 'VI', 'VII', 'VIII']));

// Room 2 extension
r2.push(h2('★ Room 2 extension: Safe at Sea'));
r2.push(P([s22('Finished early? While the ship sails away, try these. They are not needed for the code.', { italics: true })]));
r2.push(h3('A. Word detectives: derivations'));
r2.push(P([s22('Each English word comes from a Latin word you know. Write the Latin word, its meaning, and how the two are connected.')]));
r2.push(answerTable(R2.derivs.map(([, e]) => [t(e, { bold: true })]), [700, 2400, 2400, 4406], ['', 'English word', 'Latin word and meaning', 'Connection']));
r2.push(h3('B. Message in a bottle'));
r2.push(P([s22('Write a message in Latin (at least four sentences) to tell your friends in Rome what happened in Pompeii. Use at least one vocative, one genitive, one form of sum and two adverbs.')]));
r2.push(line()); r2.push(line()); r2.push(line()); r2.push(line()); r2.push(line());
r2.push(h3('C. Change it!'));
r2.push(P([s22('Rewrite line 7 of the story so that only the poet enters the ship. Then rewrite line 4 so that only one girl replies.')]));
r2.push(line()); r2.push(line());

const doc = new Document({ styles, numbering, sections: [
  { properties: { page }, headers: header('Year 6 Latin • Escape from Pompeii • Room 1'), footers: footer('Room 1: The House of the Poet'), children: r1 },
  { properties: { page }, headers: header('Year 6 Latin • Escape from Pompeii • Room 2'), footers: footer('Room 2: The Streets of Pompeii'), children: r2 },
] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(__dirname + '/../worksheets/Escape_from_Pompeii_pupil_pack.docx', b); console.log('pupil pack written'); });
