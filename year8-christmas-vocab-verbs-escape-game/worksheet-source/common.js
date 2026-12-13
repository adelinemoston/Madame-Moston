const d = require('docx');
const { Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, AlignmentType, HeadingLevel, PageBreak, Footer, PageNumber, LevelFormat } = d;

const NAVY = '1F3A5F', BLUE2 = '2E5C8A', HEAD = 'DCE6F2', CREAM = 'FBF8F1', GREEN = 'EAF3EA', RED = 'F9E3E1', GREY = '777777';
const W = 9638; // A4 text width with 2cm margins (11906 - 2*1134)

// rich text: "**bold** and _italic_" (no nesting)
function runs(t, base = {}) {
  if (Array.isArray(t)) return t;
  const out = [];
  const re = /(\*\*[^*]+\*\*|(?<!\w)_[^_]+_(?!\w))/g;
  let last = 0, m;
  while ((m = re.exec(t))) {
    if (m.index > last) out.push(new TextRun({ text: t.slice(last, m.index), ...base }));
    const s = m[0];
    if (s.startsWith('**')) out.push(new TextRun({ text: s.slice(2, -2), bold: true, ...base }));
    else out.push(new TextRun({ text: s.slice(1, -1), italics: true, ...base }));
    last = m.index + s.length;
  }
  if (last < t.length) out.push(new TextRun({ text: t.slice(last), ...base }));
  return out;
}
const P = (t, o = {}) => new Paragraph({ children: runs(t, o.run || {}), spacing: { after: o.after ?? 80, before: o.before ?? 0 }, alignment: o.align, keepNext: o.keepNext, keepLines: o.keepLines, indent: o.indent });
const I = (t, o = {}) => P(t, { ...o, run: { italics: true, ...(o.run || {}) } });
const H1 = t => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(t)] });
const H2 = (t, pageBreak) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(t)], pageBreakBefore: !!pageBreak });
const TITLE = t => new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun(t)] });
const BR = () => new Paragraph({ children: [new PageBreak()] });
const bullet = (t, lvl = 0) => new Paragraph({ children: runs(t), numbering: { reference: 'b', level: lvl }, spacing: { after: 40 } });
const num = (t, ref = 'n') => new Paragraph({ children: runs(t), numbering: { reference: ref, level: 0 }, spacing: { after: 40 } });

const border = { style: BorderStyle.SINGLE, size: 4, color: 'BFBFBF' };
const borders = { top: border, bottom: border, left: border, right: border };
function cell(content, width, o = {}) {
  const kids = (Array.isArray(content) ? content : [content]).map(c => typeof c === 'string' ? new Paragraph({ children: runs(c, o.run || {}), alignment: o.align, spacing: { after: 30 } }) : c);
  return new TableCell({ children: kids, width: { size: width, type: WidthType.DXA }, borders, shading: o.fill ? { type: ShadingType.CLEAR, color: 'auto', fill: o.fill } : undefined, margins: { top: 60, bottom: 60, left: 100, right: 100 }, columnSpan: o.span, verticalAlign: o.valign });
}
// rows: array of arrays of strings/cell-objects; header row shaded
function table(widths, rows, o = {}) {
  const total = widths.reduce((a, b) => a + b, 0);
  return new Table({
    width: { size: total, type: WidthType.DXA }, columnWidths: widths,
    rows: rows.map((r, ri) => new TableRow({
      cantSplit: true, tableHeader: ri === 0 && o.header !== false,
      children: r.map((c, ci) => {
        if (c && c.__cell) return cell(c.content, c.width ?? widths[ci], c.o);
        const isHead = ri === 0 && o.header !== false;
        return cell(c, widths[ci], { fill: isHead ? HEAD : (o.fills && o.fills[ci]) || o.fill, run: isHead ? { bold: true } : {}, align: o.align && o.align[ci] });
      })
    }))
  });
}
const C = (content, o = {}, width) => ({ __cell: true, content, o, width });
function box(children, fill = CREAM) {
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [W], rows: [new TableRow({ cantSplit: true, children: [cell(children, W, { fill })] })] });
}
const gap = (a = 60) => new Paragraph({ children: [], spacing: { after: a } });

function doc(footerText, children) {
  return new d.Document({
    creator: 'Year 8 French', title: footerText,
    styles: {
      default: { document: { run: { font: 'Arial', size: 22 } } },
      paragraphStyles: [
        { id: 'Title', name: 'Title', basedOn: 'Normal', run: { font: 'Arial', size: 44, bold: true, color: NAVY }, paragraph: { spacing: { before: 0, after: 60 }, keepNext: true } },
        { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: 'Arial', size: 30, bold: true, color: NAVY }, paragraph: { spacing: { before: 240, after: 120 }, keepNext: true, outlineLevel: 0, border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: NAVY, space: 4 } } } },
        { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: 'Arial', size: 24, bold: true, color: BLUE2 }, paragraph: { spacing: { before: 220, after: 60 }, keepNext: true, outlineLevel: 1 } },
      ]
    },
    numbering: { config: [
      { reference: 'b', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 260 } } } }] },
      ...['n', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7', 'n8'].map(r => ({ reference: r, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 300 } } } }] })),
    ] },
    sections: [{
      properties: { page: { margin: { top: 1000, bottom: 1000, left: 1134, right: 1134 } } },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: footerText + ' · page ', color: GREY, size: 16 }), new TextRun({ children: [PageNumber.CURRENT], color: GREY, size: 16 })] })] }) },
      children
    }]
  });
}
async function save(docObj, path) { const buf = await d.Packer.toBuffer(docObj); require('fs').writeFileSync(path, buf); }

module.exports = { P, I, H1, H2, TITLE, BR, bullet, num, table, C, box, gap, doc, save, runs, W, CREAM, GREEN, RED, HEAD, Paragraph, TextRun, AlignmentType };
