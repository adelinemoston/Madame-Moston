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
C.push(new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun('Salle 2 · Teacher notes')] }));
C.push(I('Mission : Sauvez Noël ! · Year 8 Scholars extension · answers and set-up', { after: 160 }));
C.push(box([bp('**Codes.** Salle 1 (workshop): **4 3 8 6 5** (unchanged pupil pack). Salle 2 (hiding place): **3 9 7 5 4**.'),
  bp('Both codes can be changed under *Teacher settings* on the padlock page. Opening lock 1 reveals the Salle 2 story and the second lock; that is the moment to hand out this booklet.', { after: 0 })], STAR));
C.push(H2('Set-up'));
['Run Salle 1 exactly as before. Scholars should get through it quickly, which leaves most of the lesson for Salle 2.',
 'Give each team the Salle 2 booklet when their workshop opens, or hand out one défi page at a time (pages 4–8) as they show you each digit, as in Salle 1.',
 'The timer on the padlock page keeps running after lock 1, so one countdown covers both rooms. Use +1 / −1 to adjust.',
 'Every ★ answer checks itself: Défis 6 and 10 spell a number word, and Défi 7 has exactly one consistent liar. Défis 8 and 9 are the ones where teams most often need a nudge.'].forEach(s => C.push(bullet(s)));
C.push(H2('Answers'));
C.push(table([1400, 1200, 7038], [
  ['**Défi**', '**Digit**', '**Solution**'],
  ['6 · futur', '**3**', 'partira (t) · seront (r) · aurons (o) · verrai (i) · feras (s) → **TROIS**. ★★: rirai, devras.'],
  ['7 · imparfait / PC', '**9**', 'Mirabelle saw Flocon crossing the courtyard towards the stable at 21 h, and Lulu saw him coming back to his room at 21 h 10 with snow on his boots. Both contradict Flocon, so **Flocon (badge 9)** is lying. If anyone else were the liar there would be two liars.'],
  ['8 · PC être', '**7**', 'Real journey: écurie → pont (8) → colline (4) → lac gelé (1) → forêt (2) → **cabane du bûcheron (7)**. Not visited: grotte (je voulais… mais), patinoire (negative + si), moulin (si + conditionnel), tour de l’horloge (futur). Atelier (0) is where **Gaston**, not the reindeer, went back to.'],
  ['9 · conditionnel', '**5**', 'Mistakes in lines **2** (dormirai → dormirais), **3** (Si j’aurais → Si j’avais), **5** (venraient → viendraient), **6** (allerions → irions), **8** (écriveraient → écriraient). Lines 1, 4, 7, 9, 10 are correct.'],
  ['10 · si clauses', '**4**', '1 Q · 2 U · 3 A · 4 T · 5 R · 6 E → **QUATRE**. Distractors: M (si + présent with a conditionnel) and O (si + imparfait with a futur).'],
], { aligns: [null, AlignmentType.CENTER, null] }));
C.push(H2('★★ answers'));
C.push(P('**Défi 7 · verbs.** Imparfait: regardions, mangeait, rentrait, avait (il y avait), regardais, préparait, étais, traversait, portait, allait, dormais. Passé composé: a commencé (×2), n’est pas sorti, suis sortie, est restée, ai regardé, ne suis pas sorti.'));
C.push(P('**Défi 8 · être verbs.** Flocon est arrivé, il est reparti (m. sing.); nous sommes passés, montés, descendus, entrés, restés, arrivés (Gaston + the reindeer: m. pl.); Comète est tombée (f. sing.); je suis rentré (Gaston: m. sing.). Note *ils m’ont suivi* takes avoir.'));
C.push(P('**Défi 10 · translation.** If you find the code, the reindeer will be free. · If Gaston were kind, he would get presents too. · If we leave at midnight, we will arrive in time. · If I had a GPS, I would never get lost. · If it snows tonight, the sleigh will slide faster. · If the reindeer ate fewer carrots, they would fly faster.'));
C.push(H2('Common errors to watch for'));
['Défi 6: *voirai* or *faira* for the irregular stems; writing *ne partira* and counting from the *n*.',
 'Défi 8: teams follow every place named in order and end at the tower (9) or the workshop (0). Ask: « Les rennes sont allés là ? Vraiment ? »',
 'Défi 9: line 2 (futur in place of conditionnel) is the one most teams miss; the difference is only the final -s.',
 'Défi 10: matching by meaning alone gives M or O. Point them back to the golden rule in Section H.'].forEach(s => C.push(bullet(s)));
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
      new TextRun({ text: 'Mission : Sauvez Noël ! · Salle 2 · Teacher notes · page ', size: 16, color: '777777' }), new TextRun({ children: [PageNumber.CURRENT], size: 16, color: '777777' })] })] }) },
    children: C,
  }],
});
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[2], b); console.log('written'); });
