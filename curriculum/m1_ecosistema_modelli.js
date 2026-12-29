'use strict';

// Modulo 1 — Geografia dell'ecosistema Google AI, modelli Gemini e scelta dello strumento
const m1 = {
  id: 'm1',
  number: 1,
  code: 'Modulo 1',
  title: 'Geografia dell\'ecosistema Google AI, modelli Gemini e scelta dello strumento',
  question: 'Come si incastrano NotebookLM, Google AI Studio, Google Antigravity e Google Cloud in una catena ordinata, quale modello scegliere e quali garanzie proteggono costi e dati?',
  summary: 'L\'ecosistema Google per l\'intelligenza artificiale funziona come uno stabilimento organizzato in quattro reparti specializzati. NotebookLM presidia lo studio documentale fondato sulle fonti. Google AI Studio funge da banco di prova rapido per tarare prompt, schemi JSON e chiamate Gemini API. Google Antigravity coordina squadre di agenti autonomi che scrivono, verificano e correggono software reale. Google Cloud, con Vertex AI e Cloud Run, porta i servizi in produzione sotto controllo IAM, audit e budget. Governare questa filiera richiede tre competenze decisive: abbinare il modello giusto al compito tra ragionamento profondo e velocità, padroneggiare l\'economia dei token multimodali con caching e lotti asincroni, e distinguere con precisione piani personali, licenze Google Workspace e contratti enterprise.',
  minutes: 48,
  chapters: [
    {
      id: 'm1c1',
      title: 'La linea in quattro reparti: NotebookLM, Google AI Studio, Antigravity e Google Cloud',
      paragraphs: [
        'Chi si avvicina all\'offerta Google per l\'intelligenza artificiale vede spesso una galassia di nomi che sembrano fare tutti lo stesso mestiere. In quasi ogni schermo compare una finestra di chat e risponde un modello Gemini. Se però si usa lo strumento sbagliato nella fase sbagliata, i progetti si incagliano subito. Si finisce per scrivere codice prima di aver chiarito le regole del processo. Oppure si paga un\'infrastruttura cloud complessa quando bastava un quaderno documentale condiviso col team.',
        'L\'intero ecosistema diventa limpido appena lo si legge come una <strong>linea produttiva in quattro reparti</strong> consecutivi. Il primo reparto è <strong>NotebookLM</strong>, chiamato anche Gemini Notebook: una camera di ricerca ancorata alle fonti. Qui si caricano PDF, capitolati, norme, fogli o video e si estraggono sintesi, glossari e casi limite con citazioni puntuali. Non si programma alcuna interfaccia grafica. Si costruisce invece la verità documentale verificabile prima di progettare qualsiasi automazione o regola di controllo.',
        'Il secondo reparto è <strong>Google AI Studio</strong>, il laboratorio sperimentale dei modelli e della Gemini API. Quando il dominio è chiaro, in AI Studio si collauda in mezz\'ora il contratto cognitivo. Si fissano le istruzioni di sistema, si regola il budget di ragionamento e si impone uno schema JSON rigoroso. Nello stesso schermo si misura quanti token consuma una pratica reale. Dal laboratorio esce così una ricetta verificata, economica ed esportabile direttamente in codice pulito.',
        'Il terzo reparto è <strong>Google Antigravity</strong>, la fabbrica multi-agente del software su App desktop, IDE, terminale e SDK Python. Qui gli agenti leggono il repository, pianificano l\'architettura, modificano i file, lanciano i test e controllano le pagine col browser integrato. Il quarto reparto è infine <strong>Google Cloud</strong>, con Cloud Console, <strong>Vertex AI</strong>, Cloud Run e l\'integrazione verso <strong>Google Workspace</strong> e Apps Script. Questo ultimo livello governa identità IAM, segreti, residenza europea dei dati e budget di esercizio.'
      ],
      code: {
        title: 'Flusso operativo standard tra i quattro reparti dell\'ecosistema Google AI',
        lines: [
          '1. NotebookLM       -> Dossier fonti, glossario verificato, estrazione regole e casi limite',
          '2. Google AI Studio -> Prototipo prompt, Thinking Budget, JSON Schema e stima token/costo',
          '3. Antigravity      -> Pianificazione /plan, scrittura codice, test CI e verifica Browser Subagent',
          '4. Google Cloud/GAS -> Deploy su Apps Script (scala micro) o Cloud Run + Vertex AI (scala enterprise)'
        ],
        note: 'Saltare i primi due reparti costringe gli agenti di sviluppo a indovinare sia le regole del dominio sia il formato esatto delle risposte AI.'
      },
      example: {
        title: 'Un ufficio gare che evita tre settimane di sviluppo inutile',
        text: 'Un responsabile commerciale vuole automatizzare la lettura dei bandi pubblici. Invece di chiedere subito un portale su misura, carica dieci bandi reali in <strong>NotebookLM</strong> e scopre in due ore che i requisiti bloccanti sono sempre otto. Verifica l\'estrazione dei soli otto campi in <strong>Google AI Studio</strong> con uno schema JSON fisso e infine usa <strong>Antigravity</strong> per incapsularla in una leggera Web App collegata a un foglio Google.'
      },
      table: {
        title: 'Mappa di responsabilità dei quattro reparti principali',
        headers: ['Reparto', 'Mestiere principale', 'Output concreto di fine fase', 'Sintomo di uso fuori ruolo'],
        rows: [
          ['NotebookLM', 'Studio e sintesi chiusa sui documenti caricati', 'Mappa concetti, regole citate, FAQ e requisiti puliti', 'Tentare di usarlo come API applicativa o database multi-utente'],
          ['Google AI Studio', 'Taratura modelli, prompt, strumenti e schemi JSON', 'Prompt validato, JSON Schema funzionante e stima costi', 'Incorporare la chiave gratuita del laboratorio nel codice cliente'],
          ['Google Antigravity', 'Ingegneria software assistita da squadre di agenti', 'Repository versionato, test verdi, Artifacts di collaudo', 'Usarlo per studiare PDF normativi grezzi senza obiettivi software'],
          ['Google Cloud e Vertex AI', 'Esecuzione sicura, scalabile e governata in produzione', 'Servizi Cloud Run, agenti ADK, IAM, audit log e budget', 'Allestire progetti e pipeline complesse per un esperimento di un\'ora']
        ]
      },
      choice: {
        choice: 'Attraversare in sequenza NotebookLM e Google AI Studio prima di aprire il cantiere software in Antigravity o su Google Cloud.',
        alternative: 'Aprire subito l\'editor di codice e costruire applicazione, database e prompt contemporaneamente per tentativi.',
        why: 'Separare la comprensione delle fonti e la taratura del modello dalla scrittura del codice riduce drasticamente i rifacimenti architetturali.',
        tradeoff: 'Richiede una o due ore iniziali di preparazione disciplinata prima di vedere la prima schermata grafica dell\'applicazione.'
      }
    },
    {
      id: 'm1c2',
      title: 'La famiglia di modelli Gemini e Gemma 3: ragionamento profondo, velocità e pesi aperti',
      paragraphs: [
        'Scegliere genericamente «Gemini» non basta, proprio come in logistica non basta spedire un mezzo senza distinguere tra un furgone agile e un autoarticolato. Google articola i suoi motori cognitivi in linee complementari per capacità di ragionamento, latenza di risposta, consumo di quota e libertà di installazione. Abbinare il calibro del modello alla difficoltà effettiva della singola operazione è la prima leva tecnica ed economica di chi progetta sistemi AI sostenibili nel tempo.',
        'Nella fascia di punta per il ragionamento complesso operano <strong>Gemini Neon</strong> e <strong>Gemini Carbon</strong>, affiancati in ambito enterprise da <strong>Gemini Argon</strong>. Gemini Neon è il modello ammiraglio di Google Antigravity per problemi multi-passo, diagnosi di bug sottili su molti file e progettazione architetturale. Gemini Carbon presidia le analisi di frontiera ad altissima capacità sui piani professionali. Gemini Argon serve invece le organizzazioni su <strong>Gemini Enterprise</strong> tramite Google Cloud Console o Gemini Platform API dedicata.',
        'Sul versante della velocità operativa lavorano <strong>Gemini Helium</strong>, <strong>Gemini Hydrogen</strong> e <strong>Gemini 3.8 Flash</strong>. Gemini Helium è costruito per l\'esecuzione focalizzata, i flussi di codifica ad alta frequenza e i subagenti paralleli. È disponibile su tutti i piani Antigravity ed è l\'esecutore predefinito di Orchestrator. Gemini Hydrogen garantisce continuità universale come motore versatile e riserva automatica, mentre Gemini 3.8 Flash domina nelle chiamate API ad alto volume con risposte in frazioni di secondo.',
        'Completano il catalogo due famiglie specialistiche e il controllo fine del pensiero interno. <strong>Gemini Live</strong> gestisce sessioni audio e video bidirezionali in tempo reale con interruzione vocale naturale. <strong>Gemma 3</strong> offre invece modelli multimodali leggeri a <em>pesi aperti</em> eseguibili su GPU proprie, Cloud Run o dispositivi isolati dalla rete. Sui modelli di ragionamento la profondità si governa inoltre su quattro livelli di thinking — <strong>Low</strong>, <strong>Medium</strong>, <strong>High</strong> ed <strong>Extra</strong> — da tenere bassi sulle estrazioni rapide e alti su architettura e matematica.'
      ],
      formulas: [
        {
          title: 'Costo medio ponderato con strategia di Model Routing a due livelli',
          expr: 'Costo medio per richiesta = Quota traffico semplice × Costo modello rapido + Quota traffico complesso × Costo modello di punta',
          example: 'Se l\'85% delle richieste usa Gemini 3.8 Flash o Helium a 0,002 euro e solo il 15% scala su un modello di ragionamento profondo a 0,020 euro, il costo medio scende a 0,0047 euro: il 76% in meno rispetto a mandare tutto al modello maggiore.'
        }
      ],
      table: {
        title: 'Catalogo operativo dei modelli Gemini, linea Antigravity e Gemma 3',
        headers: ['Modello', 'Profilo operativo', 'Livelli di thinking', 'Impiego ideale in architettura'],
        rows: [
          ['Gemini Neon', 'Ammiraglio di ragionamento profondo multi-passo', 'Low, Medium, High, Extra', 'Pianificazione architetturale, refactoring multi-file e mente di Orchestrator'],
          ['Gemini Carbon', 'Modello di frontiera ad altissima capacità analitica', 'Low, Medium, High', 'Decisioni progettuali critiche, audit di sicurezza e sintesi complesse'],
          ['Gemini Argon', 'Modello enterprise governato su piattaforma cloud', 'Low, Medium, High', 'Flussi aziendali sotto Gemini Enterprise e controllo centralizzato GCP'],
          ['Gemini Helium', 'Esecutore rapido ad alta efficienza e parallelismo', 'Low, Medium, High, Extra', 'Scrittura codice ad alta frequenza, subagenti paralleli ed esecutore Orchestrator'],
          ['Gemini Hydrogen', 'Motore versatile universale e riserva operativa', 'Low, Medium, High, Extra', 'Continuità su tutti i piani e fallback automatico nei picchi di carico'],
          ['Gemini 3.8 Flash', 'Campione API per bassa latenza e grandi volumi', 'Budget regolabile via API', 'Estrazioni JSON massive, classificazione ticket, routing e assistenti veloci'],
          ['Gemini Live', 'Streaming nativo full-duplex voce, video e schermo', 'Ottimizzato per bassa latenza', 'Tutor vocali interattivi, supporto tecnico sul campo e copiloti a mani libere'],
          ['Gemma 3', 'Famiglia open-weight eseguibile su infrastruttura propria', 'Dipende dalla variante scelta', 'Ambienti disconnessi, sovranità fisica estrema o micro-compiti ad altissimo volume']
        ]
      },
      choice: {
        choice: 'Instradare l\'ottanta per cento delle richieste ordinarie su Gemini Helium o Gemini 3.8 Flash con thinking Low, riservando Gemini Neon o Carbon con thinking High ai soli snodi complessi.',
        alternative: 'Inviare indistintamente ogni richiesta al modello più grande con ragionamento Extra per non dover classificare i compiti.',
        why: 'Sulle operazioni ben definite di estrazione o modifica locale i modelli rapidi raggiungono la stessa precisione con una frazione della latenza e della quota.',
        tradeoff: 'Richiede di progettare una regola chiara di smistamento o di usare Orchestrator per separare pianificazione ed esecuzione.'
      }
    },
    {
      id: 'm1c3',
      title: 'Tokenizzazione multimodale, finestra di contesto lunga e matematica dei costi',
      paragraphs: [
        'I modelli generativi non leggono né fatturano a pagine o a megabyte, ma a <strong>token</strong>: unità elementari in cui viene scomposto ogni contenuto in ingresso e in uscita. In lingua italiana mille token equivalgono a circa settecento parole. I token generati in uscita costano sempre più di quelli letti in ingresso, perché il motore deve calcolarli uno dopo l\'altro in sequenza. Contenere la verbosità delle risposte è quindi il primo risparmio sia economico sia di latenza.',
        'La forza nativa di Gemini risiede nella <strong>tokenizzazione multimodale unificata</strong> dentro una finestra di contesto lunga fino a uno o due milioni di token. Documenti PDF, fotografie, audio e video entrano nello stesso spazio semantico del testo senza fragili catene esterne di OCR. Ogni formato ha un peso preciso da preventivare. Una pagina PDF nativa o un\'immagine standard pesa circa <strong>258 token</strong>, l\'audio incide per <strong>32 token al secondo</strong> e il video richiede circa <strong>260-300 token al secondo</strong>.',
        'Quando decine di richieste interrogano lo stesso manuale o lo stesso codice base, ripagare ogni volta l\'intero prefisso sarebbe uno spreco. Il <strong>Context Caching</strong> evita questa tassa con due modalità complementari. Il caching <em>implicito</em> scatta automaticamente quando più chiamate ravvicinate condividono l\'inizio esatto del prompt. Il caching <em>esplicito</em> registra invece il blocco in memoria per un tempo scelto, tagliando fino al settantacinque-novanta per cento il costo dei token letti a fronte di un piccolo canone orario.',
        'La seconda leva finanziaria decisiva è la <strong>Batch API</strong>, disponibile sia su Gemini API sia su Vertex AI. Tutte le elaborazioni prive di un utente fermo davanti allo schermo in attesa immediata vanno spostate su code asincrone. Accettando il completamento del lotto entro una finestra programmata fino a ventiquattro ore, Google applica uno <strong>sconto netto del cinquanta per cento</strong> sui token. Inoltre il carico batch viaggia su corsie separate senza consumare le quote al minuto del servizio vivo.'
      ],
      formulas: [
        {
          title: 'Equazione completa del costo di una lavorazione multimodale con caching e batch',
          expr: 'Costo netto = [Token nuovi input × Tariffa in + Token in cache × Tariffa cache + Ore cache × Tariffa sosta + Token output × Tariffa out] × Fattore Batch (0,5 se asincrono, 1 se sincrono)',
          example: 'Interrogare 100 volte in un\'ora un dossier tecnico da 200.000 token: senza cache si pagherebbero 20 milioni di token in ingresso. Con Context Caching esplicito si carica il dossier una volta sola e le 100 domande leggono i token scontati risparmiando oltre tre quarti della spesa.'
        },
        {
          title: 'Stima rapida dell\'ingombro multimodale in finestra di contesto',
          expr: 'Token multimodali ≈ Pagine PDF × 258 + Minuti audio × 1.920 + Minuti video × 16.000 + Parole testo × 1,35',
          example: 'Un fascicolo con 40 pagine PDF illustrate (10.320 token), 15 minuti di nota vocale (28.800 token) e 3.000 parole di verbale (4.050 token) occupa circa 43.170 token: meno del 5% di una finestra da un milione.'
        }
      ],
      example: {
        title: 'Riclassificazione notturna di cinquantamila schede prodotto',
        text: 'Un distributore deve arricchire cinquantamila articoli con attributi tecnici uniformi partendo da schede PDF e foto. Eseguendo il flusso in tempo reale al mattino saturerebbe le quote al minuto e pagherebbe tariffa piena. Inviando invece un file JSONL alla <strong>Batch API</strong> alle ventidue di sera con le istruzioni lunghe in cache, dimezza subito la fattura e trova il catalogo pronto alle sette del mattino.'
      },
      table: {
        title: 'Pesi indicativi in token e leve di abbattimento dei costi sulla Gemini API',
        headers: ['Elemento o meccanismo', 'Ordine di grandezza in token o sconto', 'Quando incide davvero', 'Accorgimento progettuale'],
        rows: [
          ['Testo e codice sorgente', 'Circa 1,3 – 1,4 token per parola italiana', 'Prompt lunghi, log prolissi e risposte verbose', 'Imporre risposte JSON concise per tagliare i costosi token in uscita'],
          ['Documenti PDF e immagini', 'Circa 258 token per pagina o riquadro base', 'Capitolati lunghi, fatture scansionate, foto da cantiere', 'Ritagliare o ridimensionare foto enormi se non serve leggere micro-testi'],
          ['Audio e video nativi', 'Circa 32 tok/s audio · circa 260-300 tok/s video', 'Riunioni registrate, ispezioni video, corsi filmati', 'Usare solo la traccia audio se la componente visiva del video è superflua'],
          ['Context Caching', 'Fino al 75-90% di risparmio sui token letti da cache', 'Decine di domande sullo stesso corpus entro pochi minuti o ore', 'Mettere sempre le parti fisse in testa al prompt per favorire anche la cache implicita'],
          ['Batch API asincrona', '50% di sconto su input e output rispetto al sincrono', 'Back-office, cataloghi, analisi storiche e valutazioni notturne', 'Separare rigorosamente i flussi interattivi utente dai job di sfondo']
        ]
      },
      choice: {
        choice: 'Posizionare tutte le istruzioni stabili e i documenti di riferimento all\'inizio del prompt sfruttando Context Caching e dirottare su Batch API ogni carico non interattivo.',
        alternative: 'Rimescolare l\'ordine del prompt a ogni chiamata ed eseguire elaborazioni massive con cicli di chiamate sincrone immediate.',
        why: 'Mantenere il prefisso stabile attiva il risparmio automatico ed esplicito della cache, mentre il batch dimezza il costo senza intaccare le quote degli utenti attivi.',
        tradeoff: 'La cache esplicita ha un costo orario di mantenimento da spegnere a fine turno e il batch non restituisce l\'esito nell\'istante dell\'invio.'
      }
    },
    {
      id: 'm1c4',
      title: 'Piani, quote e confini di riservatezza dei dati',
      paragraphs: [
        'Uno degli errori più pericolosi in azienda consiste nel confondere le regole degli account personali con quelle dei domini organizzativi. Quote, crediti aggiuntivi e riservatezza dei documenti seguono infatti due binari rigorosamente separati. Da un lato operano gli account individuali legati ai piani consumer <strong>Google One</strong> per uso privato. Dall\'altro operano i profili aziendali governati tramite <strong>Google Workspace</strong> e <strong>Google Cloud</strong>, dove i pacchetti e i collegamenti d\'acquisto consumer non si applicano mai.',
        'Sugli account Google personali esistono quattro livelli: <strong>Free</strong>, <strong>Google AI Plus</strong>, <strong>Google AI Pro</strong> e <strong>Google AI Ultra</strong>. I profili Free e Plus offrono una quota settimanale di base con modelli efficienti come Gemini Helium e Hydrogen. I piani pagati Pro e Ultra aggiungono finestre sia a cinque ore sia settimanali e sbloccano modelli di punta come Gemini Neon e Carbon. Solo su questi account personali è possibile acquistare crediti Google One supplementari tramite il comando di gestione crediti.',
        'Nei domini Google Workspace un utente privo di licenza specifica dispone al massimo di una ridotta <strong>Antigravity Starter Quota</strong>. Per i team da uno a duecento persone esistono i piani <strong>Team Standard</strong> e <strong>Team Premium</strong> di Gemini for business. Ciascun utente ottiene finestre individuali non condivise a cinque ore e sette giorni, con capacità pari a una volta o cinque volte un piano Pro. L\'amministratore governa accessi, modelli terzi ed eventuali crediti prepagati a consumo nella <strong>Gemini Admin Console</strong>.',
        'Per chi preferisce il consumo puro a contatore o scala sull\'intera impresa esistono <strong>Workspace Pay-As-You-Go</strong>, <strong>Google Cloud Project Pay As You Go</strong> e <strong>Gemini Enterprise</strong> con quote condivise in pool. Altrettanto netto è il confine sulla privacy. Nel piano gratuito sperimentale di Google AI Studio i prompt possono essere rivisti per migliorare i prodotti: lì non vanno mai inseriti dati reali. Nei piani API a pagamento, in Vertex AI, in Gemini Enterprise e su Google Workspace gestito, i dati del cliente <strong>non addestrano mai i modelli</strong>.'
      ],
      table: {
        title: 'Confronto tra piani personali, Google Workspace e Google Cloud per quote e governance',
        headers: ['Famiglia di piano', 'Modello di quota e fatturazione', 'Dove si governa', 'Regola su privacy e addestramento modelli'],
        rows: [
          ['Account personale Free / AI Plus', 'Quota base settimanale; nessun accesso a Neon su Free/Plus', 'Impostazioni account personale Google', 'Piani consumer: mai usarli per dati aziendali soggetti a GDPR o segreto'],
          ['Account personale AI Pro / AI Ultra pagati', 'Finestre a 5 ore e 7 giorni più eventuali crediti Google One', 'Pannello personale e comando /credits su CLI', 'Adatto a professionisti individuali; per dati aziendali preferire Workspace o GCP'],
          ['Workspace Team Standard e Team Premium', 'Quota per singolo utente a 5 ore e 7 giorni (1x o 5x) più overage PAYG org', 'Google Admin Console e Gemini Admin Console', 'Telemetria disattivata su Workspace gestito; dati aziendali fuori dal training'],
          ['Workspace Pay-As-You-Go', 'Nessuna quota inclusa; consumo puro a token su crediti prepagati org', 'Gemini Admin Console organizzativa', 'Abilita anche modelli terzi su edizioni non Starter sotto governance admin'],
          ['GCP Pay As You Go e Gemini Enterprise', 'Fatturazione Cloud Billing a token oppure pool di quote enterprise', 'Google Cloud Console, IAM e Cloud Billing', 'Termini Google Cloud: zero addestramento sui dati cliente, regioni UE e audit log']
        ]
      },
      choice: {
        choice: 'Sperimentare sul piano gratuito solo con dati sintetici o pubblici, passando immediatamente a Google Workspace gestito, fatturazione API pagata o Vertex AI appena si toccano documenti reali.',
        alternative: 'Incollare contratti clienti o anagrafiche dipendenti dentro account gratuiti personali per risparmiare pochi euro durante il prototipo.',
        why: 'Una sola esposizione di dati reali su un canale consumer privo di contratto cloud viola le norme interne e il GDPR in modo non rimediabile a posteriori.',
        tradeoff: 'Richiede di collegare un profilo di fatturazione o far abilitare il piano dall\'amministratore nella Gemini Admin Console prima dei test su dati veri.'
      }
    },
    {
      id: 'm1c5',
      title: 'Matrice decisionale dell\'architetto: scegliere la combinazione minima per ogni problema',
      paragraphs: [
        'La tentazione più costosa nell\'ingegneria software moderna è costruire una cattedrale cloud per risolvere un semplice problema da blocco note. Ogni strato infrastrutturale aggiunto introduce chiavi segrete da proteggere, permessi da verificare, librerie da aggiornare e nuovi guasti possibili. Un progettista esperto dell\'ecosistema Google AI applica sempre la regola della <strong>combinazione minima sufficiente</strong>. Si sale al gradino superiore solo quando un limite fisico misurato rende davvero insufficiente il gradino inferiore.',
        'Il primo bivio dell\'albero Make-or-Buy distingue tra comprensione umana ed esecuzione software automatica. Se lo scopo è studiare documenti complessi, confrontare clausole o preparare briefing fedeli, la scelta giusta è fermarsi a <strong>NotebookLM</strong>. Se invece un team deve ripetere ogni giorno la stessa revisione redazionale su Docs o Gmail, basta configurare un assistente <strong>Gem</strong> condiviso su Google Workspace. Entrambe le strade richiedono zero codice applicativo e zero server da mantenere.',
        'Quando serve una vera applicazione operativa per un professionista o un piccolo reparto fino a dieci persone, entra in gioco la coppia <strong>Google Apps Script più Gemini API</strong> costruita con Antigravity. Finché i dati risiedono comodamente su Google Sheets e ogni singola operazione termina entro sei minuti, il beneficio economico è imbattibile. L\'ufficio applicativo gira gratis nell\'account Google, dialoga nativamente con Drive e posta elettronica e mantiene il canone fisso mensile a zero euro.',
        'Il passaggio a <strong>Cloud Run e Vertex AI</strong> diventa invece doveroso davanti a quattro soglie industriali precise. La prima è l\'apertura a decine di utenti contemporanei o clienti esterni. La seconda è la presenza di streaming continuo come un ponte per la Live API o lavorazioni lunghe in Python. La terza è un patrimonio di centinaia di migliaia di documenti da indicizzare con Vertex AI Search o RAG Engine. La quarta è l\'obbligo normativo di residenza europea, chiavi CMEK e Cloud Audit Logs.'
      ],
      code: {
        title: 'Albero rapido Make-or-Buy per scegliere lo stack minimo nell\'ecosistema Google',
        lines: [
          'Serve solo studiare fonti e fare Q&A citato?      -> SÌ: NotebookLM / NotebookLM Enterprise (0 codice)',
          'Serve standardizzare bozze ripetitive nel team?   -> SÌ: Workspace Gems su Docs/Drive (0 server)',
          'App interna <= 10 utenti, <= 6 min, dati Sheets?  -> SÌ: Apps Script + Gemini API costruita con Antigravity',
          'App esterna, streaming Live, RAG vasto o audit?   -> SÌ: Cloud Run + Vertex AI + Secret Manager + Model Armor'
        ],
        note: 'Ogni riga dell\'albero risolve in ore ciò che la riga successiva richiederebbe giorni a costruire e presidiare.'
      },
      example: {
        title: 'Tre problemi nella stessa azienda risolti con tre taglie diverse',
        text: 'Una media impresa manifatturiera adotta tre soluzioni nello stesso trimestre senza sprechi. L\'ufficio qualità carica i manuali ISO in <strong>NotebookLM Enterprise</strong> per gli audit interni. La logistica automatizza con <strong>Apps Script</strong> e Gemini 3.8 Flash la lettura giornaliera di venti bolle PDF in Google Sheets. L\'assistenza post-vendita pubblica invece su <strong>Cloud Run e Vertex AI</strong> il portale clienti attivo ventiquattro ore su ventiquattro.'
      },
      table: {
        title: 'Matrice comparativa delle quattro architetture tipo su Google AI',
        headers: ['Combinazione tecnologica', 'Tempo di messa in opera', 'Costo fisso infrastrutturale', 'Limite fisico che impone il salto'],
        rows: [
          ['NotebookLM o Workspace Gems', 'Da 15 minuti a 2 ore', 'Incluso nel piano utente o Workspace', 'Non espone API programmabili né logiche transazionali su database'],
          ['AI Studio + script locale o batch', 'Da 30 minuti a mezza giornata', '0\u00a0€ fissi; solo consumo token API', 'Gira sul PC del singolo operatore: non è un servizio condiviso sempre acceso'],
          ['Antigravity + Apps Script + Sheets', 'Da mezza giornata a 3 giorni', '0\u00a0€ fissi; pochi euro di token AI', 'Tetto di 6 minuti per esecuzione e bassa concorrenza di scrittura sul foglio'],
          ['Antigravity + Cloud Run + Vertex AI', 'Da 3 giorni a qualche settimana', 'Scala a zero; si paga solo uso reale cloud', 'Richiede disciplina su IAM, Secret Manager, Budget Alert e pipeline CI/CD']
        ]
      },
      choice: {
        choice: 'Partire sempre dalla soluzione a minor peso infrastrutturale e migrare a Cloud Run e Vertex AI solo davanti a vincoli misurati di concorrenza, durata, volume o conformità.',
        alternative: 'Impostare per principio microservizi containerizzati, database vettoriali e pipeline enterprise anche per un bisogno interno da dieci operazioni al giorno.',
        why: 'Consente di validare subito l\'utilità reale sul processo lavorativo evitando costi di manutenzione sproporzionati rispetto al beneficio.',
        tradeoff: 'Se uno strumento interno nato piccolo ha grande successo e decuplica gli utenti, andrà pianificata una migrazione ordinata verso Cloud Run.'
      }
    }
  ],
  caseStudy: {
    title: 'Dal caos di abbonamenti sparsi a una filiera unificata per uno studio di ingegneria di quaranta persone',
    context: 'Uno studio tecnico italiano usa chat AI personali scoordinate: i progettisti incollano estratti di capitolati su account gratuiti, uno sviluppatore esterno ha proposto un sistema RAG custom da trentamila euro e nessuno controlla quanto costeranno le chiamate API né dove finiscano i documenti riservati dei committenti.',
    steps: [
      {
        label: '1. Messa in sicurezza dei piani e del perimetro dati',
        detail: 'La direzione vieta l\'uso di account gratuiti consumer sui fascicoli clienti, attiva licenze Google Workspace con piani Team per i progettisti nella Gemini Admin Console e apre un progetto Google Cloud separato nella regione italiana per i servizi applicativi.'
      },
      {
        label: '2. Adozione di NotebookLM per lo studio delle gare',
        detail: 'Invece di commissionare subito il costoso motore RAG su misura, i capi commessa caricano norme tecniche e disciplinari di gara in quaderni dedicati, ottenendo risposte ancorate alle fonti con citazioni verificabili fin dalla prima settimana.'
      },
      {
        label: '3. Prototipo del contratto dati in Google AI Studio',
        detail: 'Per automatizzare il censimento delle prescrizioni impiantistiche, l\'architetto software valida in Google AI Studio uno schema JSON su Gemini 3.8 Flash e calcola che un capitolato da cento pagine illustrato pesa circa ventiseimila token.'
      },
      {
        label: '4. Costruzione con Antigravity e smistamento dei carichi',
        detail: 'Con Google Antigravity in modalità Orchestrator viene costruito un servizio leggero su Cloud Run che usa Context Caching per le domande ripetute sullo stesso fascicolo e invia alla Batch API notturna l\'indicizzazione dell\'archivio storico al cinquanta per cento di sconto.'
      }
    ],
    outcome: 'Lo studio risparmia i trentamila euro di sviluppo prematuro, azzera il rischio di addestramento sui documenti dei clienti, riduce da due giorni a due ore l\'analisi preliminare dei bandi e mantiene la spesa mensile di token sotto i quaranta euro.'
  },
  firstMoves: [
    'Classifica ogni nuova iniziativa AI collocandola in uno dei quattro reparti della linea e vieta di aprire un editor di codice prima di aver chiuso la verifica delle fonti e del prompt.',
    'Verifica oggi stesso con quale tipo di account il tuo team accede agli strumenti AI e separa nettamente gli account personali Google One dai profili aziendali Google Workspace e Google Cloud.',
    'Non inserire mai documenti reali di clienti o dipendenti nel piano gratuito sperimentale di Google AI Studio: usa dati sintetici per i test oppure collega subito la fatturazione protetta.',
    'Imposta come regola predefinita un modello rapido come Gemini Helium o Gemini 3.8 Flash con thinking contenuto, scalando a Gemini Neon o Carbon solo sui passaggi che falliscono un test oggettivo.',
    'Prima di approvare una funzione multimodale, stima su carta il peso in token moltiplicando pagine PDF per 258, minuti audio per 1.920 e minuti video per sedicimila.',
    'Metti sempre istruzioni di sistema, esempi fissi e documenti di riferimento in testa al prompt senza alterarli tra una chiamata e l\'altra, così da sfruttare il Context Caching.',
    'Sposta sulla Batch API scontata del cinquanta per cento qualunque classificazione, traduzione o estrazione documentale il cui risultato non debba apparire a schermo entro pochi secondi.'
  ]
};

module.exports = { m1 };
