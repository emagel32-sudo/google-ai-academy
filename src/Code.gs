/**
 * ============================================================================
 * GOOGLE AI ECOSYSTEM ACADEMY v3 (PRJ-037) — Backend Google Apps Script
 * ============================================================================
 * - Salva avanzamento e riscritture sul foglio "Solo-CTO Tech Academy — Database"
 *   (stesso file delle versioni precedenti, trovato con TA_DATABASE_SPREADSHEET_ID).
 * - Assistente AI (Gemini) che risponde sulla pagina aperta con il linguaggio dei
 *   processi e, quando la domanda rivela un punto poco chiaro, riscrive quel
 *   paragrafo del corso (foglio Text_Clarifications).
 * - La chiave Gemini sta solo nelle Proprietà script (GEMINI_API_KEY), mai nel codice.
 */

const TA_APP_VERSION = 'v3.1.0';
const TA_APP_NAME = 'Google AI Ecosystem Academy';
const TA_DB_TITLE = 'Google AI Ecosystem Academy — Database';
const TA_GAS_FOLDER_NAME = 'App_e_Database_GAS';
const TA_DEFAULT_DB_ID = '';

const TA_PROP_KEYS = {
  DB_SPREADSHEET_ID: 'GAI_DATABASE_SPREADSHEET_ID',
  GEMINI_API_KEY: 'GEMINI_API_KEY',
  GEMINI_MODEL: 'GEMINI_MODEL'
};

const TA_SHEETS = {
  SYNC: 'Sync_State',
  RUNBOOKS: 'Personal_Runbooks',
  SCENARIOS: 'Saved_Scenarios',
  TUTOR: 'Tutor_Sessions',
  CLARIFY: 'Text_Clarifications'
};

const TA_HEADERS = {
  Sync_State: ['key', 'value', 'updatedAt'],
  Personal_Runbooks: ['id', 'runbookTitle', 'category', 'runbookJson', 'updatedAt'],
  Saved_Scenarios: ['id', 'scenarioType', 'title', 'inputsJson', 'summaryJson', 'createdAt'],
  Tutor_Sessions: ['id', 'mode', 'contextTitle', 'turnsCount', 'coachNote', 'createdAt'],
  // Paragrafi del corso riscritti dall'AI dopo una domanda: una riga per paragrafo,
  // chiave '<voce>.p<n>' (es. sec:m2c1.p3). Servono anche per integrarli in curriculum/*.js.
  Text_Clarifications: ['key', 'contextTitle', 'questionsJson', 'unclearPoint', 'improvedText', 'updatedAt']
};

const TA_GEMINI_MODELS = [
  'gemini-3.8-flash',
  'gemini-3.6-flash',
  'gemini-3.5-flash-lite'
];

// Chi legge e di cosa parla il corso: entra nelle istruzioni dell'assistente.
const TA_READER = [
  'CHI LEGGE: un ingegnere gestionale, esperto di supply chain e di processi. Conosce bene value stream map, SIPOC, diagramma a spina di pesce, RACI, KPI, lead time, colli di bottiglia, poka-yoke, capacity planning e standard GS1/EDI. NON è un informatico.',
  'Il suo ruolo è fare da tramite tra chi usa le app e chi le sviluppa: deve capire come funzionano le 20 app Solo-CTO e perché sono fatte così, valutare i compromessi e diagnosticare i problemi senza scrivere codice.'
].join('\n');

