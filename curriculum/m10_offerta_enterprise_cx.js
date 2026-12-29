'use strict';

// Modulo 10 — Fondamenti Gen AI Leader 2026, mappa Gemini Enterprise, Customer Engagement Suite e API pre-addestrate
const m10 = {
  id: 'm10',
  number: 10,
  code: 'Modulo 10',
  title: 'Fondamenti Gen AI Leader 2026, mappa Gemini Enterprise, Customer Engagement Suite e API pre-addestrate',
  question: 'Come si collegano i fondamenti del Machine Learning, la qualità dei dati, la nuova nomenclatura Google Cloud 2026, la suite per i contact center e le API pre-addestrate nelle decisioni d\'esame e d\'impresa?',
  summary: 'Governare l\'adozione aziendale dell\'intelligenza artificiale richiede anzitutto confini concettuali netti tra Machine Learning predittivo, NLP tradizionale e Gen AI creativa, lungo i cinque livelli ufficiali che vanno dall\'infrastruttura AI Hypercomputer fino alle applicazioni pronte. La qualità del risultato dipende dalla natura dei dati — dove conta il contenuto e mai il contenitore — e dalle sei dimensioni che prevengono bias e fallimenti silenziosi. Con la convergenza Google Cloud 2026, Vertex AI evolve in Gemini Enterprise Agent Platform, affiancando Gemini Enterprise per i dipendenti, Agent Search per i clienti esterni e gli assistenti Code e Cloud Assist. Sul fronte relazione clienti, la Customer Engagement Suite articola Conversational Agents, CCaaS, Agent Assist e Conversational Insights, mentre Extensions, Functions, Data Stores, API pre-addestrate e AutoML completano l\'arsenale.',
  minutes: 55,
  chapters: [
    {
      id: 'm10c1',
      title: 'Fondamenti ML vs Gen AI, i cinque livelli del panorama AI e il ciclo MLOps',
      paragraphs: [
        'Nel lessico esecutivo occorre distinguere quattro cerchi concentrici. L\'<strong>Intelligenza Artificiale</strong> è la disciplina ampia dei sistemi che imitano capacità cognitive. Il <strong>Machine Learning predittivo</strong> impara dai dati storici per classificare o stimare numeri futuri, come il rischio di abbandono di un cliente, senza creare contenuti inediti. L\'<strong>NLP non generativo</strong> analizza testi esistenti per estrarre entità o punteggi di sentimento. La <strong>Generative AI</strong> produce invece testo, codice, immagini, audio o video originali attraverso quattro verbi di valore aziendale: <strong>Creare</strong>, <strong>Sintetizzare</strong>, <strong>Scoprire</strong> e <strong>Automatizzare</strong>.',
        'I modelli apprendono secondo tre paradigmi fondamentali. L\'apprendimento <strong>supervisionato</strong> usa coppie di input ed etichette note per insegnare previsioni accurate. Quello <strong>non supervisionato</strong> esplora dati privi di etichette per scovare gruppi nascosti o anomalie contabili. L\'apprendimento <strong>per rinforzo</strong> ottimizza una strategia tramite ricompense e penalità successive, ed è alla base di <strong>RLHF</strong> per allineare i modelli generativi alle preferenze umane. Sul piano architetturale i modelli linguistici autoregressivi generano un token dopo l\'altro, mentre i <strong>modelli di diffusione</strong> come <strong>Imagen</strong> e <strong>Veo</strong> scolpiscono immagini e video rimuovendo rumore passo dopo passo.',
        'Non va inoltre confuso un modello <em>multilingue</em>, che padroneggia molte lingue umane nello stesso formato testuale, con un modello <em>multimodale</em> capace di incrociare testo, immagini, audio e video. Google organizza l\'intero panorama Gen AI in <strong>cinque livelli ufficiali</strong> dal basso verso l\'alto. Alla base sta <strong>Infrastructure</strong>, con AI Hypercomputer, TPU e GPU noleggiabili a consumo senza immobilizzare capitali. Salendo troviamo <strong>Models</strong> con Gemini, Gemma, Imagen e Veo, poi <strong>Platforms</strong> con Gemini Enterprise Agent Platform, Model Garden e Agent Search, quindi <strong>Agents</strong> autonomi e in cima <strong>Applications</strong> pronte all\'uso.',
        'Anche sulla sovranità fisica del modello l\'esame distingue due scelte opposte. <strong>Gemma</strong> offre <em>pesi aperti</em> scaricabili che l\'azienda può modificare ed eseguire ovunque in autonomia. Al contrario, eseguire <strong>Gemini su Google Distributed Cloud</strong> porta il modello proprietario gestito da Google direttamente nel data center isolato del cliente per obblighi normativi, senza mai cederne i pesi. Questa chiarezza permette di negoziare con precisione requisiti di sicurezza, manutenzione e proprietà intellettuale.',
        'Qualunque modello vive infine dentro un <strong>ciclo MLOps ricorsivo</strong> scandito in cinque stazioni consecutive. Si parte da <strong>Ingestion</strong> dei flussi grezzi con Pub/Sub e Cloud Storage e <strong>Preparation</strong> su Dataflow e BigQuery, proseguendo con <strong>Training</strong>, <strong>Deployment</strong> e <strong>Management</strong> continuo. Nell\'ultima fase si sorveglia il <strong>Model Drift</strong>, cioè il degrado dovuto al mutare delle abitudini reali rispetto ai dati storici. Per evitare l\'incoerenza tra addestramento ed esercizio, detta <em>training-serving skew</em>, si centralizzano le variabili calcolate dentro <strong>Agent Platform Feature Store</strong>.'
      ],
      diagram: {
        kind: 'layers',
        badge: 'ARCHITETTURA UFFICIALE',
        title: 'I cinque livelli del panorama Gen AI su Google Cloud',
        caption: 'Dall\'applicazione pronta in cima fino ai chip dedicati alla base, governati dal ciclo MLOps continuo.',
        layers: [
          { icon: 'office', tone: 'green', tag: 'LIVELLO 5 · APPLICATIONS', title: 'Soluzioni pronte per utenti e contact center', detail: 'Gemini app, Gemini for Workspace, Gemini Enterprise e Customer Engagement Suite.', meta: 'Adozione immediata' },
          { icon: 'bot', tone: 'blue', tag: 'LIVELLO 4 · AGENTS', title: 'Agenti autonomi multi-passo', detail: 'Sistemi con ragionamento, memoria e strumenti per orchestrare processi completi.', meta: 'Azione guidata' },
          { icon: 'cloud', tone: 'amber', tag: 'LIVELLO 3 · PLATFORMS', title: 'Gemini Enterprise Agent Platform', detail: 'Model Garden, Agent Studio, Agent Search, Feature Store e monitoraggio Model Drift.', meta: 'Sviluppo e MLOps' },
          { icon: 'brain', tone: 'slate', tag: 'LIVELLO 2 · MODELS', title: 'Modelli fondazionali e pesi aperti', detail: 'Gemini multimodale, Gemma open-weight scaricabile, Imagen e Veo a diffusione.', meta: 'Motori cognitivi' },
          { icon: 'gpu', tone: 'red', tag: 'LIVELLO 1 · INFRASTRUCTURE', title: 'AI Hypercomputer, TPU e GPU a consumo', detail: 'Acceleratori elastici nel cloud Google o isolati in sede con Google Distributed Cloud.', meta: 'Potenza fisica' }
        ]
      },
      formulas: [
        {
          title: 'Condizione di coerenza MLOps contro il training-serving skew e il drift',
          expr: 'Affidabilità nel tempo = Definizioni identiche in Feature Store (Training = Serving) + Riaddestramento o nuovo Grounding appena Drift > Soglia',
          example: 'Se la variabile «spesa media 30 giorni» include i resi in addestramento su BigQuery ma li esclude nel codice online, il modello sbaglia subito in produzione: Feature Store serve esattamente la stessa formula a entrambi.'
        }
      ],
      code: {
        title: 'I cinque livelli del panorama Gen AI e la pipeline MLOps su Google Cloud',
        lines: [
          'Livello 5 Applications   -> Gemini app, Gemini for Workspace, Customer Engagement Suite',
          'Livello 4 Agents         -> Agenti autonomi multi-passo con memoria, ragionamento e strumenti',
          'Livello 3 Platforms      -> Gemini Enterprise Agent Platform, Model Garden, Agent Search',
          'Livello 2 Models         -> Gemini, Gemma (open-weight), Imagen e Veo (diffusione)',
          'Livello 1 Infrastructure -> AI Hypercomputer, TPU e GPU on-demand su rete Google Cloud',
          'Ciclo MLOps              -> Ingestion (Pub/Sub, GCS) -> Prep (Dataflow, BQ) -> Train -> Deploy -> Manage'
        ],
        note: 'Il ciclo ML è ricorsivo: i segnali raccolti in Management riaprono Ingestion e Preparation quando il mondo esterno cambia.'
      },
      table: {
        title: 'Confronto tra paradigmi di apprendimento e architetture nei casi d\'esame',
        headers: ['Paradigma o famiglia', 'Dato richiesto in ingresso', 'Meccanismo chiave', 'Caso aziendale tipico'],
        rows: [
          ['ML supervisionato predittivo', 'Storico con etichetta bersaglio nota', 'Minimizza l\'errore tra previsione ed etichetta reale', 'Stimare il prezzo di un immobile o classificare spam'],
          ['ML non supervisionato', 'Dati grezzi privi di etichette', 'Raggruppa per somiglianza o isola punti anomali', 'Segmentare clienti ignoti o scovare transazioni insolite'],
          ['Rinforzo e RLHF', 'Ambiente o giudici umani che premiano', 'Massimizza la ricompensa cumulativa per tentativi', 'Allineare il tono sicuro di un LLM o guidare robotica'],
          ['Diffusione (Imagen e Veo)', 'Prompt descrittivo o immagine guida', 'Denoising iterativo a partire da rumore casuale', 'Generare foto prodotto editoriali e spot video coerenti']
        ]
      },
      choice: {
        choice: 'Usare ML predittivo supervisionato quando serve un numero o una classe storica precisa, riservando la Gen AI ai compiti di creazione, sintesi, scoperta e automazione linguistica o multimodale.',
        alternative: 'Sostituire modelli statistici tabellari veloci ed economici con un grande modello generativo per prevedere serie numeriche pure.',
        why: 'Un modello predittivo tabellare offre accuratezza calibrata, spiegabilità matematica e costi centesimali sulle previsioni strutturate.',
        tradeoff: 'Richiede di mantenere in azienda una bacheca ordinata dove convivono modelli predittivi classici e agenti generativi.'
      }
    },
    {
      id: 'm10c2',
      title: 'Tipi di dati, etichettatura e le sei dimensioni della qualità dati',
      paragraphs: [
        'La prima trappola da disinnescare nella strategia dati riguarda la differenza tra <strong>dati strutturati</strong> e <strong>dati non strutturati</strong>. I dati strutturati seguono uno schema rigido di campi numerici, date e codici interrogabili con calcoli esatti. I dati non strutturati comprendono invece testo libero, email, contratti PDF, fotografie, registrazioni vocali e filmati. La regola aurea stabilisce che <strong>conta il contenuto e mai il contenitore</strong>. Diecimila recensioni scritte a parole libere restano dati non strutturati anche quando risiedono ordinate dentro una colonna di una tabella SQL.',
        'Un secondo asse totalmente indipendente dalla struttura distingue i <strong>dati etichettati</strong> dai <strong>dati non etichettati</strong>. Possono esistere tabelle strutturate senza etichetta e fotografie non strutturate perfettamente etichettate. Nell\'ingegneria ML un\'<strong>etichetta</strong> è esclusivamente la risposta corretta del compito che vogliamo insegnare al modello, come «fattura duplicata» o «saldatura difettosa». Un numero di matricola, l\'identificativo del file, la data di caricamento o l\'autore del documento sono semplici metadati tecnici e non costituiscono mai un\'etichetta di addestramento.',
        'Con i modelli generativi la scarsa igiene dei dati diventa ancora più insidiosa perché il sistema <strong>fallisce in silenzio</strong>. Un programma tradizionale alimentato con un campo sporco si arresta con un messaggio d\'errore esplicito che allerta subito i tecnici. Un modello linguistico alimentato con procedure obsolete o contraddittorie non va invece in crash: confeziona una risposta grammaticalmente impeccabile, sicura nel tono e del tutto errata nei fatti, ingannando chi non controlla le fonti.',
        'Occorre inoltre sfatare un equivoco diffuso nei reparti operativi: un modello in produzione <strong>non impara dalle richieste che serve in inferenza</strong>. I suoi pesi matematici sono congelati al momento del rilascio. Se un utente corregge in chat una tariffa sbagliata, quella correzione vale solo dentro la finestra temporanea della conversazione corrente e scompare per tutti gli altri colleghi. Per rendere stabile una conoscenza nuova occorre aggiornare il Data Store di grounding, modificare il prompt di sistema o avviare un ciclo dedicato di fine-tuning.',
        'Per valutare un patrimonio informativo prima di qualunque progetto AI si applicano le <strong>sei dimensioni ufficiali della qualità dati</strong>. La <strong>Completezza</strong> verifica sia l\'assenza di buchi nei campi critici sia l\'equilibrio tra tutti i segmenti reali: sottogruppi di utenti o casi sottorappresentati generano direttamente <em>bias</em> sistematici nelle risposte. Seguono la <strong>Coerenza</strong> tra sistemi diversi, la <strong>Rilevanza</strong> rispetto all\'obiettivo, la <strong>Disponibilità</strong> tecnica e legale, il <strong>Formato</strong> leggibile dalle macchine e il <strong>Costo</strong> sostenibile di raccolta, pulizia ed etichettatura.'
      ],
      diagram: {
        kind: 'compare',
        badge: 'MATRICE DATI E QUALITÀ',
        title: 'Classificare correttamente i dati ed evitare i fallimenti silenziosi',
        caption: 'Tre distinzioni fondamentali che decidono la scelta del modello e prevengono bias nascosti in produzione.',
        bridge: { label: 'PRINCIPIO CARDINE IN PRODUZIONE', detail: 'I pesi in inferenza sono congelati: una correzione scritta in chat non aggiorna il modello per gli altri utenti.' },
        zones: [
          {
            icon: 'db',
            tone: 'blue',
            badge: 'CONTENUTO ≠ CONTENITORE',
            title: 'Strutturati vs Non strutturati',
            items: [
              'Strutturati: numeri, importi, codici e date tabellari',
              'Non strutturati: testo libero, PDF, foto, audio e video',
              'Note testuali salvate in una colonna SQL restano non strutturate'
            ],
            rule: 'Classifica sempre ciò che c\'è dentro la cella.'
          },
          {
            icon: 'check',
            tone: 'amber',
            badge: 'VERA ETICHETTA ≠ METADATO',
            title: 'Etichettati vs Non etichettati',
            items: [
              'Etichetta ML: risposta bersaglio da prevedere (es. «guasto»)',
              'ID riga, timestamp o nome autore non sono mai etichette',
              'Struttura ed etichettatura sono due assi indipendenti'
            ],
            rule: 'Verifica l\'esistenza della variabile target prima del training.'
          },
          {
            icon: 'shield',
            tone: 'green',
            badge: 'LE 6 DIMENSIONI QUALITÀ',
            title: 'Scudo contro bias e allucinazioni',
            items: [
              'Completezza su tutti i sottogruppi e Coerenza tra reparti',
              'Rilevanza per lo scopo e Disponibilità legale/tecnica',
              'Formato leggibile dalle macchine e Costo sostenibile'
            ],
            rule: 'Fonti vecchie producono errori fluidi senza crash.'
          }
        ]
      },
      example: {
        title: 'La colonna SQL ingannevole e il bias nascosto nei reclami regionali',
        text: 'Una banca esporta da BigQuery una colonna contenente cinquantamila note libere di reclamo: pur uscendo da un database relazionale, il team la tratta correttamente come <strong>dato non strutturato non etichettato</strong>. Prima di addestrare un classificatore controlla la <strong>Completezza</strong> e scopre che mancano quasi tutti i ticket del canale mobile giovane: colmare quel vuoto evita un grave bias generazionale in produzione.'
      },
      table: {
        title: 'Le sei dimensioni ufficiali della qualità dati nella valutazione Gen AI',
        headers: ['Dimensione', 'Domanda di controllo esecutivo', 'Effetto se trascurata', 'Azione correttiva pratica'],
        rows: [
          ['Completezza', 'Copriamo tutti i campi e tutti i sottogruppi reali?', 'Bias verso le minoranze o risposte monche', 'Campionare i segmenti mancanti prima del rilascio'],
          ['Coerenza', 'Due reparti registrano lo stesso fatto nello stesso modo?', 'Il modello riceve regole opposte e oscilla', 'Allineare unità di misura e versioni vigenti'],
          ['Rilevanza', 'I dati aiutano davvero a risolvere questo specifico compito?', 'Rumore nel contesto e costi token gonfiati', 'Filtrare log inutili e allegati fuori tema'],
          ['Disponibilità', 'Possiamo accedere legalmente e subito al dato vivo?', 'Progetti bloccati dal garante privacy o da silos chiusi', 'Verificare consensi, permessi IAM e connettori'],
          ['Formato', 'I file sono leggibili senza corruzioni o scansioni cieche?', 'Tabelle spezzate e numeri letti male', 'Standardizzare su JSON, Parquet o PDF puliti con Document AI'],
          ['Costo', 'Quanto costa acquisire, pulire, etichettare e conservare?', 'Spesa dati superiore al beneficio del progetto', 'Partire da grounding su fonti esistenti o API pre-addestrate']
        ]
      },
      choice: {
        choice: 'Investire prima sulla pulizia, completezza dei sottogruppi e aggiornamento continuo dei Data Store di grounding, ricordando che l\'inferenza non aggiorna mai i pesi del modello.',
        alternative: 'Lanciare il modello su archivi sporchi confidando che impari da solo giorno dopo giorno grazie alle correzioni scritte dagli utenti in chat.',
        why: 'I pesi in esercizio sono statici e i dati incoerenti producono fallimenti silenziosi impossibili da intercettare con i soli monitoraggi di rete.',
        tradeoff: 'Richiede una governance editoriale chiara sui documenti aziendali prima ancora di scegliere l\'interfaccia conversazionale.'
      }
    },
    {
      id: 'm10c3',
      title: 'Mappa dei nuovi nomi Google Cloud 2026, Gemini Enterprise e Code/Cloud Assist',
      paragraphs: [
        'Nel 2026 Google Cloud ha unificato la propria nomenclatura attorno al paradigma degli agenti aziendali, ed è fondamentale padroneggiare la corrispondenza esatta tra nomi storici e nuovi nomi ufficiali. La piattaforma <strong>Vertex AI</strong> assume il nome di <strong>Gemini Enterprise Agent Platform</strong>, abbreviata spesso in <strong>Agent Platform</strong>. Allo stesso modo <strong>Vertex AI Search</strong> diventa <strong>Agent Search</strong>, mentre Vertex AI Studio e Agent Designer convergono nell\'unico ambiente <strong>Agent Studio</strong>.',
        'La stessa razionalizzazione tocca i servizi specialistici del catalogo. Vertex AI AutoML e Vertex AI Feature Store prendono rispettivamente il nome di <strong>Agent Platform AutoML</strong> e <strong>Agent Platform Feature Store</strong>. Sul versante della produttività aziendale, la soluzione prima nota come Google Agentspace diventa <strong>Gemini Enterprise</strong>. In parallelo <strong>NotebookLM</strong> prende in ambito cloud anche il nome di <strong>Gemini Notebook</strong>, affiancato dalla <strong>Gemini Notebook API</strong> per integrare sintesi fondate sulle fonti nei flussi applicativi.',
        'Chiariti i nomi, un leader deve saper collocare senza esitazioni le cinque superfici rivolte alle persone. La <strong>Gemini app</strong> serve la produttività individuale quotidiana, mentre i <strong>Gems</strong> permettono di salvare e condividere assistenti con istruzioni fisse. <strong>Gemini for Google Workspace</strong> lavora dentro Gmail, Docs, Sheets, Slides e Meet sui file d\'ufficio dell\'utente. Quando invece occorre un punto d\'ingresso unico per tutti i <em>dipendenti</em> sull\'intero sapere sparso in azienda, la risposta corretta è <strong>Gemini Enterprise</strong>.',
        '<strong>Gemini Enterprise</strong> collega con connettori nativi gli archivi Google e i sistemi terzi come <strong>SharePoint</strong>, <strong>Confluence</strong>, <strong>Jira</strong> e <strong>ServiceNow</strong>. Ogni ricerca rispetta rigorosamente i permessi ACL dell\'utente interrogante, così nessuno vede mai sintesi tratte da documenti non autorizzati. La piattaforma include inoltre un <strong>Workflow Builder no-code</strong> con cui i team operativi automatizzano attività trasversali senza scrivere codice. Se invece il motore di ricerca va incorporato nel sito pubblico o nell\'app per i <em>clienti esterni</em>, si adotta <strong>Agent Search</strong>.',
        'Accanto agli utenti di business operano infine due copiloti verticali per i team tecnici. <strong>Gemini Code Assist</strong> affianca gli sviluppatori dentro l\'IDE e nelle pull request per generare funzioni, scrivere test unitari, spiegare codice legacy e applicare standard interni sul codice privato aziendale. <strong>Gemini Cloud Assist</strong> vive invece nella Google Cloud Console per aiutare architetti e sistemisti a disegnare topologie cloud, diagnosticare incidenti dai log, ottimizzare costi e rafforzare regole IAM e sicurezza.'
      ],
      diagram: {
        kind: 'decision',
        badge: 'BUSSOLA PRODOTTI 2026',
        title: 'Quale soluzione Gemini scegliere in base a chi la usa e dove vivono i dati?',
        caption: 'La distinzione più richiesta negli scenari: dipendenti interni su silos multipli contro clienti esterni sul tuo portale.',
        gates: [
          { question: 'La ricerca citata va esposta a clienti esterni sul tuo sito web o app mobile?', yesTarget: 'Agent Search (ex Vertex AI Search)', yesDetail: 'Incorpora API o widget di ricerca generativa collegati ai tuoi Data Store cloud.', noLabel: 'Utenti interni all\'organizzazione → bivio 2' },
          { question: 'I dipendenti devono cercare tra SharePoint, Confluence, Jira, ServiceNow e Drive?', yesTarget: 'Gemini Enterprise (ex Agentspace)', yesDetail: 'Punto d\'ingresso unico aziendale con rispetto nativo dei permessi ACL e Workflow Builder no-code.', noLabel: 'Produttività nei file o ruoli tecnici → bivio 3' },
          { question: 'Il collaboratore lavora dentro Gmail, Docs, Sheets, Slides o riunioni Meet?', yesTarget: 'Gemini for Google Workspace (e Gems)', yesDetail: 'Scrittura, sintesi e tabelle direttamente nelle app d\'ufficio con dati protetti nel dominio.', noLabel: 'Team di sviluppo o infrastruttura → bivio 4' },
          { question: 'L\'utente scrive, collauda o rifattorizza codice applicativo dentro l\'IDE?', yesTarget: 'Gemini Code Assist', yesDetail: 'Generazione codice, test unitari e spiegazione legacy sui repository privati aziendali.', noLabel: 'Architetto cloud, SRE o sicurezza GCP' }
        ],
        fallback: { title: 'Gemini Cloud Assist in Cloud Console', detail: 'Supporta progettazione di architetture GCP, analisi incidenti dai log e ottimizzazione costi e IAM.' }
      },
      code: {
        title: 'Tabella di conversione rapida della nomenclatura Google Cloud Next 2026',
        lines: [
          'Vertex AI                      -> Gemini Enterprise Agent Platform (Agent Platform)',
          'Vertex AI Search               -> Agent Search (ricerca e RAG per app/clienti esterni)',
          'Vertex AI Studio + Designer    -> Agent Studio (progettazione prompt e agenti)',
          'Vertex AI AutoML / FeatureStore-> Agent Platform AutoML / Agent Platform Feature Store',
          'Google Agentspace              -> Gemini Enterprise (hub dipendenti + Workflow Builder no-code)',
          'NotebookLM                     -> Gemini Notebook + Gemini Notebook API'
        ],
        note: 'Regola lampo per i quesiti di scenario: dipendenti interni su SharePoint/Jira = Gemini Enterprise; clienti esterni sul tuo portale = Agent Search.'
      },
      table: {
        title: 'Bussola di scelta tra gli assistenti e le piattaforme dell\'offerta Gemini 2026',
        headers: ['Prodotto Google', 'Utente destinatario', 'Dove pesca i dati', 'Capacità distintiva chiave'],
        rows: [
          ['Gemini for Google Workspace', 'Singolo collaboratore in ufficio', 'Docs, Gmail, Sheets, Slides e Drive', 'Scrittura e sintesi direttamente dentro i file personali e di team'],
          ['Gemini Enterprise', 'Dipendenti dell\'intera impresa', 'Workspace + SharePoint, Confluence, Jira, ServiceNow', 'Ricerca federata con rispetto permessi ACL utente e Workflow Builder no-code'],
          ['Agent Search', 'Clienti esterni o utenti di app custom', 'Data Store configurati dallo sviluppatore su GCP', 'API e widget di ricerca generativa citata integrabili nel tuo sito'],
          ['Gemini Code Assist', 'Sviluppatori software', 'Repository di codice nell\'IDE e standard aziendali', 'Completamento, refactoring, generazione test e modernizzazione codice'],
          ['Gemini Cloud Assist', 'Architetti cloud, SRE e FinOps', 'Configurazioni, metriche, log e costi del progetto GCP', 'Diagnosi guasti infrastrutturali, disegno architetture e consigli costi/IAM']
        ]
      },
      choice: {
        choice: 'Adottare Gemini Enterprise per abbattere i silos informativi interni dei dipendenti e Agent Search per costruire esperienze di ricerca citata rivolte ai clienti esterni.',
        alternative: 'Costruire da zero connettori personalizzati e gestione permessi verso SharePoint, Jira e Confluence solo per offrire una ricerca interna ai colleghi.',
        why: 'Gemini Enterprise eredita nativamente le liste di controllo accessi dei sistemi sorgente ed espone subito il Workflow Builder no-code.',
        tradeoff: 'Richiede una licenza per postazione aziendale e una configurazione iniziale coordinata con gli amministratori delle identità.'
      }
    },
    {
      id: 'm10c4',
      title: 'Customer Engagement Suite (CCAI): Conversational Agents, Agent Assist, Insights e CCaaS',
      paragraphs: [
        'Il servizio clienti è uno dei terreni dove l\'intelligenza artificiale genera ritorni misurabili in poche settimane, purché non si confondano strumenti nati per attori e momenti diversi. Google Cloud raccoglie l\'intera offerta sotto il nome di <strong>Customer Engagement Suite</strong>, evoluzione di Contact Center AI nota anche come <strong>Gemini Enterprise for Customer Experience</strong>. L\'architettura si divide in quattro componenti precisi che possono essere adottati insieme oppure innestati su un centralino telefonico già esistente.',
        'Il primo pilastro sono i <strong>Conversational Agents</strong>, agenti virtuali vocali e testuali che dialogano <em>direttamente col cliente finale</em> ventiquattro ore su ventiquattro. La loro forza industriale risiede nell\'architettura ibrida. Impiegano <strong>flussi deterministici</strong> rigorosi per i passaggi obbligatori come verifica identità, codici OTP e massimali, affiancando <strong>risposte generative ancorate</strong> ai manuali per le domande libere. Risolvendo le richieste al primo contatto senza intervento umano, riducono le code e tagliano il <strong>costo medio per contatto</strong>.',
        'Il secondo pilastro è <strong>Contact Center as a Service</strong>, siglato <strong>CCaaS</strong>: la piattaforma cloud completa di telefonia, code multicanale, instradamento intelligente e integrazione CRM. Si sceglie CCaaS quando l\'azienda vuole sostituire centralini fisici rigidi con un\'infrastruttura elastica gestita da Google. Il sistema assorbe così i picchi stagionali improvvisi e trasferisce la chiamata dall\'agente virtuale all\'operatore umano conservando tutto il contesto già raccolto.',
        'Il terzo pilastro è <strong>Agent Assist</strong>, e qui cade uno dei trabocchetti classici d\'esame. Agent Assist non parla col cliente da solo: è il <strong>copilota in tempo reale dell\'operatore umano</strong> mentre la telefonata o la chat è già in corso. Ascolta il dialogo dal vivo, propone istantaneamente allo schermo dell\'addetto la scheda normativa pertinente, suggerisce la risposta migliore, offre coaching sul tono e redige il riassunto di fine chiamata. Di conseguenza Agent Assist abbatte il <strong>tempo medio di gestione</strong> e accelera la formazione dei neoassunti, ma <em>non riduce il numero di contatti</em> entranti.',
        'Il quarto pilastro è <strong>Conversational Insights</strong>, che lavora invece <em>a posteriori</em> sull\'intero archivio delle conversazioni già concluse, sia umane sia virtuali. Analizzando trascrizioni e tracce audio su grandi numeri, fa emergere i motivi reali di contatto, le variazioni di sentimento, le pause anomale e le cause radice dei reclami ricorrenti. I responsabili operativi scoprono così se un picco di telefonate dipende da un bug dell\'app mobile o da una fattura poco chiara, intervenendo a monte sul processo.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'LINEA TEMPORALE CONTACT CENTER',
        title: 'Chi agisce prima, durante e dopo la chiamata nella Customer Engagement Suite',
        caption: 'Non confondere mai chi parla col cliente (Conversational Agents) con chi affianca l\'operatore umano (Agent Assist).',
        nodes: [
          { icon: 'bot', tone: 'blue', step: '1 · PRIMA · SELF-SERVICE', title: 'Conversational Agents', input: 'Contatto diretto del cliente h24', action: 'Unisce binari deterministici (OTP, regole) e risposte generative sui manuali', output: 'Riduce le chiamate agli umani e il costo per contatto' },
          { icon: 'phone', tone: 'slate', step: '2 · CODA · TELEFONIA CLOUD', title: 'CCaaS', input: 'Picco di traffico o passaggio a umano', action: 'Instrada voce e chat sul canale giusto trasferendo l\'intero contesto raccolto', output: 'Operatore agganciato con pratica CRM aperta' },
          { icon: 'user', tone: 'green', step: '3 · DURANTE · CON OPERATORE', title: 'Agent Assist', input: 'Conversazione viva umano-cliente', action: 'Mostra norme e suggerimenti a schermo in tempo reale e scrive il verbale finale', output: 'Taglia la durata chiamata AHT (non i volumi)' },
          { icon: 'brain', tone: 'amber', step: '4 · DOPO · SU TUTTO LO STORICO', title: 'Conversational Insights', input: 'Migliaia di contatti già conclusi', action: 'Scandaglia trascrizioni, sentiment e motivi ricorrenti di reclamo', output: 'Scoperta cause radice per i manager CX' }
        ]
      },
      formulas: [
        {
          title: 'Impatto economico distinto tra Conversational Agents e Agent Assist nel contact center',
          expr: 'Spesa totale = Contatti totali × (1 - Tasso risoluzione Conversational Agents) × Tempo medio umano ridotto da Agent Assist × Costo minuto operatore',
          example: 'Su 100.000 contatti mensili, i Conversational Agents ne chiudono in autonomia il 45%. Sui restanti 55.000 gestiti da umani, Agent Assist taglia la durata media da 8 a 5,5 minuti grazie a ricerca istantanea e riassunto automatico.'
        }
      ],
      example: {
        title: 'Smistamento chirurgico dei tre strumenti AI in una compagnia assicurativa',
        text: 'Dopo una grandinata estiva le chiamate triplicano. Il <strong>CCaaS</strong> regge l\'urto di rete, mentre i <strong>Conversational Agents</strong> raccolgono in autonomia le denunce standard riducendo la coda. Sui sinistri complessi passati agli esperti interviene <strong>Agent Assist</strong> suggerendo in diretta i massimali di polizza. A fine settimana <strong>Conversational Insights</strong> rivela che il venti per cento delle chiamate nasceva da un modulo PDF poco chiaro sul sito.'
      },
      table: {
        title: 'Matrice distintiva dei quattro componenti della Customer Engagement Suite',
        headers: ['Componente suite', 'Chi lo usa direttamente', 'Momento in cui agisce', 'Metrica primaria migliorata'],
        rows: [
          ['Conversational Agents', 'Il cliente finale (voce o chat)', 'Prima dell\'operatore, in self-service h24', 'Tasso di contenimento e minor costo per contatto'],
          ['CCaaS', 'Intera struttura contact center', 'Infrastruttura continua di coda e routing', 'Disponibilità multicanale ed elasticità sui picchi'],
          ['Agent Assist', 'L\'operatore umano al terminale', 'Durante la singola conversazione viva', 'Riduzione tempo medio di gestione AHT e onboarding'],
          ['Conversational Insights', 'Manager CX, qualità e analisti', 'Dopo la chiusura su migliaia di contatti', 'Scoperta motivi di contatto, sentiment e cause radice']
        ]
      },
      choice: {
        choice: 'Combinare flussi deterministici e risposte generative nei Conversational Agents per deflazionare i contatti ripetitivi, affiancando Agent Assist agli umani sui casi ad alta empatia o complessità.',
        alternative: 'Affidare rimborsi e verifiche d\'identità a un chatbot puramente libero senza binari deterministici, oppure aspettarsi che Agent Assist riduca le chiamate in ingresso.',
        why: 'I binari deterministici garantiscono il rispetto delle procedure obbligatorie, mentre ogni modulo della suite colpisce la propria leva specifica di costo o qualità.',
        tradeoff: 'Richiede una progettazione congiunta tra chi disegna i dialoghi automatici e chi cura la base documentale letta dagli operatori.'
      }
    },
    {
      id: 'm10c5',
      title: 'Strumenti per agenti (Extensions, Functions, Data Stores, Plugins) e API AI pre-addestrate',
      paragraphs: [
        'Un agente su <strong>Gemini Enterprise Agent Platform</strong> passa dalle parole ai fatti attraverso quattro categorie ufficiali di strumenti che bisogna distinguere con rigore. Le <strong>Extensions</strong> sono connettori gestiti in cui è direttamente la piattaforma cloud a eseguire la chiamata verso l\'API esterna e a riportare il dato nel ciclo dell\'agente. Le <strong>Functions</strong> usano invece il Function Calling delegato. Il modello propone funzione e parametri JSON, ma lascia alla <em>tua applicazione</em> il compito di controllare i permessi ed eseguire l\'azione critica.',
        'La terza categoria sono i <strong>Data Stores</strong>, archivi indicizzati di PDF, siti web o tabelle BigQuery che forniscono grounding citato all\'agente. Basta aggiornare i file nel Data Store per dare risposte fresche in pochi minuti senza mai riaddestrare i pesi del modello. La quarta categoria sono i <strong>Plugins</strong> verso applicazioni esterne. Tra i cataloghi Google Cloud vale inoltre una distinzione netta: <strong>Google Cloud API Library</strong> attiva i servizi di progetto, <strong>Model Garden</strong> espone oltre duecento modelli e <strong>Agent Garden</strong> offre schemi di agenti e strumenti pronti.',
        'Prima di costruire agenti custom o addestrare reti neurali, un leader verifica sempre se il problema è già risolto dalle <strong>Pre-built AI APIs</strong>. Queste interfacce pre-addestrate funzionano subito via chiamata REST senza dataset di training e senza competenze di Machine Learning. Sul fronte visivo e documentale ogni servizio ha un bersaglio preciso. <strong>Cloud Vision API</strong> analizza una singola immagine per OCR grezzo, oggetti o volti. <strong>Document AI</strong> comprende invece l\'impaginazione di moduli, fatture e contratti estraendo campi chiave-valore strutturati, mentre <strong>Video Intelligence API</strong> segue oggetti e cambi d\'inquadratura lungo il tempo.',
        'La stessa precisione guida le API linguistiche e vocali pronte all\'uso. <strong>Speech-to-Text</strong> converte flussi parlati in testo scritto e <strong>Text-to-Speech</strong> sintetizza voci naturali per sistemi telefonici o chioschi. Per il multilinguismo, <strong>Cloud Translation API</strong> traduce stringhe dinamiche e messaggi, mentre <strong>Document Translation</strong> traduce interi file PDF, Word o presentazioni mantenendo intatti impaginazione grafica, tabelle e stili originali. <strong>Cloud Natural Language API</strong> estrae infine entità, sintassi, categorie e sentimento da testi standard a costi minimi.',
        'Esistono infine casi in cui il dominio aziendale è così specifico che un\'API generica pre-addestrata non basta. Si pensi al riconoscimento visivo di cinque difetti esclusivi sulle proprie ceramiche industriali oppure alla previsione di insolvenza su colonne storiche proprietarie. Quando l\'azienda possiede dati ben puliti ed etichettati ma non dispone di ingegneri ML, la scelta esatta è <strong>Agent Platform AutoML</strong>. Il servizio seleziona l\'architettura migliore, addestra, valuta ed espone un modello su misura senza scrivere una riga di codice matematico.'
      ],
      diagram: {
        kind: 'decision',
        badge: 'ALBERO DI SCELTA TECNICA',
        title: 'API pre-addestrate, AutoML, Data Stores, Functions o Extensions?',
        caption: 'Scegli sempre lo strumento con meno addestramento custom e con il controllo applicativo adatto al rischio.',
        gates: [
          { question: 'Il compito è standard (fatture, foto, video, voce, PDF tradotti) e non hai dati di training?', yesTarget: 'Pre-built AI APIs pronte all\'uso', yesDetail: 'Document AI per campi strutturati di moduli/fatture, Vision per foto singole, Document Translation per layout intatti.', noLabel: 'Classi proprietarie o strumenti agentici → bivio 2' },
          { question: 'Hai dataset proprietari già etichettati ma nessun ingegnere ML per scrivere modelli?', yesTarget: 'Agent Platform AutoML', yesDetail: 'Addestra e distribuisce un modello custom su misura senza scrivere codice di Machine Learning.', noLabel: 'Devi collegare un agente a dati o azioni → bivio 3' },
          { question: 'L\'agente deve solo rispondere citando manuali, polizze o siti aggiornati di frequente?', yesTarget: 'Data Stores per Grounding', yesDetail: 'Aggiorna i file nell\'indice per dare subito conoscenze fresche senza riaddestrare i pesi.', noLabel: 'L\'agente deve invocare un\'API operativa → bivio 4' },
          { question: 'L\'operazione modifica dati critici o muove denaro e va validata dal tuo codice backend?', yesTarget: 'Functions (Function Calling)', yesDetail: 'Il modello emette solo la proposta JSON; il tuo backend controlla i permessi ed esegue.', noLabel: 'Connettore standard eseguibile direttamente dal cloud' }
        ],
        fallback: { title: 'Extensions e Plugins gestiti', detail: 'Agent Platform invoca direttamente lo strumento esterno o il Code Interpreter riportando il risultato nel turno.' }
      },
      code: {
        title: 'Regola decisionale rapida tra Extensions, Functions, Pre-built APIs e AutoML',
        lines: [
          'Azione eseguita direttamente da Agent Platform?   -> Extension (es. Code Interpreter, connettore gestito)',
          'Azione eseguita e validata dal tuo backend app?   -> Function (il modello propone JSON, il tuo codice agisce)',
          'Zero dati di training + compito standard pronto?  -> Pre-built AI API (Document AI, Vision, Video, Speech)',
          'Dati proprietari etichettati + zero team ML?      -> Agent Platform AutoML (modello custom senza codice ML)'
        ],
        note: 'Non usare Cloud Vision per estrarre campi contabili da mille fatture strutturate: quello è il mestiere nativo di Document AI.'
      },
      example: {
        title: 'Automazione sinistri esteri combinando Document Translation, Document AI e Functions',
        text: 'Un cliente invia una fattura medica in tedesco in formato PDF. Il flusso chiama prima <strong>Document Translation</strong> per ottenere il PDF tradotto con layout identico, poi passa il file a <strong>Document AI</strong> per estrarre importi e date certi. Infine un agente su <strong>Agent Platform</strong> verifica le clausole sul <strong>Data Store</strong> di polizza ed emette una <strong>Function</strong> di liquidazione che il gestionale bancario valida prima del bonifico.'
      },
      table: {
        title: 'Guida alla scelta tra API AI pre-addestrate e AutoML su Google Cloud',
        headers: ['Servizio Google Cloud', 'Input e compito specifico', 'Dati di training richiesti', 'Differenza chiave da non confondere'],
        rows: [
          ['Document AI', 'Fatture, moduli, ricevute, documenti identità', 'Nessuno sui processori predefiniti', 'Capisce layout e campi strutturati, non fa solo OCR piatto'],
          ['Cloud Vision API', 'Singola foto per OCR grezzo, oggetti, loghi, moderazione', 'Nessuno', 'Lavora su immagini statiche singole, non su moduli complessi o video'],
          ['Video Intelligence API', 'Filmati per tracking oggetti, scene e minutaggio', 'Nessuno', 'Analizza la continuità temporale tra fotogrammi e cambi scena'],
          ['Translation vs Document Translation', 'Stringhe di testo vs interi file PDF/Office impaginati', 'Nessuno', 'Document Translation preserva fedelmente grafica e tabelle del file'],
          ['Agent Platform AutoML', 'Immagini, tabelle, testo o video specifici della tua azienda', 'Dataset proprietario etichettato pulito', 'Crea un modello custom proprietario senza scrivere codice ML']
        ]
      },
      choice: {
        choice: 'Adottare le Pre-built AI APIs per tutti i compiti standard su documenti, voce e traduzioni, usare Functions per le transazioni critiche controllate dal proprio codice e riservare AutoML ai soli domini proprietari etichettati.',
        alternative: 'Addestrare modelli custom da zero per leggere fatture standard o lasciare che un agente chiami direttamente endpoint bancari irreversibili senza controllo applicativo.',
        why: 'Le API pre-addestrate vanno in produzione in un giorno senza raccogliere dati, mentre le Functions mantengono il tuo backend custode finale dei permessi.',
        tradeoff: 'Le API pre-addestrate seguono tassonomie generali e vanno affiancate da AutoML o Gemini quando le categorie sono uniche della tua azienda.'
      }
    }
  ],
  caseStudy: {
    title: 'Trasformazione omni-canale e documentale di una multiservizi europea con la suite Google Cloud 2026',
    context: 'Una utility energetica con tre milioni di clienti e quattromila dipendenti affronta tre problemi: gli operatori interni perdono venti minuti a cercare procedure sparse tra SharePoint, Confluence e ServiceNow; il call center è sommerso da chiamate ripetitive sulle bollette e da pratiche PDF multilingua; un team vorrebbe addestrare da zero un LLM sulle conversazioni sperando che impari da solo in esercizio.',
    steps: [
      {
        label: '1. Correzione dei falsi miti sui dati e sblocco dei dipendenti con Gemini Enterprise',
        detail: 'L\'architetto ferma subito l\'idea del modello che impara in inferenza, bonifica i documenti obsoleti secondo le sei dimensioni di qualità dati e attiva Gemini Enterprise per i dipendenti con connettori ACL verso SharePoint, Confluence e ServiceNow più Workflow Builder no-code.'
      },
      {
        label: '2. Ricerca esterna con Agent Search e smistamento documentale pre-addestrato',
        detail: 'Sul portale clienti pubblico viene integrato Agent Search ancorato a Data Stores aggiornati, mentre gli allegati esteri delle volture vengono processati in automatico con Document Translation e Document AI senza dover raccogliere dati di training.'
      },
      {
        label: '3. Ridisegno del contact center con la Customer Engagement Suite',
        detail: 'I Conversational Agents ibridi assumono il primo contatto riducendo del quaranta per cento le chiamate agli umani e usando Functions validate dal backend per le rateizzazioni; sulle chiamate complesse Agent Assist dimezza il tempo di gestione degli operatori.'
      },
      {
        label: '4. Miglioramento continuo con Conversational Insights e AutoML mirato',
        detail: 'Conversational Insights analizza a posteriori tutte le chiusure scoprendo una dicitura ambigua in bolletta, mentre sulle foto dei contatori guasti etichettate dai tecnici viene addestrato senza ingegneri ML un classificatore preciso su Agent Platform AutoML.'
      }
    ],
    outcome: 'Il costo medio per contatto scende del trentotto per cento, il tempo di gestione umano cala di due minuti a chiamata grazie ad Agent Assist, i dipendenti trovano procedure certificate rispettando i permessi aziendali e nessuna risposta cade in fallimenti silenziosi da fonti superate.'
  },
  firstMoves: [
    'Classifica sempre i tuoi dati guardando il contenuto e mai il contenitore: testi liberi dentro una colonna SQL restano dati non strutturati, e un ID o una data non sono mai un\'etichetta ML.',
    'Prima di approvare un dataset per AI, passalo al vaglio delle sei dimensioni ufficiali — Completezza dei sottogruppi, Coerenza, Rilevanza, Disponibilità, Formato e Costo — per prevenire bias e fallimenti silenziosi.',
    'Ricorda ai referenti di business che un modello in produzione non impara dalle richieste servite: progetta fin dal giorno uno l\'aggiornamento dei Data Stores e il monitoraggio del Model Drift.',
    'Aggiorna il vocabolario architetturale alla mappa 2026: Gemini Enterprise per la ricerca interna multi-sorgente dei dipendenti, Agent Search per i portali clienti esterni e Agent Platform per lo sviluppo e MLOps.',
    'Nel contact center abbina ogni obiettivo allo strumento esatto: Conversational Agents per ridurre i contatti e il costo unitario, Agent Assist per ridurre la durata delle chiamate umane e Conversational Insights per l\'analisi a posteriori.',
    'Scegli Functions anziché Extensions ogni volta che un\'azione dell\'agente modifica dati critici o muove denaro e richiede validazione deterministica dentro il tuo backend applicativo.',
    'Prima di avviare un progetto di addestramento custom, verifica se Document AI, Document Translation, Speech-to-Text o Video Intelligence risolvono già il compito a zero dati di training, usando Agent Platform AutoML solo sui domini proprietari etichettati.'
  ]
};

module.exports = { m10 };
