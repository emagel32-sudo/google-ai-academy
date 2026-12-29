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
  badge: 'Ecosistema Google AI end-to-end',
  title: 'Padroneggiare NotebookLM, Google AI Studio, Google Colab, Antigravity, Cloud Console e Vertex AI dal dossier alla produzione',
  audience: "Pensato per chi progetta soluzioni digitali, governa processi aziendali o costruisce applicazioni con gli agenti AI e vuole una bussola rigorosa sull'intero ecosistema Google. L'obiettivo è eliminare la confusione tra strumenti che sembrano sovrapporsi e imparare a incastrarli in una catena pulita: studiare fonti complesse senza allucinazioni in NotebookLM, tarare prompt e contratti JSON in Google AI Studio, eseguire analisi dati ed esperimenti GPU in Google Colab, costruire software con gli agenti di Google Antigravity e portare in produzione servizi sicuri su Google Cloud Console, Vertex AI, Cloud Run e Google Workspace.",
  howTo: [
    'Parti dalla mappa dell\'ecosistema: quindici stazioni divise in quattro livelli che mostrano come si passa dallo studio documentale al laboratorio modelli, ai notebook GPU, allo sviluppo agentico e all\'infrastruttura cloud.',
    'Segui il percorso in nove moduli e quarantacinque capitoli: ciascun capitolo unisce spiegazione operativa, formule di costo o latenza, matrice comparativa e compromesso esplicito di ogni scelta.',
    'Chiudi ogni modulo con la sintesi esecutiva, un caso reale in quattro tappe e sette mosse operative da usare subito nei tuoi progetti.',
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
  ['m9_google_colab.js', 'm9']
];

module.exports = { CONFIG, COURSE, MODULE_FILES };
