'use strict';

// Controlli completi della Google AI Ecosystem Academy v3.1 (PRJ-037):
// 8 moduli, 40 capitoli, copertura ecosistema Google AI, qualità prosa (<40 parole), UI 3 schede e backend GAS/PWA.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const rootDir = path.resolve(__dirname, '..');
const srcDir = path.join(rootDir, 'src');
const curDir = path.join(rootDir, 'curriculum');
const distDir = path.join(rootDir, 'dist');

function countNetWords(obj) {
  const raw = typeof obj === 'string' ? obj : JSON.stringify(obj);
  const stripped = raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/\\[nrt"]/g, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
  return stripped ? stripped.split(/\s+/).length : 0;
}

console.log('=== 1. FILE E MANIFEST ===');
for (const f of ['appsscript.json', 'Code.gs', 'PWA_Bridge.gs', 'Index.html', 'AppJS.html']) {
  assert.ok(fs.existsSync(path.join(srcDir, f)), `Manca src/${f}`);
}
assert.ok(fs.existsSync(path.join(distDir, 'index.html')), 'Manca dist/index.html');
const manifest = JSON.parse(fs.readFileSync(path.join(srcDir, 'appsscript.json'), 'utf8'));
assert.equal(manifest.runtimeVersion, 'V8');
assert.equal(manifest.webapp.access, 'ANYONE_ANONYMOUS');
console.log('✓ Manifest, sorgenti GAS e anteprima presenti');

console.log('\n=== 2. NESSUN SEGRETO NEI FILE ===');
const secretRegexes = [
  /AIza[0-9A-Za-z_-]{35}/,
  /(?:ghp_|github_pat_)[0-9A-Za-z_]{20,}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]{30,}\/exec/
];
for (const dir of [srcDir, curDir, distDir]) {
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (!fs.statSync(full).isFile()) continue;
    const txt = fs.readFileSync(full, 'utf8');
    for (const re of secretRegexes) assert.ok(!re.test(txt), `Segreto trovato in ${full}`);
  }
}
console.log('✓ Nessuna chiave o URL /exec reale in src/, curriculum/ e dist/');

console.log('\n=== 3. CONTENUTI (12 MODULI · 61 CAPITOLI · ECOSISTEMA GOOGLE AI, GEN AI LEADER & AI ULTRA PERSONALE) ===');
const { CONFIG, COURSE, MODULE_FILES } = require(path.join(curDir, 'config.js'));
const { MAP } = require(path.join(curDir, 'map.js'));
const { DICTIONARY } = require(path.join(curDir, 'dictionary.js'));
const MODULES = MODULE_FILES.map((f) => require(path.join(curDir, f[0]))[f[1]]);

assert.equal(CONFIG.appName, 'Google AI Ecosystem Academy');
assert.equal(CONFIG.storageKey, 'google_ai_academy_v3');
assert.equal(CONFIG.stateVersion, 3);
assert.ok(CONFIG.oldStorageKeys.includes('google_ai_academy_state_v2'));
assert.equal(CONFIG.coachFn, 'apiAskGoogleAiTutor');

