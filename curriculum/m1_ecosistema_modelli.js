'use strict';

// Modulo 1 — Geografia dell'ecosistema Google AI, modelli Gemini e scelta dello strumento
const m1 = {
  id: 'm1',
  number: 1,
  code: 'Modulo 1',
  title: 'Geografia dell\'ecosistema Google AI, modelli Gemini e scelta dello strumento',
  question: 'Come si incastrano NotebookLM, Google AI Studio, Google Antigravity e Google Cloud in una catena ordinata, quale modello e profondità di ragionamento scegliere e quali confini proteggono costi e dati?',
  summary: 'L\'ecosistema Google per l\'intelligenza artificiale funziona come uno stabilimento organizzato in quattro reparti specializzati. NotebookLM presidia lo studio documentale fondato sulle fonti. Google AI Studio funge da banco di prova rapido per tarare prompt, schemi JSON e chiamate Gemini API. Google Antigravity coordina squadre di agenti autonomi che scrivono, verificano e correggono software reale. Google Cloud, con Vertex AI, Cloud Run e il collegamento ad Apps Script, porta i servizi in produzione sotto controllo IAM, audit e budget. Governare questa filiera richiede tre competenze decisive: abbinare modello e profondità di thinking al compito tra progettazione software ed esecuzione rapida, padroneggiare l\'economia dei token con caching e lotti asincroni, e separare nettamente account personali consumer — incluso Gemini Ultra — dai contratti protetti Google Workspace e Google Cloud.',
  minutes: 48,
  chapters: [
    {
      id: 'm1c1',
      title: 'La linea in quattro reparti: NotebookLM, Google AI Studio, Antigravity e Google Cloud',
      paragraphs: [
        'Chi si avvicina all\'offerta Google per l\'intelligenza artificiale vede spesso una galassia di nomi e sigle che sembrano fare tutti lo stesso mestiere. In quasi ogni schermo compare una finestra di chat e risponde un modello Gemini. Se però si usa lo strumento sbagliato nella fase sbagliata, i progetti si incagliano subito. Si finisce per scrivere codice prima di aver chiarito le regole del processo, oppure si paga un\'infrastruttura complessa quando bastava un quaderno documentale.',
        'L\'intero ecosistema diventa limpido appena lo si legge come una <strong>linea produttiva in quattro reparti</strong> e si traducono le sigle informatiche in oggetti di stabilimento. Il primo reparto è <strong>NotebookLM</strong>, la camera di ricerca ancorata alle fonti. Qui carichi leggi, contratti, listini PDF o registrazioni audio ed estrai regole, glossari e casi limite con citazioni verificabili, ad esempio per monitorare un decreto parlamentare o studiare un capitolato GS1.',
        'Il secondo reparto è <strong>Google AI Studio</strong>, il banco prova dei modelli. Qui costruisci il prototipo della chiamata <strong>API</strong>, cioè il documento di trasporto standard con cui due software si scambiano richieste. Nello stesso schermo fissi il <strong>JSON Schema</strong>: una scheda tecnica a caselle bloccate che obbliga l\'AI a restituire sempre gli stessi campi ordinati, come data, importo e categoria di una busta paga PDF.',
        'Il terzo reparto è <strong>Google Antigravity</strong>, la fabbrica software multi-agente su App, editor, terminale e <strong>SDK</strong> (la cassetta degli attrezzi per collegare codice Python o JavaScript). Qui gli agenti costruiscono intere Web App, PWA o Academy, lanciano i test e verificano le schermate nel browser. Il quarto reparto è <strong>Google Cloud</strong> con <strong>Vertex AI</strong>, Cloud Run e il ponte verso <strong>Google Workspace</strong>. Questo stabilimento mette in esercizio le app con badge d\'accesso <strong>IAM</strong>, registri di controllo e tetti di spesa.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'DIAGRAMMA DI FLUSSO · I 4 REPARTI',
        title: 'Dalla fonte grezza all\'applicazione viva: cosa entra e cosa esce da ogni reparto',
        caption: 'Traduzione rapida sigle: API = bolla di trasporto tra software · JSON Schema = modulo a campi fissi · SDK = kit di collegamento · IAM = badge di portineria.',
        nodes: [
          {
            icon: 'doc',
            tone: 'blue',
            step: '1 · STUDIO FONTI',
            title: 'NotebookLM',
            input: 'PDF, leggi, contratti, audio',
            action: 'Estrae regole e sintesi citate senza inventare',
            output: 'Dossier requisiti e glossario (es. studio DL 193)'
          },
          {
            icon: 'lab',
            tone: 'amber',
            step: '2 · BANCO PROVA',
            title: 'Google AI Studio',
            input: 'Regole + file campione',
            action: 'Tara prompt, modello e scheda JSON Schema',
            output: 'Ricetta API testata (es. lettura busta paga)'
          },
          {
            icon: 'bot',
            tone: 'green',
            step: '3 · FABBRICA CODICE',
            title: 'Google Antigravity',
            input: 'Specifica + JSON validato',
            action: 'Agenti scrivono backend, UI PWA e test CI',
            output: 'Repository collaudato su GitHub'
          },
          {
            icon: 'cloud',
            tone: 'slate',
            step: '4 · ESERCIZIO VIVO',
            title: 'Workspace e Google Cloud',
            input: 'App pronta + utenti reali',
            action: 'Esegue su Apps Script o Cloud Run con badge IAM',
            output: 'Servizio attivo H24 con costi e log sotto controllo'
          }
        ]
      },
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
      title: 'La famiglia di modelli Gemini e Gemma 3: Neon vs Carbon e profondità di ragionamento',
      paragraphs: [
        'Scegliere genericamente «Gemini» non basta, proprio come in logistica non basta spedire un mezzo senza distinguere tra un furgone agile e un autoarticolato. Google articola i suoi motori cognitivi in linee complementari per capacità di ragionamento, latenza di risposta, consumo di quota e libertà di installazione. Abbinare il calibro del modello alla difficoltà effettiva della singola operazione è la prima leva tecnica ed economica.',
        'Nella fascia di punta operano <strong>Gemini Neon</strong> e <strong>Gemini Carbon</strong>, affiancati in ambito cloud da <strong>Gemini Argon</strong>. La differenza pratica riguarda il tipo di cantiere: <strong>Neon</strong> è il capo-ingegnere progettato per l\'architettura software, i calcoli multi-passo, la caccia a bug sottili tra decine di file e il ruolo di mente pianificatrice in Orchestrator. <strong>Carbon</strong> è invece l\'analista e autore strutturato ad altissima capacità: eccelle quando devi sintetizzare domini vasti, progettare un\'intera Academy didattica coerente o condurre un audit strategico complesso.',
        'Sul versante della velocità operativa lavorano <strong>Gemini Helium</strong>, <strong>Gemini Hydrogen</strong> e <strong>Gemini 3.8 Flash</strong>. Gemini Helium è costruito per l\'esecuzione rapida del codice e i subagenti paralleli in Antigravity, mentre Gemini Hydrogen funge da motore versatile di riserva. Gemini 3.8 Flash è invece il motore ideale da inserire <em>dentro</em> le tue applicazioni quotidiane per classificare spese, leggere scontrini o far rispondere il Tutor AI in meno di due secondi.',
        'Completano il catalogo <strong>Gemini Live</strong> per la voce bidirezionale, <strong>Gemma 3</strong> a pesi aperti e il cursore della profondità di pensiero: <strong>Low</strong>, <strong>Medium</strong>, <strong>High</strong> ed <strong>Extra</strong>. Nelle operazioni ripetitive dentro un\'app già costruita, alzare il thinking non migliora la precisione e allunga solo l\'attesa: lì vince <em>Flash o Helium a livello Low</em>. Quando invece chiedi di <strong>costruire un nuovo software o scrivere un\'Academy completa</strong>, scegli <strong>Neon o Carbon con thinking High o Extra</strong>. Il modello pianifica così vincoli e casi limite prima di scrivere, azzerando gli scarti.'
      ],
      diagram: {
        kind: 'compare',
        badge: 'MAPPA VISIVA · MODELLI E THINKING',
        title: 'Quale modello e quale profondità di ragionamento scegliere in base al lavoro',
        caption: 'Regola d\'oro: investi Thinking High/Extra con Neon o Carbon mentre COSTRUISCI l\'app o l\'Academy; usa Flash o Helium con Thinking Low dentro l\'app quando GIRA ogni giorno.',
        zones: [
          {
            icon: 'brain',
            tone: 'blue',
            badge: 'COSTRUIRE SOFTWARE · THINKING HIGH / EXTRA',
            title: 'Gemini Neon (Capo-Ingegnere)',
            items: [
              'Architettura di nuove Web App e PWA multi-file',
              'Calcoli complessi (es. piano ammortamento mutuo variabile)',
              'Mente pianificatrice in coppia con Helium dentro Orchestrator'
            ],
            rule: 'Attesa più lunga a monte = zero bug strutturali a valle'
          },
          {
            icon: 'doc',
            tone: 'green',
            badge: 'AUTORE & STRATEGIA · THINKING HIGH',
            title: 'Gemini Carbon (Analista & Autore)',
            items: [
              'Progettazione e stesura completa di Academy formative',
              'Dossier direzionali, confronto normativo e audit sicurezza',
              'Massima ampiezza concettuale e tenuta stilistica'
            ],
            rule: 'Sceglilo per sintesi profonde e opere editoriali strutturate'
          },
          {
            icon: 'bolt',
            tone: 'amber',
            badge: 'DENTRO LE TUE APP · THINKING LOW',
            title: 'Gemini 3.8 Flash & Helium (Esecutori)',
            items: [
              '85% delle chiamate vive dentro le app già pubblicate',
              'Estrazione JSON da scontrini, buste paga e risposte Tutor AI',
              'Esecuzione veloce di modifiche codice già pianificate'
            ],
            rule: 'Thinking alto qui spreca solo secondi e quota senza guadagno'
          },
          {
            icon: 'phone',
            tone: 'slate',
            badge: 'SPECIALISTI · VOCE & PESI APERTI',
            title: 'Gemini Live & Gemma 3',
            items: [
              'Gemini Live: conversazione vocale istantanea (es. LinguaPulse)',
              'Gemma 3: modello aperto scaricabile su GPU propria o Colab',
              'Indipendenza da rete esterna o micro-classificazioni massive'
            ],
            rule: 'Si scelgono per canale vocale o sovranità fisica dell\'hardware'
          }
        ]
      },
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
          ['Gemini Neon', 'Ammiraglio di ragionamento profondo multi-passo', 'Low, Medium, High, Extra', 'Pianificazione architetturale software, bug multi-file e mente di Orchestrator'],
          ['Gemini Carbon', 'Modello di frontiera ad altissima capacità analitica', 'Low, Medium, High', 'Stesura Academy, audit di sicurezza, sintesi strategiche e testi complessi'],
          ['Gemini Argon', 'Modello enterprise governato su piattaforma cloud', 'Low, Medium, High', 'Flussi aziendali sotto Gemini Enterprise e controllo centralizzato GCP'],
          ['Gemini Helium', 'Esecutore rapido ad alta efficienza e parallelismo', 'Low, Medium, High, Extra', 'Scrittura codice ad alta frequenza, subagenti paralleli ed esecutore Orchestrator'],
          ['Gemini Hydrogen', 'Motore versatile universale e riserva operativa', 'Low, Medium, High, Extra', 'Continuità su tutti i piani e fallback automatico nei picchi di carico'],
          ['Gemini 3.8 Flash', 'Campione API per bassa latenza e grandi volumi', 'Budget regolabile via API', 'Motore interno delle app (JSON scontrini, Tutor AI, classificazioni rapide)'],
          ['Gemini Live', 'Streaming nativo full-duplex voce, video e schermo', 'Ottimizzato per bassa latenza', 'Tutor vocali interattivi, supporto tecnico sul campo e copiloti a mani libere'],
          ['Gemma 3', 'Famiglia open-weight eseguibile su infrastruttura propria', 'Dipende dalla variante scelta', 'Ambienti disconnessi, sovranità fisica estrema o micro-compiti su GPU Colab']
        ]
      },
      choice: {
        choice: 'Chiedere Neon o Carbon con thinking High/Extra per progettare nuove app o Academy, e incapsulare invece Gemini 3.8 Flash con thinking Low dentro le funzioni quotidiane delle app.',
        alternative: 'Usare un modello lento con ragionamento Extra per ogni micro-click dell\'utente, oppure chiedere un\'architettura software complessa a un modello leggero senza thinking.',
        why: 'Investe i secondi di ragionamento solo dove prevengono errori di progetto e mantiene istantanee ed economiche le app usate ogni giorno.',
        tradeoff: 'Richiede di distinguere consapevolmente la fase di cantiere costruttivo dalla fase di esercizio ripetitivo.'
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
      diagram: {
        kind: 'flow',
        badge: 'FLUSSO FINOPS · ECONOMIA DEI TOKEN',
        title: 'Come una richiesta multimodale attraversa i tre riduttori di costo',
        caption: 'Combinare prefisso fisso in cache, coda Batch notturna e risposta JSON corta riduce anche di cinque volte la spesa a parità di risultato.',
        nodes: [
          {
            icon: 'doc',
            tone: 'blue',
            step: '1 · PESO INGRESSO',
            title: 'Conversione in Token',
            input: 'Testo, PDF, foto, audio, video',
            action: '1 pag PDF o foto ≈ 258 tok · 1 min audio ≈ 1.920 tok',
            output: 'Conteggio esatto prima dell\'invio'
          },
          {
            icon: 'db',
            tone: 'green',
            step: '2 · CONTEXT CACHING',
            title: 'Memoria del Prefisso Fisso',
            input: 'Manuali e istruzioni ripetute',
            action: 'Rilegge dalla cache veloce senza ricalcolare tutto',
            output: 'Sconto fino al 75–90% sui token fissi'
          },
          {
            icon: 'bolt',
            tone: 'amber',
            step: '3 · CORSIA DI INVIO',
            title: 'Sincrono vs Batch API',
            input: 'Urgenza della risposta',
            action: 'Utente a schermo = immediato · Lavoro notturno = Batch 24h',
            output: 'Sconto netto del 50% su tutti i job Batch'
          },
          {
            icon: 'code',
            tone: 'slate',
            step: '4 · USCITA ASCIUTTA',
            title: 'JSON Compatto',
            input: 'Token output (i più costosi)',
            action: 'Elimina preamboli inutili con JSON Schema rigido',
            output: 'Risposta istantanea e bolletta minima'
          }
        ]
      },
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
      title: 'Piani, quote e confini di riservatezza dei dati: consumer vs enterprise',
      paragraphs: [
        'Uno degli errori più pericolosi consiste nel credere che pagare un abbonamento costoso su un account personale basti a ottenere la riservatezza contrattuale di un\'azienda. Quote, crediti e trattamento dei dati seguono infatti due binari giuridici opposti. Da un lato operano gli account personali @gmail.com legati ai piani consumer <strong>Google One</strong>. Dall\'altro operano i contratti professionali governati tramite <strong>Google Workspace aziendale</strong> e <strong>Google Cloud</strong>.',
        'Sugli account Google personali esistono quattro livelli: <strong>Free</strong>, <strong>Google AI Plus</strong>, <strong>Google AI Pro</strong> e <strong>Google AI Ultra</strong>. I piani pagati Pro e Ultra comprano più potenza e quote più ampie, sbloccando modelli ammiragli come Gemini Neon e Carbon e unità di calcolo per Colab. Tuttavia restano a tutti gli effetti <strong>contratti consumer individuali</strong>, progettati per l\'uso privato del singolo cittadino.',
        'Nei domini Google Workspace aziendali operano invece i piani <strong>Team Standard</strong>, <strong>Team Premium</strong> e <strong>Workspace Pay-As-You-Go</strong>. L\'amministratore li governa in modo centralizzato nella <strong>Gemini Admin Console</strong>. Sullo sviluppo applicativo e sulle integrazioni operano infine i progetti <strong>Google Cloud con fatturazione Pay-As-You-Go</strong> e l\'offerta <strong>Gemini Enterprise</strong>, con quote di calcolo condivise e audit completo.',
        'Il confine sulla privacy va quindi memorizzato senza zone grigie. Sull\'app Gemini consumer di un account personale — <strong>incluso un abbonamento pagato Gemini Ultra</strong> — e sul piano gratuito di AI Studio valgono le regole consumer. Se l\'attività delle app è attiva, i prompt possono migliorare i modelli: lì non vanno mai caricati dati aziendali o di clienti. La <strong>barriera contrattuale automatica zero-training</strong> scatta invece con una chiave <strong>Gemini API su progetto Cloud pagato</strong>, con <strong>Vertex AI</strong> o su <strong>Google Workspace Business ed Enterprise</strong>.'
      ],
      diagram: {
        kind: 'compare',
        badge: 'FIREWALL PRIVACY · DOVE FINISCONO I DATI',
        title: 'Pagare Gemini Ultra personale compra potenza, NON il contratto privacy aziendale',
        caption: 'Per proteggere i dati dentro le tue Web App su account personale basta collegare la chiave Gemini API a un Progetto Google Cloud con fatturazione Pay-As-You-Go attiva (Paid Tier).',
        zones: [
          {
            icon: 'alert',
            tone: 'red',
            badge: 'ZONA ROSSA · REGOLE CONSUMER',
            title: 'Chat Gemini Personale (Free, Pro e Ultra) + AI Studio Free',
            items: [
              'Account @gmail.com privato, anche con piano Google AI Ultra pagato',
              'Di default le conversazioni possono migliorare i prodotti e addestrare modelli',
              'Piano gratuito di AI Studio: i prompt possono essere revisionati da revisori'
            ],
            rule: 'VIETATO per dati aziendali, clienti, contratti o anagrafiche di terzi'
          },
          {
            icon: 'lock',
            tone: 'amber',
            badge: 'ZONA PONTE · SVILUPPATORE INDIPENDENTE',
            title: 'Chiave Gemini API su Progetto Cloud Pagato (Paid Tier)',
            items: [
              'Stesso account sviluppatore, ma progetto collegato a Cloud Billing attivo',
              'Scattano i Paid Services Terms: Google NON usa prompt né risposte per training',
              'Ideale per il backend delle tue PWA personali (es. Conto Economico, Tutor AI)'
            ],
            rule: 'Verifica nel pannello AI Studio che la chiave mostri la dicitura Paid Tier'
          },
          {
            icon: 'shield',
            tone: 'green',
            badge: 'ZONA VERDE · PERIMETRO AZIENDALE & GDPR',
            title: 'Google Workspace Business/Team, Vertex AI e Gemini Enterprise',
            items: [
              'Zero addestramento sui dati del cliente garantito per contratto enterprise',
              'Scelta regione europea (es. europe-west8 Milano), IAM e Cloud Audit Logs',
              'Data Processing Addendum GDPR per dati di dipendenti, fornitori e clienti'
            ],
            rule: 'OBBLIGATORIO per qualsiasi flusso di lavoro aziendale o multi-utente'
          }
        ]
      },
      table: {
        title: 'Confronto tra piani personali, API pagate, Google Workspace e Google Cloud',
        headers: ['Canale utilizzato', 'Cosa stai pagando davvero', 'I dati addestrano i modelli Google?', 'Cosa puoi caricarci in sicurezza'],
        rows: [
          ['App Gemini Free / Plus / Pro / Ultra personale', 'Capacità modelli e quote su account privato', 'Sì di default, salvo disattivazione attività consumer', 'Studio personale, codice open-source, testi non riservati'],
          ['Google AI Studio con chiave Free Tier', 'Laboratorio gratuito di prototipazione', 'Sì, i dati possono essere usati per migliorare il servizio', 'Solo esempi finti, dati sintetici o documenti pubblici'],
          ['Gemini API con Cloud Billing attivo (Paid Tier)', 'Consumo a token sotto termini API a pagamento', 'No: escluso contrattualmente dall\'addestramento', 'Backend delle tue app personali con segreti custoditi lato server'],
          ['Google Workspace Business / Team gestito', 'Licenza aziendale per utente con Admin Console', 'No: i contenuti restano nel dominio organizzativo', 'Documenti di lavoro, fogli, email e assistenti Gems di reparto'],
          ['Vertex AI / Gemini Enterprise su GCP', 'Infrastruttura enterprise regionale con SLA', 'No: isolamento completo, regione UE, IAM e CMEK', 'Produzione aziendale, dati clienti, sanità, finanza e supply chain']
        ]
      },
      choice: {
        choice: 'Non affidare mai segreti aziendali alla chat consumer anche se pagata Ultra, e agganciare sempre le chiavi Gemini API delle proprie app a un progetto Google Cloud con fatturazione attiva.',
        alternative: 'Presumere che il canone mensile di Google AI Ultra trasformi automaticamente la chat Gmail personale in un ambiente certificato GDPR per documenti dell\'azienda.',
        why: 'Nel mondo Google il regime di privacy dipende dal tipo di contratto (Consumer vs Cloud/Workspace Paid), non dal prezzo del pacchetto individuale.',
        tradeoff: 'Richiede due minuti per verificare in Google AI Studio che il progetto della chiave API sia effettivamente sul livello Paid e non sul livello Free.'
      }
    },
    {
      id: 'm1c5',
      title: 'Matrice decisionale dell\'architetto: scegliere la combinazione minima per ogni problema',
      paragraphs: [
        'La tentazione più costosa nell\'ingegneria moderna è costruire una cattedrale cloud per risolvere un problema da blocco note, oppure sbagliare calibro del modello. Ogni strato superfluo introduce chiavi da proteggere e nuovi guasti possibili. Al tempo stesso, un modello troppo pesante crea colli di bottiglia sui compiti veloci di smistamento, mentre un modello troppo leggero produce scarti logici nei calcoli strutturati. Vale sempre la regola della <strong>combinazione minima sufficiente</strong>.',
        'Il primo bivio dell\'albero decisionale esclude sempre gli account consumer non protetti per i dati reali e separa lo studio umano dal software automatico. Se devi capire norme, confrontare versioni di una legge o preparare un esame, ti fermi a <strong>NotebookLM</strong>. Se invece ripeti ogni giorno la stessa revisione testo su Docs o Gmail, basta un assistente <strong>Gem</strong> in Google Workspace: zero codice e zero server.',
        'Se guardi alle Web App personali e di piccolo team della tua suite — gestionale spese, diario palestra, dieta PWA o Academy Hub — la coppia <strong>Apps Script più Gemini 3.8 Flash più PWA statica</strong> è già l\'ottimo ingegneristico. Finché il database sta comodamente in Google Sheets e ogni chiamata dura meno di sei minuti, hai canone fisso a zero euro e manutenzione minima.',
        'Quando invece un\'architettura mostra la corda, il segnale è sempre fisico e misurabile. Se devi elaborare in blocco migliaia di PDF o calcolare vettori su GPU una volta a settimana, apri <strong>Google Colab</strong>. Se l\'app usa voce continua in tempo reale come la <strong>Live API</strong> o supera i sei minuti di calcolo, serve un salto di motore. Sali allora a <strong>Cloud Run e Vertex AI</strong>, indispensabili anche per decine di utenti esterni con SLA e audit bancari.'
      ],
      diagram: {
        kind: 'decision',
        badge: 'ALBERO DECISIONALE · AUDIT DELLE TUE APP',
        title: 'Quale architettura minima scegliere (con esempi reali dalla tua Suite)',
        caption: 'Scendi al gradino inferiore solo quando rispondi NO: ogni salto anticipato aggiunge complessità senza aumentare il valore.',
        gates: [
          {
            question: '1. Devi solo studiare documenti, leggi o manuali e fare domande citate senza creare un\'app?',
            yesTarget: 'NotebookLM (o NotebookLM Enterprise)',
            yesDetail: 'Zero codice e zero server. Ideale per dossier normativi, capitolati GS1 e preparazione esami.',
            noLabel: 'No, mi serve un flusso ripetitivo o un\'applicazione'
          },
          {
            question: '2. Ti basta generare o revisionare bozze ricorrenti dentro Docs, Gmail o Sheets?',
            yesTarget: 'Gem di Google Workspace',
            yesDetail: 'Istruzioni salvate una volta sola e condivise col team in 15 minuti senza scrivere software.',
            noLabel: 'No, mi serve una Web App / PWA con interfaccia e archivio dati'
          },
          {
            question: '3. App personale o piccolo team (<= 10 utenti), dati su Sheets e singola operazione sotto i 6 minuti?',
            yesTarget: 'PWA + Apps Script + Gemini 3.8 Flash (Paid API)',
            yesDetail: 'Scelta perfetta per Conto Economico, MultiGym, Dieta Peppa e Academy Hub: 0\u00a0€ fissi di server!',
            noLabel: 'No, ho lotti pesanti su GPU oppure streaming/utenti elevati'
          },
          {
            question: '4. È un calcolo pesante a lotti su Python o GPU (es. 5.000 PDF, analisi dati, embedding) non H24?',
            yesTarget: 'Google Colab (GPU L4) o Colab Enterprise',
            yesDetail: 'Accendi la GPU per 10 minuti, salvi il risultato su Drive o BigQuery e spegni subito.',
            noLabel: 'No, è un servizio vivo H24 ad alta concorrenza o bassa latenza'
          }
        ],
        fallback: {
          title: 'Cloud Run + Vertex AI + Secret Manager + Model Armor',
          detail: 'Obbligatorio per streaming vocale continuo Live API (es. evoluzione real-time di LinguaPulse), portali clienti esterni e compliance enterprise.'
        }
      },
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
          ['Google Colab / script batch GPU', 'Da 30 minuti a mezza giornata', '0\u00a0€ fissi o Compute Units a consumo', 'Sessione temporanea per lotti: non è un backend web sempre acceso'],
          ['Antigravity + Apps Script + Sheets', 'Da mezza giornata a 3 giorni', '0\u00a0€ fissi; pochi centesimi di token API', 'Tetto di 6 minuti per esecuzione e bassa concorrenza di scrittura sul foglio'],
          ['Antigravity + Cloud Run + Vertex AI', 'Da 3 giorni a qualche settimana', 'Scala a zero; si paga solo uso reale cloud', 'Richiede disciplina su IAM, Secret Manager, Budget Alert e pipeline CI/CD']
        ]
      },
      choice: {
        choice: 'Mantenere su PWA più Apps Script e Gemini Flash le app personali leggere, usando Neon/Carbon solo per progettarle e riservando Cloud Run ai soli flussi oltre i sei minuti o in streaming.',
        alternative: 'Riscrivere su server dedicati e database costosi applicazioni personali che girano già in due secondi a costo zero su fogli Google.',
        why: 'Un\'architettura semplice che rispetta già tutti i vincoli di latenza, sicurezza API e volume non è «fatta male»: è ingegneria snella ad altissimo rendimento.',
        tradeoff: 'Richiede di monitorare la crescita delle righe nei fogli e la durata degli script per sapere in anticipo quando un singolo servizio merita il salto a Cloud Run.'
      }
    }
  ],
  caseStudy: {
    title: 'Dal caos di abbonamenti sparsi a una filiera unificata per uno studio di ingegneria di quaranta persone',
    context: 'Uno studio tecnico italiano usa chat AI personali scoordinate: i progettisti incollano estratti di capitolati su account consumer personali, uno sviluppatore esterno ha proposto un sistema RAG custom da trentamila euro e nessuno controlla quanto costeranno le chiamate API né dove finiscano i documenti riservati dei committenti.',
    steps: [
      {
        label: '1. Messa in sicurezza dei piani e del perimetro dati',
        detail: 'La direzione vieta l\'uso di chat consumer personali sui fascicoli clienti, attiva licenze Google Workspace con piani Team per i progettisti nella Gemini Admin Console e apre un progetto Google Cloud separato nella regione italiana per le chiavi API pagate.'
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
        detail: 'Con Google Antigravity in modalità Orchestrator (Neon pianificatore + Helium esecutore) viene costruito un servizio leggero su Cloud Run che usa Context Caching per le domande ripetute e invia alla Batch API notturna l\'archivio storico al cinquanta per cento di sconto.'
      }
    ],
    outcome: 'Lo studio risparmia i trentamila euro di sviluppo prematuro, azzera il rischio di addestramento sui documenti dei clienti, riduce da due giorni a due ore l\'analisi preliminare dei bandi e mantiene la spesa mensile di token sotto i quaranta euro.'
  },
  firstMoves: [
    'Classifica ogni nuova iniziativa AI collocandola in uno dei quattro reparti della linea e vieta di aprire un editor di codice prima di aver chiuso la verifica delle fonti e del prompt.',
    'Ricorda che anche un abbonamento pagato Gemini Ultra personale segue le regole consumer: per proteggere i dati usa sempre Google Workspace aziendale o chiavi Gemini API su Progetto Cloud con fatturazione attiva.',
    'Quando chiedi ad Antigravity di creare una nuova app o un\'Academy seleziona Gemini Neon o Carbon con thinking High o Extra; dentro il codice delle app usa invece Gemini 3.8 Flash con thinking Low.',
    'Non ricostruire su Cloud Run un\'app personale che gira entro sei minuti e vive bene su Google Sheets: la coppia PWA più Apps Script a zero euro fissi è già la taglia corretta.',
    'Prima di approvare una funzione multimodale, stima su carta il peso in token moltiplicando pagine PDF per 258, minuti audio per 1.920 e minuti video per sedicimila.',
    'Metti sempre istruzioni di sistema, esempi fissi e documenti di riferimento in testa al prompt senza alterarli tra una chiamata e l\'altra, così da sfruttare il Context Caching.',
    'Sposta sulla Batch API scontata del cinquanta per cento qualunque classificazione, traduzione o estrazione documentale il cui risultato non debba apparire a schermo entro pochi secondi.'
  ]
};

module.exports = { m1 };
