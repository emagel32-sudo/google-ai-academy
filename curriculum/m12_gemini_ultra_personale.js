'use strict';

// Modulo 12 — Google AI Ultra e Uso Personale: Potenzialità Nascoste, Privacy e Produttività Quotidiana (6 capitoli).
const m12 = {
  id: 'm12',
  number: 12,
  code: 'Modulo 12',
  title: 'Google AI Ultra e uso personale: funzioni nascoste, privacy, agenti e creatività',
  question: 'Come sfruttare al massimo un account personale con Google AI Ultra senza rischiare i propri dati privati e senza pagare funzioni che restano inutilizzate?',
  minutes: 45,
  summary: "I moduli precedenti hanno coperto l'ecosistema Google AI in chiave aziendale e di certificazione. Questo modulo ribalta la prospettiva sull'uso quotidiano con account personale e piano Google AI Ultra: svela i vantaggi già inclusi nel canone (YouTube Premium Family, 20–30 TB Google One, 1.000–2.000 Compute Units su Colab, quote alte su Antigravity), fissa le regole di igiene privacy su Gmail personale con le Chat Temporanee, e mostra come usare nella pratica Deep Think, Deep Research su Drive e Gmail, Gemini Live con fotocamera, Skills (ex Gems), Canvas, Scheduled Actions, Project Mariner e la suite creativa Flow/Veo 3.1.",
  chapters: [
    {
      id: 'm12c1',
      title: 'Mappa completa di Google AI Ultra: cosa paghi davvero e i tesori nascosti nel canone',
      paragraphs: [
        "Chi sottoscrive <strong>Google AI Ultra</strong> su un account personale spesso usa soltanto il venti per cento di ciò che paga ogni mese. L'abitudine più comune è aprire la chat di Gemini come se fosse un semplice motore di ricerca evoluto, ignorando che il piano racchiude un intero pacchetto di servizi cloud, calcolo GPU e intrattenimento. Conoscere la mappa completa del canone evita doppi abbonamenti e trasforma una spesa alta in una leva concreta.",
        "Il primo tesoro nascosto riguarda i servizi dell'ecosistema Google One già compresi nel prezzo. Il piano <strong>Google AI Ultra</strong> include uno spazio cloud da <strong>20 TB o 30 TB</strong> condivisibile tra Google Drive, Gmail e Google Foto. Questo volume basta per archiviare anni di foto RAW e video 4K dallo smartphone senza mai comprimere i file. Inoltre comprende il piano <strong>YouTube Premium Family</strong> senza costi aggiuntivi, che rimuove la pubblicità da YouTube e attiva YouTube Music offline e in background fino a cinque familiari.",
        "Il secondo pilastro poco noto riguarda il calcolo tecnico e lo sviluppo personale. Gli abbonati Ultra ricevono <strong>1.000 o 2.000 Compute Units (CCU)</strong> mensili su <strong>Google Colab</strong>, con accesso a GPU premium e sessioni in background prolungate per analisi dati o esperimenti Python. In parallelo, a fine 2026 sono state dismesse le quote consumer di <em>Gemini Code Assist for individuals</em> e della CLI. Il beneficio sviluppatore principale si è quindi spostato sulle <strong>quote elevate in Google Antigravity</strong> e sui modelli di punta <strong>Gemini 4 Argon</strong>, <strong>Carbon</strong> e <strong>Neon</strong>.",
        "Il terzo pilastro riguarda la ricerca documentale e le anteprime sperimentali. Su <strong>NotebookLM</strong> il piano Ultra sblocca i limiti di utilizzo più alti della piattaforma, permettendo quaderni molto densi e più generazioni giornaliere di Audio e Video Overview. A questo si aggiungono l'accesso esclusivo a <strong>Deep Think</strong>, agli agenti autonomi come <strong>Project Mariner</strong> e <strong>Gemini Spark</strong> (su macOS), e alle anteprime come <strong>Project Genie</strong>. Rimane però un confine netto da ricordare: l'abbonamento consumer Ultra <strong>non include crediti API</strong> per le proprie app in produzione."
      ],
      diagram: {
        kind: 'layers',
        badge: 'Mappa del canone',
        title: 'I cinque strati inclusi in Google AI Ultra (cosa stai già pagando)',
        layers: [
          { tag: 'Strato 5 · Agenti & Anteprime', title: 'Project Mariner, Gemini Spark, Project Genie', detail: 'Navigazione autonoma multi-scheda, azioni in background e accesso anticipato ai laboratori Google.', meta: 'Esclusiva Ultra', icon: 'bot', tone: 'blue' },
          { tag: 'Strato 4 · Modelli di Punta', title: 'Gemini 4 Argon, Carbon, Neon & Deep Think', detail: 'Quote massime nella chat Gemini, Deep Research potenziato e ragionamento parallelo Deep Think.', meta: 'Massima priorità', icon: 'spark', tone: 'blue' },
          { tag: 'Strato 3 · Sviluppo & Calcolo', title: 'Antigravity (quote alte) + Colab (1.000–2.000 CCU)', detail: 'Limite richieste più ampio su Antigravity e GPU cloud su Colab incluse nel piano mensile.', meta: 'Zero costi extra', icon: 'cpu', tone: 'green' },
          { tag: 'Strato 2 · Creatività & Studio', title: 'Flow + Veo 3.1, Whisk Animate, NotebookLM top', detail: 'Fino a 20 video/giorno con audio nativo, remix immagini e limiti massimi su NotebookLM.', meta: 'Media + Ricerca', icon: 'rocket', tone: 'amber' },
          { tag: 'Strato 1 · Bundle Famiglia', title: '20–30 TB Google One + YouTube Premium Family', detail: 'Backup completo smartphone/Drive e YouTube + YouTube Music senza pubblicità fino a 5 familiari.', meta: 'Valore diretto', icon: 'cloud', tone: 'slate' }
        ],
        caption: 'Prima di pagare altri abbonamenti (YouTube, archiviazione cloud, Colab Pro o generatori video), verifica quali sono già coperti dal tuo piano Google AI Ultra.'
      },
      formulas: [
        {
          title: 'Costo netto reale del piano AI Ultra',
          expr: 'Costo netto AI = Canone AI Ultra − (YouTube Premium Family + Storage 20–30 TB + Colab CCU)',
          example: 'Se sostituisci YouTube Premium Family (circa 26 euro/mese) e un piano cloud o Colab Pro+, il costo marginale effettivo dei modelli Ultra scende drasticamente.'
        }
      ],
      table: {
        title: 'Cosa include Google AI Ultra rispetto a Pro e alle API Cloud',
        headers: ['Beneficio', 'Google AI Pro', 'Google AI Ultra', 'Gemini API Paid Tier'],
        rows: [
          ['Modelli e ragionamento', 'Neon/Pro con limiti medi', 'Limiti massimi + Deep Think + Argon/Carbon', 'A consumo per milione di token'],
          ['Spazio cloud e YouTube', '5 TB + YouTube Premium Lite', '20–30 TB + YouTube Premium Family (5 persone)', 'Nessuno (solo fatturazione API)'],
          ['Colab e Antigravity', 'Quote Pro standard', '1.000–2.000 CCU Colab + quote alte Antigravity', 'Separato su Cloud Billing'],
          ['Privacy contrattuale', 'Regole consumer (opt-out manuale)', 'Regole consumer (Temporary Chat per sensibili)', 'Zero training contrattuale di default']
        ]
      },
      choice: {
        choice: 'Attivare subito i benefici inclusi (gruppo Famiglia per YouTube Premium, backup foto originali e Colab CCU) e disdire eventuali abbonamenti duplicati.',
        alternative: 'Pagare Google AI Ultra usandolo solo come chat testuale e continuare a pagare a parte musica, cloud o notebook GPU.',
        why: 'Il ritorno economico del piano Ultra nasce dalla somma tra intelligenza di frontiera e servizi quotidiani già pagati nel bundle.',
        tradeoff: 'Richiede trenta minuti di configurazione iniziale su Google One e sul gruppo Famiglia, ma evita sprechi ricorrenti ogni mese.'
      }
    },
    {
      id: 'm12c2',
      title: 'Privacy e igiene digitale su account personale: Chat Temporanee, Keep Activity e memoria',
      paragraphs: [
        "Uno dei dubbi più frequenti di chi usa un account personale a pagamento riguarda la riservatezza dei propri documenti. Pagare <strong>Google AI Ultra</strong> non trasforma un account consumer in un contratto aziendale Google Workspace. Con <strong>Attività delle app Gemini</strong> (<em>Keep Activity</em>) attiva, le chat restano salvate fino a diciotto mesi di default. Inoltre possono essere usate per migliorare i modelli, anche con campionamento da parte di revisori umani.",
        "La tentazione immediata è spegnere del tutto <em>Keep Activity</em> dalle impostazioni, ma questa scelta comporta un compromesso nascosto che quasi nessuno conosce. Disattivando la cronologia, Google smette di usare le nuove chat per il training. Allo stesso tempo però <strong>disattiva le Connected Apps</strong> di Google Workspace personale: Gemini non può più leggere Gmail, cercare su Drive o controllare Google Calendar.",
        "La soluzione operativa più intelligente è il <strong>doppio binario</strong>. Tieni <em>Keep Activity</em> attiva con cancellazione automatica a <strong>tre mesi</strong> (invece di diciotto) per il lavoro quotidiano su Gmail, Drive, Calendar e Skills. Quando invece analizzi un documento sensibile — come una busta paga, un mutuo, un contratto o un referto medico — apri una <strong>Chat Temporanea</strong>. Queste chat non entrano nella cronologia, non aggiornano la memoria e non vengono usate per training o revisione umana, con conservazione tecnica massima di 72 ore.",
        "Infine, gestisci in modo intenzionale la durata delle conversazioni. Una chat infinita sullo stesso argomento consuma molta più quota perché il modello rilegge l'intera storia a ogni messaggio e accumula rumore di contesto. Apri sempre una <strong>nuova chat</strong> quando cambi tema e fissa in alto con il pin solo due o tre filoni ricorrenti. Per dati aziendali riservati di clienti o colleghi la strada corretta resta comunque un account Workspace Business o una chiamata API Paid Tier."
      ],
      diagram: {
        kind: 'decision',
        badge: 'Semaforo privacy',
        title: 'Quale modalità aprire sull’account personale prima di scrivere o allegare file?',
        gates: [
          {
            question: 'Il documento contiene dati riservati di clienti o segreti aziendali?',
            yesTarget: 'Non usare l’app personale',
            yesDetail: 'Usa Google Workspace Business, Vertex AI o Gemini API su Cloud Billing Paid Tier (zero training contrattuale).',
            noLabel: 'NO, sono dati miei o pubblici'
          },
          {
            question: 'Contiene dati personali sensibili (buste paga, banca, mutuo, salute, documenti identità)?',
            yesTarget: 'Apri una Chat Temporanea',
            yesDetail: 'Zero cronologia, zero memoria, zero training e nessuna revisione umana; eliminazione tecnica entro 72 ore.',
            noLabel: 'NO, è lavoro o studio quotidiano'
          },
          {
            question: 'Devi interrogare Gmail, Google Drive, Calendar o usare Skills permanenti?',
            yesTarget: 'Chat standard con Keep Activity (auto-delete 3 mesi)',
            yesDetail: 'Sblocca tutte le Connected Apps e i briefing automatici limitando la conservazione storica a 90 giorni.',
            noLabel: 'NO, è una domanda rapida senza app collegate'
          }
        ],
        fallback: {
          title: 'Chat nuova dedicata al singolo tema (o NotebookLM per PDF)',
          detail: 'Mantieni le chat brevi e focalizzate: consumi meno quota e ottieni risposte più precise senza contaminare il contesto.'
        },
        caption: 'Spegnere Keep Activity disattiva Gmail/Drive/Calendar nell’app personale: il doppio binario con Chat Temporanea protegge i dati sensibili senza perdere le integrazioni.'
      },
      table: {
        title: 'Confronto tra le modalità di privacy nell’app Gemini personale',
        headers: ['Modalità', 'Training / Revisori', 'Conservazione', 'Connected Apps (Gmail/Drive)'],
        rows: [
          ['Chat standard (Keep Activity ON)', 'Possibile salvo opt-out', '3, 18 o 36 mesi (configurabile)', 'Attive e complete'],
          ['Chat Temporanea', 'No (esclusa da training e memoria)', 'Solo buffer tecnico fino a 72 ore', 'Disattivate per isolamento'],
          ['Keep Activity OFF globale', 'No (salvo invio feedback esplicito)', 'Solo buffer tecnico fino a 72 ore', 'Non disponibili su account consumer'],
          ['API Paid Tier / Workspace Business', 'No per contratto enterprise', 'Controllata dal progetto o dal tenant', 'Gestite da policy aziendali']
        ]
      },
      choice: {
        choice: 'Impostare auto-cancellazione a 3 mesi su Keep Activity e usare la Chat Temporanea come riflesso automatico per buste paga, banca e salute.',
        alternative: 'Lasciare tutto a 18 mesi e caricare PDF finanziari o medici nelle stesse chat quotidiane usate per Gmail e Calendar.',
        why: 'Combina il massimo della comodità quotidiana con l’isolamento rigoroso dei documenti davvero delicati.',
        tradeoff: 'Nella Chat Temporanea non puoi riprendere la conversazione il giorno dopo: esporta subito in locale o in un foglio i risultati utili prima di chiuderla.'
      }
    },
    {
      id: 'm12c3',
      title: 'Deep Think e Deep Research personale: analisi profonde su finanze, norme e decisioni complesse',
      paragraphs: [
        "Molti utenti confondono il normale ragionamento esteso con <strong>Deep Think</strong>, una delle funzioni esclusive più potenti di Google AI Ultra. Mentre un modello standard costruisce una sola catena logica sequenziale, Deep Think esplora in parallelo più ipotesi, verifica i passaggi intermedi e scarta i vicoli ciechi prima di scrivere la risposta finale. Su problemi di vita reale — come ricostruire un conguaglio IRPEF da dodici buste paga, confrontare la convenienza di una surroga su un mutuo a tasso variabile o smontare un contratto complesso — riduce drasticamente gli errori silenziosi.",
        "Il secondo strumento sottoutilizzato è <strong>Deep Research</strong>, soprattutto nella sua versione potenziata su AI Ultra che può combinare <strong>centinaia di fonti web pubbliche con i tuoi file autorizzati su Gmail e Google Drive</strong>. Invece di fare dieci ricerche manuali su Google aprendo trenta schede sul telefono, descrivi il perimetro dell'indagine, approvi o modifichi il piano di ricerca proposto dall'agente e lasci che lavori in background per alcuni minuti.",
        "Il vero salto di qualità avviene al termine della ricerca, quando molti utenti si limitano a leggere il testo sullo schermo dello smartphone. Con un solo tocco puoi usare <strong>Esporta in Documenti Google</strong> per salvare il dossier formattato con tutte le fonti cliccabili. In alternativa puoi trasformare il report in un <strong>Audio Overview</strong> (stile podcast in italiano) da ascoltare in auto, a piedi o durante il riscaldamento in palestra. In questo modo il tempo morto diventa studio ad alta densità.",
        "Per ottenere il massimo da entrambi gli strumenti serve disciplina nella scelta del motore. Usare Deep Think per scrivere un'email veloce spreca quota e ti fa attendere inutilmente; usarlo quando una decisione vale migliaia di euro o richiede coerenza matematica ripaga l'intero abbonamento. Allo stesso modo, su Deep Research specifica sempre l'orizzonte temporale (per esempio solo norme vigenti nel 2026 in Italia) e il formato finale desiderato, come una tabella comparativa con pro, contro e rischi nascosti."
      ],
      diagram: {
        kind: 'flow',
        badge: 'Flusso di indagine',
        title: 'Da una domanda complessa al dossier citato e al podcast personale',
        nodes: [
          { step: '1 · Perimetro', title: 'Prompt con vincoli', icon: 'search', tone: 'blue', input: 'Tema + anno + Paese', action: 'Definisci scopo, fonti ammesse (Web, Drive o Gmail) e criteri di confronto.', output: 'Piano di ricerca' },
          { step: '2 · Verifica', title: 'Approva il piano', icon: 'check', tone: 'amber', input: 'Scaletta proposta', action: 'Taglia rami inutili e aggiungi domande specifiche prima di avviare l’agente.', output: 'Indagine mirata' },
          { step: '3 · Sintesi', title: 'Deep Research / Think', icon: 'spark', tone: 'blue', input: 'Centinaia di pagine', action: 'L’agente incrocia fonti, verifica numeri e costruisce il report con citazioni.', output: 'Report strutturato' },
          { step: '4 · Consumo', title: 'Docs o Audio Overview', icon: 'rocket', tone: 'green', input: 'Report completato', action: 'Esporta in Google Docs per archivio o genera l’audio da ascoltare in mobilità.', output: 'Decisione rapida' }
        ],
        caption: 'Modificare sempre la scaletta al passo 2 raddoppia la pertinenza del report finale e ti evita pagine generiche.'
      },
      table: {
        title: 'Quando usare Chat veloce, Deep Think o Deep Research',
        headers: ['Esigenza personale', 'Strumento giusto', 'Tempo atteso', 'Output ideale'],
        rows: [
          ['Riscrivere un messaggio o tradurre', 'Modello veloce (Flash / Auto)', '2–5 secondi', 'Risposta pronta da incollare'],
          ['Calcolo fiscale, mutuo, logica complessa', 'Deep Think (esclusiva Ultra)', '30–120 secondi', 'Dimostrazione verificata passo per passo'],
          ['Confronto normativo, acquisto tech, mercato', 'Deep Research (Web + Drive)', '3–8 minuti', 'Dossier citato esportabile in Docs + Audio'],
          ['Studio profondo di PDF già tuoi', 'NotebookLM (limiti Ultra)', 'Immediato', 'Citazioni ancorate solo alle tue fonti']
        ]
      },
      choice: {
        choice: 'Rivedere sempre il piano di Deep Research prima di farlo partire ed esportare il risultato in Google Docs o Audio Overview.',
        alternative: 'Lanciare ricerche vaghe di una riga e lasciare il report sepolto nella cronologia delle chat.',
        why: 'Un piano rivisto guida l’agente verso fonti primarie (leggi, prospetti bancari, schede tecniche) invece di articoli divulgativi ripetitivi.',
        tradeoff: 'Richiede due minuti in più all’inizio per affinare le domande, ma elimina mezz’ora di lettura inutile alla fine.'
      }
    },
    {
      id: 'm12c4',
      title: 'Gemini Live, App Desktop e Connected Apps: assistente multimodale tra smartphone e PC',
      paragraphs: [
        "Uno dei modi più efficaci — e meno sfruttati — di usare Gemini sullo smartphone è <strong>Gemini Live</strong> in modalità multimodale. Oltre alla conversazione vocale fluida e interrompibile in qualsiasi momento, puoi attivare la <strong>fotocamera in diretta</strong> o la <strong>condivisione dello schermo</strong>. Puoi inquadrare l'etichetta nutrizionale di un prodotto al supermercato per confrontarla con una dieta, mostrare un'attrezzatura in palestra per verificare l'impostazione di un esercizio, oppure inquadrare un quadro elettrico o una bolletta chiedendo spiegazioni puntuali a mani libere.",
        "Sul fronte dell'organizzazione personale, le <strong>Connected Apps</strong> trasformano Gemini in un ponte trasversale tra <strong>Gmail, Google Drive, Google Calendar, Keep, Tasks, Google Maps e YouTube</strong>. Senza aprire cinque applicazioni diverse puoi chiedere in una sola frase di trovare l'email della compagnia aerea, verificare se si sovrappone agli impegni di Calendar e aggiungere un promemoria su Tasks. Anche su YouTube puoi incollare un video di due ore e chiedere i tre passaggi chiave con i minuti esatti prima di decidere se guardarlo.",
        "Con le <strong>Scheduled Actions</strong> (azioni pianificate), Gemini smette di aspettare un tuo prompt e lavora su calendario. Puoi programmare un briefing ogni mattina alle 7:30 con le email urgenti e gli appuntamenti della giornata. Puoi anche impostare una rassegna il lunedì mattina su un decreto o una scadenza GDO, oppure un riepilogo domenicale per pianificare la settimana senza aprire dieci app.",
        "Anche sul computer è arrivata una novità spesso ignorata: l'<strong>App Desktop Gemini</strong> (Windows e macOS). Premendo <strong>Alt + Spazio</strong> o aprendo la <strong>Mini Chat fluttuante (Alt + G)</strong> puoi interrogare Gemini sopra qualunque programma aperto senza cambiare finestra. Con <strong>Window Sharing</strong> condividi una singola finestra per ricevere una guida dal vivo. Con <strong>Connected Local Folders</strong> colleghi una cartella locale del PC in sandbox con backup automatico per riordinare PDF, ricevute o appunti."
      ],
      diagram: {
        kind: 'compare',
        badge: 'Ecosistema quotidiano',
        title: 'Due interfacce fisiche unite dallo stesso motore personale',
        zones: [
          {
            badge: 'In mobilità · Smartphone Android',
            title: 'Gemini Live (Voce + Camera + Schermo)',
            icon: 'spark',
            tone: 'blue',
            items: [
              'Voce naturale a mani libere interrompibile in auto o a piedi',
              'Fotocamera live su etichette, scontrini, documenti e attrezzi',
              'Condivisione schermo per aiuto diretto dentro qualsiasi app'
            ],
            rule: 'Usalo quando digitare è scomodo o devi mostrare qualcosa di fisico.'
          },
          {
            badge: 'Alla scrivania · App Desktop PC',
            title: 'Mini Chat (Alt+G) + Cartelle Locali',
            icon: 'cpu',
            tone: 'green',
            items: [
              'Richiamo istantaneo sopra Excel, browser o IDE con Alt+Spazio',
              'Window Sharing per revisione dal vivo della finestra attiva',
              'Cartelle locali in sandbox per riordinare PDF e download con backup'
            ],
            rule: 'Usalo quando lavori su documenti lunghi, tabelle o più finestre.'
          }
        ],
        bridge: {
          label: 'Connected Apps + Scheduled Actions',
          detail: 'Gmail, Drive, Calendar, Keep, Tasks, Maps e YouTube sincronizzati e interrogabili anche in automatico su orario.'
        },
        caption: 'Il vero guadagno di tempo non viene da un prompt migliore, ma dall’eliminare il copia-incolla tra fotocamera, email, calendario e file locali.'
      },
      table: {
        title: 'Cinque automazioni personali ad alto impatto da attivare in 10 minuti',
        headers: ['Scenario quotidiano', 'Funzione da usare', 'Esempio pratico'],
        rows: [
          ['Briefing del mattino', 'Scheduled Action + Productivity Planner', 'Ogni giorno alle 7:30: email prioritarie + agenda + 3 azioni del giorno'],
          ['Spesa e alimentazione', 'Gemini Live + Fotocamera', 'Inquadra due confezioni e confronta proteine, zuccheri e ingredienti'],
          ['Video lunghi su YouTube', 'Connected App YouTube', 'Estrai tesi principali, numeri e timestamp dei passaggi utili'],
          ['Riordino estratti conto e PDF', 'App Desktop + Cartelle Locali', 'Rinomina ricevute per data/categoria e genera tabella spese in bozza'],
          ['Monitoraggio temi ricorrenti', 'Scheduled Action settimanale', 'Ogni lunedì: novità su un decreto, un settore o un titolo seguito']
        ]
      },
      choice: {
        choice: 'Configurare almeno due Scheduled Actions ricorrenti e installare l’App Desktop per eliminare il continuo passaggio tra finestre.',
        alternative: 'Aprire il browser e riscrivere a mano le stesse richieste di riepilogo ogni mattina.',
        why: 'Trasforma Gemini da strumento reattivo a vero assistente proattivo che prepara il terreno prima che tu inizi la giornata.',
        tradeoff: 'Richiede Keep Activity attiva sull’account personale; escludi quindi i documenti riservati usando per quelli la Chat Temporanea.'
      }
    },
    {
      id: 'm12c5',
      title: 'Skills (ex Gems), Info Salvate e Canvas: assistenti personali permanenti e prototipi lampo',
      paragraphs: [
        "Riscrivere ogni volta chi sei, quale tono vuoi e in che formato desideri la risposta è lo spreco più comune nell'uso quotidiano. La prima leva da configurare una volta sola è la sezione <strong>Info Salvate</strong> (<em>Saved Info</em>) nelle impostazioni di Gemini. Qui fissi preferenze permanenti: italiano diretto senza preamboli, tabelle sintetiche, unità metriche, modello di smartphone e criteri decisionali. Ogni nuova chat erediterà automaticamente queste regole.",
        "La seconda leva sono le <strong>Skills</strong> — l'evoluzione riutilizzabile dei <strong>Gems</strong> — che permettono di salvare istruzioni dettagliate e allegare file stabili da Google Drive come base di conoscenza. Tra i modelli pronti spicca il <strong>Productivity Planner</strong>, collegato a Gmail, Calendar e Drive per costruire il piano giornaliero. Ancora più utili sono le Skills personali su misura. Puoi creare una Skill <em>Revisore Finanziario</em> per le tue spese, una Skill <em>Editor LinkedIn</em> con il tuo stile oppure una Skill <em>Coach Allenamento</em> con la tua scheda.",
        "La terza leva spesso ignorata è <strong>Canvas</strong>, lo spazio di lavoro affiancato alla chat. Per la scrittura, Canvas ti permette di selezionare un singolo paragrafo e chiedere di accorciarlo, renderlo più incisivo o cambiare registro senza rigenerare tutto il documento. Per i dati e lo sviluppo rapido, Canvas genera ed esegue dal vivo <strong>infografiche interattive, calcolatori HTML, dashboard personali, quiz di ripasso e diagrammi</strong> che puoi testare subito e condividere o esportare in Google Docs.",
        "Capire il confine tra <strong>Canvas/Skills</strong> e <strong>Google Antigravity</strong> evita di usare lo strumento sbagliato. Usa una Skill + Canvas per strumenti usa-e-getta, simulatori rapidi (come un calcolatore rata mutuo o un piano viaggio), bozze editoriali e schede di studio da completare in cinque minuti. Passa invece ad Antigravity quando il prototipo deve diventare una vera applicazione multi-file su GitHub con test automatici, database persistente su Sheets o Firestore e pubblicazione PWA."
      ],
      diagram: {
        kind: 'flow',
        badge: 'Sistema operativo personale',
        title: 'Come trasformare prompt ripetitivi in assistenti permanenti e strumenti interattivi',
        nodes: [
          { step: '1 · Profilo', title: 'Info Salvate', icon: 'lock', tone: 'slate', input: 'Stile e preferenze', action: 'Imposta una volta sola tono, lingua, formato tabelle e contesto personale.', output: 'Regole globali' },
          { step: '2 · Ruolo', title: 'Skill (ex Gem)', icon: 'bot', tone: 'blue', input: 'Istruzioni + File Drive', action: 'Crea uno specialista stabile (Finanza, Fitness, LinkedIn, Studio) con rubriche fisse.', output: 'Assistente su misura' },
          { step: '3 · Officina', title: 'Canvas interattivo', icon: 'code', tone: 'amber', input: 'Bozza o prototipo', action: 'Modifica singoli paragrafi o testa dal vivo calcolatori, grafici e quiz HTML.', output: 'Artefatto pronto' },
          { step: '4 · Destinazione', title: 'Docs o Antigravity', icon: 'rocket', tone: 'green', input: 'Risultato validato', action: 'Esporta in Google Docs per uso immediato oppure porta le specifiche in Antigravity.', output: 'Valore durevole' }
        ],
        caption: 'Se ripeti lo stesso tipo di richiesta più di tre volte al mese, trasformala subito in una Skill dedicata invece di ricominciare ogni volta da una chat vuota.'
      },
      table: {
        title: 'Quattro Skills personali ad alto ritorno da creare subito',
        headers: ['Nome Skill', 'File di riferimento da allegare', 'Risultato ricorrente'],
        rows: [
          ['Analista Spese & Buste Paga', 'Piano categorie personali e regole allocazione', 'Classifica voci, evidenzia anomalie e prepara tabelle pronte'],
          ['Editor LinkedIn & Sintesi', '3–5 tuoi post migliori come esempio di voce', 'Trasforma appunti vocali in post nitidi senza tono artificiale'],
          ['Coach Allenamento & Mobilità', 'Scheda attiva, vincoli fisici e obiettivi', 'Adatta varianti, volumi e tempi in caso di imprevisti'],
          ['Tutor Studio & Ripasso', 'Appunti o syllabus di una certificazione', 'Genera mappe, esempi pratici e simulazioni d’esame in Canvas']
        ]
      },
      choice: {
        choice: 'Costruire tre o quattro Skills ben focalizzate con esempi reali allegati e usare Canvas per rifinire testi e micro-strumenti.',
        alternative: 'Creare venti Skills generiche senza esempi o riscrivere lunghi prompt da zero ogni giorno.',
        why: 'Poche Skills curate con esempi concreti garantiscono qualità costante al primo colpo e azzerano l’attrito operativo.',
        tradeoff: 'Devi aggiornare i file allegati alla Skill quando cambiano le tue regole o la tua scheda, altrimenti l’assistente lavorerà su dati superati.'
      }
    },
    {
      id: 'm12c6',
      title: 'Project Mariner, Gemini in Chrome e suite creativa Ultra: agenti web, Flow, Veo 3.1 e Whisk',
      paragraphs: [
        "La parte più distintiva di <strong>Google AI Ultra</strong> — e quella che quasi tutti gli utenti tecnici scoprono per ultima — riguarda gli <strong>agenti che agiscono nel browser</strong> e la <strong>suite creativa multimodale</strong>. Con <strong>Project Mariner</strong> e <strong>Gemini in Chrome</strong>, Gemini legge le pagine aperte, confronta tabelle tra più schede e compila bozze di moduli. Può confrontare tariffe energetiche, voli, assicurazioni o schede tecniche su più siti in autonomia, fermandosi sempre prima di pagamenti o invii definitivi.",
        "Sulla stessa linea, l'app desktop introduce il <strong>Computer Use</strong> in un display virtuale isolato: puoi delegare operazioni meccaniche tra PDF locali, applicazioni e portali web mentre il tuo cursore e lo schermo principale restano liberi. Puoi osservare in tempo reale ogni passaggio nella chat, mettere in pausa con un clic e approvare manualmente qualsiasi operazione critica. È la frontiera pratica tra il semplice chatbot e un collaboratore digitale.",
        "Sul versante creativo, Google AI Ultra sblocca limiti molto superiori al piano Pro su tre strumenti spesso mai aperti. <strong>Flow</strong> con <strong>Veo 3.1</strong> genera fino a venti video completi al giorno con <strong>audio sincronizzato nativo</strong> (dialoghi, effetti sonori e musica) e controllo di camera. <strong>Whisk</strong> e <strong>Whisk Animate</strong> fondono soggetto, scena e stile partendo da immagini di riferimento e li animano in brevi clip. Infine <strong>Nano Banana</strong> dentro Gemini crea o ritocca immagini e visual esplicativi con testo leggibile.",
        "Anche se non sei un regista, questi strumenti offrono usi concreti ogni settimana. Puoi creare brevi clip dimostrative delle tue app per LinkedIn oppure visualizzare una ristrutturazione domestica prima di comprare mobili. Puoi anche generare copertine coerenti per presentazioni o trasformare un'idea astratta in uno storyboard in cinque minuti. Chiudiamo il modulo con una <strong>bussola decisionale in dieci secondi</strong> per scegliere sempre lo strumento giusto del tuo ecosistema personale."
      ],
      diagram: {
        kind: 'decision',
        badge: 'Bussola personale 10s',
        title: 'Quale strumento del tuo ecosistema Google AI aprire adesso?',
        gates: [
          {
            question: 'Devi costruire o modificare software, app PWA, script o repository GitHub?',
            yesTarget: 'Google Antigravity (con quote alte Ultra)',
            yesDetail: 'Agenti multi-file, terminale, test automatici, git e deploy senza copia-incolla manuale.',
            noLabel: 'NO, non è sviluppo software'
          },
          {
            question: 'Devi studiare a fondo PDF, libri o normative tue senza rischiare invenzioni?',
            yesTarget: 'NotebookLM (limiti massimi Ultra)',
            yesDetail: 'Risposte ancorate solo alle tue fonti, citazioni cliccabili, Mind Map e Audio/Video Overview.',
            noLabel: 'NO, devo cercare fuori o agire'
          },
          {
            question: 'Devi confrontare decine di siti web o automatizzare compiti ripetitivi su browser/PC?',
            yesTarget: 'Deep Research oppure Project Mariner / Computer Use',
            yesDetail: 'Deep Research per report citati in Docs; Project Mariner o Gemini in Chrome per navigazione attiva e confronti.',
            noLabel: 'NO, è un’esigenza creativa o di calcolo GPU'
          },
          {
            question: 'Devi creare video, immagini, mockup visivi o eseguire analisi dati Python su GPU?',
            yesTarget: 'Flow/Veo 3.1 + Whisk (media) · Colab CCU (Python/GPU)',
            yesDetail: 'Sfrutta i limiti creativi Ultra per video/immagini e le 1.000–2.000 Compute Units Colab già incluse per i dati.',
            noLabel: 'NO, è vita quotidiana o analisi complessa'
          }
        ],
        fallback: {
          title: 'App Gemini Ultra (Live in mobilità · Deep Think per calcoli · Chat Temporanea per sensibili)',
          detail: 'Copre il quotidiano con Connected Apps, Scheduled Actions, Skills (ex Gems) e Canvas interattivo.'
        },
        caption: 'Avere Google AI Ultra conviene davvero quando smetti di fare tutto nella stessa chat e assegni ogni compito allo strumento specializzato già incluso nel piano.'
      },
      table: {
        title: 'Strumenti avanzati di Google AI Ultra e casi d’uso personali concreti',
        headers: ['Strumento', 'Cosa fa in pratica', 'Caso d’uso personale immediato'],
        rows: [
          ['Project Mariner / Gemini in Chrome', 'Naviga più schede, estrae dati e compila bozze di moduli', 'Confronto offerte luce/gas, assicurazioni auto, voli o schede prodotto'],
          ['Computer Use (App Desktop)', 'Esegue flussi ripetitivi tra file locali e web in sandbox', 'Estrarre dati da cartelle di PDF e preparare bozze di annunci o tabelle'],
          ['Flow + Veo 3.1', 'Genera video fino a 20/giorno con audio e regia controllata', 'Clip demo per LinkedIn, storytelling visivo o presentazioni ad alto impatto'],
          ['Whisk + Whisk Animate', 'Fonde soggetto, ambiente e stile da immagini di riferimento', 'Anteprime arredo casa, concept visivi e copertine coerenti in pochi minuti']
        ]
      },
      choice: {
        choice: 'Dedicare un’ora di prova guidata a Project Mariner, Flow/Veo 3.1 e Gemini in Chrome su un caso reale personale per inserirli nella propria routine.',
        alternative: 'Ignorare gli strumenti esclusivi del piano Ultra e usare solo funzioni già presenti nel piano Pro da 20 euro/mese.',
        why: 'Senza usare Deep Think, limiti alti su Antigravity/Colab, Mariner o la suite creativa, il piano Pro coprirebbe già quasi tutto a una frazione del prezzo.',
        tradeoff: 'Alcune funzioni sperimentali (come Mariner, Spark o Computer Use) arrivano a ondate per lingua e Paese: verifica periodicamente le note di rilascio Gemini per attivarle appena disponibili.'
      }
    }
  ],
  caseStudy: {
    title: 'Settimana tipo da Solo-CTO con account personale Google AI Ultra',
    context: 'Un professionista usa il piano Google AI Ultra su account personale per gestire studio continuo, finanze familiari, palestra, progetti software e presenza su LinkedIn, senza mischiare dati riservati e senza pagare abbonamenti duplicati.',
    steps: [
      { label: 'Lunedì mattina · Automazione', detail: 'Alle 7:30 una Scheduled Action del Productivity Planner riassume email urgenti, agenda della settimana e novità normative su un decreto monitorato.' },
      { label: 'Martedì · Privacy finanziaria', detail: 'Apre una Chat Temporanea con Deep Think per verificare un conguaglio IRPEF e la quota interessi di un mutuo variabile, esportando solo i numeri puliti nel foglio personale.' },
      { label: 'Giovedì · Mobilità e ricerca', detail: 'Lancia Deep Research su una decisione di acquisto tecnico, esporta il dossier in Google Docs e ascolta l’Audio Overview in auto; al supermercato usa Gemini Live con fotocamera sulle etichette.' },
      { label: 'Sabato · Creazione e sviluppo', detail: 'Usa le quote alte di Antigravity per migliorare le proprie app PWA, Whisk/Flow per creare una clip demo per LinkedIn e condivide YouTube Premium Family e i 30 TB Google One in famiglia.' }
    ],
    outcome: 'Elimina oltre 35 euro/mese di abbonamenti duplicati, risparmia 4–5 ore a settimana su ricerche e amministrazione personale e protegge i documenti sensibili grazie al doppio binario Chat Temporanea + Keep Activity.'
  },
  firstMoves: [
    'Attiva subito YouTube Premium Family e verifica lo spazio 20–30 TB su Google One per eliminare eventuali abbonamenti duplicati in famiglia.',
    'Imposta l’auto-cancellazione a 3 mesi in Attività delle app Gemini e adotta la Chat Temporanea come regola fissa per buste paga, banca e salute.',
    'Compila la sezione Info Salvate con il tuo stile di risposta preferito (italiano asciutto, tabelle, zero preamboli, unità metriche).',
    'Crea tre Skills personali permanenti (es. Finanza/Spese, Editor LinkedIn, Coach Palestra) allegando i tuoi file di riferimento da Drive.',
    'Configura due Scheduled Actions utili: un briefing mattutino su Gmail/Calendar e una rassegna settimanale su un tema che monitori.',
    'Prova Gemini Live con fotocamera sullo smartphone e installa l’App Desktop Gemini sul PC per usare la Mini Chat (Alt+G) sopra i tuoi programmi.',
    'Testa una volta Deep Think su un calcolo finanziario complesso e Deep Research con esportazione in Google Docs + Audio Overview.'
  ]
};

module.exports = { m12 };