const TA_COURSE_BRIEF = [
  'IL CORSO (11 moduli e 55 capitoli sull\'ecosistema Google AI e sulla certificazione Google Cloud Generative AI Leader):',
  '1. Mappa dell\'ecosistema e modelli Gemini/Gemma: confini tra NotebookLM, AI Studio, Google Colab, Antigravity, Cloud Console, Vertex AI e Workspace; famiglie Gemini (Neon, Carbon, Helium, Hydrogen, Argon, Flash, Live) e Gemma 3; tokenizzazione multimodale, Context Caching e Batch API (-50%); piani consumer, Team, PAYG ed Enterprise e confini di privacy dei dati.',
  '2. NotebookLM e Gemini Notebook: architettura source-grounded con citazioni riga per riga, igiene e limiti delle fonti, Audio Overview con Modalità Interattiva, Video Overview e Mind Map, NotebookLM Plus ed Enterprise su Google Cloud, uso come camera di preparazione dei requisiti.',
  '3. Google AI Studio e Gemini API: System Instructions, temperatura e Thinking Budget, Structured Outputs con JSON Schema vs Function Calling, strumenti nativi (Grounding Google Search e Maps, URL Context, Code Execution Python), Files API, Context Caching e Gemini Live API full-duplex.',
  '4. Google Antigravity: le 4 superfici (App multi-agente, IDE VS Code con Tab/Supercomplete/Ctrl+I, CLI agy, Python SDK), modelli dedicati e Orchestrator (planner di frontiera + executor veloce Helium), subagenti paralleli, Browser Subagent e Artifacts, sistema di personalizzazione (.agents/, GEMINI.md, SKILL.md, Plugins, Hooks, MCP) e disciplina CI.',
  '5. Google Cloud Console: gerarchia Organizzazione/Cartelle/Progetti e attivazione API, IAM e Service Account a privilegio minimo con Workload Identity Federation (zero chiavi JSON esportate), Secret Manager, Cloud Billing con Budget Alert e quote RPM/TPM, residenza dati UE (europe-west8 Milano), CMEK e Cloud Audit Logs.',
  '6. Vertex AI e Gemini Enterprise Agent Platform: migrazione da AI Studio a Vertex AI con SDK unificato, Model Garden (200+ modelli), RAG aziendale (Agent Search / Vertex AI Search, RAG Engine, Vector Search 2.0 ScaNN), sistemi multi-agente con ADK, Agent Studio, Agent Engine e protocollo A2A, Gen AI Evaluation Service e difesa attiva Model Armor.',
  '7. Messa in produzione e dati: Cloud Run serverless con streaming SSE/WebSocket e scala a zero, BigQuery ML (ML.GENERATE_TEXT) e Vector Search in SQL, Firebase Studio, Genkit e Firebase AI Logic con App Check, automazione Google Workspace (Gemini, Gems, Flows e Apps Script), osservabilità Cloud Logging e Cloud Trace.',
  '8. Governance, sicurezza e FinOps AI: difesa da prompt injection indiretta e abuso di strumenti, unit economics e model routing (80% traffico su modelli veloci, 20% su modelli di ragionamento), conformità EU AI Act e GDPR, metodo operativo end-to-end in 5 stazioni e checklist di collaudo pre-rilascio.',
  '9. Google Colab e Colab Enterprise: runtime Python effimeri (/content vs Drive/GCS) e Colab Secrets (userdata.get), acceleratori GPU/TPU (T4, L4, G4, A100, H100) con Compute Units, google-colab-cli e colab-mcp per agenti, Gemini in Colab e Data Science Agent, valutazioni batch e fine-tuning LoRA/QLoRA di Gemma 3, Colab Enterprise su Vertex AI e BigQuery Studio con IAM, VPC privata e schedulazioni headless.',
  '10. Fondamenti ML, Offerta Enterprise 2026, Customer Engagement Suite e API AI: ML predittivo vs Gen AI, diffusion models, 5 livelli del panorama AI (AI Hypercomputer, Modelli, Piattaforme, Agenti, Applicazioni) e ciclo MLOps con Feature Store; dati strutturati/non strutturati, etichette e 6 dimensioni di qualità dati; rinominazioni 2026 (Agent Platform, Agent Search, Agent Studio, Gemini Enterprise ex Agentspace), Gemini Code/Cloud Assist; Customer Engagement Suite (Conversational Agents, Agent Assist, Conversational Insights, CCaaS); Extensions vs Functions vs Data Stores vs Plugins e API pre-addestrate (Document AI, Cloud Vision, Video Intelligence, Speech, Translation, AutoML).',
  '11. Ingegneria dell\'Output, Strategia AI, SAIF, Responsible AI e Certificazione Leader: data dependency vs knowledge cutoff, tecniche Zero/One/Few-shot, Role prompting, Prompt chaining, Chain-of-Thought, ReAct e sampling (Temperature, Top-P, Top-K); strategia Buy-before-Build, i 7 passi ufficiali Google Cloud e misura del ROI su baseline; Secure AI Framework (SAIF in 6 pilastri), data poisoning vs evasion e Security Command Center; Responsible AI (Anonimizzazione vs Pseudonimizzazione, Trasparenza vs Spiegabilità, equità per sottogruppi, SynthID, Human-in-the-Loop) e guida alle trappole d\'esame Google Cloud Generative AI Leader.'
].join('\n');

