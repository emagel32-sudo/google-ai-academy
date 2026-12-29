/**
 * ============================================================================
 * PWA BRIDGE & CLOUDFLARE WEB PUSH (VAPID) — Google AI Ecosystem Academy (google-ai-academy)
 * ============================================================================
 * Collega la PWA della Solo-CTO Suite (Cloudflare Worker con asset statici) a
 * questo backend Google Apps Script senza riscrivere la UI e abilita l'invio di
 * notifiche Push native Android/iOS tramite l'endpoint del Worker `/api/push`
 * (Web Push RFC 8291/8292 VAPID puro — zero Firebase).
 *
 * Sicurezza:
 *   - Fail-closed: se `PWA_API_TOKEN` non è impostata in Proprietà script,
 *     tutte le chiamate RPC vengono rifiutate.
 *   - Confronto token timing-safe (`pwaTimingSafeEqual_`).
 *   - Allowlist esplicita (`PWA_ALLOWED_FUNCTIONS`): solo le API frontend note
 *     possono essere invocate via RPC.
 *   - `pwaGuardDoGet_(e)`: quando `PWA_API_TOKEN` è attiva (deploy Chiunque),
 *     blocca l'accesso diretto non autenticato a `doGet(e)`.
 *   - ZERO segreti nel codice sorgente: tutto sta in PropertiesService.
 *
 * Proprietà script (Impostazioni progetto -> Proprietà script):
 *   - PWA_API_TOKEN               (obbligatoria: condivisa tra le app della Suite
 *                                  e usata anche come PUSH_SECRET sul Worker Cloudflare)
 *   - PWA_BASE_URL                (URL della PWA, es.
 *                                  https://solo-cto-pwa.<account>.workers.dev)
 *   - PWA_PUSH_SUBSCRIPTIONS_JSON (gestita automaticamente dalla PWA)
 *
 * Nessun trigger automatico viene creato di default. Quando vorrai inviare una
 * notifica push da qualsiasi funzione o trigger, ti basterà chiamare:
 *   sendWebPush_('Titolo', 'Testo notifica', { tag: 'mio-tag' });
 * ============================================================================
 */

const PWA_APP_ID = 'google-ai-academy';
const PWA_APP_NAME = 'Google AI Ecosystem Academy';

const PWA_PROP_KEYS = {
  API_TOKEN: 'PWA_API_TOKEN',
  PWA_BASE_URL: 'PWA_BASE_URL',
  PUSH_SUBSCRIPTIONS: 'PWA_PUSH_SUBSCRIPTIONS_JSON'
};

const PWA_ALLOWED_FUNCTIONS = [
  "apiAskGoogleAiTutor",
  "apiDeleteScenario",
  "apiGetBootstrapState",
  "apiSaveProgressState",
  "apiSaveRunbook",
  "apiSaveScenario"
];

const PWA_SYSTEM_FUNCTIONS = [
  'pwaPing',
  'pwaRegisterPushSubscription',
  'pwaUnregisterPushSubscription',
  'pwaSendTestPush'
];

/**
 * Esecuzione "fidata": true solo dopo che la richiesta corrente è stata autenticata
 * (RPC PWA con token valido, proprietario loggato, handler di un trigger).
 * Ogni esecuzione Apps Script parte con un contesto globale nuovo: il flag non passa
 * da una richiesta all'altra.
 */
var PWA_TRUSTED_EXECUTION_ = false;

/**
 * PRIMA RIGA OBBLIGATORIA di ogni funzione globale senza "_" finale.
 * Con deploy "Chiunque", qualsiasi funzione pubblica è invocabile dal browser con
 * google.script.run (anche dalla pagina "endpoint protetto"): senza questo controllo
 * verrebbe eseguita col tuo account per qualunque visitatore anonimo.
 * Passa solo se: RPC PWA autenticata, oppure il visitatore è il proprietario loggato
 * (editor Apps Script, menu del foglio, Web App aperta col tuo account).
 */
function pwaRequireOwner_() {
  if (PWA_TRUSTED_EXECUTION_) return;
  let active = '';
  let effective = '';
  try { active = String(Session.getActiveUser().getEmail() || '').trim().toLowerCase(); } catch (err) {}
  try { effective = String(Session.getEffectiveUser().getEmail() || '').trim().toLowerCase(); } catch (err) {}
  if (!active || active !== effective) {
    throw new Error('Accesso non autorizzato.');
  }
  PWA_TRUSTED_EXECUTION_ = true;
}

/**
 * Da chiamare come prima riga degli handler dei trigger a tempo (nei trigger
 * getActiveUser() può essere vuoto). Gli handler non devono accettare parametri
 * significativi: se un anonimo li invoca, possono solo anticipare il job previsto.
 */