assert.equal(MODULES.length, 12, '12 moduli completi sull\'ecosistema Google AI, Generative AI Leader e Google AI Ultra personale');
const chapterIds = new Set();
let totalChapters = 0;
MODULES.forEach((m, mi) => {
  assert.equal(m.id, `m${mi + 1}`, `${m.id}: id modulo`);
  assert.equal(m.number, mi + 1, `${m.id}: numero`);
  assert.equal(m.code, `Modulo ${mi + 1}`, `${m.id}: codice`);
  assert.ok(m.title && m.question && m.summary && m.minutes > 0, `${m.id}: titolo, domanda, sintesi, minuti`);
  const expectedCh = m.id === 'm12' ? 6 : 5;
  assert.equal(m.chapters.length, expectedCh, `${m.id}: esattamente ${expectedCh} capitoli`);
  totalChapters += m.chapters.length;
  for (const ch of m.chapters) {
    assert.ok(/^m\d+c\d+$/.test(ch.id) && !chapterIds.has(ch.id), `Id capitolo non valido o duplicato: ${ch.id}`);
    chapterIds.add(ch.id);
    assert.ok(ch.paragraphs.length >= 4 && ch.paragraphs.length <= 6, `${ch.id}: da 4 a 6 paragrafi`);
    for (const p of ch.paragraphs) {
      const w = countNetWords(p);
      assert.ok(w >= 60 && w <= 180, `${ch.id}: paragrafo di ${w} parole fuori intervallo 60-180`);
    }
    assert.ok(ch.table && ch.table.title && ch.table.headers.length >= 3 && ch.table.rows.length >= 3, `${ch.id}: tabella completa`);
    for (const r of ch.table.rows) assert.equal(r.length, ch.table.headers.length, `${ch.id}: colonne della tabella`);
    assert.ok(ch.choice && ch.choice.choice && ch.choice.alternative && ch.choice.why && ch.choice.tradeoff, `${ch.id}: scelta e prezzo`);
    assert.ok(ch.diagram && ['flow', 'decision', 'compare', 'layers'].includes(ch.diagram.kind) && ch.diagram.badge && ch.diagram.title, `${ch.id}: diagramma visivo obbligatorio`);
    for (const f of ch.formulas || []) assert.ok(f.title && f.expr && f.example, `${ch.id}: formula completa`);
    if (ch.code) assert.ok(ch.code.title && Array.isArray(ch.code.lines) && ch.code.lines.length > 0, `${ch.id}: esempio tecnico completo`);
  }
  const cs = m.caseStudy;
  assert.ok(cs && cs.title && cs.context && Array.isArray(cs.steps) && cs.steps.length === 4 && cs.outcome, `${m.id}: caso con esattamente 4 passi`);
  for (const s of cs.steps) assert.ok(s.label && s.detail, `${m.id}: passo del caso completo`);
  assert.equal(m.firstMoves.length, 7, `${m.id}: esattamente 7 prime mosse`);
  assert.equal(m.checks, undefined, `${m.id}: nessuna domanda di verifica`);
  assert.equal(m.interview, undefined, `${m.id}: nessuna domanda da colloquio`);
  const w = countNetWords(m);
  const maxW = m.chapters.length === 6 ? 7800 : 6800;
  assert.ok(w >= 2600 && w <= maxW, `${m.id}: ${w} parole fuori dalla profondità richiesta`);
  console.log(`  ✓ ${m.code} · ${m.title}: ${w} parole, ${m.chapters.length} capitoli, ${m.chapters.length} diagrammi`);
});
assert.equal(totalChapters, 61, 'Attesi 61 capitoli totali');

assert.equal(MAP.nodes.length, 17, 'Mappa con 17 nodi');
const nodeIds = MAP.nodes.map((n) => n.id);
assert.equal(new Set(nodeIds).size, nodeIds.length, 'Id dei nodi duplicati');
for (const n of MAP.nodes) {
  assert.ok(n.label && n.role && n.whatItDoes && n.whyMatters && n.ifItJams, `Nodo ${n.id} incompleto`);
  for (const l of n.linkedTo) assert.ok(nodeIds.includes(l), `Nodo ${n.id}: collegamento sconosciuto ${l}`);
  assert.ok(MODULES.some((m) => m.id === n.module), `Nodo ${n.id}: modulo sconosciuto`);
}
const tierNodes = MAP.tiers.flatMap((t) => t.nodes);
assert.deepEqual(tierNodes.slice().sort(), nodeIds.slice().sort(), 'Ogni nodo sta in un solo livello della mappa');
assert.equal(MAP.flows.length, 2);
assert.ok(COURSE.howTo.length === 4 && COURSE.audience, 'Presentazione del corso');
assert.ok(DICTIONARY.length >= 80, 'Dizionario con almeno 80 voci');
for (const d of DICTIONARY) assert.ok(d.term && d.meaning && d.practice, `Voce incompleta: ${d.term}`);
assert.equal(new Set(DICTIONARY.map((d) => d.term)).size, DICTIONARY.length, 'Termini duplicati');