/* ============================================================================
 * WEB APP ENTRYPOINT
 * ============================================================================ */

function doGet(e) {
  const pwaGuard = typeof pwaGuardDoGet_ === 'function' ? pwaGuardDoGet_(e) : null;
  if (pwaGuard) return pwaGuard;
  const tpl = HtmlService.createTemplateFromFile('Index');
  return tpl.evaluate()
    .setTitle('Google AI Ecosystem Academy — Dal dossier al cloud di produzione')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, viewport-fit=cover, interactive-widget=resizes-content')
    .addMetaTag('theme-color', '#0F172A');
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/* ============================================================================
 * DATABASE DISCOVERY & INITIALIZATION
 * ============================================================================ */

function getOrCreateDatabase_() {
  const props = PropertiesService.getScriptProperties();
  const savedId = String(props.getProperty(TA_PROP_KEYS.DB_SPREADSHEET_ID) || TA_DEFAULT_DB_ID).trim();
  if (savedId) {
    try {
      const existing = SpreadsheetApp.openById(savedId);
      if (existing) {
        ensureSheetsSchema_(existing);
        return existing;
      }
    } catch (err) {
      Logger.log('[TA] Impossibile aprire DB salvato ' + savedId + ': ' + err);
    }
  }

  try {
    const files = DriveApp.getFilesByName(TA_DB_TITLE);
    while (files.hasNext()) {
      const f = files.next();
      if (!f.isTrashed() && f.getMimeType() === MimeType.GOOGLE_SHEETS) {
        const found = SpreadsheetApp.openById(f.getId());
        props.setProperty(TA_PROP_KEYS.DB_SPREADSHEET_ID, found.getId());
        ensureSheetsSchema_(found);
        return found;
      }
    }
  } catch (errSearch) {
    Logger.log('[TA] Ricerca Drive DB fallita: ' + errSearch);
  }

  const created = SpreadsheetApp.create(TA_DB_TITLE);
  props.setProperty(TA_PROP_KEYS.DB_SPREADSHEET_ID, created.getId());
  ensureSheetsSchema_(created);

  try {
    const folders = DriveApp.getFoldersByName(TA_GAS_FOLDER_NAME);
    if (folders.hasNext()) {
      DriveApp.getFileById(created.getId()).moveTo(folders.next());
    }
  } catch (errMove) {
    Logger.log('[TA] Spostamento cartella opzionale ignorato: ' + errMove);
  }

  return created;
}

function ensureSheetsSchema_(ss) {
  const names = [TA_SHEETS.SYNC, TA_SHEETS.RUNBOOKS, TA_SHEETS.SCENARIOS, TA_SHEETS.TUTOR, TA_SHEETS.CLARIFY];
  for (let i = 0; i < names.length; i++) {
    const name = names[i];
    let sh = ss.getSheetByName(name);
    if (!sh) {
      if (i === 0 && ss.getSheets().length === 1 && ss.getSheets()[0].getLastRow() === 0) {
        sh = ss.getSheets()[0];
        sh.setName(name);
      } else {
        sh = ss.insertSheet(name);
      }
    }
    if (sh.getLastRow() === 0) {
      const headers = TA_HEADERS[name];
      sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
  }
}

/* ============================================================================
 * PARAGRAFI RISCRITTI DALL'AI
 * ============================================================================ */

function sanitizeClarifyKey_(key) {
  const k = String(key || '').trim();
  return /^[a-z]+:[A-Za-z0-9_.-]{1,80}$/.test(k) ? k : '';
}

function readClarifications_(ss) {
  const out = {};
  const sh = ss.getSheetByName(TA_SHEETS.CLARIFY);
  if (!sh || sh.getLastRow() < 2) return out;
  const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 6).getValues();
  for (let i = 0; i < rows.length; i++) {
    const key = sanitizeClarifyKey_(rows[i][0]);
    if (!key || !String(rows[i][4] || '').trim()) continue;
    let questions = [];
    try { questions = JSON.parse(String(rows[i][2] || '[]')); } catch (e) {}
    out[key] = {
      contextTitle: String(rows[i][1] || ''),
      questions: Array.isArray(questions) ? questions.slice(-5).map(String) : [],
      unclearPoint: String(rows[i][3] || ''),
      text: String(rows[i][4] || ''),
      updatedAt: String(rows[i][5] || '')
    };
  }
  return out;
}

function findClarifyRow_(sh, key) {
  if (sh.getLastRow() < 2) return 0;
  const keys = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues();
  for (let i = 0; i < keys.length; i++) {
    if (String(keys[i][0]) === key) return i + 2;
  }
  return 0;
}

function upsertClarification_(ss, key, data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = ss.getSheetByName(TA_SHEETS.CLARIFY);
    const r = findClarifyRow_(sh, key);
    let questions = [];
    if (r) {
      try { questions = JSON.parse(String(sh.getRange(r, 3, 1, 1).getValues()[0][0] || '[]')); } catch (e) {}
      if (!Array.isArray(questions)) questions = [];
    }
    questions = questions.map(String).concat((data.questions || []).map(String))
      .slice(-5).map(function (q) { return q.slice(0, 400); });
    const row = [
      key,
      String(data.contextTitle || '').slice(0, 240),
      JSON.stringify(questions),
      String(data.unclearPoint || '').slice(0, 600),
      String(data.text || '').slice(0, 6000),
      data.updatedAt
    ];
    if (r) sh.getRange(r, 1, 1, row.length).setValues([row]);
    else sh.appendRow(row);
    return questions;
  } finally {
    lock.releaseLock();
  }
}

