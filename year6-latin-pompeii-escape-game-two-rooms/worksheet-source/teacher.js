const fs = require('fs');
const C = require('./common');
const { docx, t, P, gap, cell, table, box, h1, h2, h3, header, footer, styles, numbering, page, bullet, W, GREY, R1, R2 } = C;
const { Document, Packer, TableRow, AlignmentType, VerticalAlign } = docx;
const s = (x, o = {}) => t(x, { size: 21, ...o });

function ans(rows, ws = [600, 4300, 5006], head) {
  const out = [];
  if (head) out.push(new TableRow({ children: head.map((h, i) => cell([[s(h, { bold: true })]], ws[i], { fill: 'E6E6E6' })) }));
  rows.forEach((r, i) => out.push(new TableRow({ children: [cell([[s(`${i + 1}.`)]], ws[0]), ...r.map((x, k) => cell([Array.isArray(x) ? x : [s(String(x))]], ws[k + 1]))] })));
  return table(ws, out);
}
const digitLine = (n, d, why) => box([P([t(`Digit ${n} = ${d}`, { bold: true, size: 26 }), s(`     ${why}`)], { spacing: { after: 0 } })], GREY, '888888');
const stage = (time, title, body) => new TableRow({ children: [
  cell([[s(time, { bold: true })]], 1500, { fill: GREY, v: VerticalAlign.TOP }),
  cell([P([t(title, { bold: true, size: 22 })], { spacing: { after: 40 } }), ...body], W - 1500, { v: VerticalAlign.TOP }),
] });

const c = [];
c.push(h1('Escape from Pompeii! · Teacher notes and answers'));
c.push(P([s('Year 6 Latin • end-of-term revision escape game • two 40-minute lessons (one room per lesson)', { color: '666666' })]));
c.push(box([
  P([t('The codes', { bold: true, size: 26 })]),
  P([t(`Room 1 (The House of the Poet):  ${R1.code.split('').join(' ')}`, { bold: true, size: 28 })], { spacing: { after: 40 } }),
  P([t(`Room 2 (The Streets of Pompeii):  ${R2.code.split('').join(' ')}`, { bold: true, size: 28 })], { spacing: { after: 60 } }),
  P([s('Both codes are already set on the online padlock. Under “Teacher settings” on that page you can change them, skip straight to Room 2, or lock both padlocks again for the next class.')], { spacing: { after: 0 } }),
]));
c.push(h2('How it runs'));
c.push(bullet([s('Teams of 3–4. Each team gets the Room 1 pages (1–5) in Lesson 1 and the Room 2 pages (6–10) in Lesson 2. Print single-sided, or staple each room separately.')]));
c.push(bullet([s('No notes, books or vocabulary lists. Pupils write on the sheets (the Room 2 story can be translated in exercise books).')]));
c.push(bullet([s('Project the padlock page and start the countdown. When a team has four digits, they come up and try them. Turn on the “how many digits are right” hint if you want to help teams find their mistake without giving the answer.')]));
c.push(bullet([s('Ask teams to show you their sheet before they try the lock, or check one aenigma at random. This stops teams simply guessing a digit.')]));
c.push(bullet([s('Fast finishers move on to the ★ extension page at the end of each room. It does not affect the code.')]));
c.push(h2('Lesson plans'));
c.push(table([1500, W - 1500], [
  stage('Lesson 1', 'Room 1: The House of the Poet', [
    P([s('0–5 min: read the story box, form teams, start a 35-minute countdown.  •  5–38 min: Aenigmata I–IV (about 8 minutes each). Aenigma II (Caesar’s code) usually takes longest.  •  38–40 min: last attempts at the padlock; collect sheets. Teams who have not escaped can finish at the start of Lesson 2.')], { spacing: { after: 0 } }),
  ]),
  stage('Lesson 2', 'Room 2: The Streets of Pompeii', [
    P([s('0–3 min: open lock 1 on screen (if not already open) to reveal the story twist; hand out Room 2.  •  3–38 min: Aenigmata V–VIII. Aenigma VIII (the story) is the longest: let teams split the translation between them.  •  38–40 min: open the final gate together and go through any tricky answers.')], { spacing: { after: 0 } }),
  ]),
]));

