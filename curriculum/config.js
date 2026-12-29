'use strict';

// Impostazioni e testi fissi della Google AI Ecosystem Academy v3 (senza simulatori e senza quiz).
const CONFIG = {
  appName: 'Google AI Ecosystem Academy',
  storageKey: 'google_ai_academy_v3',
  stateVersion: 3,
  oldStorageKeys: ['google_ai_academy_state_v2'],
  coachFn: 'apiAskGoogleAiTutor',
  nodeFieldLabels: ['Cosa fa', 'Perché conta', 'Quando si inceppa'],
  firstMovesTitle: 'Sette mosse operative da applicare subito',
  dictIntro: "concetti chiave dell'ecosistema Google AI spiegati con tagli architetturali e decisioni pratiche.",
  dictPracticeLabel: 'Nella pratica',
  prompts: {
    chapter: ['Fammi un esempio concreto di lavoro quotidiano', 'Quando conviene questo strumento rispetto agli altri?', 'Qual è l\'errore più costoso da evitare qui?'],
    summary: ['Riassumi le 3 decisioni chiave di questo modulo', 'Come applico questo modulo a un nuovo progetto?', 'Quali verifiche faccio prima di andare in produzione?'],
    dictionary: ['Qual è la differenza pratica tra questi termini?', 'In quale strumento Google trovo questa funzione?', 'Come lo spiego a un decisore non tecnico?'],
    node: ['Qual è il ruolo preciso di {x} nell\'ecosistema?', 'Cosa succede al flusso se {x} viene configurato male?', 'Quando passo da {x} al livello successivo?']
  }
};

const COURSE = {
  badge: 'Ecosistema Google AI & Generative AI Leader',
  title: 'Padroneggiare NotebookLM, AI Studio, Colab, Antigravity, Agent Platform, Customer Engagement Suite e SAIF dal dossier alla certificazione Leader',
  audience: "Pensato per chi progetta soluzioni digitali, governa processi aziendali, costruisce applicazioni con gli agenti AI o prepara la certificazione ufficiale Google Cloud Generative AI Leader. L'obiettivo è eliminare la confusione tra strumenti e incastrarli in una catena rigorosa: studiare fonti senza allucinazioni in NotebookLM, tarare prompt e contratti JSON in Google AI Studio, analizzare dati su GPU in Google Colab, costruire software con gli agenti di Google Antigravity, adottare soluzioni pronte come Gemini Enterprise, Customer Engagement Suite e Document AI, e governare produzione, costi, sicurezza SAIF e Responsible AI su Google Cloud.",
  howTo: [
    'Parti dalla mappa dell\'ecosistema: diciassette stazioni divise in quattro livelli che mostrano come si passa dallo studio documentale al laboratorio modelli, ai notebook GPU, allo sviluppo agentico, alla sicurezza SAIF e alla piattaforma enterprise.',
    'Segui il percorso in dodici moduli e sessantuno capitoli: undici moduli sull\'ecosistema aziendale e certificazione Generative AI Leader, più il Modulo 12 (sei capitoli) dedicato all\'uso personale con account Gmail e piano Google AI Ultra.',
    'Chiudi ogni modulo con la sintesi esecutiva, un caso reale in quattro tappe e sette mosse operative da usare subito nei progetti, nella vita quotidiana o negli scenari della certificazione Generative AI Leader.',
    'Quando un passaggio richiede un approfondimento sul tuo caso, apri il Tutor AI: oltre a risponderti in contesto, rielabora e integra il chiarimento direttamente nel capitolo o nel dizionario.'
  ]
};

const MODULE_FILES = [
  ['m1_ecosistema_modelli.js', 'm1'],
  ['m2_notebooklm.js', 'm2'],
  ['m3_ai_studio_api.js', 'm3'],
  ['m4_antigravity.js', 'm4'],
  ['m5_cloud_console.js', 'm5'],
  ['m6_vertex_agenti.js', 'm6'],
  ['m7_deploy_dati_workspace.js', 'm7'],
  ['m8_governance_finops.js', 'm8'],
  ['m9_google_colab.js', 'm9'],
  ['m10_offerta_enterprise_cx.js', 'm10'],
  ['m11_strategia_saif_certificazione.js', 'm11'],
  ['m12_gemini_ultra_personale.js', 'm12']
];

module.exports = { CONFIG, COURSE, MODULE_FILES };