function deleteClarification_(ss, key) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = ss.getSheetByName(TA_SHEETS.CLARIFY);
    const r = findClarifyRow_(sh, key);
    if (r) sh.deleteRow(r);
    return Boolean(r);
  } finally {
    lock.releaseLock();
  }
}

/* ============================================================================
 * API PUBBLICHE (in elenco autorizzato in PWA_Bridge.gs)
 * ============================================================================ */

function apiGetBootstrapState() {
  pwaRequireOwner_();
  const ss = getOrCreateDatabase_();
  const syncSheet = ss.getSheetByName(TA_SHEETS.SYNC);
  const hasGeminiKey = Boolean(
    String(PropertiesService.getScriptProperties().getProperty(TA_PROP_KEYS.GEMINI_API_KEY) || '').trim()
  );

  let syncedState = null;
  let updatedAt = '';
  if (syncSheet && syncSheet.getLastRow() >= 2) {
    const rows = syncSheet.getRange(2, 1, syncSheet.getLastRow() - 1, 3).getValues();
    const chunks = [];
    for (let i = 0; i < rows.length; i++) {
      const k = String(rows[i][0] || '');
      if (k.indexOf('state_chunk_') === 0) {
        chunks.push(String(rows[i][1] || ''));
        if (rows[i][2]) updatedAt = String(rows[i][2]);
      }
    }
    if (chunks.length > 0) {
      try {
        syncedState = JSON.parse(chunks.join(''));
      } catch (err) {
        syncedState = null;
      }
    }
  }

  return {
    ok: true,
    appVersion: TA_APP_VERSION,
    spreadsheetUrl: ss.getUrl(),
    aiCoachAvailable: hasGeminiKey,
    updatedAt: updatedAt,
    syncedState: syncedState,
    savedScenarios: [],
    clarifications: readClarifications_(ss)
  };
}