// ---------- ROOM 1 ----------
c.push(h2('Room 1 answers', true));
c.push(h3('Aenigma I · The Atrium (vocabulary)'));
c.push(ans(R1.I.latin.map((l, i) => [l, R1.I.answers[i]])));
c.push(P([s('Bonus: ' + R1.I.partB.map(([e, l]) => `${e} = ${l}`).join('  •  '))], { spacing: { before: 60 } }));
c.push(digitLine('I', R1.I.digit, '“wall” (3) is the only English word not used.'));
c.push(h3('Aenigma II · The Study (Caesar’s code)'));
c.push(ans(R1.II.coded.map((x, i) => [x, R1.II.latin[i], R1.II.english[i]]), [600, 2300, 2300, 4706]));
c.push(digitLine('II', R1.II.digit, 'numquam (“never”) is number 8 on the list.'));
c.push(h3('Aenigma III · The Kitchen (cases)'));
c.push(ans(R1.III.items.map(([a, b, cc, d]) => [[s(a), s(b, { bold: true }), s(cc)], d])));
c.push(digitLine('III', R1.III.digit, 'Genitives: agricolae, puerorum, virorum, servorum.'));
c.push(h3('Aenigma IV · The Dining Room (translation)'));
c.push(ans(R1.IV.items.map(([l, opts, k]) => [l, `${opts[k][0]}  (${opts[k][1]})`])));
c.push(digitLine('IV', R1.IV.digit, '3 + 4 + 5 + 6 + 1 + 2 = 21, so the last digit is 1.'));
c.push(h3('★ Room 1 extension'));
c.push(ans(R1.ext.map(([e, l]) => [e, [s(l, { bold: true })]])));
c.push(P([s('Odd one out: ' + R1.extPuzzle.map(([, a], i) => `${i + 1}. ${a}`).join('   •   '))], { spacing: { before: 60 } }));
c.push(P([s('Write your own: answers will vary. Check for a genitive after its noun, an adverb and a 4th conjugation verb (e.g. audit, venit, dormiunt).')]));

// ---------- ROOM 2 ----------
c.push(h2('Room 2 answers', true));
c.push(h3('Aenigma V · The Bakery (noun endings)'));
c.push(ans(R2.V.main.map(([n, f, a]) => [`${n} → ${f}`, [s(a, { bold: true })]])));
c.push(P([s('First letters: S E P T E M = septem = 7.  More loaves: ' + R2.V.extra.map(([n, f, a]) => `${n} (${f}) = ${a}`).join('  •  '))], { spacing: { before: 60 } }));
c.push(digitLine('V', R2.V.digit, 'servorum, equos, puerorum, turbae, epistulae, magistrum → SEPTEM.'));
c.push(h3('Aenigma VI · The Forum (verbs)'));
c.push(ans(R2.VI.items.map(([v, e, k]) => [v, e, k]), [600, 2300, 4306, 2700], ['', 'Verb', 'English', 'Conjugation']));
c.push(digitLine('VI', R2.VI.digit, '3rd conjugation: regit, ducunt, currit, scribimus, legis.'));
c.push(h3('Aenigma VII · The Temple (spot the mistake)'));
c.push(ans(R2.VII.items.map(([l, e, fix]) => [`${l}  (${e})`, fix ? fix : [s('✓ correct', { bold: true })]])));
c.push(digitLine('VII', R2.VII.digit, 'Sentences 1, 4 and 9 are correct.'));
c.push(h3('Aenigma VIII · The Harbour (story)'));
c.push(ans(R2.VIII.lines.map((l, i) => [l, R2.VIII.english[i]])));
c.push(P([t('Questions', { bold: true, size: 21 })], { spacing: { before: 80, after: 40 } }));
c.push(ans(R2.VIII.questions.map(([q, a]) => [q, a])));
c.push(digitLine('VIII', R2.VIII.digit, 'Marcus, Julia, Flavia, the poet and his wife enter the ship, plus the sailor = 6.'));
c.push(h3('★ Room 2 extension'));
c.push(ans(R2.derivs.map(([l, e]) => [e, l]), [600, 3000, 6306], ['', 'English', 'Latin']));
c.push(P([s('Meanings: servus = slave; liber = book; ager = field; magister = teacher/master; navigat = sails; puer = boy. Accept any sensible explanation of the link.')], { spacing: { before: 60 } }));
c.push(P([s('Change it!  Line 7: poeta navem intrat.   Line 4: puella respondet: “poeta libros servat!”   Message in a bottle: answers will vary.')]));

const doc = new Document({ styles, numbering, sections: [{ properties: { page }, headers: header('Year 6 Latin • Escape from Pompeii • Teacher notes'), footers: footer('Codes: Room 1 = 3841 • Room 2 = 7536'), children: c }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(__dirname + '/../worksheets/Escape_from_Pompeii_teacher_notes.docx', b); console.log('teacher notes written'); });
