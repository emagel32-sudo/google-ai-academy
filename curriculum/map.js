'use strict';

// Mappa operativa dell'ecosistema Google AI (17 stazioni su 4 livelli + 2 flussi end-to-end).
const MAP = {
  intro: "L'ecosistema Google per l'Intelligenza Artificiale non è un elenco disordinato di prodotti ma una linea a quattro reparti: sintesi fondata sulle fonti, laboratorio dei modelli, fabbrica agentica e notebook GPU, e piattaforma enterprise di produzione e customer experience. Tocca una stazione per vedere cosa presidia, perché è insostituibile e dove si inceppa se usata fuori ruolo.",
  tiers: [
    { label: '1 · Studio delle fonti e laboratorio modelli', nodes: ['notebooklm', 'ai_studio', 'gemini_models', 'live_api'] },
    { label: '2 · Sviluppo agentico, notebook GPU e automazione', nodes: ['antigravity_app', 'agy_customizations', 'google_colab', 'workspace_gas'] },
    { label: '3 · Fondamenta Google Cloud, sicurezza SAIF e governance', nodes: ['cloud_console_iam', 'secret_billing', 'model_armor_gov', 'saif_responsible_ai'] },
    { label: '4 · Agent Platform, RAG, Customer Experience e runtime', nodes: ['vertex_ai', 'rag_vector', 'adk_agent_engine', 'customer_engagement_apis', 'cloud_run_data'] }
  ],
  nodes: [
    {
      id: 'notebooklm',
      label: 'NotebookLM (Gemini Notebook)',
      role: 'Camera di ricerca ancorata alle fonti',
      module: 'm2',
      linkedTo: ['ai_studio', 'antigravity_app', 'workspace_gas'],
      whatItDoes: 'Ingerisce PDF, Google Docs, presentazioni, pagine web, file audio e video YouTube creando un perimetro chiuso di sintesi con citazioni puntuali, Audio Overview interattivi e mappe mentali.',
      whyMatters: 'Azzera le invenzioni tipiche delle chat generaliste e permette di comprimere in poche ore manuali tecnici, normative o requisiti di progetto prima di progettare qualsiasi prompt o codice.',
      ifItJams: 'Caricare centinaia di documenti obsoleti o contraddittori nello stesso quaderno inquina il recupero dei passaggi rilevanti e produce risposte corrette nella forma ma basate su regole superate.'
    },
    {
      id: 'ai_studio',
      label: 'Google AI Studio',
      role: 'Banco di prova per prompt e Gemini API',
      module: 'm3',
      linkedTo: ['gemini_models', 'live_api', 'google_colab', 'antigravity_app', 'vertex_ai'],
      whatItDoes: 'Offre un ambiente immediato per collaudare System Instructions, Thinking Budget, Structured Outputs con JSON Schema, Function Calling, Grounding su Google Search e Batch API, esportando codice pronto.',
      whyMatters: 'Consente di validare in pochi minuti se un compito cognitivo è fattibile, con quale modello costa meno e quale contratto JSON restituisce, senza dover prima allestire infrastruttura cloud.',
      ifItJams: 'Usare una chiave gratuita di AI Studio direttamente dentro un\'applicazione pubblica espone il segreto nel browser, mescola i dati al piano sperimentale e si blocca appena scattano i limiti al minuto.'
    },
    {
      id: 'gemini_models',
      label: 'Famiglia Modelli Gemini e Gemma',
      role: 'Motori cognitivi multimodali e a pesi aperti',
      module: 'm1',
      linkedTo: ['ai_studio', 'antigravity_app', 'vertex_ai', 'live_api'],
      whatItDoes: 'Raggruppa modelli di ragionamento profondo come Neon e Carbon, esecutori rapidi ad alta frequenza come Helium e Flash, modelli vocali Duplex e modelli aperti Gemma 3 eseguibili anche su hardware dedicato.',
      whyMatters: 'Separare i compiti di pianificazione complessa da quelli ripetitivi permette di ottenere qualità di frontiera sui nodi difficili mantenendo latenze di frazioni di secondo e costi minimi sul traffico ordinario.',
      ifItJams: 'Inviare ogni micro-classificazione al modello di punta con ragionamento massimo moltiplica per dieci tempi di attesa e bolletta senza alcun beneficio misurabile sull\'accuratezza.'
    },
    {
      id: 'live_api',
      label: 'Gemini Live API e Multimodalità',
      role: 'Canale bidirezionale audio, video e schermo',
      module: 'm3',
      linkedTo: ['ai_studio', 'gemini_models', 'cloud_run_data'],
      whatItDoes: 'Mantiene sessioni persistenti a bassa latenza via WebSocket e WebRTC in cui l\'utente parla, mostra la fotocamera o condivide lo schermo, può interrompere il modello a metà frase e attivare strumenti in diretta.',
      whyMatters: 'Abilita tutor vocali, assistenza tecnica sul campo e copiloti operativi dove digitare testo sulla tastiera rallenterebbe o impedirebbe il lavoro.',
      ifItJams: 'Collegare il browser direttamente alla Live API senza token effimeri o intermediario su Cloud Run espone la chiave master del progetto e perde la sessione al primo cambio di rete mobile.'
    },
    {
      id: 'antigravity_app',
      label: 'Google Antigravity (App, IDE, CLI, SDK)',
      role: 'Fabbrica software multi-agente con Orchestrator',
      module: 'm4',
      linkedTo: ['agy_customizations', 'google_colab', 'ai_studio', 'cloud_run_data', 'workspace_gas'],
      whatItDoes: 'Coordina agenti autonomi su desktop, editor VS Code, terminale agy e SDK Python: legge e modifica interi repository, lancia test nel terminale, verifica le pagine col Browser Subagent e produce Artifacts.',
      whyMatters: 'Trasforma lo sviluppo da scrittura manuale riga per riga a direzione ingegneristica: Orchestrator abbina un modello pianificatore di punta a un esecutore rapido come Helium con verifiche oggettive.',
      ifItJams: 'Delegare modifiche ampie senza chiedere prima un piano verificabile e senza una suite di test automatici produce codice che compila in apparenza ma introduce regressioni silenziose.'
    },
    {
      id: 'agy_customizations',
      label: 'Rules, Skills, Plugins, Hooks e MCP',
      role: 'Memoria procedurale e attrezzi dell\'agente',
      module: 'm4',
      linkedTo: ['antigravity_app', 'cloud_console_iam', 'workspace_gas'],
      whatItDoes: 'Confeziona nella cartella .agents le regole di progetto GEMINI.md, le procedure progressive SKILL.md, i controlli di ciclo hooks.json, i plugin OAuth e i connettori Model Context Protocol verso basi dati esterne.',
      whyMatters: 'Insegna una sola volta agli agenti gli standard del team e carica nel contesto solo le istruzioni pertinenti al compito attivo, evitando prompt gonfi e dimenticanze ricorrenti.',
      ifItJams: 'Inserire migliaia di righe di regole sempre attive satura la finestra di attenzione dell\'agente, mentre collegare server MCP non presidiati apre varchi di lettura o scrittura fuori controllo.'
    },
    {
      id: 'google_colab',
      label: 'Google Colab e Colab Enterprise',
      role: 'Notebook Python, GPU/TPU e Data Science Agent',
      module: 'm9',
      linkedTo: ['ai_studio', 'antigravity_app', 'vertex_ai', 'cloud_run_data'],
      whatItDoes: 'Fornisce macchine Linux effimere con Python, acceleratori GPU e TPU, Colab Secrets, Data Science Agent autonomo, accesso remoto via CLI o MCP e versione Colab Enterprise governata in Vertex AI e BigQuery Studio.',
      whyMatters: 'Colma il vuoto tra i test manuali in AI Studio e i microservizi di produzione: permette di eseguire valutazioni su centinaia di casi, calcolare embedding massivi, esplorare dati sporchi e rifinire Gemma 3 con LoRA.',
      ifItJams: 'Salvare risultati solo sul disco temporaneo /content fa perdere ore di calcolo alla chiusura della sessione, mentre usare Colab consumer su dati personali reali o senza spegnere le GPU brucia Compute Units e viola la governance.'
    },
    {
      id: 'workspace_gas',
      label: 'Google Workspace, Gems e Apps Script',
      role: 'Automazione d\'ufficio e micro-app a costo zero',
      module: 'm7',
      linkedTo: ['notebooklm', 'antigravity_app', 'ai_studio', 'cloud_console_iam'],
      whatItDoes: 'Porta Gemini dentro Docs, Sheets, Gmail e Drive, consente di salvare assistenti specializzati Gems e offre con Apps Script un runtime serverless gratuito per collegare fogli, calendari, posta e chiamate Gemini API.',
      whyMatters: 'Risolve in poche ore strumenti interni, flussi documentali e portali personali senza costi fissi di server né manutenzione infrastrutturale, restando nel perimetro dell\'account Google.',
      ifItJams: 'Oltre i sei minuti per esecuzione o con decine di scritture contemporanee sullo stesso foglio, Apps Script raggiunge i suoi limiti fisici di targa e richiede il passaggio a Cloud Run e database dedicati.'
    },
    {
      id: 'cloud_console_iam',
      label: 'Google Cloud Console, Progetti e IAM',
      role: 'Governo identità, permessi e confini cloud',
      module: 'm5',
      linkedTo: ['secret_billing', 'saif_responsible_ai', 'vertex_ai', 'cloud_run_data', 'agy_customizations'],
      whatItDoes: 'Organizza le risorse in Progetti isolati, attiva le singole API di servizio e assegna permessi granulari a utenti e Service Account tramite ruoli IAM e Workload Identity Federation.',
      whyMatters: 'Garantisce che ogni servizio o pipeline CI acceda esclusivamente alle risorse strettamente necessarie con credenziali temporanee, eliminando il rischio di file JSON segreti abbandonati sui portatili.',
      ifItJams: 'Mescolare prototipi sperimentali e servizi di produzione nello stesso progetto con ruoli Editor generici trasforma un errore di test in un incidente sui dati reali o sulle quote condivise.'
    },
    {
      id: 'secret_billing',
      label: 'Secret Manager, Billing e Quote API',
      role: 'Cassaforte segreti e paracadute finanziario',
      module: 'm5',
      linkedTo: ['cloud_console_iam', 'vertex_ai', 'cloud_run_data', 'model_armor_gov'],
      whatItDoes: 'Custodisce chiavi e token con versionamento cifrato in Secret Manager, mentre Cloud Billing e il pannello Quote impongono allarmi di spesa, notifiche automatiche e tetti al minuto di richieste e token.',
      whyMatters: 'Impedisce le due catastrofi più frequenti nei progetti AI: l\'esposizione di credenziali nel codice sorgente e le bollette fuori controllo causate da un ciclo infinito o da un attacco esterno.',
      ifItJams: 'Un budget configurato solo per inviare un\'email a fine mese senza tetti rigidi sulle quote RPM e TPM avvisa quando un loop notturno ha già bruciato migliaia di euro di chiamate.'
    },
    {
      id: 'model_armor_gov',
      label: 'Model Armor, Evaluation, Logging e FinOps',
      role: 'Scudo sui prompt, collaudo qualità e controllo costi',
      module: 'm8',
      linkedTo: ['vertex_ai', 'adk_agent_engine', 'secret_billing', 'saif_responsible_ai'],
      whatItDoes: 'Ispeziona input e output contro prompt injection e fuga di dati personali con Model Armor, misura le regressioni con dataset di valutazione, traccia latenze in Cloud Trace e ottimizza il routing dei modelli.',
      whyMatters: 'Converte una demo brillante in un impianto industriale difendibile davanti a revisori, garanti privacy EU AI Act e controllo di gestione.',
      ifItJams: 'Aggiornare un prompt di sistema o cambiare versione del modello in produzione senza rieseguire una batteria di casi di test certificati degrada la precisione sui casi critici senza che nessuno se ne accorga.'
    },
    {
      id: 'saif_responsible_ai',
      label: 'SAIF, Security Command Center e Responsible AI',
      role: 'Sicurezza del ciclo ML, privacy, equità e strategia Leader',
      module: 'm11',
      linkedTo: ['cloud_console_iam', 'model_armor_gov', 'vertex_ai', 'customer_engagement_apis'],
      whatItDoes: 'Applica i sei pilastri del Secure AI Framework contro data poisoning ed evasion, vigila sulla postura cloud con Security Command Center e presidia anonimizzazione, equità per sottogruppi e Human-in-the-Loop.',
      whyMatters: 'Allinea ogni iniziativa alla strategia Buy-before-Build e ai criteri decisionali della certificazione Google Cloud Generative AI Leader, evitando blocchi legali o fughe di dati dai flussi RAG.',
      ifItJams: 'Confidare nella sola cifratura predefinita lasciando permessi IAM ampi, oppure inviare dati personali non anonimizzati in strumenti non approvati, espone l\'azienda a violazioni GDPR e bias discriminatori.'
    },
    {
      id: 'vertex_ai',
      label: 'Vertex AI (Gemini Enterprise Agent Platform)',
      role: 'Piattaforma AI enterprise e Model Garden',
      module: 'm6',
      linkedTo: ['cloud_console_iam', 'ai_studio', 'rag_vector', 'adk_agent_engine', 'customer_engagement_apis', 'model_armor_gov'],
      whatItDoes: 'Espone oltre duecento modelli proprietari, partner e open-weight sotto contratto enterprise Google Cloud, con scelta della regione europea, throughput riservato, batch massivi e servizio di valutazione.',
      whyMatters: 'Permette di passare dal prototipo di AI Studio alla produzione regolamentata cambiando poche righe di inizializzazione dell\'SDK unificato e ottenendo garanzie contrattuali di disponibilità e riservatezza.',
      ifItJams: 'Accendere endpoint dedicati con acceleratori GPU per modelli aperti quando il traffico è intermittente genera costi orari continui anche di notte a traffico nullo.'
    },
    {
      id: 'rag_vector',
      label: 'Agent Search (Vertex AI Search), RAG e Vector Search',
      role: 'Memoria aziendale indicizzata e recupero semantico',
      module: 'm6',
      linkedTo: ['vertex_ai', 'adk_agent_engine', 'customer_engagement_apis', 'cloud_run_data'],
      whatItDoes: 'Indicizza archivi privati su Cloud Storage, BigQuery o portali aziendali combinando ricerca lessicale e vettoriale basata sull\'algoritmo ScaNN per fornire ai modelli solo i frammenti pertinenti e citati.',
      whyMatters: 'Scala l\'approccio fondato sulle fonti di NotebookLM a milioni di documenti dinamici, rispettando i permessi di lettura di ciascun dipendente e abbattendo i token inviati a ogni domanda.',
      ifItJams: 'Spezzare tabelle e contratti in blocchi ciechi da poche righe senza conservare titoli e metadati fa recuperare frammenti mutilati che inducono il modello a conclusioni errate.'
    },
    {
      id: 'adk_agent_engine',
      label: 'ADK, Agent Studio e Vertex AI Agent Engine',
      role: 'Costruzione e runtime gestito per sistemi multi-agente',
      module: 'm6',
      linkedTo: ['vertex_ai', 'rag_vector', 'customer_engagement_apis', 'cloud_run_data', 'model_armor_gov'],
      whatItDoes: 'Fornisce il framework Python code-first Agent Development Kit e la tela visiva Agent Studio per orchestrare squadre di agenti, eseguendoli su Agent Engine con memoria di sessione, sandbox codice e protocollo A2A.',
      whyMatters: 'Evita di reinventare a mano la gestione dello stato conversazionale, dei tentativi falliti, del tracciamento dei passi e della collaborazione sicura tra agenti specializzati.',
      ifItJams: 'Creare una rete di cinque agenti che dialogano liberamente senza condizioni di arresto e senza un orchestratore deterministico moltiplica la latenza e rischia rimpalli infiniti.'
    },
    {
      id: 'customer_engagement_apis',
      label: 'Gemini Enterprise, Customer Engagement Suite e API AI',
      role: 'Ricerca dipendenti, contact center AI e API pre-addestrate',
      module: 'm10',
      linkedTo: ['vertex_ai', 'rag_vector', 'adk_agent_engine', 'saif_responsible_ai'],
      whatItDoes: 'Unisce Gemini Enterprise per la ricerca interna multi-sorgente, la Customer Engagement Suite (Conversational Agents, Agent Assist, Insights, CCaaS) e le API pronte come Document AI, Vision e Speech.',
      whyMatters: 'Offre il tempo al valore più rapido dell\'ecosistema applicando il principio Buy-before-Build: risolve ricerca aziendale, assistenza clienti ed estrazione moduli senza addestrare modelli né mantenere pipeline ML.',
      ifItJams: 'Usare Cloud Vision OCR grezzo quando servono i campi strutturati di Document AI, oppure confondere Agent Assist per l\'operatore umano con Conversational Agents per il cliente finale, fa fallire il progetto.'
    },
    {
      id: 'cloud_run_data',
      label: 'Cloud Run, BigQuery AI e Firebase Genkit',
      role: 'Esecuzione applicativa, dati SQL e frontiera mobile',
      module: 'm7',
      linkedTo: ['cloud_console_iam', 'vertex_ai', 'adk_agent_engine', 'live_api', 'antigravity_app'],
      whatItDoes: 'Ospita su Cloud Run API e interfacce containerizzate che scalano a zero, porta Gemini dentro le tabelle analitiche con BigQuery ML e protegge le app web e mobile tramite Firebase Genkit e App Check.',
      whyMatters: 'Connette i modelli al vero software usato dalle persone e ai dati aziendali già residenti nel data warehouse, pagando il calcolo al decimo di secondo solo quando arriva traffico reale.',
      ifItJams: 'Lasciare concorrenza a uno o dimenticare i timeout di streaming su Cloud Run moltiplica gli avvii a freddo e tronca a metà le risposte lunghe generate dagli agenti.'
    }
  ],
  flows: [
    {
      title: 'Dalle fonti grezze al prototipo funzionante',
      note: 'ciclo rapido di scoperta e validazione in poche ore, prima di stanziare budget cloud',
      steps: [
        { label: 'Dossier fonti', detail: 'Carichi manuali, PDF, norme e appunti in NotebookLM per estrarre regole, glossario e casi limite citati' },
        { label: 'Contratto AI', detail: 'Apri Google AI Studio e fissi System Instructions, Thinking Budget e JSON Schema di Structured Outputs' },
        { label: 'Scelta modello', detail: 'Confronti qualità, latenza e costo per pratica tra un modello veloce Helium o Flash e uno profondo Neon' },
        { label: 'Piano agentico', detail: 'In Google Antigravity avvii /plan con le specifiche validate e le regole di progetto in .agents/' },
        { label: 'Costruzione', detail: 'Orchestrator scrive backend, interfaccia e test automatici verificando la UI con il Browser Subagent' },
        { label: 'Collaudo locale', detail: 'La suite di test valida schemi JSON, gestione errori e assenza totale di chiavi segrete nel codice' }
      ]
    },
    {
      title: 'Dal repository collaudato alla produzione enterprise su Google Cloud',
      note: 'messa in esercizio sicura, osservabile e protetta contro sforamenti di spesa',
      steps: [
        { label: 'Perimetro GCP', detail: 'Crei un Progetto dedicato in Cloud Console nella regione europe-west8 con Budget Alert e quote TPM' },
        { label: 'Identità e segreti', detail: 'Configuri Service Account a privilegio minimo, Workload Identity per GitHub e chiavi in Secret Manager' },
        { label: 'Motore Vertex', detail: 'Punti l\'SDK unificato a Vertex AI abilitando Context Caching, RAG su documenti privati e Model Armor' },
        { label: 'Valutazione', detail: 'Esegui il dataset golden su Gen AI Evaluation Service per certificare accuratezza e assenza di regressioni' },
        { label: 'Rilascio serverless', detail: 'Pubblichi l\'app o l\'agente ADK su Cloud Run o Agent Engine con streaming attivo e scala a zero' },
        { label: 'Telemetria FinOps', detail: 'Monitori su Cloud Trace latenza, errori 429 e costo unitario instradando l\'80% del carico sui modelli rapidi' }
      ]
    }
  ]
};

module.exports = { MAP };
