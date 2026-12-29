'use strict';

// Validatore modulare singolo (usato in fase di authoring prima del build completo).
const assert = require('node:assert/strict');
const path = require('node:path');

function countNetWords(obj) {
  const raw = typeof obj === 'string' ? obj : JSON.stringify(obj);
  const stripped = raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/\\[nrt"]/g, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
  return stripped ? stripped.split(/\s+/).length : 0;
}

function verifyProse(obj, at) {
  if (typeof obj === 'string' && /\.code\.lines\[\d+\]$/.test(at)) return;
  if (typeof obj === 'string') {
    const isHtml = /\.paragraphs\[\d+\]$|\.example\.text$/.test(at);
    const plain = isHtml ? obj.replace(/<[^>]+>/g, '') : obj;
    let depth = 0;
    for (const ch of plain) {
      if (ch === '(') { depth++; assert.ok(depth <= 1, `Parentesi annidate in ${at}: ${plain}`); }
      else if (ch === ')') { assert.ok(depth > 0, `Parentesi chiusa senza apertura in ${at}: ${plain}`); depth--; }
    }
    assert.equal(depth, 0, `Parentesi non chiusa in ${at}`);
    assert.ok(!/->|<-|=>/.test(plain), `Freccia ASCII in ${at}: ${plain}`);
    assert.ok(!/"/.test(plain), `Virgolette dritte in ${at} (usare « »): ${plain}`);
    assert.ok(!/\*\*|`/.test(plain), `Markdown grezzo (** o backtick) in ${at}: ${plain}`);
    assert.ok(!/\d ?€/.test(plain.replace(/\d\u00a0€/g, '')), `Euro senza spazio non separabile in ${at}: ${plain}`);
    if (!isHtml) {
      assert.ok(!/<[a-zA-Z!/]/.test(obj), `HTML in un campo di solo testo: ${at}`);
    } else {
      assert.ok(!/<(?!\/?(?:strong|em)\s*>)[a-zA-Z!/]/.test(obj), `HTML non ammesso in ${at} (solo strong/em)`);
      const stack = [];
      const tagRe = /<\/?(strong|em)>/g;
      let tm;
      while ((tm = tagRe.exec(obj)) !== null) {
        if (!tm[0].startsWith('</')) {
          assert.ok(!stack.includes(tm[1]), `Tag <${tm[1]}> annidato duplicato in ${at}`);
          stack.push(tm[1]);
        } else {
          assert.equal(stack.pop(), tm[1], `Tag HTML sbilanciato in ${at}`);
        }
      }
      assert.equal(stack.length, 0, `Tag HTML non chiuso in ${at}`);
    }
  } else if (Array.isArray(obj)) {
    obj.forEach((v, i) => verifyProse(v, `${at}[${i}]`));
  } else if (obj && typeof obj === 'object') {
    Object.keys(obj).forEach((k) => verifyProse(obj[k], at ? `${at}.${k}` : k));
  }
}

function validateModule(fileRel, exportName, expectedNum) {
  const fullPath = path.resolve(__dirname, '..', 'curriculum', fileRel);
  delete require.cache[require.resolve(fullPath)];
  const m = require(fullPath)[exportName];
  assert.ok(m, `Export ${exportName} non trovato in ${fileRel}`);
  assert.equal(m.id, `m${expectedNum}`);
  assert.equal(m.number, expectedNum);
  assert.equal(m.code, `Modulo ${expectedNum}`);
  assert.ok(m.title && m.question && m.summary && m.minutes > 0, `${m.id}: campi testata mancanti`);
  assert.equal(m.chapters.length, 5, `${m.id}: attesi 5 capitoli, trovati ${m.chapters.length}`);

  m.chapters.forEach((ch, ci) => {
    assert.equal(ch.id, `m${expectedNum}c${ci + 1}`, `ID capitolo errato: ${ch.id}`);
    assert.ok(ch.paragraphs.length >= 4 && ch.paragraphs.length <= 6, `${ch.id}: attesi 4-6 paragrafi`);
    let words = 0, sents = 0, maxW = 0;
    ch.paragraphs.forEach((p, pi) => {
      const pw = countNetWords(p);
      assert.ok(pw >= 60 && pw <= 180, `${ch.id}.p${pi + 1}: ${pw} parole fuori intervallo 60-180`);
      const clean = String(p).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
        .replace(/\b(es|ecc|art|artt|cap|fig|rif|dott|prof|ing|avv|pag|pagg|n|nr|nn|vol|cfr|vs|ca|max|min|std|reg|dir|d\.lgs|l|c\.c|s\.p\.a|s\.r\.l|inc|ltd|co|st|mr|dr)\./gi, '$1\u0000')
        .replace(/(\d)\.(\d)/g, '$1\u0000$2');
      const parts = clean.split(/(?<=[.!?])\s+(?=[A-ZÀÈÉÌÒÙ«"“0-9(])/).map((s) => s.replace(/\u0000/g, '.').trim()).filter(Boolean);
      for (const s of parts) {
        const sw = s.split(/\s+/).filter(Boolean).length;
        words += sw; sents++;
        if (sw > maxW) maxW = sw;
        assert.ok(sw < 40, `${ch.id}.p${pi + 1}: frase di ${sw} parole >= 40: "${s}"`);
      }
    });
    const avg = sents ? words / sents : 0;
    assert.ok(avg <= 30, `${ch.id}: media frasi ${avg.toFixed(1)} > 30`);
    assert.ok(ch.table && ch.table.title && ch.table.headers.length >= 3 && ch.table.rows.length >= 3, `${ch.id}: tabella incompleta`);
    for (const r of ch.table.rows) assert.equal(r.length, ch.table.headers.length, `${ch.id}: colonne tabella non allineate`);
    assert.ok(ch.choice && ch.choice.choice && ch.choice.alternative && ch.choice.why && ch.choice.tradeoff, `${ch.id}: choice incompleto`);
    for (const f of ch.formulas || []) assert.ok(f.title && f.expr && f.example, `${ch.id}: formula incompleta`);
    if (ch.code) assert.ok(ch.code.title && Array.isArray(ch.code.lines) && ch.code.lines.length > 0, `${ch.id}: code incompleto`);
  });

  const cs = m.caseStudy;
  assert.ok(cs && cs.title && cs.context && Array.isArray(cs.steps) && cs.steps.length === 4 && cs.outcome, `${m.id}: caseStudy deve avere 4 passi`);
  for (const s of cs.steps) assert.ok(s.label && s.detail, `${m.id}: passo caseStudy incompleto`);
  assert.equal(m.firstMoves.length, 7, `${m.id}: firstMoves deve avere 7 elementi`);
  assert.equal(m.checks, undefined);
  assert.equal(m.interview, undefined);

  verifyProse(m, m.id);
  const w = countNetWords(m);
  assert.ok(w >= 2600 && w <= 5500, `${m.id}: ${w} parole fuori intervallo 2600-5500`);
  console.log(`✓ ${m.code} (${fileRel}) OK: ${w} parole, ${m.chapters.length} capitoli, leggibilità mobile e tipografia perfette`);
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args[0] === '--meta') {
    const curDir = path.resolve(__dirname, '..', 'curriculum');
    const { COURSE } = require(path.join(curDir, 'config.js'));
    const { MAP } = require(path.join(curDir, 'map.js'));
    const { DICTIONARY } = require(path.join(curDir, 'dictionary.js'));
    verifyProse({ COURSE, MAP, DICTIONARY }, 'meta');
    console.log(`✓ Meta OK: MAP (${MAP.nodes.length} nodi), DICTIONARY (${DICTIONARY.length} voci)`);
  } else {
    validateModule(args[0], args[1], Number(args[2]));
  }
}

module.exports = { validateModule, verifyProse, countNetWords };