// Verifica copertura completa dei pilastri dell'ecosistema Google AI e della certificazione Generative AI Leader
const corpus = JSON.stringify({ MAP, MODULES, DICTIONARY });
for (const pillar of [
  'NotebookLM', 'Audio Overview', 'Mind Map',
  'Google AI Studio', 'Structured Outputs', 'Function Calling', 'Grounding', 'Live API', 'Context Caching', 'Batch API',
  'Google Colab', 'Colab Enterprise', 'Data Science Agent', 'Compute Units', 'Colab Secrets', 'google-colab-cli', 'colab-mcp',
  'Antigravity', 'Gemini Neon', 'Gemini Helium', 'Orchestrator', 'SKILL.md', 'GEMINI.md', 'Model Context Protocol',
  'Google Cloud Console', 'IAM', 'Service Account', 'Workload Identity Federation', 'Secret Manager', 'Cloud Billing',
  'Vertex AI', 'Gemini Enterprise Agent Platform', 'Model Garden', 'ADK', 'Agent Engine', 'Agent Search', 'RAG Engine', 'Vector Search', 'Model Armor',
  'Customer Engagement Suite', 'Conversational Agents', 'Agent Assist', 'Conversational Insights', 'Document AI', 'AI Hypercomputer',
  'SAIF', 'Secure AI Framework', 'Security Command Center', 'Anonimizzazione', 'Pseudonimizzazione', 'SynthID', 'Generative AI Leader',
  'Cloud Run', 'BigQuery', 'Firebase Genkit', 'Google Apps Script', 'AI Act'
]) {
  assert.ok(corpus.includes(pillar), `Pilastro Google AI mancante nel corpus: ${pillar}`);
}
console.log(`✓ Mappa di ${MAP.nodes.length} stazioni, 2 flussi, ${DICTIONARY.length} termini, tutti i pilastri Google AI & GenAI Leader coperti`);