function pwaTrustTriggerExecution_() {
  PWA_TRUSTED_EXECUTION_ = true;
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return pwaJsonResponse_({ ok: false, error: 'Richiesta vuota.' });
    }
    let body = null;
    try {
      body = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      return pwaJsonResponse_({ ok: false, error: 'Payload JSON non valido.' });
    }
    return pwaHandlePostBody_(body);
  } catch (err) {
    return pwaJsonResponse_({ ok: false, error: err && err.message ? String(err.message) : 'Errore server.' });
  }
}

/**
 * Guard fail-closed per doGet(e): solo il proprietario loggato riceve la UI.
 * Tutti gli altri (anche se PWA_API_TOKEN non è configurata) ricevono una pagina
 * informativa. Le funzioni server restano comunque protette da pwaRequireOwner_().
 */
function pwaGuardDoGet_(e) {
  let active = '';
  let effective = '';
  try { active = String(Session.getActiveUser().getEmail() || '').trim().toLowerCase(); } catch (err) {}
  try { effective = String(Session.getEffectiveUser().getEmail() || '').trim().toLowerCase(); } catch (err) {}
  if (active && effective && active === effective) {
    PWA_TRUSTED_EXECUTION_ = true;
    return null;
  }

  const pwaBase = String(
    PropertiesService.getScriptProperties().getProperty(PWA_PROP_KEYS.PWA_BASE_URL) || ''
  ).trim().replace(/\/+$/, '');
  const appUrl = pwaBase ? (pwaBase + '/' + PWA_APP_ID + '/') : '';
  const linkHtml = appUrl
    ? '<p style="margin-top:16px;"><a href="' + pwaEscapeHtml_(appUrl) + '" style="display:inline-block;padding:10px 18px;border-radius:10px;background:#0F172A;color:#fff;text-decoration:none;font-weight:600;">Apri ' + pwaEscapeHtml_(PWA_APP_NAME) + ' PWA</a></p>'
    : '';

  return HtmlService.createHtmlOutput(
    '<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + pwaEscapeHtml_(PWA_APP_NAME) + ' — PWA Endpoint</title></head>' +
    '<body style="font-family:system-ui,-apple-system,sans-serif;background:#F8FAFC;color:#0F172A;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:20px;">' +
    '<div style="max-width:420px;background:#fff;border:1px solid #E2E8F0;border-radius:16px;padding:28px;text-align:center;box-shadow:0 4px 20px rgba(15,23,42,.06);">' +
    '<h2 style="margin:0 0 8px;font-size:18px;">' + pwaEscapeHtml_(PWA_APP_NAME) + '</h2>' +
    '<p style="margin:0;color:#475569;font-size:14px;line-height:1.5;">Endpoint API PWA attivo e protetto. Apri l\'applicazione dalla PWA installata sul tuo dispositivo.</p>' +
    linkHtml +
    '</div></body></html>'
  ).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT);
}

/**
 * Dispatcher RPC condiviso.
 */
function pwaHandlePostBody_(body) {
  try {
    if (!body || typeof body !== 'object' || body.__pwaRpc !== true) {
      return pwaJsonResponse_({ ok: false, error: 'Richiesta non valida.' });
    }

    const props = PropertiesService.getScriptProperties();
    const expectedToken = String(props.getProperty(PWA_PROP_KEYS.API_TOKEN) || '').trim();
    const incomingToken = String(body.token || '').trim();

    // Fail-closed: rifiuta sempre se PWA_API_TOKEN non è configurata o non coincide
    if (!expectedToken || !incomingToken || !pwaTimingSafeEqual_(incomingToken, expectedToken)) {
      return pwaJsonResponse_({ ok: false, error: 'Token PWA non valido o non configurato.' });
    }
    PWA_TRUSTED_EXECUTION_ = true;

    const fn = String(body.fn || '').trim();
    if (!fn) {
      return pwaJsonResponse_({ ok: false, error: 'Funzione RPC mancante.' });
    }

    const args = Array.isArray(body.args) ? body.args : [];

    // 1. Funzioni di sistema PWA (ping, gestione subscription push, test push)
    if (PWA_SYSTEM_FUNCTIONS.indexOf(fn) >= 0) {
      const sysResult = pwaExecuteSystemFunction_(fn, args);
      return pwaJsonResponse_({ ok: true, result: sysResult });
    }

    // 2. Funzioni applicative in allowlist esplicita
    if (PWA_ALLOWED_FUNCTIONS.indexOf(fn) < 0) {
      return pwaJsonResponse_({ ok: false, error: 'Funzione non consentita via PWA: ' + fn });
    }

    const targetFn = globalThis[fn];
    if (typeof targetFn !== 'function') {
      return pwaJsonResponse_({ ok: false, error: 'Funzione non trovata sul server: ' + fn });
    }

    const result = targetFn.apply(null, args);
    return pwaJsonResponse_({ ok: true, result: result === undefined ? null : result });
  } catch (err) {
    return pwaJsonResponse_({
      ok: false,
      error: err && err.message ? String(err.message) : 'Errore interno RPC.'
    });
  }
}

