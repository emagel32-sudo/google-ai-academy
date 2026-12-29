'use strict';

// Dizionario operativo dell'ecosistema Google AI (64 voci con significato e ricaduta pratica).
const DICTIONARY = [
  {
    term: 'A2A (Agent-to-Agent Protocol)',
    meaning: 'Protocollo aperto promosso da Google per consentire ad agenti AI costruiti con framework o fornitori diversi di scoprire le reciproche capacità e delegarsi incarichi strutturati.',
    practice: 'Usalo quando un agente di front-office su Vertex AI deve chiedere un controllo specialistico a un agente contabile o logistico separato senza fondere i due codici.'
  },
  {
    term: 'ADK (Agent Development Kit)',
    meaning: 'Framework Python open-source e code-first di Google per progettare, testare localmente e orchestrare agenti singoli o squadre multi-agente compatibili con Gemini e Model Garden.',
    practice: 'È la scelta giusta quando la logica dell\'agente richiede controllo versionato su GitHub, test unitari deterministici e rilascio diretto su Vertex AI Agent Engine o Cloud Run.'
  },
  {
    term: 'Agent Engine (Vertex AI)',
    meaning: 'Runtime completamente gestito dentro Vertex AI che ospita agenti in produzione fornendo memoria di sessione persistente, tracciamento dei passi, sandbox di codice e scalabilità automatica.',
    practice: 'Evita di dover costruire e mantenere su database propri la cronologia delle conversazioni, la coda dei tentativi e l\'isolamento di sicurezza degli agenti.'
  },
  {
    term: 'Agent Studio',
    meaning: 'Ambiente visuale low-code di Vertex AI Agent Builder, dotato di tela interattiva Agent Designer e modelli pronti, per disegnare cicli di ragionamento e collegare strumenti aziendali.',
    practice: 'Ideale per prototipare flussi conversazionali con esperti di dominio e poi esportarli o affiancarli a moduli scritti in codice con ADK.'
  },
  {
    term: 'Antigravity App',
    meaning: 'Applicazione desktop e cloud multi-agente di Google Antigravity con area di conversazione e pannello ausiliario per monitorare subagenti, task in background, Artifacts, file toccati e terminali.',
    practice: 'È la cabina di regia principale per coordinare più flussi di lavoro in parallelo, supportata sia su account personali sia su piani Google Workspace, Team ed Enterprise.'
  },
  {
    term: 'Antigravity CLI (agy)',
    meaning: 'Interfaccia leggera da riga di comando di Google Antigravity avviabile col comando agy per interagire con l\'agente direttamente dentro il terminale o su server remoti.',
    practice: 'Perfetta per interventi rapidi via SSH, script di automazione e controllo immediato delle quote del piano tramite i comandi /usage e /credits.'
  },
  {
    term: 'Antigravity IDE',
    meaning: 'Ambiente di sviluppo integrato AI-first basato su VS Code che unisce completamento predittivo Tab, modifiche mirate in linea Ctrl+I, sovrapposizioni diff visive e agente laterale.',
    practice: 'Dedicato agli account Google personali per chi scrive codice a mano assistito da Supercomplete e Tab-to-Jump; i profili Workspace usano invece App, CLI o estensioni IDE.'
  },
  {
    term: 'Antigravity Python SDK',
    meaning: 'Libreria ufficiale Python che permette di affittare programmaticamente sessioni d\'agente Antigravity, orchestrare incarichi software da codice ed esporre strumenti personalizzati.',
    practice: 'Serve quando vuoi innescare un agente di verifica, migrazione o refactoring direttamente da una pipeline aziendale anziché da una finestra di chat.'
  },
  {
    term: 'Artifacts (Antigravity)',
    meaning: 'Documenti strutturati in Markdown, diagrammi Mermaid, widget HTML interattivi o segnalibri URL che l\'agente Antigravity crea per presentare piani, report e anteprime verificabili.',
    practice: 'Mantengono pulita la conversazione separando il piano di esecuzione o il cruscotto finale dal flusso dei messaggi operativi.'
  },
  {
    term: 'Audio Overview (NotebookLM)',
    meaning: 'Sintesi vocale generata da NotebookLM sotto forma di dialogo naturale tra due conduttori AI basato esclusivamente sulle fonti caricate nel quaderno, con supporto alla Modalità Interattiva.',
    practice: 'Trasforma un capitolato di cento pagine in un briefing ascoltabile in auto di quindici minuti, permettendoti anche di mettere in pausa e fare domande a voce ai conduttori.'
  },
  {
    term: 'Batch API (Gemini)',
    meaning: 'Modalità di invocazione asincrona della Gemini API e di Vertex AI che elabora grandi lotti di richieste entro una finestra temporale programmata con uno sconto del cinquanta per cento.',
    practice: 'Da usare sempre per classificazioni notturne di cataloghi, estrazioni da archivi PDF storici o valutazioni massive dove non c\'è un utente in attesa davanti allo schermo.'
  },
  {
    term: 'BigQuery ML e Vector Search SQL',
    meaning: 'Estensioni native di BigQuery che consentono di invocare modelli Gemini tramite funzioni SQL come ML.GENERATE_TEXT e di eseguire ricerche semantiche vettoriali direttamente sulle tabelle.',
    practice: 'Elimina la costruzione di pipeline ETL esterne quando i testi da classificare o incrociare risiedono già nel data warehouse aziendale.'
  },
  {
    term: 'Browser Subagent',
    meaning: 'Subagente specializzato di Google Antigravity che pilota un browser integrato isolato per navigare pagine reali, compilare moduli, verificare il DOM e collaudare interfacce web.',
    practice: 'Sostituisce i controlli ciechi via terminale quando bisogna verificare davvero che una pagina renderizzata in JavaScript funzioni come la vedrebbe l\'utente.'
  },
  {
    term: 'Cloud Audit Logs',
    meaning: 'Registri immutabili di Google Cloud che tracciano chi ha fatto cosa, dove e quando, distinguendo tra modifiche amministrative Admin Activity e letture o chiamate ai dati Data Access.',
    practice: 'Indispensabili per audit di sicurezza, conformità GDPR e ricostruzione forense delle chiamate verso modelli e segreti in produzione.'
  },
  {
    term: 'Cloud Billing Budget Alert',
    meaning: 'Soglie di controllo finanziario nella Google Cloud Console che inviano avvisi progressivi al raggiungimento di percentuali di spesa reale o prevista e possono pubblicare eventi su Pub/Sub.',
    practice: 'Regola aurea: nessun progetto AI va acceso senza un budget mensile configurato al cinquanta, novanta e cento per cento prima della prima chiamata API.'
  },
  {
    term: 'Cloud Run',
    meaning: 'Piattaforma serverless di Google Cloud per eseguire contenitori web e backend AI che scalano istantaneamente da zero a migliaia di istanze fatturando solo il tempo effettivo di elaborazione.',
    practice: 'È il cavallo di battaglia per pubblicare API di agenti, proxy sicuri per la Live API e applicazioni web full-stack senza amministrare macchine virtuali.'
  },
  {
    term: 'CMEK (Customer-Managed Encryption Keys)',
    meaning: 'Chiavi crittografiche gestite dal cliente in Cloud KMS per cifrare dati a riposo, indici vettoriali, prompt in cache e log su Vertex AI mantenendo la facoltà di revoca immediata.',
    practice: 'Richiesto in ambito bancario, sanitario e farmaceutico quando la policy interna impone il controllo diretto del ciclo di vita delle chiavi crittografiche.'
  },
  {
    term: 'Code Execution (Gemini Tool)',
    meaning: 'Strumento nativo della Gemini API che permette al modello di scrivere ed eseguire codice Python in una sandbox isolata Google per calcolare risultati matematici o analizzare tabelle.',
    practice: 'Abilitalo ogni volta che la risposta richiede calcoli finanziari, statistiche, conversioni o grafici esatti: i modelli linguistici non devono mai fare aritmetica a memoria.'
  },
  {
    term: 'Colab Compute Units',
    meaning: 'Unità di calcolo prepagate o incluse nei piani Colab Pro, Pro+ e Google AI Pro o Ultra con validità fino a novanta giorni, scalate a velocità variabile in base alla GPU o TPU allocata.',
    practice: 'Sviluppa e pulisci i dati su CPU gratuita e commuta su GPU L4 o A100 solo per il ciclo pesante, disconnettendo subito il runtime a fine corsa per non bruciare unità a vuoto.'
  },
  {
    term: 'Colab Enterprise',
    meaning: 'Ambiente di notebook Python gestito dentro Vertex AI e BigQuery Studio che unisce l\'interfaccia Colab a permessi IAM, Runtime Template in rete VPC privata senza IP pubblico e schedulazioni headless.',
    practice: 'È il passaggio obbligatorio appena un notebook elabora dati personali reali dei clienti o deve girare in automatico ogni notte senza presidio umano.'
  },
  {
    term: 'Colab Secrets (userdata)',
    meaning: 'Caveau cifrato personale laterale di Google Colab che custodisce chiavi API e token fuori dal file .ipynb, esponendoli al codice Python solo tramite userdata.get sui quaderni autorizzati.',
    practice: 'Impedisce la fuga accidentale di GEMINI_API_KEY quando condividi un notebook su Google Drive o lo pubblichi in un repository GitHub.'
  },
  {
    term: 'Context Caching',
    meaning: 'Meccanismo implicito o esplicito della Gemini API e di Vertex AI che memorizza in memoria veloce un lungo prefisso di token già elaborato, abbattendo costi e tempi sulle chiamate successive.',
    practice: 'Fondamentale quando interroghi decine di volte lo stesso manuale tecnico, codice base o video lungo con domande diverse nella stessa ora.'
  },
  {
    term: 'Data Science Agent (Colab)',
    meaning: 'Agente analitico basato su Gemini integrato in Google Colab che ispeziona dataset grezzi, propone un piano di analisi, scrive ed esegue celle Python, corregge gli errori e sintetizza i risultati.',
    practice: 'Chiedigli sempre come primo passo un profilo di qualità dei dati con valori nulli, duplicati ed estremi anomali prima di accettare grafici o modelli predittivi.'
  },
  {
    term: 'Files API (Google AI Studio)',
    meaning: 'Servizio di caricamento temporaneo di file multimodali pesanti come video, registrazioni audio lunghe e PDF voluminosi per referenziarli tramite URI nelle chiamate alla Gemini API.',
    practice: 'Evita di codificare decine di megabyte in Base64 a ogni singola richiesta HTTP e consente di riutilizzare lo stesso file su più domande consecutive.'
  },
  {
    term: 'Firebase App Check',
    meaning: 'Scudo di attestazione che verifica che le richieste verso Firebase AI Logic o verso un backend Cloud Run provengano davvero dalla tua app autentica e da un dispositivo legittimo.',
    practice: 'Obbligatorio quando chiami modelli generativi da app mobile o PWA client-side per impedire a script abusivi di consumare la tua quota.'
  },
  {
    term: 'Firebase Genkit',
    meaning: 'Framework open-source di Google in TypeScript, Go e Python per costruire flussi AI osservabili, tipizzati e testabili localmente con interfaccia di ispezione dei passaggi integrata.',
    practice: 'Molto efficace per chi sviluppa in ecosistema Node.js e Firebase e vuole tracce chiare di prompt, recupero documenti e chiamate a strumenti.'
  },
  {
    term: 'Function Calling',
    meaning: 'Capacità dei modelli Gemini di riconoscere quando serve un\'azione esterna e restituire una richiesta strutturata col nome della funzione e gli argomenti validati anziché testo libero.',
    practice: 'Il modello non esegue mai l\'azione da solo: propone la chiamata, il tuo codice verifica i permessi, interroga il gestionale e restituisce l\'esito al modello.'
  },
  {
    term: 'Gemini Argon',
    meaning: 'Modello della famiglia Gemini disponibile in Google Antigravity per le organizzazioni su piano Gemini Enterprise tramite Google Cloud Console o Gemini Platform API.',
    practice: 'Usato nei contesti aziendali enterprise anche come modello pianificatore dentro Orchestrator sotto pieno controllo amministrativo cloud.'
  },
  {
    term: 'Gemini Carbon',
    meaning: 'Modello Gemini di frontiera ad altissima capacità disponibile sui piani professionali di Antigravity e tramite Gemini API per problemi architetturali e analitici complessi.',
    practice: 'Da riservare alle decisioni progettuali difficili, alle revisioni di sicurezza profonde o al ruolo di pianificatore in coppia con un esecutore veloce.'
  },
  {
    term: 'Gemini Enterprise',
    meaning: 'Offerta aziendale di punta su Google Cloud che unifica ricerca interna, piattaforma agenti Vertex AI, governance centralizzata IAM, audit log e modelli dedicati per grandi organizzazioni.',
    practice: 'È il punto d\'arrivo quando l\'adozione AI supera il singolo team e richiede integrazione SSO aziendale, contratti cloud e controllo granulare dei dati.'
  },
  {
    term: 'Gemini Helium',
    meaning: 'Modello Gemini rapido e ad alta efficienza progettato in Antigravity e Gemini API per esecuzione focalizzata, flussi di codifica ad alta frequenza e subagenti paralleli.',
    practice: 'Disponibile su tutti i piani Antigravity e scelto di default come esecutore veloce di Orchestrator per massimizzare reattività e risparmio di quota.'
  },
  {
    term: 'Gemini Hydrogen',
    meaning: 'Modello Gemini versatile disponibile su tutti i piani di Google Antigravity con livelli di ragionamento regolabili fino a Extra e ruolo di esecutore di riserva per Orchestrator.',
    practice: 'Garantisce continuità operativa su qualunque livello di abbonamento anche quando un altro modello della linea è temporaneamente saturo.'
  },
  {
    term: 'Gemini Live API',
    meaning: 'Interfaccia streaming bidirezionale a bassa latenza via WebSocket e WebRTC per conversazioni vocali e visive in tempo reale con gestione nativa delle interruzioni dell\'utente.',
    practice: 'Permette di costruire esperienze conversazionali fluide in cui l\'utente mostra un oggetto o una schermata e parla senza premere invio.'
  },
  {
    term: 'Gemini Neon',
    meaning: 'Modello di punta per il ragionamento profondo in Google Antigravity e Gemini API, dotato di livelli di pensiero regolabili da Low fino a Extra per compiti multi-passo complessi.',
    practice: 'Ideale per progettare architetture, risolvere bug sottili su più file o fare da mente pianificatrice dentro Orchestrator sui piani Pro, Ultra, Team e PAYG.'
  },
  {
    term: 'Gemma 3',
    meaning: 'Famiglia di modelli open-weight leggeri e multimodali sviluppati da Google con la stessa ricerca di Gemini, scaricabili ed eseguibili su server propri, Cloud Run con GPU o dispositivi locali.',
    practice: 'La risposta giusta quando vincoli normativi estremi, assenza di rete o volumi altissimi su un singolo micro-compito impongono un modello autogestito.'
  },
  {
    term: 'Gems (Google Workspace)',
    meaning: 'Assistenti Gemini personalizzati con istruzioni fisse e file di riferimento su Google Drive, riutilizzabili e condivisibili con i colleghi dentro l\'interfaccia Gemini e Workspace.',
    practice: 'Ottimi per standardizzare attività ripetitive di team come la revisione di offerte commerciali o la formattazione di verbali senza scrivere codice.'
  },
  {
    term: 'Gen AI Evaluation Service',
    meaning: 'Servizio di Vertex AI che misura oggettivamente le risposte di un modello o di un agente contro metriche rubricate, dataset di riferimento e modelli giudici calibrati.',
    practice: 'Trasforma il cambio di un prompt o la migrazione a un modello più economico da scommessa soggettiva a decisione basata su punteggi confrontabili.'
  },
  {
    term: 'Google AI Studio',
    meaning: 'Ambiente web gratuito e veloce di Google per sperimentare con i modelli Gemini, configurare strumenti e schemi JSON, generare chiavi Gemini API ed esportare codice applicativo.',
    practice: 'È sempre la stazione numero due dopo NotebookLM: qui dimostri in mezz\'ora che il prompt funziona davvero prima di aprire un editor di codice.'
  },
  {
    term: 'Google Apps Script',
    meaning: 'Piattaforma JavaScript serverless integrata in Google Workspace che automatizza Sheets, Docs, Gmail, Calendar e Drive e può esporre Web App leggere collegate alla Gemini API.',
    practice: 'Permette a un singolo progettista di pubblicare strumenti interni completi a costo infrastrutturale zero, purché entro il limite di sei minuti per esecuzione.'
  },
  {
    term: 'Google Colab (Colaboratory)',
    meaning: 'Ambiente di notebook Python ospitato nel cloud Google con runtime Linux effimeri, accesso immediato a GPU e TPU e controllo remoto da terminale o agenti tramite google-colab-cli e colab-mcp.',
    practice: 'Ideale per valutazioni batch di prompt, calcolo massivo di embedding ed esplorazione dati pesante, salvando sempre checkpoint su Google Drive o Cloud Storage.'
  },
  {
    term: 'Grounding con Google Search e Maps',
    meaning: 'Collegamento nativo che consente a Gemini di interrogare il motore di ricerca Google o i dati geografici di Google Maps restituendo fonti web verificabili e metadati di citazione.',
    practice: 'Indispensabile per domande su fatti recenti, prezzi aggiornati, normative appena pubblicate o verifica di indirizzi e orari reali.'
  },
  {
    term: 'Hooks (Antigravity)',
    meaning: 'Script o comandi dichiarati in hooks.json che Antigravity esegue automaticamente in punti precisi del ciclo di vita dell\'agente, ad esempio prima o dopo l\'uso di uno strumento.',
    practice: 'Servono come poka-yoke automatico per bloccare comandi pericolosi, formattare i file appena salvati o imporre controlli di sicurezza deterministici.'
  },
  {
    term: 'IAM (Identity and Access Management)',
    meaning: 'Sistema centralizzato di Google Cloud che governa chi (utente, gruppo o Service Account) ha il permesso di compiere quale specifica azione su quale singola risorsa cloud.',
    practice: 'Applica sempre il principio del privilegio minimo: un servizio che deve solo chiamare Gemini riceve il ruolo Vertex AI User e nient\'altro.'
  },
  {
    term: 'Imagen, Veo e Chirp',
    meaning: 'Modelli generativi specialistici di Google Cloud disponibili in Vertex AI rispettivamente per immagini fotorealistiche (Imagen), video ad alta definizione (Veo) e voce multilingue (Chirp).',
    practice: 'Si affiancano a Gemini tramite Model Garden quando il flusso richiede asset visivi editoriali, clip video di prodotto o trascrizione e sintesi vocale telefonica.'
  },
  {
    term: 'LoRA e QLoRA Fine-Tuning',
    meaning: 'Tecnica di adattamento efficiente che congela i miliardi di parametri di un modello come Gemma 3 (anche quantizzato a 4 bit in QLoRA) e allena solo piccole matrici aggiuntive su GPU.',
    practice: 'Usala in Colab per insegnare formato, stile o classificazione ultra-rapida dopo aver misurato la linea di base, mai per memorizzare fatti aziendali che cambiano ogni settimana.'
  },
  {
    term: 'MCP (Model Context Protocol)',
    meaning: 'Standard aperto configurabile tramite mcp_config.json che permette ad Antigravity e agli agenti AI di connettersi in modo uniforme a database, tracker, repository e strumenti esterni.',
    practice: 'Evita integrazioni artigianali su misura: colleghi un server MCP certificato e l\'agente ottiene subito strumenti tipizzati e documentati.'
  },
  {
    term: 'Mind Map (NotebookLM)',
    meaning: 'Rappresentazione grafica ad albero interattivo generata automaticamente da NotebookLM per esplorare i concetti chiave e le relazioni trasversali presenti nelle fonti caricate.',
    practice: ' Preziosa quando entri in un dominio nuovo: cliccando sui rami scopri subito sottotemi nascosti e apri domande mirate su ciascun nodo.'
  },
  {
    term: 'Model Armor',
    meaning: 'Servizio di sicurezza di Google Cloud che filtra in ingresso e in uscita i prompt e le risposte dei modelli per bloccare prompt injection, jailbreak, URL malevoli e dati sensibili PII.',
    practice: 'Da interporre davanti a qualsiasi agente esposto a clienti esterni o alimentato con email, ticket e documenti provenienti da terze parti.'
  },
  {
    term: 'Model Garden',
    meaning: 'Catalogo unificato dentro Vertex AI che raccoglie oltre duecento modelli tra quelli proprietari Google, quelli di partner come Anthropic Claude e quelli open-source pronti al deploy.',
    practice: 'Offre un unico contratto di fatturazione e sicurezza Google Cloud anche quando un caso d\'uso specifico beneficia del confronto tra architetture diverse.'
  },
  {
    term: 'Model Routing',
    meaning: 'Strategia architetturale e FinOps che smista automaticamente le richieste semplici a un modello rapido ed economico e inoltra solo i casi ambigui o complessi a un modello di punta.',
    practice: 'Riduce spesso dell\'ottanta per cento la spesa mensile in token migliorando al contempo la velocità media percepita dagli utenti.'
  },
  {
    term: 'NotebookLM Enterprise',
    meaning: 'Edizione Google Cloud di NotebookLM governata tramite IAM, con residenza dei dati selezionabile, Cloud Audit Logs, identità aziendale federata e perimetro di sicurezza enterprise.',
    practice: 'La versione da adottare quando nei quaderni finiscono documenti riservati di ricerca, gare d\'appalto, fascicoli legali o procedure regolamentate.'
  },
  {
    term: 'Orchestrator (Antigravity)',
    meaning: 'Modalità di Google Antigravity che accoppia un grande modello di ragionamento per l\'analisi e la pianificazione con un modello rapido come Gemini Helium per l\'esecuzione del codice.',
    practice: 'Coniuga la visione architetturale dei modelli migliori con la velocità operativa e la parsimonia di quota nei cicli intensi di modifica e test.'
  },
  {
    term: 'Plugins (Antigravity)',
    meaning: 'Pacchetti definiti da plugin.json che raggruppano in un\'unica unità installabile Skills, Rules, configurazioni MCP e strumenti CLI autenticati via OAuth verso servizi esterni.',
    practice: 'Consentono di collegare in sicurezza all\'ambiente di lavoro Google Drive, Sheets, Docs, Gmail, Calendar, GitHub o Google Cloud.'
  },
  {
    term: 'Progressive Disclosure',
    meaning: 'Principio del sistema di personalizzazione di Antigravity per cui l\'agente vede inizialmente solo nome e descrizione delle Skills e carica l\'intero manuale SKILL.md solo se serve.',
    practice: 'Mantiene leggera, focalizzata ed economica la finestra di contesto anche quando il workspace dispone di decine di procedure specialistiche.'
  },
  {
    term: 'Progetto Google Cloud (GCP Project)',
    meaning: 'Contenitore fondamentale della Google Cloud Console che isola risorse, API abilitate, permessi IAM, quote di utilizzo e imputazione dei costi di fatturazione.',
    practice: 'Separa sempre almeno due progetti distinti — sviluppo e produzione — così nessun test può consumare la quota o leggere i segreti dell\'ambiente vivo.'
  },
  {
    term: 'Prompt Injection Indiretta',
    meaning: 'Attacco in cui istruzioni ostili nascoste dentro una pagina web, un PDF o un\'email letta dall\'agente tentano di ingannare il modello per fargli eseguire azioni non volute.',
    practice: 'Si mitiga trattando ogni contenuto esterno come dato non fidato, filtrando con Model Armor e chiedendo conferma esplicita prima di operazioni irreversibili.'
  },
  {
    term: 'Provisioned Throughput',
    meaning: 'Capacità di calcolo riservata a canone fisso su Vertex AI che garantisce una banda costante di token al secondo e latenze prevedibili senza subire contese nei picchi globali.',
    practice: 'Conviene rispetto al consumo a contatore Pay-As-You-Go quando un processo critico aziendale ha volumi alti, stabili e vincoli severi di tempo di risposta.'
  },
  {
    term: 'Quote RPM e TPM',
    meaning: 'Limiti operativi applicati da Google AI Studio e Google Cloud sul numero massimo di richieste al minuto (RPM) e di token elaborati al minuto (TPM) per modello e regione.',
    practice: 'Vanno monitorate nella Cloud Console e gestite nel codice con ritentativi a attesa crescente exponential backoff quando compare l\'errore HTTP 429.'
  },
  {
    term: 'RAG Engine (Vertex AI)',
    meaning: 'Framework gestito su Vertex AI per orchestrare l\'ingestione, la suddivisione in frammenti chunking, la creazione di embedding e il recupero contestuale da archivi documentali.',
    practice: 'Ideale quando vuoi il controllo fine su come vengono tagliati e interrogati i documenti tecnici senza gestire server di indicizzazione.'
  },
  {
    term: 'Rules (GEMINI.md e AGENTS.md)',
    meaning: 'File Markdown gerarchici letti da Google Antigravity nella radice del progetto o nelle sottocartelle per imporre convenzioni di codice, vincoli architetturali e divieti locali.',
    practice: 'Scrivi regole brevi, verificabili e specifiche del repository: evitano di dover ripetere a ogni chat come vanno scritti i test o formattati i dati.'
  },
  {
    term: 'ScaNN (Vector Search 2.0)',
    meaning: 'Algoritmo sviluppato da Google Research alla base di Vertex AI Vector Search capace di cercare i vicini semantici più prossimi tra miliardi di vettori in pochi millisecondi.',
    practice: 'Entra in gioco su cataloghi e-commerce enormi, banche dati brevettuali o archivi multimediali dove una ricerca vettoriale ordinaria diventerebbe lenta o costosa.'
  },
  {
    term: 'Secret Manager',
    meaning: 'Servizio centralizzato di Google Cloud per archiviare chiavi API, password, certificati e token con controllo accessi IAM, rotazione delle versioni e tracciamento delle letture.',
    practice: 'Inietta i segreti direttamente come variabili protette a runtime su Cloud Run: zero file .env dimenticati su disco o caricati per sbaglio su GitHub.'
  },
  {
    term: 'Service Account',
    meaning: 'Identità non umana di Google Cloud assegnata a un\'applicazione, a un contenitore Cloud Run o a un agente affinché si autentichi verso altre API Google senza credenziali personali.',
    practice: 'Crea un Service Account dedicato per ogni singolo microservizio invece di riusare l\'account predefinito con permessi troppo larghi.'
  },
  {
    term: 'Skills (SKILL.md)',
    meaning: 'Pacchetti procedurali salvati in .agents/skills/ che insegnano a Google Antigravity un flusso operativo passo-passo completo di script, modelli di riferimento e controlli.',
    practice: 'Quando noti che spieghi all\'agente per la terza volta la stessa procedura di rilascio o audit, trasformala in una Skill riutilizzabile.'
  },
  {
    term: 'Source-Grounded AI',
    meaning: 'Paradigma in cui il modello risponde attingendo esclusivamente ai documenti forniti dall\'utente nel perimetro attivo e allega riferimenti puntuali ai passaggi originali.',
    practice: 'È il cuore di NotebookLM e delle architetture RAG serie: se l\'informazione non c\'è nelle fonti, il sistema dichiara l\'assenza anziché indovinare.'
  },
  {
    term: 'Structured Outputs (JSON Schema)',
    meaning: 'Vincolo formale della Gemini API che obbliga il motore di decodifica a produrre esclusivamente un oggetto JSON conforme allo schema di tipi, campi obbligatori ed enumerazioni dichiarato.',
    practice: 'Elimina alla radice i crash del software causati da risposte discorsive impreviste, campi rinominati a fantasia o virgole mancanti.'
  },
  {
    term: 'Thinking Budget e Thinking Level',
    meaning: 'Controllo della quantità di ragionamento interno che un modello Gemini dedica a scomporre e verificare un problema prima di emettere la risposta finale visibile.',
    practice: 'Impostalo basso o minimo per estrazioni e traduzioni veloci; alzalo a High o Extra su matematica, diagnosi di codice intricato e pianificazione strategica.'
  },
  {
    term: 'URL Context (Gemini Tool)',
    meaning: 'Strumento nativo della Gemini API che consente al modello di scaricare e leggere direttamente il contenuto aggiornato di indirizzi web specifici passati nella richiesta.',
    practice: 'Perfetto per analizzare una pagina di documentazione ufficiale o una scheda prodotto precisa senza costruire uno scraper dedicato.'
  },
  {
    term: 'Vertex AI Search',
    meaning: 'Motore chiavi in mano di ricerca e risposta generativa aziendale su Google Cloud che automatizza OCR, estrazione, indicizzazione, controllo accessi e citazioni su PDF, siti e BigQuery.',
    practice: 'È la via più rapida per mettere in piedi in pochi giorni una ricerca documentale interna affidabile prima ancora di valutare pipeline RAG su misura.'
  },
  {
    term: 'Workload Identity Federation',
    meaning: 'Meccanismo di fiducia crittografica che consente a sistemi esterni come GitHub Actions di ottenere token temporanei Google Cloud senza mai generare né salvare chiavi statiche a lunga scadenza.',
    practice: 'È lo standard moderno per tutte le pipeline di deploy automatico verso Cloud Run e Vertex AI: nessuna chiave statica da rubare o ruotare a mano.'
  },
  {
    term: 'Agent Assist vs Conversational Agents vs Insights',
    meaning: 'Triade operativa della Customer Engagement Suite: Conversational Agents parla direttamente col cliente via voce o chat, Agent Assist affianca in tempo reale l\'operatore umano durante la chiamata e Conversational Insights analizza a posteriori tutte le conversazioni concluse.',
    practice: 'Negli scenari di contact center guarda chi riceve l\'output e quando: prima o al posto dell\'umano è Conversational Agents, durante la chiamata umana è Agent Assist, dopo su grandi volumi è Insights.'
  },
  {
    term: 'Agent Platform AutoML e Feature Store',
    meaning: 'Servizi della Gemini Enterprise Agent Platform (ex Vertex AI) per addestrare modelli tabellari o visivi sulle proprie etichette senza ingegneri ML (AutoML) e per servire le stesse feature coerenti tra training e produzione (Feature Store).',
    practice: 'Usa AutoML quando hai dati etichettati specifici di dominio ma nessun team data science; usa Feature Store per eliminare il disallineamento tra addestramento ed esercizio.'
  },
  {
    term: 'Agent Search (ex Vertex AI Search)',
    meaning: 'Nome aggiornato 2026 nella certificazione Generative AI Leader per il motore chiavi in mano di ricerca generativa e RAG pre-costruito destinato a siti web e applicazioni rivolte ai clienti.',
    practice: 'Ricorda la coppia d\'esame: per i dipendenti che cercano tra SharePoint, Jira e Drive usa Gemini Enterprise; per i clienti che cercano sul tuo portale o e-commerce usa Agent Search.'
  },
  {
    term: 'AI Hypercomputer',
    meaning: 'Architettura infrastrutturale integrata di Google Cloud che combina acceleratori TPU e GPU, rete ad altissima velocità, software ottimizzato e modelli flessibili di consumo on-demand o riservato.',
    practice: 'Rappresenta il primo dei cinque livelli del panorama Gen AI: un\'impresa lo noleggia a consumo tramite Google Cloud anziché immobilizzare capitali in data center proprietari.'
  },
  {
    term: 'Anonimizzazione vs Pseudonimizzazione',
    meaning: 'L\'anonimizzazione rimuove in modo irreversibile ogni legame identificativo inclusi i quasi-identificatori come CAP e data di nascita; la pseudonimizzazione sostituisce i nomi con codici reversibili tramite una chiave custodita a parte.',
    practice: 'Se un dataset deve essere totalmente irriconoscibile per test o condivisione esterna serve l\'anonimizzazione; se a fine analisi devi riassociare l\'esito al cliente serve la pseudonimizzazione.'
  },
  {
    term: 'Customer Engagement Suite (CCAI e CCaaS)',
    meaning: 'Portafoglio Google Cloud per il servizio clienti (noto anche come Gemini Enterprise for Customer Experience) che unisce Contact Center as a Service telefonico cloud, Conversational Agents, Agent Assist e Conversational Insights.',
    practice: 'Può sostituire l\'intera telefonia on-premise con CCaaS elastico oppure innestare i soli moduli AI sopra una piattaforma contact center partner già esistente.'
  },
  {
    term: 'Document AI, Cloud Vision e Video Intelligence',
    meaning: 'API AI pre-addestrate di Google Cloud utilizzabili senza dati di training: Cloud Vision esegue OCR grezzo e classifica singole immagini, Document AI estrae campi strutturati da moduli e fatture, Video Intelligence traccia scene e oggetti nel tempo.',
    practice: 'Non confondere mai Vision OCR con Document AI: se devi estrarre coppie chiave-valore da contratti, bolle o moduli fiscali la scelta corretta è sempre Document AI.'
  },
  {
    term: 'Extensions vs Functions vs Data Stores vs Plugins',
    meaning: 'Tassonomia ufficiale degli strumenti per agenti: le Extensions chiamano API esterne eseguite direttamente dalla piattaforma, le Functions delegano la validazione ed esecuzione alla tua applicazione, i Data Stores forniscono grounding documentale e i Plugins estendono l\'agente in software terzi.',
    practice: 'Per operazioni delicate che muovono denaro o modificano record critici scegli sempre Functions, così il tuo codice applicativo controlla i permessi prima di eseguire.'
  },
  {
    term: 'Gemini Code Assist e Gemini Cloud Assist',
    meaning: 'Assistenti enterprise integrati rispettivamente negli IDE aziendali per scrivere, spiegare e revisionare codice rispettando la codebase privata (Code Assist) e nella Cloud Console per progettare, diagnosticare e ottimizzare risorse GCP (Cloud Assist).',
    practice: 'Affiancano Google Antigravity nelle grandi organizzazioni che desiderano assistenza governata da IAM e indennizzo enterprise dentro gli editor e la console cloud.'
  },
  {
    term: 'Prompting: Zero/Few-Shot, Chaining, CoT e ReAct',
    meaning: 'Famiglia di tecniche per guidare l\'output senza riaddestrare: Zero/One/Few-shot varia il numero di esempi, Prompt chaining spezza il flusso in tappe verificabili, Chain-of-Thought esplicita i passaggi logici e ReAct alterna ragionamento e uso di strumenti.',
    practice: 'È sempre la prima leva da applicare perché costa meno di tutte; ricorda però che né gli esempi né il Role prompting possono fornire fatti recenti mancanti, per i quali serve il Grounding.'
  },
  {
    term: 'SAIF (Secure AI Framework) e Security Command Center',
    meaning: 'SAIF è il quadro volontario Google in sei pilastri per proteggere l\'intero ciclo di vita ML da data poisoning, evasion e prompt injection; Security Command Center è la piattaforma centralizzata che rileva rischi di postura e minacce sull\'intera organizzazione Google Cloud.',
    practice: 'Combina sempre IAM a privilegio minimo, Security Command Center contro bucket o endpoint esposti, Model Armor sui prompt e filtri di permesso utente sugli indici RAG.'
  },
  {
    term: 'Temperature, Top-P e Top-K (Sampling)',
    meaning: 'Parametri di decodifica che regolano la scelta del token successivo: Temperature controlla la casualità complessiva, Top-P adatta dinamicamente il paniere di parole alla certezza del modello e Top-K fissa un numero rigido di candidati.',
    practice: 'Abbassare la Temperature rende le risposte più uniformi e ripetibili, ma non cura mai le allucinazioni dovute a conoscenza assente o superata.'
  }
];

module.exports = { DICTIONARY };