console.log('\n=== 3B. QUALITÀ DEL TESTO E BILANCIAMENTO HTML ===');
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
    assert.ok(!/->|<-|=>/.test(plain), `Freccia ASCII in ${at}`);
    assert.ok(!/"/.test(plain), `Virgolette dritte in ${at}: usare « »`);
    assert.ok(!/\*\*|`/.test(plain), `Markdown grezzo in ${at}`);
    assert.ok(!/\d ?€/.test(plain.replace(/\d\u00a0€/g, '')), `Euro senza spazio non separabile in ${at}`);
    if (!isHtml) {
      assert.ok(!/<[a-zA-Z!/]/.test(obj), `HTML in un campo di solo testo: ${at}`);
    } else {
      assert.ok(!/<(?!\/?(?:strong|em)\s*>)[a-zA-Z!/]/.test(obj), `HTML non ammesso in ${at}`);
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
verifyProse({ COURSE, MAP, MODULES, DICTIONARY }, '');
console.log('✓ Parentesi non annidate, niente frecce ASCII né virgolette dritte, zero Markdown grezzo, HTML strong/em bilanciato');

console.log('\n=== 4. INTERFACCIA ===');
const indexHtml = fs.readFileSync(path.join(srcDir, 'Index.html'), 'utf8');
const appJsRaw = fs.readFileSync(path.join(srcDir, 'AppJS.html'), 'utf8');
assert.ok(indexHtml.includes("include('AppJS')"), 'Index.html deve includere AppJS');
assert.equal((indexHtml.match(/<h1\b/gi) || []).length, 1, 'Un solo <h1>');
assert.equal((indexHtml.match(/class="nav-tab/g) || []).length, 3, 'Le schede devono essere 3 (Mappa, Percorso, Dizionario)');
assert.ok(!indexHtml.includes('data-nav="strumenti"') && !indexHtml.includes('data-nav="app"'), 'Nessun simulatore né vecchia quarta scheda');
assert.ok(indexHtml.includes('<div class="ta-monogram">AI</div>'), 'Monogramma AI presente');
assert.ok(indexHtml.includes('content="#0F172A"') && indexHtml.includes('--primary: #0b57d0;'), 'Tema Google AI #0F172A / #0B57D0 attivo');
assert.ok(!/Solo-CTO Tech Academy/.test(indexHtml), 'Nessun residuo di altre Academy in Index.html');
for (const nav of ['mappa', 'percorso', 'dizionario']) assert.ok(indexHtml.includes(`data-nav="${nav}"`), `Scheda ${nav}`);
for (const id of ['btn-header-ai', 'ai-fab-btn', 'ai-drawer', 'ai-drawer-body', 'app-root']) {
  assert.ok(indexHtml.includes(`id="${id}"`), `Index.html deve contenere #${id}`);
}
const standaloneHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
assert.ok(!/<\?!=/.test(standaloneHtml), 'dist/index.html senza tag GAS non risolti');

const jsBody = appJsRaw.replace(/^\s*<script>\s*/i, '').replace(/\s*<\/script>\s*$/i, '');
new vm.Script(jsBody, { filename: 'AppJS.html' });
assert.ok(!/module\.exports/.test(jsBody), 'Il pacchetto non deve contenere righe per Node');

function makeFrontend(seedState, gasRun) {
  const navHandlers = {};
  const navButtons = ['mappa', 'percorso', 'dizionario'].map((nav) => ({
    getAttribute: (a) => (a === 'data-nav' ? nav : null),
    addEventListener: (ev, cb) => { if (ev === 'click') navHandlers[nav] = cb; },
    className: ''
  }));
  const handlers = {};
  const drawerClasses = new Set(['ta-hidden']);
  const nodes = {
    'app-root': { innerHTML: '', addEventListener: (ev, cb) => { handlers.root = cb; }, querySelectorAll: () => [] },
    'global-progress-bar': { style: {} },
    'global-progress-text': { textContent: '' },
    'btn-header-ai': { addEventListener: () => {} },
    'ai-fab-btn': { addEventListener: (ev, cb) => { handlers.fab = cb; }, classList: { add: () => {}, remove: () => {} } },
    'ai-drawer-backdrop': { addEventListener: () => {}, classList: { add: () => {}, remove: () => {} } },
    'ai-drawer': { classList: { add: (c) => drawerClasses.add(c), remove: (c) => drawerClasses.delete(c) } },
    'ai-drawer-body': { innerHTML: '', addEventListener: () => {} },
    'btn-theme-toggle': { addEventListener: () => {} },
    'btn-reset-progress': { addEventListener: () => {} },
    'app-toast': { textContent: '', classList: { remove: () => {}, add: () => {} } }
  };
  const store = new Map();
  store.set('google_ai_academy_state_v2', '{"vecchio":true}');
  if (seedState) store.set(CONFIG.storageKey, JSON.stringify(seedState));
  const sandbox = {
    console,
    setTimeout: () => 1,
    clearTimeout: () => {},
    window: {
      localStorage: {
        getItem: (k) => (store.has(k) ? store.get(k) : null),
        setItem: (k, v) => store.set(k, String(v)),
        removeItem: (k) => store.delete(k)
      },
      addEventListener: () => {},
      scrollTo: () => {},
      confirm: () => true,
      innerWidth: 1200
    },
    document: {
      documentElement: { classList: { toggle: () => false } },
      body: { classList: { toggle: () => false } },
      getElementById: (id) => nodes[id] || null,
      querySelectorAll: (sel) => (sel === '.nav-tab' ? navButtons : [])
    }
  };
  sandbox.window.document = sandbox.document;
  if (gasRun) sandbox.window.google = { script: { run: gasRun } };
  vm.runInNewContext(jsBody, sandbox, { filename: 'AppJS.html' });
  const click = (attrs) => handlers.root({
    target: { closest: () => ({ getAttribute: (n) => (Object.prototype.hasOwnProperty.call(attrs, n) ? String(attrs[n]) : null) }) }
  });
  return { nodes, navHandlers, handlers, drawerClasses, store, click, html: () => nodes['app-root'].innerHTML };
}

const fe = makeFrontend(null);
assert.ok(!fe.store.has('google_ai_academy_state_v2'), 'Lo stato v2 viene ripulito');
assert.ok(fe.html().includes('ta-arch-board') && fe.html().includes(MAP.nodes[0].label), 'La mappa mostra le stazioni');
for (const nav of ['mappa', 'percorso', 'dizionario']) {
  fe.navHandlers[nav]();
  const h = fe.html();
  assert.ok(h.length > 1500, `Vista ${nav} vuota`);
  assert.ok(h.includes('ta-ai-inline-card') && h.includes('id="inp-inline-ai-msg"'), `Vista ${nav}: manca il riquadro domande`);
  assert.ok(!/undefined|NaN/.test(h.replace(/<[^>]+>/g, ' ')), `Vista ${nav}: valori non definiti`);
}
fe.navHandlers.mappa();
fe.click({ 'data-node': 'notebooklm' });
assert.ok(fe.html().includes('Approfondisci: Modulo 2'), 'Il nodo NotebookLM rimanda al Modulo 2');
fe.click({ 'data-goto-module': 'm2' });
assert.ok(fe.html().includes(MODULES[1].chapters[0].paragraphs[0].slice(0, 30)), 'Dalla mappa al modulo');
for (const m of MODULES) {
  fe.click({ 'data-select-module': m.id });
  for (let i = 0; i <= m.chapters.length; i++) {
    fe.click({ 'data-chap-idx': i });
    const h = fe.html();
    assert.ok(!/undefined|NaN/.test(h.replace(/<[^>]+>/g, ' ')), `${m.id} pagina ${i}: valori non definiti`);
    if (i < m.chapters.length) {
      assert.ok(h.includes('La scelta e il suo prezzo'), `${m.id} capitolo ${i + 1}: riquadro della scelta`);
      assert.ok(h.includes('class="ac-diag"') && h.includes('<svg'), `${m.id} capitolo ${i + 1}: diagramma SVG renderizzato`);
    }
  }
}
fe.click({ 'data-toggle-done': 'm2' });
assert.equal(fe.nodes['global-progress-text'].textContent, '8%', 'Avanzamento globale aggiornato (1 di 12 = 8%)');
console.log('✓ 3 schede e 61 diagrammi SVG verificati su tutti i 12 moduli e 61 capitoli');

console.log('\n=== 5. BACKEND GAS E PONTE PWA ===');
const props = new Map();
const sheetsData = new Map();
function makeMockSheet(name) { sheetsData.set(name, []); return makeMockSheetView(name); }
function makeMockSheetView(name) {
  const rows = sheetsData.get(name);
  return {
    getName: () => name,
    getLastRow: () => rows.length,
    setName: (n) => { sheetsData.set(n, rows); },
    setFrozenRows: () => {},
    clearContents: () => { rows.length = 0; },
    appendRow: (r) => rows.push(r.slice()),
    deleteRow: (idx1) => rows.splice(idx1 - 1, 1),
    getRange: (r, c, nr = 1, nc = 1) => ({
      setNumberFormat() { return this; },
      setFontWeight() { return this; },
      setValues(vals) {
        for (let i = 0; i < vals.length; i++) {
          const row = rows[r - 1 + i] || [];
          for (let j = 0; j < vals[i].length; j++) row[c - 1 + j] = vals[i][j];
          rows[r - 1 + i] = row;
        }
        return this;
      },
      getValues() {
        const out = [];
        for (let i = 0; i < nr; i++) out.push((rows[r - 1 + i] || []).slice(c - 1, c - 1 + nc));
        return out;
      }
    })
  };
}
makeMockSheet('Foglio1');
const mockSs = {
  getId: () => 'MOCK_SS_ID_GAI',
  getUrl: () => 'https://docs.google.com/spreadsheets/d/MOCK_SS_ID_GAI/edit',
  getSheets: () => Array.from(sheetsData.keys()).map((k) => makeMockSheetView(k)),
  getSheetByName: (n) => (sheetsData.has(n) ? makeMockSheetView(n) : null),
  insertSheet: (n) => makeMockSheet(n)
};
const gasCtx = {
  console,
  Logger: { log: () => {} },
  MimeType: { GOOGLE_SHEETS: 'application/vnd.google-apps.spreadsheet' },
  Utilities: { getUuid: () => '12345678-abcd-efgh' },
  LockService: { getScriptLock: () => ({ waitLock: () => {}, releaseLock: () => {} }) },
  PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => (props.has(k) ? props.get(k) : null), setProperty: (k, v) => props.set(k, String(v)) }) },
  Session: { getActiveUser: () => ({ getEmail: () => '' }), getEffectiveUser: () => ({ getEmail: () => 'owner@example.com' }) },
  SpreadsheetApp: { openById: () => mockSs, create: () => mockSs },
  DriveApp: { getFilesByName: () => ({ hasNext: () => false }), getFoldersByName: () => ({ hasNext: () => false }), getFileById: () => ({ moveTo: () => {} }) },
  ContentService: { MimeType: { JSON: 'application/json' }, createTextOutput: (txt) => ({ setMimeType() { return this; }, getContent: () => txt }) },
  HtmlService: {
    XFrameOptionsMode: { DEFAULT: 'DEFAULT' },
    createHtmlOutput: (h2) => ({ setXFrameOptionsMode() { return this; }, getContent: () => h2 }),
    createHtmlOutputFromFile: () => ({ getContent: () => '<script></script>' }),
    createTemplateFromFile: () => ({ evaluate: () => ({ setTitle() { return this; }, setXFrameOptionsMode() { return this; }, addMetaTag() { return this; } }) })
  },
  UrlFetchApp: {
    fetch: () => ({
      getResponseCode: () => 200,
      getContentText: () => JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify({ reply: 'In breve: ok.', coachNote: '', followUps: ['A', 'B'] }) }] } }] })
    })
  }
};
gasCtx.globalThis = gasCtx;
vm.runInNewContext(
  fs.readFileSync(path.join(srcDir, 'Code.gs'), 'utf8') + '\n' + fs.readFileSync(path.join(srcDir, 'PWA_Bridge.gs'), 'utf8'),
  gasCtx,
  { filename: 'Code+Bridge.gs' }
);
const TOKEN = 'tok_test_48_chars_abcdefghijklmnopqrstuvwxyz1234';
const rpc = (fn, args, token = TOKEN) => JSON.parse(gasCtx.doPost({ postData: { contents: JSON.stringify({ __pwaRpc: true, token, fn, args }) } }).getContent());
assert.equal(rpc('apiGetBootstrapState', [], 'errato').ok, false);
props.set('PWA_API_TOKEN', TOKEN);
assert.equal(rpc(CONFIG.coachFn, [{ action: 'set_gemini_key', apiKey: 'TEST_KEY_IN_MEMORY_ONLY' }]).result.aiCoachAvailable, true);
assert.equal(rpc(CONFIG.coachFn, [{ mode: 'capire', pageLabel: 'Mappa', contextTitle: 'Mappa', context: 'Test', message: 'Differenza AI Studio e Vertex AI?' }]).ok, true);
console.log('✓ Backend GAS e PWA_Bridge.gs verificati');