function pwaExecuteSystemFunction_(fn, args) {
  if (fn === 'pwaPing') {
    const props = PropertiesService.getScriptProperties();
    const pwaBase = String(props.getProperty(PWA_PROP_KEYS.PWA_BASE_URL) || '').trim();
    const subs = pwaGetRegisteredSubscriptions_();
    return {
      ok: true,
      appId: PWA_APP_ID,
      appName: PWA_APP_NAME,
      pushReady: Boolean(pwaBase),
      registeredDevices: subs.length,
      serverTime: new Date().toISOString()
    };
  }
  if (fn === 'pwaRegisterPushSubscription') {
    return pwaRegisterPushSubscription_(args[0], args[1]);
  }
  if (fn === 'pwaUnregisterPushSubscription') {
    return pwaUnregisterPushSubscription_(args[0]);
  }
  if (fn === 'pwaSendTestPush') {
    const title = String(args[0] || (PWA_APP_NAME + ' — Test Push')).trim();
    const msg = String(args[1] || 'Notifiche Push Cloudflare attive e funzionanti su questo dispositivo!').trim();
    return sendWebPush_(title, msg, { tag: 'test-' + PWA_APP_ID });
  }
  throw new Error('Funzione di sistema sconosciuta: ' + fn);
}

/* ============================================================================
 * GESTIONE PUSH SUBSCRIPTIONS & INVIO VIA WORKER CLOUDFLARE (/api/push)
 * ============================================================================ */

function pwaGetRegisteredSubscriptions_() {
  const raw = String(
    PropertiesService.getScriptProperties().getProperty(PWA_PROP_KEYS.PUSH_SUBSCRIPTIONS) || ''
  ).trim();
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(function (x) {
      return x && typeof x.endpoint === 'string' && x.endpoint.indexOf('https://') === 0 &&
        x.keys && typeof x.keys.p256dh === 'string' && typeof x.keys.auth === 'string';
    });
  } catch (e) {
    return [];
  }
}

function pwaSaveRegisteredSubscriptions_(list) {
  const clean = (Array.isArray(list) ? list : []).slice(-10);
  PropertiesService.getScriptProperties().setProperty(
    PWA_PROP_KEYS.PUSH_SUBSCRIPTIONS,
    JSON.stringify(clean)
  );
  return clean;
}

