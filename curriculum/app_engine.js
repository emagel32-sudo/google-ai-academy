  // =========================================================================
  // 2. STATO, SALVATAGGIO E UTILITÀ
  // Motore comune delle Academy v3: Mappa, Percorso, Dizionario (senza simulatori).
  // I testi e le impostazioni arrivano da CONFIG, COURSE, MAP, MODULES, DICTIONARY.
  // =========================================================================
  const STORAGE_KEY = CONFIG.storageKey;
  const STATE_VERSION = CONFIG.stateVersion;
  const NAV_IDS = ['mappa', 'percorso', 'dizionario'];

  function createInitialState() {
    return {
      v: STATE_VERSION,
      darkMode: false,
      activeNav: 'mappa',
      selectedNodeId: MAP.nodes[0].id,
      selectedModuleId: MODULES[0].id,
      selectedChapterIdx: 0,
      completedModules: {},
      dictQuery: '',
      chat: [],
      aiCoachAvailable: false,
      clarifications: {}
    };
  }

  let state = createInitialState();

  function loadLocalState() {
    try {
      if (!window.localStorage) return;
      // Le versioni precedenti avevano un'altra struttura: il loro stato non serve più.
      (CONFIG.oldStorageKeys || []).forEach(function (k) { window.localStorage.removeItem(k); });
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.v === STATE_VERSION) {
        state = Object.assign(createInitialState(), parsed);
      }
    } catch (e) {}
    if (NAV_IDS.indexOf(state.activeNav) < 0) state.activeNav = 'mappa';
    if (!Array.isArray(state.chat)) state.chat = [];
    if (!state.clarifications || typeof state.clarifications !== 'object') state.clarifications = {};
  }

  function saveLocalState() {
    if (state.chat.length > 40) state.chat = state.chat.slice(-40);
    try {
      if (window.localStorage) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    updateGlobalProgressUI();
    scheduleProgressSync();
  }

  // Avanzamento e risposte si salvano da soli sul foglio Google, così si ritrovano su ogni dispositivo.
  let lastSyncedProgress = null;
  let progressSyncTimer = null;

  function progressSignature() {
    return JSON.stringify({ c: state.completedModules });
  }

  function scheduleProgressSync() {
    if (typeof hasGasBackend !== 'function' || !hasGasBackend()) return;
    if (lastSyncedProgress === null || progressSignature() === lastSyncedProgress) return;
    if (progressSyncTimer) clearTimeout(progressSyncTimer);
    progressSyncTimer = setTimeout(function () {
      progressSyncTimer = null;
      const sig = progressSignature();
      const slim = { v: STATE_VERSION, completedModules: state.completedModules };
      callGas('apiSaveProgressState', JSON.stringify(slim))
        .then(function () { lastSyncedProgress = sig; })
        .catch(function () {});
    }, 1500);
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripHtml(html) {
    return String(html || '')
      .replace(/<br\s*\/?>/g, ' ')
      .replace(/<[^>]+>/g, '')
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function textToParagraphs(text) {
    return String(text || '').split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean)
      .map(function (p) { return '<p>' + esc(p).replace(/\n/g, '<br/>') + '</p>'; }).join('');
  }

  function fmtNum(n, digits) {
    if (!isFinite(n)) return '—';
    const d = typeof digits === 'number' ? digits : 0;
    return Number(n).toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('app-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('ta-hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.add('ta-hidden'); }, 3400);
  }

  function hasGasBackend() {
    return Boolean(typeof window !== 'undefined' && window.google && window.google.script && window.google.script.run);
  }

  function callGas(fnName, arg) {
    return new Promise(function (resolve, reject) {
      if (!hasGasBackend()) {
        reject(new Error('Anteprima senza collegamento a Google.'));
        return;
      }
      const runner = window.google.script.run
        .withSuccessHandler(resolve)
        .withFailureHandler(function (err) {
          reject(new Error((err && err.message) ? err.message : String(err)));
        });
      if (typeof arg === 'undefined') runner[fnName]();
      else runner[fnName](arg);
    });
  }

  function completedCount() {
    return MODULES.filter(function (m) { return state.completedModules[m.id]; }).length;
  }

  function updateGlobalProgressUI() {
    const pct = Math.round((completedCount() / MODULES.length) * 100);
    const bar = document.getElementById('global-progress-bar');
    const txt = document.getElementById('global-progress-text');
    if (bar) bar.style.width = pct + '%';
    if (txt) txt.textContent = pct + '%';
  }

  function applyTheme() {
    if (document.documentElement && document.documentElement.classList) {
      document.documentElement.classList.toggle('dark', Boolean(state.darkMode));
    }
  }

  function findModule(id) {
    return MODULES.find(function (m) { return m.id === id; }) || MODULES[0];
  }
  function findNode(id) {
    return MAP.nodes.find(function (n) { return n.id === id; }) || MAP.nodes[0];
  }
  function chapterIdx(mod) {
    return Math.max(0, Math.min(Number(state.selectedChapterIdx) || 0, mod.chapters.length));
  }
  function totalChapters() {
    return MODULES.reduce(function (a, m) { return a + m.chapters.length; }, 0);
  }

  // =========================================================================
  // 3. TESTO RIVEDIBILE: l'AI riscrive il singolo paragrafo dove mancava qualcosa
  // =========================================================================
  // Chiave di un paragrafo: "<tipo>:<id>.p<n>", per esempio sec:s2c3.p4 oppure node:incentivi.p2.
  function paraKey(base, i) { return base + '.p' + (i + 1); }
  function revDomId(key) { return 'rev-' + String(key).replace(/[^A-Za-z0-9_-]/g, '-'); }

  function getRevision(key) {
    const r = state.clarifications[key];
    return r && r.text ? r : null;
  }

  function currentParagraphText(base, i, originalHtml) {
    const r = getRevision(paraKey(base, i));
    return r ? r.text : stripHtml(originalHtml);
  }

  function renderRevisable(base, i, originalHtml) {
    const key = paraKey(base, i);
    const r = getRevision(key);
    if (!r) return '<p id="' + revDomId(key) + '">' + originalHtml + '</p>';
    return (
      '<div id="' + revDomId(key) + '" class="ta-rev">' +
        textToParagraphs(r.text) +
        '<div class="ta-rev-meta">✎ Riscritto dopo una tua domanda</div>' +
      '</div>'
    );
  }

  // Dalla pagina di sintesi si può riscrivere un paragrafo di qualunque capitolo del modulo.
  function moduleClarify(mod) {
    const keys = [];
    const paragraphs = [];
    mod.chapters.forEach(function (c, ci) {
      const b = 'sec:' + c.id;
      c.paragraphs.forEach(function (p, i) {
        keys.push(paraKey(b, i));
        paragraphs.push('Capitolo ' + (ci + 1) + ', ' + c.title + ': ' + currentParagraphText(b, i, p));
      });
    });
    return { key: 'mod:' + mod.id, title: mod.code + ', tutti i capitoli', paragraphs: paragraphs.slice(0, 60), paragraphKeys: keys.slice(0, 60) };
  }

  function nodeFields(node) {
    return [node.whatItDoes, node.whyMatters, node.ifItJams];
  }

  function titleForKey(key) {
    const m = /^([a-z]+):(.+)\.p(\d+)$/.exec(String(key || ''));
    if (!m) return '';
    if (m[1] === 'sec') {
      for (let i = 0; i < MODULES.length; i++) {
        const idx = MODULES[i].chapters.findIndex(function (c) { return c.id === m[2]; });
        if (idx >= 0) return MODULES[i].code + ', capitolo ' + (idx + 1) + ': ' + MODULES[i].chapters[idx].title;
      }
    }
    if (m[1] === 'node') {
      const n = MAP.nodes.find(function (x) { return x.id === m[2]; });
      if (n) return MAP.title + ': ' + n.label;
    }
    return '';
  }

  function revisionsCountFor(base) {
    return Object.keys(state.clarifications).filter(function (k) {
      return k.indexOf(base + '.p') === 0 && getRevision(k);
    }).length;
  }

  function gotoRevision(key) {
    const m = /^([a-z]+):(.+)\.p(\d+)$/.exec(String(key || ''));
    if (!m) return;
    if (m[1] === 'sec') {
      for (let i = 0; i < MODULES.length; i++) {
        const idx = MODULES[i].chapters.findIndex(function (c) { return c.id === m[2]; });
        if (idx >= 0) {
          state.selectedModuleId = MODULES[i].id;
          state.selectedChapterIdx = idx;
          state.activeNav = 'percorso';
          break;
        }
      }
    } else if (m[1] === 'node') {
      state.selectedNodeId = m[2];
      state.activeNav = 'mappa';
    }
    aiDrawerOpen = false;
    saveLocalState();
    syncNavTabsUI();
    renderActiveView();
    scrollToId(revDomId(key));
  }

  function scrollToId(id) {
    const run = function () {
      const el = document.getElementById(id);
      if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    if (typeof window.requestAnimationFrame === 'function') window.requestAnimationFrame(run);
    else run();
  }

  // =========================================================================
  // 4. CONTESTO DELLA PAGINA PER L'ASSISTENTE
  // =========================================================================
  function diagramPlainText(d) {
    if (!d || !d.title) return '';
    let out = '\n\nSchema visivo «' + d.title + '» (' + (d.badge || d.kind) + '): ';
    if (d.kind === 'flow' && Array.isArray(d.nodes)) {
      out += d.nodes.map(function (n) { return n.step + ' ' + n.title + ' (' + n.action + ')'; }).join(' -> ');
    } else if (d.kind === 'decision' && Array.isArray(d.gates)) {
      out += d.gates.map(function (g) { return g.question + ' SÌ: ' + g.yesTarget; }).join(' | ') + (d.fallback ? ' | Altrimenti: ' + d.fallback.title : '');
    } else if (d.kind === 'compare' && Array.isArray(d.zones)) {
      out += d.zones.map(function (z) { return z.title + ': ' + (z.items || []).join(', '); }).join(' || ');
    } else if (d.kind === 'layers' && Array.isArray(d.layers)) {
      out += d.layers.map(function (l) { return l.tag + ' ' + l.title + ' (' + l.detail + ')'; }).join(' / ');
    }
    if (d.caption) out += '. ' + d.caption;
    return out;
  }

  function chapterPlainText(mod, ch) {
    const base = 'sec:' + ch.id;
    let txt = mod.code + ' · ' + mod.title + '\nCapitolo: ' + ch.title + '\n\n' +
      ch.paragraphs.map(function (p, i) { return currentParagraphText(base, i, p); }).join('\n\n');
    txt += diagramPlainText(ch.diagram);
    (ch.formulas || []).forEach(function (f) { txt += '\n\nFormula «' + f.title + '»: ' + f.expr + '. ' + f.example; });
    if (ch.code && Array.isArray(ch.code.lines)) txt += '\n\nEsempio «' + ch.code.title + '»:\n' + ch.code.lines.join('\n') + (ch.code.note ? '\n' + ch.code.note : '');
    if (ch.example) txt += '\n\nEsempio «' + ch.example.title + '»: ' + stripHtml(ch.example.text);
    if (ch.table) {
      txt += '\n\nTabella «' + (ch.table.title || '') + '» ' + ch.table.headers.join(' | ') + '\n' + ch.table.rows.map(function (r) { return r.join(' | '); }).join('\n');
    }
    if (ch.choice) {
      txt += '\n\nLa scelta: ' + ch.choice.choice + ' Alternativa: ' + ch.choice.alternative + ' Perché: ' + ch.choice.why + ' Il prezzo: ' + ch.choice.tradeoff;
    }
    return txt;
  }


  function getPageContext() {
    const nav = state.activeNav;
    const P = CONFIG.prompts;
    if (nav === 'percorso') {
      const mod = findModule(state.selectedModuleId);
      const idx = chapterIdx(mod);
      if (idx < mod.chapters.length) {
        const ch = mod.chapters[idx];
        const base = 'sec:' + ch.id;
        return {
          pageLabel: 'Percorso',
          contextTitle: mod.code + ' · ' + ch.title,
          text: chapterPlainText(mod, ch),
          clarify: {
            key: base,
            title: mod.code + ', capitolo ' + (idx + 1) + ': ' + ch.title,
            paragraphs: ch.paragraphs.map(function (p, i) { return currentParagraphText(base, i, p); })
          },
          prompts: P.chapter
        };
      }
      return {
        pageLabel: 'Percorso',
        contextTitle: mod.code + ' · Sintesi e caso',
        text: mod.code + ' · ' + mod.title + '\nSintesi: ' + mod.summary +
          '\nCaso: ' + mod.caseStudy.title + '. ' + mod.caseStudy.context + ' ' + mod.caseStudy.steps.map(function (s) { return s.label + ': ' + s.detail; }).join(' ') + ' Esito: ' + mod.caseStudy.outcome +
          '\nPrime mosse: ' + mod.firstMoves.join(' / ') +
          '\nCapitoli: ' + mod.chapters.map(function (c) { return c.title; }).join(' / '),
        clarify: moduleClarify(mod),
        prompts: P.summary
      };
    }
    if (nav === 'dizionario') {
      const q = String(state.dictQuery || '').trim().toLowerCase();
      const terms = DICTIONARY.filter(function (d) { return !q || (d.term + ' ' + d.meaning).toLowerCase().indexOf(q) >= 0; }).slice(0, 12);
      return {
        pageLabel: 'Dizionario',
        contextTitle: 'Dizionario dei termini',
        text: terms.map(function (d) { return d.term + ': ' + d.meaning + ' ' + CONFIG.dictPracticeLabel + ': ' + d.practice; }).join('\n'),
        clarify: null,
        prompts: P.dictionary
      };
    }
    const node = findNode(state.selectedNodeId);
    const nBase = 'node:' + node.id;
    const labels = CONFIG.nodeFieldLabels;
    return {
      pageLabel: 'Mappa',
      contextTitle: 'Mappa · ' + node.label,
      text: MAP.title + ', stazione ' + node.label + ' (' + node.role + ')\n' +
        nodeFields(node).map(function (t, i) { return labels[i] + ': ' + currentParagraphText(nBase, i, esc(t)); }).join('\n') +
        '\n\nAltre stazioni: ' + MAP.nodes.map(function (n) { return n.label + ' = ' + n.role; }).join('; '),
      clarify: {
        key: nBase,
        title: MAP.title + ', ' + node.label,
        paragraphs: nodeFields(node).map(function (t, i) { return labels[i] + ': ' + currentParagraphText(nBase, i, esc(t)); })
      },
      prompts: P.node.map(function (p) { return p.replace('{x}', node.label); })
    };
  }

  // =========================================================================
  // 5. ASSISTENTE AI: invio domande, risposte, riscrittura dei paragrafi
  // =========================================================================
  let aiDrawerOpen = false;
  let aiKeyPanelOpen = false;
  let aiThinking = false;
  let aiDraft = '';

  const AI_HINT = "Se la risposta rivela che nel testo mancava qualcosa, il paragrafo viene riscritto in quel punto.";

  function offlineReply(reason) {
    const why = String(reason || '').trim();
    return {
      reply: hasGasBackend()
        ? "In breve: l'assistente non ha risposto." + (why ? '\n\nMotivo: ' + why : "\n\nControlla la connessione e riprova tra poco.")
        : "In breve: questa è l'anteprima senza collegamento a Google.\n\nRisposte dell'AI e riscrittura dei paragrafi funzionano aprendo l'academy dalla Solo-CTO Suite.",
      coachNote: '',
      followUps: []
    };
  }

  function receiveAnswer(contextTitle, res, source) {
    aiThinking = false;
    const clar = res && res.clarification;
    let revised = null;
    if (clar && clar.key && clar.text) {
      const where = titleForKey(clar.key) || String(clar.contextTitle || '');
      state.clarifications[clar.key] = {
        contextTitle: where,
        questions: Array.isArray(clar.questions) ? clar.questions.map(String) : [],
        unclearPoint: String(clar.unclearPoint || ''),
        text: String(clar.text),
        updatedAt: String(clar.updatedAt || new Date().toISOString())
      };
      const pm = /\.p(\d+)$/.exec(clar.key);
      revised = { key: clar.key, title: where, paragraph: pm ? Number(pm[1]) : 0, unclearPoint: String(clar.unclearPoint || '') };
      showToast('✎ Paragrafo riscritto nel testo del corso');
    }
    state.chat.push({
      role: 'model',
      source: source,
      contextTitle: contextTitle,
      text: String((res && res.reply) || ''),
      note: String((res && res.coachNote) || ''),
      followUps: Array.isArray(res && res.followUps) ? res.followUps.slice(0, 2).map(String) : [],
      revised: revised
    });
    saveLocalState();
    renderActiveView();
  }

  function sendQuestion(rawText) {
    if (aiThinking) return;
    const msg = String(rawText || '').trim();
    if (!msg) {
      showToast("Scrivi una domanda per l'assistente.");
      return;
    }
    const ctx = getPageContext();
    const history = state.chat.slice(-8).map(function (m) { return { role: m.role, text: m.text }; });
    aiDraft = '';
    aiThinking = true;
    state.chat.push({ role: 'user', text: msg, contextTitle: ctx.contextTitle });
    saveLocalState();
    renderActiveView();

    const payload = {
      mode: 'capire',
      pageLabel: ctx.pageLabel,
      contextTitle: ctx.contextTitle,
      context: ctx.text,
      message: msg,
      history: history
    };
    if (ctx.clarify) {
      payload.clarifyKey = ctx.clarify.key;
      payload.clarifyTitle = ctx.clarify.title;
      payload.clarifyParagraphs = ctx.clarify.paragraphs;
      if (ctx.clarify.paragraphKeys) payload.clarifyParagraphKeys = ctx.clarify.paragraphKeys;
    }

    if (!hasGasBackend()) {
      receiveAnswer(ctx.contextTitle, offlineReply(), 'Anteprima');
      return;
    }
    callGas(CONFIG.coachFn, payload)
      .then(function (res) {
        state.aiCoachAvailable = true;
        receiveAnswer(ctx.contextTitle, res, 'Gemini · ' + (res.modelUsed || 'Google'));
      })
      .catch(function (err) {
        if (err && String(err.message || '').indexOf('GEMINI_API_KEY') >= 0) {
          state.aiCoachAvailable = false;
          aiKeyPanelOpen = true;
          aiDrawerOpen = true;
        }
        receiveAnswer(ctx.contextTitle, offlineReply(err && err.message), 'Assistente non disponibile');
      });
  }

  function saveGeminiKey() {
    const inp = document.getElementById('inp-gemini-key');
    const val = String((inp && inp.value) || '').trim();
    if (!val) {
      showToast('Incolla una chiave Gemini valida prima di salvare.');
      return;
    }
    callGas(CONFIG.coachFn, { action: 'set_gemini_key', apiKey: val })
      .then(function (res) {
        state.aiCoachAvailable = Boolean(res && res.aiCoachAvailable);
        aiKeyPanelOpen = false;
        saveLocalState();
        renderActiveView();
        showToast('Chiave salvata sul server. Assistente attivo.');
      })
      .catch(function (err) {
        showToast('Chiave non salvata: ' + String((err && err.message) || 'server non raggiungibile'));
      });
  }

  function renderKeyBox() {
    if (!aiKeyPanelOpen) return '';
    if (!hasGasBackend()) {
      return '<div class="ta-card-subtle ta-xs">Nell\'anteprima non c\'è collegamento a Google: l\'assistente si attiva aprendo l\'academy dalla Solo-CTO Suite.</div>';
    }
    return (
      '<div class="ta-card-subtle ta-stack-sm">' +
        '<strong style="font-size:0.84rem">Chiave Gemini</strong>' +
        '<div class="ta-xs">Viene salvata nelle proprietà riservate dell\'app sul server Google, mai nel telefono né su GitHub.</div>' +
        '<div class="ta-row">' +
          '<input id="inp-gemini-key" type="password" class="ta-input" style="max-width:300px" placeholder="Incolla la chiave Gemini" autocomplete="off" />' +
          '<button type="button" data-ai-save-key="1" class="ta-btn ta-btn-sm ta-btn-primary">Salva</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderMessage(msg) {
    if (msg.role === 'user') {
      return (
        '<div class="ta-ai-msg-user">' +
          '<div class="ta-xs" style="font-weight:700;color:var(--primary)">La tua domanda' + (msg.contextTitle ? ' · ' + esc(msg.contextTitle) : '') + '</div>' +
          '<div style="font-size:0.9rem;margin-top:0.2rem;white-space:pre-line">' + esc(msg.text) + '</div>' +
        '</div>'
      );
    }
    const rev = msg.revised && getRevision(msg.revised.key) ? msg.revised : null;
    return (
      '<div class="ta-ai-msg-model">' +
        '<div class="ta-xs" style="font-weight:600">' + esc(msg.source || 'Assistente') + '</div>' +
        '<div style="font-size:0.9rem;line-height:1.65;margin-top:0.35rem;white-space:pre-line">' + esc(msg.text) + '</div>' +
        (msg.note ? '<div class="ta-xs" style="margin-top:0.5rem;border-top:1px solid var(--border);padding-top:0.4rem"><strong>Da ricordare:</strong> ' + esc(msg.note) + '</div>' : '') +
        (rev
          ? '<div class="ta-clarify-note">✎ Ho riscritto il paragrafo ' + (rev.paragraph || '') + ' di «' + esc(rev.title) + '»' +
              (rev.unclearPoint ? ': ' + esc(rev.unclearPoint) : '.') +
              ' <button type="button" data-goto-clarify="' + esc(rev.key) + '" class="ta-btn ta-btn-sm">Vai al paragrafo</button></div>'
          : '') +
        ((msg.followUps && msg.followUps.length)
          ? '<div class="ta-row" style="margin-top:0.5rem">' + msg.followUps.map(function (f) {
              return '<button type="button" data-ai-quick="' + esc(f) + '" class="ta-ai-chip">' + esc(f) + '</button>';
            }).join('') + '</div>'
          : '') +
      '</div>'
    );
  }

  function renderInlineAi() {
    const ctx = getPageContext();
    const last = state.chat.slice(-2);
    const lastHtml = (last.length && last[last.length - 1].contextTitle === ctx.contextTitle) || aiThinking
      ? '<div class="ta-stack-sm">' + last.map(renderMessage).join('') + (aiThinking ? '<div class="ta-ai-thinking">Sto leggendo la pagina e preparo la risposta…</div>' : '') + '</div>'
      : '';
    return (
      '<section class="ta-ai-inline-card no-print" aria-label="Domande all\'assistente">' +
        '<div class="ta-row-between">' +
          '<h3 class="ta-h3" style="margin:0">Qualcosa non è chiaro?</h3>' +
          '<span class="ta-ai-context-pill">' + esc(ctx.contextTitle) + '</span>' +
        '</div>' +
        (ctx.clarify ? '<p class="ta-xs" style="margin:0">' + esc(AI_HINT) + '</p>' : '') +
        '<div class="ta-row">' + ctx.prompts.map(function (p) {
          return '<button type="button" data-ai-quick="' + esc(p) + '" class="ta-ai-chip">' + esc(p) + '</button>';
        }).join('') + '</div>' +
        lastHtml +
        '<textarea id="inp-inline-ai-msg" class="ta-textarea" style="min-height:70px" placeholder="Scrivi la domanda con parole tue">' + esc(aiDraft) + '</textarea>' +
        '<div class="ta-row-between">' +
          '<button type="button" data-ai-open-drawer="1" class="ta-btn ta-btn-sm">Apri la conversazione' + (state.chat.length ? ' (' + state.chat.length + ')' : '') + '</button>' +
          '<button type="button" id="btn-send-inline-ai" class="ta-btn ta-btn-primary"' + (aiThinking ? ' disabled' : '') + '>' + (aiThinking ? 'Attendi…' : 'Chiedi') + '</button>' +
        '</div>' +
      '</section>'
    );
  }

  function openAiDrawer() {
    aiDrawerOpen = true;
    syncAiDrawerUI();
    const inp = document.getElementById('inp-drawer-ai-msg');
    if (inp && inp.focus) inp.focus();
  }

  function closeAiDrawer() {
    aiDrawerOpen = false;
    syncAiDrawerUI();
  }

  function syncAiDrawerUI() {
    const drawer = document.getElementById('ai-drawer');
    const backdrop = document.getElementById('ai-drawer-backdrop');
    const fab = document.getElementById('ai-fab-btn');
    const body = document.getElementById('ai-drawer-body');
    const ctx = getPageContext();
    if (!drawer || !body) return;
    // Con il pannello aperto si nasconde il pulsante ⚡ della Suite, che sul telefono coprirebbe «Chiedi».
    if (document.body && document.body.classList) document.body.classList.toggle('ta-drawer-open', aiDrawerOpen);

    if (!aiDrawerOpen) {
      drawer.classList.add('ta-hidden');
      if (backdrop) backdrop.classList.add('ta-hidden');
      if (fab) fab.classList.remove('ta-hidden');
      return;
    }
    drawer.classList.remove('ta-hidden');
    if (backdrop) backdrop.classList.remove('ta-hidden');
    if (fab) fab.classList.add('ta-hidden');

    const showKeyBtn = hasGasBackend() && !state.aiCoachAvailable;
    body.innerHTML = (
      '<div class="ta-ai-drawer-header">' +
        '<div class="ta-row-between">' +
          '<strong style="font-size:0.95rem">Assistente</strong>' +
          '<div class="ta-row">' +
            (showKeyBtn ? '<button type="button" data-ai-toggle-key="1" class="ta-btn ta-btn-sm">Chiave</button>' : '') +
            (state.chat.length ? '<button type="button" data-ai-clear-chat="1" class="ta-btn ta-btn-sm">Pulisci</button>' : '') +
            '<button type="button" data-ai-close="1" class="ta-btn ta-btn-sm">Chiudi</button>' +
          '</div>' +
        '</div>' +
        '<div class="ta-ai-context-pill">Su: ' + esc(ctx.contextTitle) + '</div>' +
        (ctx.clarify ? '<div class="ta-xs">' + esc(AI_HINT) + '</div>' : '') +
      '</div>' +
      '<div id="ai-drawer-scroll" class="ta-ai-drawer-messages">' +
        renderKeyBox() +
        (state.chat.length
          ? state.chat.map(renderMessage).join('')
          : '<div class="ta-stack-sm">' + ctx.prompts.map(function (p) {
              return '<button type="button" data-ai-quick="' + esc(p) + '" class="ta-ai-chip">' + esc(p) + '</button>';
            }).join('') + '</div>') +
        (aiThinking ? '<div class="ta-ai-thinking">Sto leggendo la pagina e preparo la risposta…</div>' : '') +
      '</div>' +
      '<div class="ta-ai-drawer-footer">' +
        '<textarea id="inp-drawer-ai-msg" class="ta-textarea" style="min-height:64px" placeholder="Scrivi la domanda con parole tue">' + esc(aiDraft) + '</textarea>' +
        '<div class="ta-row-between">' +
          '<span class="ta-xs ta-kbd-hint">Ctrl+Invio per inviare</span>' +
          '<button type="button" id="btn-send-drawer-ai" class="ta-btn ta-btn-primary"' + (aiThinking ? ' disabled' : '') + '>' + (aiThinking ? 'Attendi…' : 'Chiedi') + '</button>' +
        '</div>' +
      '</div>'
    );
    bindTextarea('inp-drawer-ai-msg', 'btn-send-drawer-ai');
    const scroller = document.getElementById('ai-drawer-scroll');
    if (scroller) scroller.scrollTop = scroller.scrollHeight;
  }

  function bindTextarea(inputId, buttonId) {
    const inp = document.getElementById(inputId);
    const btn = document.getElementById(buttonId);
    if (inp && inp.addEventListener) {
      inp.addEventListener('input', function () { aiDraft = inp.value; });
      inp.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) {
          ev.preventDefault();
          sendQuestion(inp.value);
        }
      });
    }
    if (btn && btn.addEventListener) {
      btn.addEventListener('click', function () { sendQuestion(inp ? inp.value : aiDraft); });
    }
  }

  // =========================================================================
  // 6. VISTE
  // =========================================================================
  function renderTable(t) {
    if (!t) return '';
    return (
      '<div class="ta-stack-sm">' +
        (t.title ? '<div class="ta-callout-title" style="margin:0">' + esc(t.title) + '</div>' : '') +
        '<div class="ta-table-wrap"><table class="ta-table"><thead><tr>' +
          t.headers.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') +
        '</tr></thead><tbody>' +
          t.rows.map(function (r) {
            return '<tr>' + r.map(function (c, ci) { return '<td data-label="' + esc(t.headers[ci] || '') + '">' + esc(c) + '</td>'; }).join('') + '</tr>';
          }).join('') +
        '</tbody></table></div>' +
      '</div>'
    );
  }

  function renderFormulas(list) {
    return (list || []).map(function (f) {
      return (
        '<div class="ac-formula">' +
          '<div class="ta-callout-title" style="margin:0">🧮 ' + esc(f.title) + '</div>' +
          '<div class="ac-formula-expr">' + esc(f.expr) + '</div>' +
          '<div class="prose-study ac-small">' + esc(f.example) + '</div>' +
        '</div>'
      );
    }).join('');
  }

  function renderCode(c) {
    if (!c || !Array.isArray(c.lines)) return '';
    return (
      '<div class="ac-code">' +
        '<div class="ta-callout-title" style="margin:0">🧾 ' + esc(c.title) + '</div>' +
        '<pre class="ac-code-pre">' + c.lines.map(esc).join('\n') + '</pre>' +
        (c.note ? '<div class="prose-study ac-small">' + esc(c.note) + '</div>' : '') +
      '</div>'
    );
  }

  function renderExample(ex) {
    if (!ex) return '';
    return '<div class="ta-callout"><div class="ta-callout-title">💬 ' + esc(ex.title) + '</div><div class="prose-study ac-small">' + ex.text + '</div></div>';
  }

  function renderChoice(d) {
    if (!d) return '';
    return (
      '<div class="ta-callout">' +
        '<div class="ta-callout-title">La scelta e il suo prezzo</div>' +
        '<div class="ta-decision">' +
          '<div><span class="ta-xs">Scelta</span><div>' + esc(d.choice) + '</div></div>' +
          '<div><span class="ta-xs">Alternativa scartata</span><div>' + esc(d.alternative) + '</div></div>' +
          '<div><span class="ta-xs">Perché</span><div>' + esc(d.why) + '</div></div>' +
          '<div><span class="ta-xs">Il prezzo</span><div>' + esc(d.tradeoff) + '</div></div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderNodeButton(id) {
    const sel = findNode(state.selectedNodeId);
    const n = findNode(id);
    const cls = n.id === sel.id ? ' is-active' : (sel.linkedTo.indexOf(n.id) >= 0 ? ' is-linked' : ' is-dimmed');
    return (
      '<button type="button" data-node="' + esc(n.id) + '" class="ta-arch-node' + cls + '">' +
        '<strong style="font-size:0.92rem">' + esc(n.label) + '</strong>' +
        '<span class="ta-xs">' + esc(n.role) + '</span>' +
      '</button>'
    );
  }

  function renderFlow(flow) {
    const parts = [];
    flow.steps.forEach(function (s, i) {
      if (i > 0) parts.push('<div class="ta-pipe-arrow" aria-hidden="true">→</div>');
      parts.push('<div class="ta-pipe-step"><strong style="font-size:0.86rem">' + (i + 1) + '. ' + esc(s.label) + '</strong><span class="ta-xs">' + esc(s.detail) + '</span></div>');
    });
    return (
      '<div class="ta-stack-sm">' +
        '<div class="ta-row-between"><h4 class="ta-h4" style="margin:0">' + esc(flow.title) + '</h4><span class="ta-xs">' + esc(flow.note) + '</span></div>' +
        '<div class="ta-pipeline' + (flow.steps.length > 4 ? ' is-long' : '') + '" style="--ta-pipe-arrows:' + Math.max(1, flow.steps.length - 1) + '">' + parts.join('') + '</div>' +
      '</div>'
    );
  }

  function renderMappa() {
    const node = findNode(state.selectedNodeId);
    const base = 'node:' + node.id;
    const labels = CONFIG.nodeFieldLabels;
    const fields = nodeFields(node);
    const done = completedCount();
    const linkedMod = node.module ? findModule(node.module) : null;
    const totalMin = MODULES.reduce(function (a, m) { return a + (m.minutes || 0); }, 0);

    const modulesHtml = MODULES.map(function (m) {
      return (
        '<button type="button" data-goto-module="' + esc(m.id) + '" class="ta-unit-item">' +
          '<div class="ta-row-between"><span class="ta-xs" style="font-weight:700">' + esc(m.code) + ' · ' + m.chapters.length + ' capitoli · ' + m.minutes + ' min</span>' +
          (state.completedModules[m.id] ? '<span class="ta-badge ta-badge-success">Completato</span>' : '') + '</div>' +
          '<div style="font-weight:700;margin-top:0.2rem">' + esc(m.title) + '</div>' +
          '<div class="ta-xs" style="margin-top:0.2rem">' + esc(m.question) + '</div>' +
        '</button>'
      );
    }).join('');

    const tiersHtml = MAP.tiers.map(function (tier, ti) {
      const grid = tier.nodes.length >= 3 ? 'ta-arch-grid-3' : (tier.nodes.length === 2 ? 'ta-arch-grid-2' : '');
      return (
        (ti > 0 && tier.pill ? '<div class="ta-arch-pill' + (ti === 1 ? ' is-lit' : '') + '">' + esc(tier.pill) + '</div>' : '') +
        '<div><div class="ta-arch-tier-label">' + esc(tier.label) + '</div>' +
          (grid ? '<div class="' + grid + '">' : '') + tier.nodes.map(renderNodeButton).join('') + (grid ? '</div>' : '') +
        '</div>'
      );
    }).join('');

    return (
      '<div class="ta-stack animate-view">' +
        '<section class="ta-card ta-stack-sm">' +
          '<span class="ta-badge ta-badge-primary" style="align-self:flex-start">' + esc(COURSE.badge) + '</span>' +
          '<h2 class="ta-h2">' + esc(COURSE.title) + '</h2>' +
          '<p class="ta-muted" style="margin:0">' + esc(COURSE.audience) + '</p>' +
          '<div class="ta-grid-3 ta-stats">' +
            '<div class="ta-stat"><div class="ta-stat-label">Percorso</div><div class="ta-stat-value">' + MODULES.length + ' moduli</div><div class="ta-xs">' + totalChapters() + ' capitoli, circa ' + Math.round(totalMin / 60) + ' ore</div></div>' +
            '<div class="ta-stat"><div class="ta-stat-label">Avanzamento</div><div class="ta-stat-value">' + done + ' di ' + MODULES.length + '</div><div class="ta-xs">moduli completati</div></div>' +
            '<div class="ta-stat"><div class="ta-stat-label">Dizionario</div><div class="ta-stat-value">' + DICTIONARY.length + ' termini</div><div class="ta-xs">dell\'ecosistema Google AI</div></div>' +
          '</div>' +
          '<ol class="prose-study" style="margin:0;padding-left:1.2rem">' + COURSE.howTo.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ol>' +
        '</section>' +

        '<section class="ta-card ta-stack-sm">' +
          '<h3 class="ta-h3">' + esc(MAP.title) + '</h3>' +
          '<p class="ta-muted" style="margin:0">' + esc(MAP.intro) + '</p>' +
          '<div class="ta-arch-board">' + tiersHtml + '</div>' +
          '<div id="node-detail" class="ta-card-subtle ta-stack-sm">' +
            '<div class="ta-row-between"><strong>' + esc(node.label) + '</strong><span class="ta-badge">' + esc(node.role) + '</span></div>' +
            fields.map(function (f, i) {
              return '<div class="ta-field"><div class="ta-field-label">' + esc(labels[i]) + '</div><div class="prose-study">' + renderRevisable(base, i, esc(f)) + '</div></div>';
            }).join('') +
            (linkedMod ? '<button type="button" data-goto-module="' + esc(linkedMod.id) + '" class="ta-btn ta-btn-sm" style="align-self:flex-start">Approfondisci: ' + esc(linkedMod.code) + ' →</button>' : '') +
          '</div>' +
        '</section>' +

        '<section class="ta-card ta-stack">' +
          '<h3 class="ta-h3" style="margin:0">' + esc(MAP.flowsTitle) + '</h3>' +
          MAP.flows.map(renderFlow).join('') +
        '</section>' +

        '<section class="ta-card ta-stack-sm">' +
          '<h3 class="ta-h3">Il percorso</h3>' +
          '<div class="ta-grid-3">' + modulesHtml + '</div>' +
        '</section>' +

        renderInlineAi() +
      '</div>'
    );
  }

  function diagramIconSvg(name) {
    const paths = {
      doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
      lab: '<path d="M9 3h6M10 3v6.2L5.2 18A2 2 0 0 0 7 21h10a2 2 0 0 0 1.8-3L14 9.2V3"/><path d="M8 15h8"/>',
      bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 3v5M9 3h6M9 14h.01M15 14h.01M9 17h6"/>',
      cloud: '<path d="M17.5 19H7a5 5 0 0 1-.5-9.97A7 7 0 0 1 20 11.5a3.8 3.8 0 0 1-2.5 7.5z"/>',
      office: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M10 21v-5h4v5"/>',
      gpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
      db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>',
      shield: '<path d="M12 2l8 4v6c0 5.25-3.4 9.74-8 11-4.6-1.26-8-5.75-8-11V6l8-4z"/><path d="M9 12l2 2 4-4"/>',
      alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
      brain: '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/>',
      bolt: '<path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/>',
      phone: '<path d="M4 12a8 8 0 0 1 16 0"/><rect x="2" y="12" width="4" height="7" rx="1.5"/><rect x="18" y="12" width="4" height="7" rx="1.5"/>',
      code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6M14 4l-4 16"/>',
      lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
      check: '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>'
    };
    const p = paths[name] || paths.check;
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }

  function renderDiagram(d) {
    if (!d || !d.kind || !d.title) return '';
    const toneCls = function (t) { return 'ac-tone-' + (t || 'blue'); };
    const arrSvg =
      '<div class="ac-flow-conn" aria-hidden="true">' +
        '<svg class="ac-arr-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>' +
        '<svg class="ac-arr-v" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v15M6 13l6 6 6-6"/></svg>' +
      '</div>';

    let body = '';
    if (d.kind === 'flow' && Array.isArray(d.nodes)) {
      const parts = [];
      d.nodes.forEach(function (n, ni) {
        if (ni > 0) parts.push(arrSvg);
        parts.push(
          '<div class="ac-flow-node ' + toneCls(n.tone) + '">' +
            '<div class="ac-flow-top">' +
              '<span class="ac-diag-ico">' + diagramIconSvg(n.icon || 'check') + '</span>' +
              '<div style="min-width:0"><div class="ac-flow-step">' + esc(n.step) + '</div><div class="ac-flow-title">' + esc(n.title) + '</div></div>' +
            '</div>' +
            (n.input ? '<div class="ac-flow-io"><strong>IN:</strong> ' + esc(n.input) + '</div>' : '') +
            '<div class="ac-flow-act">' + esc(n.action) + '</div>' +
            (n.output ? '<div class="ac-flow-io"><strong>OUT:</strong> ' + esc(n.output) + '</div>' : '') +
          '</div>'
        );
      });
      body = '<div class="ac-flow-track">' + parts.join('') + '</div>';
    } else if (d.kind === 'decision' && Array.isArray(d.gates)) {
      const yesSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
      const noSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v15M6 13l6 6 6-6"/></svg>';
      body =
        '<div class="ac-dec-tree">' +
          d.gates.map(function (g) {
            return (
              '<div class="ac-dec-step">' +
                '<div class="ac-dec-row">' +
                  '<div class="ac-dec-q"><span class="ac-dec-diamond" aria-hidden="true"><span>?</span></span><div class="ac-dec-qtext">' + esc(g.question) + '</div></div>' +
                  '<div class="ac-dec-branch-yes"><span>SÌ</span>' + yesSvg + '</div>' +
                  '<div class="ac-dec-yes ac-tone-green"><div class="ac-dec-yes-title">✓ ' + esc(g.yesTarget) + '</div><div class="ac-dec-yes-sub">' + esc(g.yesDetail) + '</div></div>' +
                '</div>' +
                '<div class="ac-dec-no">' + noSvg + '<span>' + esc(g.noLabel || 'NO, prosegui al controllo successivo') + '</span></div>' +
              '</div>'
            );
          }).join('') +
          (d.fallback
            ? '<div class="ac-dec-fallback ac-tone-blue"><span class="ac-diag-ico">' + diagramIconSvg('cloud') + '</span><div style="min-width:0"><div class="ac-dec-yes-title">' + esc(d.fallback.title) + '</div><div class="ac-dec-yes-sub">' + esc(d.fallback.detail) + '</div></div></div>'
            : '') +
        '</div>';
    } else if (d.kind === 'compare' && Array.isArray(d.zones)) {
      const renderZone = function (z) {
        return (
          '<div class="ac-comp-zone ' + toneCls(z.tone) + '">' +
            '<div class="ac-comp-head">' +
              '<span class="ac-diag-ico">' + diagramIconSvg(z.icon || 'shield') + '</span>' +
              '<div style="min-width:0"><div class="ac-comp-badge">' + esc(z.badge) + '</div><div class="ac-comp-title">' + esc(z.title) + '</div></div>' +
            '</div>' +
            '<ul class="ac-comp-list">' + (z.items || []).map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') + '</ul>' +
            (z.rule ? '<div class="ac-comp-rule">▸ ' + esc(z.rule) + '</div>' : '') +
          '</div>'
        );
      };
      if (d.bridge && d.zones.length === 2) {
        const bridgeSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16M16 5l4 4-4 4M20 15H4M8 11l-4 4 4 4"/></svg>';
        body =
          '<div class="ac-comp-grid has-bridge">' +
            renderZone(d.zones[0]) +
            '<div class="ac-comp-bridge">' + bridgeSvg + '<div><div class="ac-comp-bridge-lbl">' + esc(d.bridge.label) + '</div><div class="ac-comp-bridge-sub">' + esc(d.bridge.detail) + '</div></div></div>' +
            renderZone(d.zones[1]) +
          '</div>';
      } else {
        body = '<div class="ac-comp-grid is-' + Math.min(4, Math.max(2, d.zones.length)) + '">' + d.zones.map(renderZone).join('') + '</div>';
      }
    } else if (d.kind === 'layers' && Array.isArray(d.layers)) {
      body =
        '<div class="ac-layers">' +
          d.layers.map(function (l) {
            return (
              '<div class="ac-layer ' + toneCls(l.tone) + '">' +
                '<div class="ac-layer-main">' +
                  '<span class="ac-diag-ico">' + diagramIconSvg(l.icon || 'check') + '</span>' +
                  '<div style="min-width:0"><div class="ac-layer-tag">' + esc(l.tag) + '</div><div class="ac-layer-title">' + esc(l.title) + '</div><div class="ac-layer-det">' + esc(l.detail) + '</div></div>' +
                '</div>' +
                (l.meta ? '<span class="ac-layer-meta">' + esc(l.meta) + '</span>' : '') +
              '</div>'
            );
          }).join('') +
        '</div>';
    }

    return (
      '<section class="ac-diag" aria-label="' + esc(d.title) + '">' +
        '<div class="ac-diag-head"><span class="ac-diag-badge">📐 ' + esc(d.badge || 'Schema visivo') + '</span></div>' +
        '<h4 class="ac-diag-title">' + esc(d.title) + '</h4>' +
        body +
        (d.caption ? '<div class="ac-diag-cap">💡 ' + esc(d.caption) + '</div>' : '') +
      '</section>'
    );
  }

  function renderChapter(mod, ch, idx) {
    const base = 'sec:' + ch.id;
    const nRev = revisionsCountFor(base);
    return (
      '<article class="ta-card ta-stack-sm">' +
        '<div class="ta-row-between">' +
          '<span class="ta-xs" style="font-weight:700">' + esc(mod.code) + ' · Capitolo ' + (idx + 1) + ' di ' + mod.chapters.length + '</span>' +
          (nRev ? '<span class="ta-badge ta-badge-primary">' + nRev + (nRev === 1 ? ' paragrafo riscritto' : ' paragrafi riscritti') + '</span>' : '') +
        '</div>' +
        '<h3 class="ta-h3">' + esc(ch.title) + '</h3>' +
        '<div class="prose-study">' + ch.paragraphs.map(function (p, i) { return renderRevisable(base, i, p); }).join('') + '</div>' +
        renderDiagram(ch.diagram) +
        renderFormulas(ch.formulas) +
        renderCode(ch.code) +
        renderExample(ch.example) +
        renderTable(ch.table) +
        renderChoice(ch.choice) +
      '</article>'
    );
  }

  function renderSummary(mod) {
    const c = mod.caseStudy;
    const done = Boolean(state.completedModules[mod.id]);
    return (
      '<article class="ta-card ta-stack">' +
        '<div class="ta-stack-sm">' +
          '<span class="ta-xs" style="font-weight:700">' + esc(mod.code) + ' · Sintesi e caso</span>' +
          '<h3 class="ta-h3">In sintesi</h3>' +
          '<p class="prose-study" style="margin:0">' + esc(mod.summary) + '</p>' +
        '</div>' +
        '<div class="ta-stack-sm">' +
          '<h3 class="ta-h3" style="margin:0">📊 Caso: ' + esc(c.title) + '</h3>' +
          '<p class="prose-study" style="margin:0">' + esc(c.context) + '</p>' +
          '<div class="ac-steps">' + c.steps.map(function (s) {
            return '<div class="ac-step"><div style="font-weight:700;margin-bottom:0.25rem">' + esc(s.label) + '</div><div class="prose-study ac-small">' + esc(s.detail) + '</div></div>';
          }).join('') + '</div>' +
          '<div class="ta-callout"><div class="ta-callout-title">Esito</div><div class="prose-study ac-small">' + esc(c.outcome) + '</div></div>' +
        '</div>' +
        '<div class="ta-stack-sm">' +
          '<h3 class="ta-h3" style="margin:0">🛠 ' + esc(CONFIG.firstMovesTitle) + '</h3>' +
          '<ol class="ac-moves prose-study">' + mod.firstMoves.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ol>' +
        '</div>' +
        '<div class="ta-row-between">' +
          '<span class="ta-xs">' + (done ? 'Modulo completato.' : 'Quando ti senti pronto, segna il modulo come completato.') + '</span>' +
          '<button type="button" data-toggle-done="' + esc(mod.id) + '" class="ta-btn' + (done ? '' : ' ta-btn-primary') + '">' + (done ? 'Segna da rivedere' : 'Segna come completato') + '</button>' +
        '</div>' +
      '</article>'
    );
  }

  function renderPercorso() {
    const mod = findModule(state.selectedModuleId);
    const idx = chapterIdx(mod);
    const isSummary = idx >= mod.chapters.length;
    const modPills = MODULES.map(function (m) {
      return '<button type="button" data-select-module="' + esc(m.id) + '" class="ta-btn ta-btn-sm' + (m.id === mod.id ? ' ta-btn-active' : '') + '" title="' + esc(m.title) + '">' +
        m.number + (state.completedModules[m.id] ? ' ✓' : '') + '</button>';
    }).join('');
    const chapPills = mod.chapters.map(function (c, i) {
      return '<button type="button" data-chap-idx="' + i + '" class="ta-btn ta-btn-sm' + (i === idx ? ' ta-btn-active' : '') + '" aria-label="Capitolo ' + (i + 1) + ': ' + esc(c.title) + '">' +
        '<span class="ta-chap-long">' + (i + 1) + '. ' + esc(c.title) + '</span><span class="ta-chap-short">Cap. ' + (i + 1) + '</span></button>';
    }).concat(['<button type="button" data-chap-idx="' + mod.chapters.length + '" class="ta-btn ta-btn-sm' + (isSummary ? ' ta-btn-active' : '') + '">' +
      '<span class="ta-chap-long">Sintesi e caso</span><span class="ta-chap-short">Sintesi</span></button>']).join('');
    const prevIdx = idx > 0 ? idx - 1 : -1;
    const nextIdx = idx < mod.chapters.length ? idx + 1 : -1;
    const nextMod = MODULES[MODULES.indexOf(mod) + 1];

    return (
      '<div class="ta-stack ta-reading animate-view">' +
        '<section class="ta-card ta-stack-sm">' +
          '<div class="ta-mod-row"><span class="ta-xs ta-mod-label">Moduli</span><div class="ta-mod-pills">' + modPills + '</div></div>' +
          '<h2 class="ta-h2" style="margin-top:0.35rem">' + esc(mod.code) + ' · ' + esc(mod.title) + '</h2>' +
          '<p class="ta-muted" style="margin:0"><em>' + esc(mod.question) + '</em></p>' +
          '<div class="ta-chap-pills">' + chapPills + '</div>' +
        '</section>' +
        (isSummary ? renderSummary(mod) : renderChapter(mod, mod.chapters[idx], idx)) +
        '<div class="ta-row-between no-print">' +
          (prevIdx >= 0 ? '<button type="button" data-chap-idx="' + prevIdx + '" class="ta-btn">← Indietro</button>' : '<span></span>') +
          (nextIdx >= 0
            ? '<button type="button" data-chap-idx="' + nextIdx + '" class="ta-btn ta-btn-primary">' + (nextIdx === mod.chapters.length ? 'Sintesi e caso →' : 'Capitolo successivo →') + '</button>'
            : (nextMod ? '<button type="button" data-select-module="' + esc(nextMod.id) + '" class="ta-btn ta-btn-primary">' + esc(nextMod.code) + ' →</button>' : '<span></span>')) +
        '</div>' +
        renderInlineAi() +
      '</div>'
    );
  }

  function renderDictList() {
    const q = String(state.dictQuery || '').trim().toLowerCase();
    const list = DICTIONARY.filter(function (d) { return !q || (d.term + ' ' + d.meaning + ' ' + d.practice).toLowerCase().indexOf(q) >= 0; });
    if (!list.length) return '<div class="ta-xs">Nessun termine trovato. Chiedi all\'assistente qui sotto.</div>';
    return list.map(function (d) {
      return (
        '<div class="ta-card-subtle ta-stack-sm" style="gap:0.3rem">' +
          '<strong>' + esc(d.term) + '</strong>' +
          '<div style="font-size:0.9rem">' + esc(d.meaning) + '</div>' +
          '<div class="ta-xs"><strong>' + esc(CONFIG.dictPracticeLabel) + ':</strong> ' + esc(d.practice) + '</div>' +
        '</div>'
      );
    }).join('');
  }

  function renderDizionario() {
    return (
      '<div class="ta-stack animate-view">' +
        '<section class="ta-card ta-stack-sm">' +
          '<h2 class="ta-h2">Dizionario</h2>' +
          '<p class="ta-muted" style="margin:0">' + DICTIONARY.length + ' ' + esc(CONFIG.dictIntro) + '</p>' +
          '<input id="inp-dict-search" class="ta-input" type="search" placeholder="Cerca un termine" value="' + esc(state.dictQuery) + '" />' +
          '<div id="dict-list" class="ta-grid-3">' + renderDictList() + '</div>' +
        '</section>' +
        renderInlineAi() +
      '</div>'
    );
  }

  // =========================================================================
  // 7. NAVIGAZIONE ED EVENTI
  // =========================================================================
  function syncNavTabsUI() {
    const tabs = document.querySelectorAll('.nav-tab');
    for (let i = 0; i < tabs.length; i++) {
      const isActive = tabs[i].getAttribute('data-nav') === state.activeNav;
      tabs[i].className = 'nav-tab' + (isActive ? ' is-active' : '');
    }
  }

  function setActiveNav(nav) {
    if (NAV_IDS.indexOf(nav) < 0) return;
    state.activeNav = nav;
    saveLocalState();
    syncNavTabsUI();
    renderActiveView();
    if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
  }

  function renderActiveView() {
    const root = document.getElementById('app-root');
    if (!root) return;
    if (state.activeNav === 'percorso') root.innerHTML = renderPercorso();
    else if (state.activeNav === 'dizionario') root.innerHTML = renderDizionario();
    else root.innerHTML = renderMappa();
    bindViewInputs();
    syncAiDrawerUI();
    updateGlobalProgressUI();
  }

  function bindViewInputs() {
    bindTextarea('inp-inline-ai-msg', 'btn-send-inline-ai');
    const dictSearch = document.getElementById('inp-dict-search');
    if (dictSearch && dictSearch.addEventListener) {
      dictSearch.addEventListener('input', function () {
        state.dictQuery = dictSearch.value;
        const list = document.getElementById('dict-list');
        if (list) list.innerHTML = renderDictList();
      });
    }
  }

  // Un solo gestore dei clic per contenuto e pannello AI: legge gli attributi data-* dell'elemento toccato.
  function handleClick(ev) {
    const t = ev && ev.target && typeof ev.target.closest === 'function' ? ev.target.closest('button') : null;
    if (!t || typeof t.getAttribute !== 'function') return;
    const attr = function (n) { return t.getAttribute(n); };

    if (attr('data-node')) {
      state.selectedNodeId = attr('data-node');
      saveLocalState();
      renderActiveView();
      const d = document.getElementById('node-detail');
      if (d && typeof d.scrollIntoView === 'function' && window.innerWidth < 760) d.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (attr('data-goto-module')) {
      state.selectedModuleId = attr('data-goto-module');
      state.selectedChapterIdx = 0;
      setActiveNav('percorso');
      return;
    }
    if (attr('data-select-module')) {
      state.selectedModuleId = attr('data-select-module');
      state.selectedChapterIdx = 0;
      saveLocalState();
      renderActiveView();
      if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
      return;
    }
    if (attr('data-chap-idx') !== null && attr('data-chap-idx') !== undefined) {
      state.selectedChapterIdx = Number(attr('data-chap-idx')) || 0;
      saveLocalState();
      renderActiveView();
      if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
      return;
    }
    if (attr('data-toggle-done')) {
      const mid = attr('data-toggle-done');
      state.completedModules[mid] = !state.completedModules[mid];
      saveLocalState();
      renderActiveView();
      if (state.completedModules[mid]) showToast('Modulo completato.');
      return;
    }
    if (attr('data-goto-clarify')) { gotoRevision(attr('data-goto-clarify')); return; }
    if (attr('data-ai-quick')) { sendQuestion(attr('data-ai-quick')); return; }
    if (attr('data-ai-open-drawer')) { openAiDrawer(); return; }
    if (attr('data-ai-close')) { closeAiDrawer(); return; }
    if (attr('data-ai-toggle-key')) { aiKeyPanelOpen = !aiKeyPanelOpen; syncAiDrawerUI(); return; }
    if (attr('data-ai-save-key')) { saveGeminiKey(); return; }
    if (attr('data-ai-clear-chat')) {
      state.chat = [];
      saveLocalState();
      renderActiveView();
    }
  }

  function initApp() {
    loadLocalState();
    applyTheme();

    const navBtns = document.querySelectorAll('.nav-tab');
    for (let i = 0; i < navBtns.length; i++) {
      const target = navBtns[i].getAttribute('data-nav');
      navBtns[i].addEventListener('click', function () { setActiveNav(target); });
    }

    const root = document.getElementById('app-root');
    if (root && root.addEventListener) root.addEventListener('click', handleClick);
    const drawerBody = document.getElementById('ai-drawer-body');
    if (drawerBody && drawerBody.addEventListener) drawerBody.addEventListener('click', handleClick);

    const btnHeaderAi = document.getElementById('btn-header-ai');
    if (btnHeaderAi) btnHeaderAi.addEventListener('click', function () { if (aiDrawerOpen) closeAiDrawer(); else openAiDrawer(); });
    const fab = document.getElementById('ai-fab-btn');
    if (fab) fab.addEventListener('click', function () { openAiDrawer(); });
    const backdrop = document.getElementById('ai-drawer-backdrop');
    if (backdrop) backdrop.addEventListener('click', function () { closeAiDrawer(); });
    if (window.addEventListener) {
      window.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && aiDrawerOpen) closeAiDrawer(); });
    }

    const btnTheme = document.getElementById('btn-theme-toggle');
    if (btnTheme) btnTheme.addEventListener('click', function () {
      state.darkMode = !state.darkMode;
      applyTheme();
      saveLocalState();
    });

    const btnReset = document.getElementById('btn-reset-progress');
    if (btnReset) btnReset.addEventListener('click', function () {
      if (!window.confirm('Azzerare avanzamento e conversazione su questo dispositivo? I paragrafi riscritti restano.')) return;
      const keep = { clarifications: state.clarifications, darkMode: state.darkMode, aiCoachAvailable: state.aiCoachAvailable };
      state = Object.assign(createInitialState(), keep);
      saveLocalState();
      syncNavTabsUI();
      renderActiveView();
      showToast('Avanzamento azzerato.');
    });

    syncNavTabsUI();
    renderActiveView();

    if (hasGasBackend()) {
      callGas('apiGetBootstrapState')
        .then(function (boot) {
          if (!boot || !boot.ok) return;
          state.aiCoachAvailable = Boolean(boot.aiCoachAvailable);
          const remote = boot.syncedState;
          const remoteOk = remote && typeof remote === 'object' && remote.v === STATE_VERSION;
          const remoteSig = JSON.stringify({ c: (remoteOk && remote.completedModules) || {} });
          if (remoteOk) {
            state.completedModules = Object.assign({}, remote.completedModules || {}, state.completedModules);
          }
          if (boot.clarifications && typeof boot.clarifications === 'object') {
            // Il foglio Text_Clarifications è condiviso tra dispositivi: vince la versione più recente.
            Object.keys(boot.clarifications).forEach(function (k) {
              const r = boot.clarifications[k];
              const l = state.clarifications[k];
              if (!/^(sec|node):.+\.p\d+$/.test(k)) return;
              if (!l || String(r.updatedAt || '') >= String(l.updatedAt || '')) state.clarifications[k] = r;
            });
          }
          // Se sul telefono c'erano progressi che il foglio non ha ancora, saveLocalState li invia.
          lastSyncedProgress = remoteSig;
          saveLocalState();
          renderActiveView();
        })
        .catch(function () {});
    }
  }

  initApp();
})();
</script>