// === MOBILE_PROSE_READABILITY_GUARD ===
(function verifyMobileReadability() {
  const _assert = require('node:assert/strict');
  const _path = require('node:path');
  const _cur = _path.resolve(__dirname, '..', 'curriculum');
  const { MODULE_FILES: _mf } = require(_path.join(_cur, 'config.js'));
  const _mods = _mf.map((e) => {
    const rel = Array.isArray(e) ? e[0] : e;
    const exp = Array.isArray(e) ? e[1] : null;
    const mod = require(_path.join(_cur, rel));
    return exp ? mod[exp] : mod;
  });
  for (const m of _mods) {
    for (const ch of m.chapters) {
      let words = 0, sents = 0, maxW = 0;
      for (const p of ch.paragraphs) {
        const clean = String(p).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
          .replace(/\b(es|ecc|art|artt|cap|fig|rif|dott|prof|ing|avv|pag|pagg|n|nr|nn|vol|cfr|vs|ca|max|min|std|reg|dir|d\.lgs|l|c\.c|s\.p\.a|s\.r\.l|inc|ltd|co|st|mr|dr)\./gi, '$1\u0000')
          .replace(/(\d)\.(\d)/g, '$1\u0000$2');
        const parts = clean.split(/(?<=[.!?])\s+(?=[A-ZÀÈÉÌÒÙ«"“0-9(])/).map((s) => s.replace(/\u0000/g, '.').trim()).filter(Boolean);
        for (const s of parts) {
          const w = s.split(/\s+/).filter(Boolean).length;
          words += w; sents++;
          if (w > maxW) maxW = w;
        }
      }
      const avg = sents ? words / sents : 0;
      _assert.ok(avg <= 30, `${ch.id}: media frasi ${avg.toFixed(1)} parole > 30 (leggibilità mobile)`);
      _assert.ok(maxW < 40, `${ch.id}: frase massima ${maxW} parole >= 40 (leggibilità mobile)`);
    }
  }
  console.log('✓ Leggibilità mobile verificata (media <= 30 parole, max < 40 parole su tutti i 55 capitoli)');
})();

console.log('\nTUTTI I CONTROLLI DELLA GOOGLE AI ECOSYSTEM ACADEMY v3.1 SUPERATI!');