function pwaRegisterPushSubscription_(sub, deviceLabel) {
  if (!sub || typeof sub !== 'object' || typeof sub.endpoint !== 'string' ||
      sub.endpoint.indexOf('https://') !== 0 || !sub.keys || !sub.keys.p256dh || !sub.keys.auth) {
    throw new Error('PushSubscription non valida.');
  }
  const cleanEndpoint = String(sub.endpoint).trim();
  const label = String(deviceLabel || 'Android Chrome').trim().slice(0, 80);

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    throw new Error('Registro dispositivi occupato, riprova tra qualche secondo.');
  }
  try {
    const list = pwaGetRegisteredSubscriptions_().filter(function (item) {
      return item.endpoint !== cleanEndpoint;
    });
    list.push({
      endpoint: cleanEndpoint,
      keys: {
        p256dh: String(sub.keys.p256dh).trim(),
        auth: String(sub.keys.auth).trim()
      },
      label: label,
      updatedAt: new Date().toISOString()
    });
    const saved = pwaSaveRegisteredSubscriptions_(list);
    return { ok: true, registeredDevices: saved.length };
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

function pwaUnregisterPushSubscription_(endpoint) {
  const cleanEndpoint = String(endpoint || '').trim();
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    throw new Error('Registro dispositivi occupato, riprova tra qualche secondo.');
  }
  try {
    const list = pwaGetRegisteredSubscriptions_().filter(function (item) {
      return item.endpoint !== cleanEndpoint;
    });
    const saved = pwaSaveRegisteredSubscriptions_(list);
    return { ok: true, registeredDevices: saved.length };
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

/**
 * Invia una notifica Web Push nativa Android/iOS tramite il Worker Cloudflare (`/api/push`)
 * a tutti i dispositivi registrati dalla PWA.
 *
 * @param {string} title Titolo della notifica
 * @param {string} body Testo della notifica
 * @param {Object=} options { url, tag, icon, data }
 */
function sendWebPush_(title, body, options) {
  const opts = options || {};
  const props = PropertiesService.getScriptProperties();
  const pwaBase = String(props.getProperty(PWA_PROP_KEYS.PWA_BASE_URL) || '').trim().replace(/\/+$/, '');
  const apiToken = String(props.getProperty(PWA_PROP_KEYS.API_TOKEN) || '').trim();

  if (!pwaBase) {
    throw new Error('PWA_BASE_URL non configurata in Proprietà script (es. https://solo-cto-pwa.<account>.workers.dev).');
  }
  if (!apiToken) {
    throw new Error('PWA_API_TOKEN non configurata in Proprietà script.');
  }

  const devices = pwaGetRegisteredSubscriptions_();
  if (!devices.length) {
    throw new Error('Nessun dispositivo registrato: apri la PWA sul telefono e tocca "Attiva Notifiche Push".');
  }

  const targetUrl = String(opts.url || (pwaBase + '/' + PWA_APP_ID + '/')).trim();
  const iconUrl = String(opts.icon || (pwaBase + '/' + PWA_APP_ID + '/icon-192.png')).trim();
  const tag = String(opts.tag || (PWA_APP_ID + '-' + Date.now())).trim();

  const payload = {
    subscriptions: devices.map(function (d) {
      return { endpoint: d.endpoint, keys: d.keys };
    }),
    notification: {
      title: String(title || PWA_APP_NAME),
      body: String(body || ''),
      url: targetUrl,
      icon: iconUrl,
      badge: iconUrl,
      tag: tag,
      appId: PWA_APP_ID,
      appName: PWA_APP_NAME,
      data: opts.data || {}
    }
  };

  const resp = UrlFetchApp.fetch(pwaBase + '/api/push', {
    method: 'post',
    contentType: 'application/json',
    headers: { 'X-Push-Secret': apiToken },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });

  const code = resp.getResponseCode();
  const text = resp.getContentText() || '';
  let parsed = null;
  try { parsed = JSON.parse(text); } catch (e) {}

  if (code < 200 || code >= 300 || !parsed) {
    throw new Error(
      'Errore relay Push Cloudflare (HTTP ' + code + '): ' +
      ((parsed && parsed.error) ? parsed.error : text.slice(0, 180))
    );
  }

  const deadList = Array.isArray(parsed.deadEndpoints) ? parsed.deadEndpoints : [];
  if (deadList.length > 0) {
    const deadSet = {};
    deadList.forEach(function (ep) { deadSet[ep] = true; });
    const remaining = devices.filter(function (d) { return !deadSet[d.endpoint]; });
    pwaSaveRegisteredSubscriptions_(remaining);
  }

  return {
    ok: Boolean(parsed.ok),
    sent: Number(parsed.sent || 0),
    failed: Number(parsed.failed || 0),
    pruned: deadList.length,
    error: String(parsed.error || '')
  };
}

/* ============================================================================
 * HELPER DI SETUP MANUALE (ESEGUIBILI DALL'EDITOR APPS SCRIPT)
 * ============================================================================ */

/**
 * Genera (o imposta) il token condiviso `PWA_API_TOKEN` in Proprietà script.
 * Deve coincidere con `PUSH_SECRET` sul Worker Cloudflare.
 */
function setupPwaToken(customTokenOptional) {
  pwaRequireOwner_();
  const token = String(customTokenOptional || '').trim() ||
    (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '').substring(0, 48);
  PropertiesService.getScriptProperties().setProperty(PWA_PROP_KEYS.API_TOKEN, token);
  Logger.log('=== PWA_API_TOKEN salvato per ' + PWA_APP_NAME + ' ===');
  Logger.log(token);
  return token;
}

/**
 * Invia una notifica Push di prova dall'editor Apps Script ai dispositivi registrati.
 */
function testSendPushNotification() {
  pwaRequireOwner_();
  const res = sendWebPush_(
    PWA_APP_NAME + ' — Test Push',
    'Notifica Cloudflare Web Push ricevuta alle ' + Utilities.formatDate(new Date(), 'Europe/Rome', 'HH:mm:ss'),
    { tag: 'manual-test-' + PWA_APP_ID }
  );
  Logger.log(JSON.stringify(res));
  return res;
}

/* ============================================================================
 * UTILITY INTERNE
 * ============================================================================ */

function pwaJsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function pwaTimingSafeEqual_(a, b) {
  const sa = String(a || '');
  const sb = String(b || '');
  let diff = sa.length ^ sb.length;
  const len = Math.max(sa.length, sb.length);
  for (let i = 0; i < len; i++) {
    diff |= ((i < sa.length ? sa.charCodeAt(i) : 0) ^ (i < sb.length ? sb.charCodeAt(i) : 0));
  }
  return diff === 0;
}

function pwaEscapeHtml_(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