function apiSaveProgressState(stateJson) {
  pwaRequireOwner_();
  const raw = typeof stateJson === 'string' ? stateJson : JSON.stringify(stateJson || {});
  if (raw.length > 450000) {
    throw new Error('Payload stato troppo grande (>450 KB).');
  }
  JSON.parse(raw);

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = getOrCreateDatabase_();
    const sh = ss.getSheetByName(TA_SHEETS.SYNC);
    const chunkSize = 40000;
    const nowIso = new Date().toISOString();
    const rows = [['key', 'value', 'updatedAt']];

    for (let offset = 0, idx = 0; offset < raw.length; offset += chunkSize, idx++) {
      rows.push(['state_chunk_' + idx, raw.slice(offset, offset + chunkSize), nowIso]);
    }
    if (rows.length === 1) {
      rows.push(['state_chunk_0', '{}', nowIso]);
    }

    sh.clearContents();
    sh.getRange(1, 1, rows.length, 3).setNumberFormat('@');
    sh.getRange(1, 1, rows.length, 3).setValues(rows);
    sh.getRange(1, 1, 1, 3).setFontWeight('bold');
    return { ok: true, updatedAt: nowIso, chunks: rows.length - 1 };
  } finally {
    lock.releaseLock();
  }
}

// Funzioni mantenute per piena compatibilità con l'elenco autorizzato della PWA.
function apiSaveRunbook(runbook) {
  pwaRequireOwner_();
  if (!runbook || typeof runbook !== 'object') throw new Error('Runbook non valido.');
  const title = String(runbook.title || 'Manuale Operativo Solo-CTO').trim().slice(0, 140);
  const category = String(runbook.category || 'Operatività').trim().slice(0, 60);
  const rawJson = JSON.stringify(runbook);
  if (rawJson.length > 45000) throw new Error('Runbook eccede il limite per cella (45 KB).');

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const sh = getOrCreateDatabase_().getSheetByName(TA_SHEETS.RUNBOOKS);
    const id = 'RB-' + Utilities.getUuid().slice(0, 8).toUpperCase();
    const nowIso = new Date().toISOString();
    sh.appendRow([id, title, category, rawJson, nowIso]);
    return { ok: true, id: id, updatedAt: nowIso };
  } finally {
    lock.releaseLock();
  }
}

function apiSaveScenario(payload) {
  pwaRequireOwner_();
  if (!payload || typeof payload !== 'object') throw new Error('Scenario non valido.');
  const title = String(payload.title || '').trim().slice(0, 120);
  const scenarioType = String(payload.scenarioType || 'flow').trim().slice(0, 32);
  if (!title) throw new Error('Inserisci un nome per lo scenario.');

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const sh = getOrCreateDatabase_().getSheetByName(TA_SHEETS.SCENARIOS);
    const id = 'SCN-' + Utilities.getUuid().slice(0, 8).toUpperCase();
    const nowIso = new Date().toISOString();
    sh.appendRow([id, scenarioType, title, JSON.stringify(payload.inputs || {}), JSON.stringify(payload.summary || {}), nowIso]);
    return { ok: true, scenario: { id: id, scenarioType: scenarioType, title: title, inputs: payload.inputs || {}, summary: payload.summary || {}, createdAt: nowIso } };
  } finally {
    lock.releaseLock();
  }
}

function apiDeleteScenario(scenarioId) {
  pwaRequireOwner_();
  const target = String(scenarioId || '').trim();
  if (!target) throw new Error('ID scenario mancante.');

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const sh = getOrCreateDatabase_().getSheetByName(TA_SHEETS.SCENARIOS);
    if (sh.getLastRow() < 2) return { ok: true, deleted: false };
    const ids = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues();
    for (let i = ids.length - 1; i >= 0; i--) {
      if (String(ids[i][0]) === target) {
        sh.deleteRow(i + 2);
        return { ok: true, deleted: true };
      }
    }
    return { ok: true, deleted: false };
  } finally {
    lock.releaseLock();
  }
}

/* ============================================================================
 * ASSISTENTE AI: risposta sulla pagina aperta + riscrittura del paragrafo poco chiaro
 * ============================================================================ */

function apiAskGoogleAiTutor(payload) {
  pwaRequireOwner_();
  const props = PropertiesService.getScriptProperties();

  if (payload && payload.action === 'set_gemini_key') {
    const cleanKey = String(payload.apiKey || '').trim();
    props.setProperty(TA_PROP_KEYS.GEMINI_API_KEY, cleanKey);
    return { ok: true, aiCoachAvailable: Boolean(cleanKey) };
  }

  if (payload && payload.action === 'delete_clarification') {
    const delKey = sanitizeClarifyKey_(payload.clarifyKey);
    if (!delKey) throw new Error('Chiave del paragrafo non valida.');
    return { ok: true, deleted: deleteClarification_(getOrCreateDatabase_(), delKey) };
  }

  if (payload && payload.action === 'get_ai_status') {
    return { ok: true, aiCoachAvailable: Boolean(String(props.getProperty(TA_PROP_KEYS.GEMINI_API_KEY) || '').trim()) };
  }

  const apiKey = String(props.getProperty(TA_PROP_KEYS.GEMINI_API_KEY) || '').trim();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY non configurata nelle Proprietà script di ' + TA_APP_NAME + '.');
  }

  const mode = 'capire';
  const pageLabel = String((payload && payload.pageLabel) || TA_APP_NAME).slice(0, 120);
  const contextTitle = String((payload && payload.contextTitle) || TA_APP_NAME).slice(0, 240);
  const contextText = String((payload && payload.context) || '').slice(0, 14000);
  const userMessage = String((payload && payload.message) || '').trim().slice(0, 4000);
  const history = Array.isArray(payload && payload.history) ? payload.history.slice(-10) : [];

  const clarifyBase = sanitizeClarifyKey_(payload && payload.clarifyKey);
  const clarifyTitle = String((payload && payload.clarifyTitle) || contextTitle).slice(0, 240);
  const clarifyParagraphs = (clarifyBase && Array.isArray(payload.clarifyParagraphs))
    ? payload.clarifyParagraphs.slice(0, 60).map(function (p) { return String(p || '').slice(0, 2500); })
    : [];
  const canRewrite = Boolean(clarifyBase) && clarifyParagraphs.length > 0;
  // Dalla pagina di sintesi del modulo arrivano paragrafi di capitoli diversi, ciascuno con la propria chiave.
  const paragraphKeys = (canRewrite && Array.isArray(payload.clarifyParagraphKeys))
    ? payload.clarifyParagraphKeys.slice(0, clarifyParagraphs.length).map(function (k) {
        const clean = sanitizeClarifyKey_(k);
        return /\.p\d+$/.test(clean) ? clean : '';
      })
    : null;

  if (!userMessage) {
    throw new Error('Scrivi una domanda o descrivi cosa vuoi capire.');
  }

  const pageBlock = [
    'PAGINA APERTA: ' + pageLabel + ' — ' + contextTitle,
    contextText ? ('CONTENUTO DELLA PAGINA:\n' + contextText) : ''
  ].filter(Boolean).join('\n\n');

  const styleRules = [
    'COME SCRIVERE (obbligatorio):',
    '- Prima riga: "In breve: " seguito dalla risposta diretta in 1-2 frasi.',
    '- Poi al massimo 3 paragrafi brevi oppure un elenco di 3-5 punti (righe che iniziano con "• "). Separa i blocchi con \\n\\n.',
    '- Usa analogie di processo e di supply chain (reparti, value stream, magazzino, semafori, controllo qualità poka-yoke, fornitori, badge) invece di gergo informatico oscuro.',
    '- Quando aiuta, porta un esempio concreto preso da una delle 20 applicazioni Solo-CTO (Hub, Launcher PWA, CRM, Dashboard LinkedIn, Conto Economico, StreamRadar, LinguaPulse, Youtube Summary, Calendar Import, Monitoraggio Senato, Academy).',
    '- Spiega sempre il perché delle scelte architetturali e il loro prezzo operativo.',
    '- Frasi corte, tono sobrio, nessun superlativo, nessun complimento. Niente markdown (asterischi, cancelletti, backtick).',
    '- Lunghezza indicativa: 120-220 parole.'
  ].join('\n');

  const task = 'COMPITO: rispondi esattamente alla domanda, partendo da ciò che la persona sta leggendo.';

  const rewriteBlock = canRewrite
    ? [
        'MIGLIORAMENTO DEL TESTO (obbligatorio):',
        'La domanda nasce quasi sempre da un punto del testo che non spiegava abbastanza. Ecco i paragrafi attuali di "' + clarifyTitle + '":',
        clarifyParagraphs.map(function (p, i) { return '[' + (i + 1) + '] ' + p; }).join('\n\n'),
        '- Individua il paragrafo in cui mancava ciò che la persona ha chiesto e indicane il numero in "paragraph".',
        '- In "revisedParagraph" riscrivi QUEL paragrafo integrando la spiegazione mancante: stesso argomento, stesso stile del corso, terza persona, frasi corte, nessun riferimento alla domanda ("come hai chiesto"). Conserva i contenuti e gli esempi già presenti. Massimo il doppio della lunghezza originale e comunque non oltre 200 parole. Se il paragrafo inizia con un\'etichetta seguita da due punti (per esempio "Capitolo 2, ...:" oppure "Cosa fa:"), non ripetere l\'etichetta.',
        '- In "unclearPoint" scrivi in una frase cosa mancava o non era chiaro.',
        '- Se la domanda non riguarda nessun paragrafo (per esempio è su un altro argomento), metti "needed": false.'
      ].join('\n')
    : '';

  const jsonShape = canRewrite
    ? '{"reply": "<risposta>", "coachNote": "<1 frase da ricordare>", "followUps": ["<domanda 1>", "<domanda 2>"], "textUpdate": {"needed": true, "paragraph": <numero>, "unclearPoint": "<...>", "revisedParagraph": "<...>"}}'
    : '{"reply": "<risposta>", "coachNote": "<1 frase da ricordare>", "followUps": ["<domanda 1>", "<domanda 2>"]}';

  const systemPrompt = [
    'Sei l\'assistente di ' + TA_APP_NAME + ', un corso sull\'architettura delle 20 app Solo-CTO spiegata con il linguaggio dei processi.',
    TA_READER,
    TA_COURSE_BRIEF,
    pageBlock,
    task,
    styleRules,
    rewriteBlock,
    'Rispondi SEMPRE in italiano, in JSON valido con questa struttura:',
    jsonShape
  ].filter(Boolean).join('\n\n');

  const contents = buildCleanGeminiContents_(history, userMessage);

  const customModel = String(props.getProperty(TA_PROP_KEYS.GEMINI_MODEL) || '').trim();
  const models = customModel ? [customModel].concat(TA_GEMINI_MODELS) : TA_GEMINI_MODELS.slice();

  let lastErr = 'Nessun modello disponibile';
  for (let m = 0; m < models.length; m++) {
    const modelName = models[m];
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(modelName) + ':generateContent';
    const res = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      headers: { 'x-goog-api-key': apiKey },
      payload: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: contents,
        generationConfig: { responseMimeType: 'application/json' }
      }),
      muteHttpExceptions: true
    });

    const code = res.getResponseCode();
    if (code < 200 || code >= 300) {
      lastErr = 'HTTP ' + code + ' su ' + modelName;
      continue;
    }

    const parsed = JSON.parse(res.getContentText());
    const parts = ((((parsed.candidates || [])[0] || {}).content || {}).parts) || [];
    let rawText = '';
    for (let p = 0; p < parts.length; p++) {
      if (parts[p] && !parts[p].thought && typeof parts[p].text === 'string' && parts[p].text.trim()) {
        rawText = parts[p].text.trim();
      }
    }
    if (!rawText && parts[0] && typeof parts[0].text === 'string') rawText = parts[0].text.trim();
    const cleanedJson = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    let out = { reply: rawText, coachNote: '', followUps: [] };
    try {
      out = JSON.parse(cleanedJson || '{}');
    } catch (eJson) {}

    try {
      getOrCreateDatabase_().getSheetByName(TA_SHEETS.TUTOR).appendRow([
        'TS-' + Utilities.getUuid().slice(0, 8).toUpperCase(),
        mode,
        pageLabel + ' · ' + contextTitle,
        contents.length,
        String(out.coachNote || '').slice(0, 500),
        new Date().toISOString()
      ]);
    } catch (eLog) {}

    let clarification = null;
    const tu = out && out.textUpdate;
    const paraNum = tu ? parseInt(tu.paragraph, 10) : NaN;
    const revised = tu ? String(tu.revisedParagraph || tu.improvedText || '').trim() : '';
    const targetKey = (paraNum >= 1 && paraNum <= clarifyParagraphs.length)
      ? (paragraphKeys ? (paragraphKeys[paraNum - 1] || '') : clarifyBase + '.p' + paraNum)
      : '';
    if (canRewrite && targetKey && tu && tu.needed !== false && revised.length > 40) {
      clarification = {
        key: targetKey,
        contextTitle: clarifyTitle,
        questions: [userMessage.slice(0, 400)],
        unclearPoint: String(tu.unclearPoint || '').trim().slice(0, 600),
        text: revised.slice(0, 4000),
        updatedAt: new Date().toISOString()
      };
      try {
        clarification.questions = upsertClarification_(getOrCreateDatabase_(), targetKey, clarification);
      } catch (eClar) {
        // Anche se il foglio non è raggiungibile, il telefono conserva la riscrittura in locale.
      }
    }

    return {
      ok: true,
      mode: mode,
      modelUsed: modelName,
      reply: String(out.reply || ''),
      coachNote: String(out.coachNote || ''),
      followUps: Array.isArray(out.followUps) ? out.followUps.slice(0, 3).map(String) : [],
      clarification: clarification
    };
  }

  throw new Error('Impossibile contattare Gemini (' + lastErr + ').');
}

function buildCleanGeminiContents_(history, userMessage) {
  const cleaned = [];
  const list = Array.isArray(history) ? history : [];
  for (let i = 0; i < list.length; i++) {
    const h = list[i];
    if (!h || !h.text) continue;
    const txt = String(h.text).trim();
    if (!txt) continue;
    if (h.isError || /^In breve:\s*(l'assistente non ha risposto|questa è l'anteprima)/i.test(txt)) {
      if (cleaned.length > 0 && cleaned[cleaned.length - 1].role === 'user') cleaned.pop();
      continue;
    }
    const role = h.role === 'model' ? 'model' : 'user';
    if (cleaned.length === 0 && role === 'model') continue;
    if (cleaned.length > 0 && cleaned[cleaned.length - 1].role === role) {
      cleaned[cleaned.length - 1] = { role: role, parts: [{ text: txt.slice(0, 2000) }] };
    } else {
      cleaned.push({ role: role, parts: [{ text: txt.slice(0, 2000) }] });
    }
  }
  if (cleaned.length > 0 && cleaned[cleaned.length - 1].role === 'user') cleaned.pop();
  cleaned.push({ role: 'user', parts: [{ text: String(userMessage || '').trim().slice(0, 4000) }] });
  return cleaned;
}
