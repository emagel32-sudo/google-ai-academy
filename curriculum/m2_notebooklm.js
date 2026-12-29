'use strict';

// Modulo 2 — NotebookLM e Gemini Notebook: ricerca e sintesi fondate sulle fonti
const m2 = {
  id: 'm2',
  number: 2,
  code: 'Modulo 2',
  title: 'NotebookLM e Gemini Notebook: ricerca e sintesi fondate sulle fonti',
  question: 'Come si trasforma un mucchio disordinato di PDF, riunioni registrate e slide aziendali in una base di conoscenza priva di invenzioni e pronta per guidare decisioni e requisiti software?',
  summary: 'NotebookLM, integrato nell\'ecosistema come Gemini Notebook, ribalta il comportamento delle chat generative generaliste grazie al paradigma source-grounded. Invece di pescare dalla memoria statistica di internet, il modello risponde esclusivamente dentro il perimetro dei documenti caricati nel quaderno e allega citazioni cliccabili a ogni affermazione. Per ottenere sintesi affidabili occorre però governare l\'igiene delle fonti multimodali, eliminando bozze superate e rumore informativo. Gli strumenti generativi integrati — Audio Overview con Modalità Interattiva vocale, Video Overview, Mind Map navigabili, flashcard e guide di studio — accelerano l\'apprendimento di domini complessi. In azienda NotebookLM Plus e NotebookLM Enterprise su Google Cloud aggiungono condivisione sola-chat, permessi IAM, residenza dei dati e audit log, rendendo il quaderno il ponte ideale verso la progettazione software.',
  minutes: 45,
  chapters: [
    {
      id: 'm2c1',
      title: 'Il paradigma source-grounded: risposte ancorate ai documenti e citazioni verificabili',
      paragraphs: [
        'Una chat AI tradizionale è addestrata per essere collaborativa e plausibile su qualunque argomento dello scibile umano. Quando le manca un dettaglio specifico del tuo contratto o di una procedura interna, tende a colmare il vuoto con la risposta statisticamente più verosimile. Nel lavoro professionale questa cortesia linguistica diventa un difetto grave. Un numero di articolo inventato o una soglia di tolleranza approssimata possono invalidare un parere legale, un audit di qualità o un preventivo tecnico.',
        '<strong>NotebookLM</strong>, indicato anche come <strong>Gemini Notebook</strong>, nasce per risolvere alla radice questo problema attraverso il paradigma <strong>Source-Grounded AI</strong>. Aprendo un quaderno nuovo si entra in una stanza vuota priva di opinioni preconcette. Il motore Gemini sottostante riceve un mandato rigoroso: rispondere attingendo unicamente alle fonti selezionate dall\'utente nella barra laterale. Se un dato non compare nei documenti attivi, la risposta corretta del sistema è dichiarare esplicitamente che le fonti non contengono quell\'informazione.',
        'Il secondo pilastro del paradigma è la <strong>citazione puntuale verificabile</strong> direttamente in linea dentro ogni risposta. Ogni fatto, cifra, data o regola riportata dal modello è accompagnata da un rimando numerato cliccabile. Toccando quel numero, NotebookLM apre all\'istante il pannello della fonte originale ed evidenzia a colori il capoverso esatto da cui proviene l\'affermazione. Il controllo umano passa così da una faticosa caccia di mezz\'ora su dieci PDF sparsi a una verifica visiva immediata di tre secondi.',
        'Bisogna infine distinguere con chiarezza tra le risposte temporanee della chat e le <strong>note salvate</strong> nello spazio di lavoro del quaderno. La conversazione serve a esplorare ipotesi, confrontare tesi e porre domande di approfondimento, ma non modifica mai da sola la base documentale certificata. Quando una sintesi è stata controllata cliccando sulle citazioni originali, va fissata come nota oppure convertita consapevolmente in nuova fonte. Solo questa disciplina separa le domande esplorative dai mattoni approvati del progetto.'
      ],
      formulas: [
        {
          title: 'Tempo di verifica documentale su un dossier multi-fonte',
          expr: 'Tempo audit risposta = Numero affermazioni critiche × Tempo apertura citazione in linea (3 – 5 secondi)',
          example: 'Un riepilogo contrattuale con 12 clausole chiave si verifica in meno di un minuto cliccando le 12 citazioni dirette, contro i 45 minuti necessari per cercare manualmente i passaggi su cinque PDF separati.'
        }
      ],
      example: {
        title: 'Verifica istantanea di una penale nascosta in un allegato di gara',
        text: 'Un analista chiede a <strong>NotebookLM</strong> quali penali si applichino ai ritardi di consegna su una commessa pubblica. Il sistema elenca tre soglie e segnala con la citazione numero quattro una deroga severa contenuta solo nell\'allegato tecnico finale. Un clic sul rimando mostra il paragrafo originale del capitolato, evitando una svista economica da decine di migliaia di euro.'
      },
      table: {
        title: 'Differenze strutturali tra chat AI generalista e quaderno source-grounded',
        headers: ['Dimensione operativa', 'Chat AI generalista aperta', 'NotebookLM source-grounded', 'Ricaduta sui processi aziendali'],
        rows: [
          ['Base di conoscenza primaria', 'Memoria parametrica globale del modello', 'Solo i documenti caricati e spuntati nel quaderno', 'Elimina contaminazioni da prassi esterne non valide in azienda'],
          ['Comportamento su dati assenti', 'Rischio di completamento plausibile ma falso', 'Dichiarazione esplicita di assenza nelle fonti', 'Protegge decisioni legali, tecniche, mediche e finanziarie'],
          ['Tracciabilità delle affermazioni', 'Assente o limitata a link web generici', 'Citazioni numerate ancorate al paragrafo esatto', 'Rende ogni sintesi difendibile davanti a un revisore o cliente'],
          ['Controllo del perimetro attivo', 'Tutta la cronologia si mescola liberamente', 'Attivazione o esclusione granulare fonte per fonte', 'Permette confronti mirati tra due sole versioni di un testo']
        ]
      },
      choice: {
        choice: 'Usare sempre NotebookLM con controllo obbligatorio delle citazioni numerate per qualsiasi analisi di contratti, normative, manuali e verbali.',
        alternative: 'Incollare lunghi testi a pezzi in una chat generica fidandosi del riassunto fluido senza riferimenti al testo originale.',
        why: 'L\'ancoraggio al capoverso esatto riduce quasi a zero le allucinazioni e trasforma chi legge da spettatore passivo a revisore rapido.',
        tradeoff: 'Il sistema non può integrare conoscenze esterne implicite se non vengono prima aggiunte come fonte esplicita nel quaderno.'
      }
    },
    {
      id: 'm2c2',
      title: 'Curatela delle fonti, formati multimodali e igiene del quaderno',
      paragraphs: [
        'La qualità delle risposte di un sistema fondato sulle fonti dipende interamente dalla pulizia dei materiali che gli vengono affidati all\'ingresso. NotebookLM accetta un ventaglio ampio di <strong>formati multimodali</strong> nello stesso spazio: documenti PDF, file Google Docs, presentazioni Google Slides, testo incollato, pagine web pubbliche tramite URL, file audio registrati e video YouTube. Tutta questa varietà eterogenea viene indicizzata in un unico perimetro coerente, interrogabile con domande trasversali che incrociano scritto e parlato.',
        'Proprio la facilità di caricamento genera però l\'errore operativo più frequente: trasformare il quaderno in un archivio indiscriminato dove finiscono decine di file non filtrati. Quando nello stesso contenitore convivono la procedura del 2023, la bozza commentata del 2025 e il regolamento definitivo del 2026, il motore recupera passaggi da tutti e tre. La risposta apparirà formalmente ben citata, ma mescolerà regole abrogate e regole vigenti creando pericolose ambiguità in reparto.',
        'L\'<strong>igiene del quaderno</strong> richiede quindi tre regole editoriali rigorose prima ancora di digitare la prima domanda in chat. Primo: caricare una sola versione ufficiale vigente per ciascun documento normativo o contrattuale, spostando gli storici in un quaderno separato di confronto. Secondo: rinominare ogni fonte con un prefisso parlante che mostri subito data, autore e stato di approvazione. Terzo: controllare che le scansioni PDF siano integre e leggibili, senza pagine tagliate o tabelle illeggibili.',
        'Bisogna inoltre presidiare un dettaglio tecnico decisivo sulla sincronizzazione dei documenti dinamici di ufficio. Quando si importa un documento da <strong>Google Docs</strong> o <strong>Google Slides</strong>, oppure si registra un indirizzo web URL, NotebookLM acquisisce una fotografia statica del testo in quell\'istante. Se l\'autore modifica il documento originale su Google Drive due giorni dopo, il quaderno non si aggiorna da solo in silenzio. Occorre aprire la fonte e premere il comando di risincronizzazione per riallineare le citazioni.'
      ],
      formulas: [
        {
          title: 'Rapporto segnale su rumore di un quaderno documentale',
          expr: 'Indice di purezza fonti = Fonti vigenti pertinenti e aggiornate / Totale fonti caricate nel quaderno',
          example: 'Un quaderno snello con 15 documenti ufficiali tutti vigenti (indice 1,00) produce risposte molto più nette di un quaderno con gli stessi 15 file sommati a 35 bozze vecchie ed email ridondanti (indice 0,30).'
        }
      ],
      code: {
        title: 'Convenzione consigliata per nominare e organizzare le fonti in NotebookLM',
        lines: [
          '[VIGENTE 2026-10] Capitolato_Tecnico_Impianti_v4_FINALE.pdf',
          '[ALLEGATO A]      Tabella_Tolleranze_Collaudo_2026.pdf',
          '[VERBALE 2026-11] Riunione_Kickoff_Cliente_Audio.mp3',
          '--> Escludere dal quaderno attivo: bozze v1/v2, email duplicate, norme abrogate'
        ],
        note: 'Nomi chiari compaiono direttamente nei riquadri di citazione e permettono di capire a colpo d\'occhio da quale documento proviene una regola.'
      },
      table: {
        title: 'Guida pratica ai formati di fonte supportati in NotebookLM',
        headers: ['Formato di ingresso', 'Cosa estrae NotebookLM', 'Caso d\'uso tipico', 'Trappola da presidiare'],
        rows: [
          ['PDF e Google Docs', 'Testo completo, struttura dei paragrafi ed elementi visivi', 'Contratti, norme ISO, manuali tecnici e specifiche', 'Dimenticare di risincronizzare un Google Doc dopo modifiche importanti'],
          ['Google Slides', 'Testo delle diapositive, gerarchia concetti e schemi', 'Presentazioni direzionali, corsi e proposte commerciali', 'Slide fatte di sole parole chiave criptiche prive di contesto verbale'],
          ['File audio MP3 o WAV', 'Trascrizione automatica indicizzata per passaggi temporali', 'Interviste a esperti, riunioni di cantiere, note vocali', 'Registrazioni con forte eco o tre voci sovrapposte senza microfono vicino'],
          ['URL web e video YouTube', 'Testo principale della pagina o parlato sottotitolato del video', 'Documentazione pubblica, conferenze tecniche e tutorial', 'Pagine protette da login o paywall che restituiscono solo il banner vuoto']
        ]
      },
      choice: {
        choice: 'Costruire quaderni tematici snelli da dieci-trenta fonti curate e nominate con data e versione vigente.',
        alternative: 'Riversare l\'intera cartella condivisa di reparto dentro un unico mega-quaderno onnicomprensivo senza cernita preliminare.',
        why: 'Un perimetro pulito garantisce che ogni passaggio recuperato appartenga a documenti validi e coerenti col problema attuale.',
        tradeoff: 'Richiede quindici minuti iniziali di selezione dei file e una breve manutenzione quando esce una revisione ufficiale.'
      }
    },
    {
      id: 'm2c3',
      title: 'Audio Overview con Modalità Interattiva, Video Overview, Mind Map e strumenti di studio',
      paragraphs: [
        'Leggere una lunga risposta testuale non è sempre il modo più efficace per assorbire un argomento complesso o allineare un gruppo di lavoro con competenze diverse. Per questo NotebookLM affianca alla chat centrale un pannello Studio capace di trasformare le stesse fonti certificate in formati cognitivi complementari. Ogni artefatto generato mantiene lo stesso vincolo rigoroso di fedeltà ai documenti caricati, cambiando però il canale visivo o uditivo con cui si esplora il dossier.',
        'Lo strumento più noto è l\'<strong>Audio Overview</strong>, che produce un briefing vocale a due voci in cui due conduttori AI discutono i punti chiave e i nessi pratici delle fonti. Prima di avviare la sintesi conviene scrivere istruzioni mirate sul ruolo di chi ascolta e sui rischi da approfondire. Attivando la <strong>Modalità Interattiva</strong> l\'utente smette inoltre di essere passivo: può intervenire a voce in diretta, fermare i conduttori e chiedere subito un chiarimento su un passaggio ostico.',
        'Sul versante visivo lavorano in coppia il <strong>Video Overview</strong> e la <strong>Mind Map</strong> navigabile. Il Video Overview confeziona una presentazione narrata con diapositive chiare, schemi concettuali e passaggi chiave ideale per aprire una riunione operativa. La Mind Map disegna invece un albero grafico espandibile con il nodo centrale, i rami principali e i sottotemi estratti da tutte le fonti. Cliccando su qualunque ramo della mappa si lancia subito in chat una domanda focalizzata su quel concetto.',
        'Chiudono la cassetta degli attrezzi gli <strong>strumenti strutturati di studio e sintesi</strong>: documenti di briefing esecutivo, guide di studio, cronologie ordinate degli eventi, FAQ automatiche e mazzi di <strong>flashcard</strong> interattive. Questi formati hanno un valore enorme anche fuori dall\'aula scolastica. In pochi minuti producono infatti il pacchetto di inserimento per un nuovo collega assegnato alla commessa oppure la scheda di autoverifica per la rete vendita prima del lancio di un nuovo regolamento.'
      ],
      example: {
        title: 'Onboarding lampo di un capo cantiere su trecento pagine di prescrizioni',
        text: 'Un ingegnere appena assegnato a un appalto ferroviario apre la <strong>Mind Map</strong> del quaderno per vedere in un colpo solo i sei ambiti critici dell\'opera. Durante il trasferimento in treno ascolta l\'<strong>Audio Overview</strong> di venti minuti e usa la <strong>Modalità Interattiva</strong> per chiedere a voce quali collaudi scattino prima del getto. Arriva in riunione padroneggiando il dossier senza aver perso due giorni a sfogliare PDF.'
      },
      table: {
        title: 'Scegliere l\'artefatto giusto del pannello Studio in base all\'obiettivo',
        headers: ['Strumento Studio', 'Formato generato', 'Quando rende al massimo', 'Consiglio di personalizzazione'],
        rows: [
          ['Audio Overview + Interattiva', 'Conversazione vocale a due voci con domande live', 'Assorbire dossier lunghi in mobilità e chiarire dubbi a voce', 'Specificare prima ruolo dell\'ascoltatore e temi da privilegiare'],
          ['Video Overview', 'Presentazione visiva narrata con concetti e schemi', 'Allineamento rapido di colleghi e stakeholder prima di un incontro', 'Usarlo su un sottoinsieme mirato di fonti per evitare video dispersivi'],
          ['Mind Map interattiva', 'Grafo ad albero espandibile collegato alla chat', 'Esplorare un dominio sconosciuto e scoprire legami tra documenti', 'Espandere i rami secondari per scovare eccezioni nascoste negli allegati'],
          ['Briefing, FAQ e Flashcard', 'Schede strutturate di sintesi, domande e autoverifica', 'Onboarding di nuovi membri del team e preparazione ad audit', 'Salvare le FAQ migliori come nota fissa per riutilizzarle nei manuali']
        ]
      },
      choice: {
        choice: 'Usare Mind Map e Audio Overview per orientarsi rapidamente nel dominio, ma validare sempre ogni cifra o decisione finale sulle citazioni testuali in chat.',
        alternative: 'Prendere decisioni contrattuali o tecniche basandosi solo sul ricordo dell\'ascolto vocale senza riaprire i riferimenti scritti.',
        why: 'La voce e le mappe eccellono nel dare visione d\'insieme, mentre il testo citato garantisce l\'esattezza letterale su numeri e commi.',
        tradeoff: 'Richiede un doppio passo rapido: ascolto esplorativo prima e spunta puntuale delle clausole decisive poi.'
      }
    },
    {
      id: 'm2c4',
      title: 'NotebookLM Plus e NotebookLM Enterprise su Google Cloud',
      paragraphs: [
        'Quando NotebookLM passa dallo studio individuale del singolo professionista ai flussi quotidiani di un intero reparto aziendale, cambiano subito i requisiti di governo. Non bastano più buone sintesi: servono capienza elevata, permessi differenziati tra chi cura i documenti e chi li consulta, protezione contrattuale dei segreti e tracciabilità degli accessi. Google presidia queste esigenze con due edizioni progressive: <strong>NotebookLM Plus</strong> dentro i piani avanzati e Google Workspace, e <strong>NotebookLM Enterprise</strong> su <strong>Google Cloud</strong>.',
        'NotebookLM Plus amplia sensibilmente le soglie sul numero di quaderni, di fonti per ciascun quaderno e di interrogazioni o sintesi vocali giornaliere. Sul piano organizzativo introduce una funzione preziosissima: la distinzione netta tra condivisione come <em>editor</em> e condivisione in modalità <strong>sola-chat</strong>. L\'ufficio legale o tecnico può così blindare le fonti ufficiali e offrire a decine di colleghi un semplice sportello di domande citate, senza rischio che qualcuno cancelli file o legga appunti interni.',
        'Per le imprese regolamentate e le grandi strutture che esigono controllo infrastrutturale completo, <strong>NotebookLM Enterprise</strong> porta i quaderni dentro un progetto Google Cloud dedicato. Le identità vengono governate tramite SSO aziendale federato e ruoli <strong>IAM</strong> precisi come <strong>Cloud NotebookLM Owner</strong>, Editor o Viewer. In sede di attivazione l\'architetto sceglie la <strong>residenza geografica dei dati</strong>, vincolando ad esempio archiviazione e indici alla multi-regione europea per piena conformità GDPR.',
        'L\'edizione Enterprise aggiunge inoltre tre garanzie di sicurezza bancaria e industriale. Primo: l\'integrazione nativa con i <strong>Cloud Audit Logs</strong> per sapere sempre chi ha aperto, modificato o condiviso ogni singolo quaderno. Secondo: la facoltà di cifrare i contenuti a riposo con chiavi gestite dal cliente <strong>CMEK</strong> in Cloud KMS e di isolare la rete con VPC Service Controls. Terzo: la certezza contrattuale cloud che nessun file o prompt esca dal perimetro aziendale o addestri modelli.'
      ],
      code: {
        title: 'Confronto dei profili di permesso e governance su NotebookLM aziendale',
        lines: [
          'Condivisione Editor (Team)     -> Aggiunge/rimuove fonti, genera Studio, vede note condivise',
          'Condivisione Chat-Only (Plus)  -> Pone domande e legge citazioni senza toccare fonti o note interne',
          'IAM Cloud NotebookLM (GCP)     -> Ruoli Owner/User, regione UE, CMEK e tracciamento Cloud Audit Logs'
        ],
        note: 'La modalità sola-chat trasforma in dieci minuti un quaderno curato in uno sportello informativo interno a zero manutenzione.'
      },
      table: {
        title: 'Scala evolutiva tra NotebookLM base, Plus su Workspace ed Enterprise su GCP',
        headers: ['Requisito aziendale', 'NotebookLM Base', 'NotebookLM Plus (Workspace)', 'NotebookLM Enterprise (Google Cloud)'],
        rows: [
          ['Capienza quaderni e fonti', 'Soglie standard per studio individuale', 'Limiti ampliati per uso professionale intenso', 'Scala dipartimentale e aziendale sotto quote GCP'],
          ['Modalità di condivisione', 'Condivisione standard tra account Google', 'Condivisione dominio, sola-chat e statistiche d\'uso', 'Controllo accessi IAM e Workforce Identity Federation'],
          ['Residenza dati e crittografia', 'Infrastruttura globale standard Google', 'Governo amministrativo Google Workspace', 'Scelta multi-regione (es. Europa) e supporto chiavi CMEK'],
          ['Tracciabilità e sicurezza', 'Controlli personali dell\'account', 'Protezione dati Workspace senza training modelli', 'Cloud Audit Logs completi e perimetro VPC Service Controls']
        ]
      },
      choice: {
        choice: 'Adottare NotebookLM Plus in modalità sola-chat per i portali informativi di team su Workspace e salire a NotebookLM Enterprise su GCP per fascicoli soggetti a residenza dati e audit log.',
        alternative: 'Condividere quaderni su account Gmail privati tra colleghi o concedere permessi di modifica fonti a decine di lettori occasionali.',
        why: 'Protegge l\'integrità delle fonti certificate, impedisce l\'uscita di documenti al cambio di personale e soddisfa gli audit di sicurezza.',
        tradeoff: 'NotebookLM Enterprise richiede un progetto Google Cloud configurato dall\'IT con identità federate e fatturazione attiva.'
      }
    },
    {
      id: 'm2c5',
      title: 'Da NotebookLM alla progettazione software: estrarre requisiti, glossari e casi limite',
      paragraphs: [
        'Nella linea a quattro reparti dell\'ecosistema Google AI, NotebookLM non è un punto isolato ma la rampa di lancio più solida per qualunque sviluppo software. I difetti più costosi di un\'applicazione aziendale nascono raramente da un errore tecnico di sintassi. Nascono quasi sempre da un requisito ambiguo, da due uffici che usano lo stesso termine con significati opposti o da un\'eccezione operativa nascosta a pagina novanta di un allegato.',
        'Prima di aprire Google AI Studio o assegnare compiti agli agenti di Antigravity, il progettista raccoglie nel quaderno tutte le fonti grezze del dominio. Carica manuali vigenti, tracciati PDF, campioni di ticket storici e file audio delle interviste con gli utenti finali. Da questo perimetro estrae subito il primo mattone ingegneristico: il <strong>glossario canonico del dominio</strong>, dove ogni entità riceve nome univoco, formato atteso, unità di misura e sinonimi vietati.',
        'Il secondo mattone fondamentale è la <strong>matrice delle regole e delle contraddizioni</strong> tra fonti diverse. Chiedendo esplicitamente a NotebookLM di elencare ogni punto in cui due documenti indicano soglie o passaggi discordanti, i conflitti emergono il primo giorno anziché dopo il collaudo. Il terzo mattone è il catalogo citato di quindici o venti <strong>casi limite reali</strong>, prezioso sia per tarare gli schemi JSON sia per scrivere i test automatici.',
        'Dopo una verifica rapida sulle citazioni originali, questi tre elenchi vengono esportati in un documento Markdown pulito di specifica. Il glossario e gli esempi alimentano le <strong>System Instructions</strong> e lo schema tipizzato dentro Google AI Studio. Le regole di calcolo e i casi limite diventano invece la traccia per il comando di pianificazione e per le regole permanenti di progetto in <strong>Google Antigravity</strong>, saldando senza perdite analisi documentale e codice.'
      ],
      code: {
        title: 'Tre prompt operativi in NotebookLM per preparare le specifiche software',
        lines: [
          '1. Glossario   -> "Elenca tutte le entità di dominio citate nelle fonti con definizione esatta, formato e sinonimi ambigui"',
          '2. Conflitti   -> "Individua ogni punto in cui due fonti indicano soglie, tempi o regole diverse sullo stesso processo, citando entrambe"',
          '3. Casi limite -> "Estrai 15 casi eccezionali, errori o deroghe presenti nei documenti da trasformare in test automatici"'
        ],
        note: 'Esporta le tre risposte verificate in un file SPEC.md: diventerà l\'input perfetto per AI Studio e per il comando /plan di Antigravity.'
      },
      example: {
        title: 'Scoperta preventiva di un conflitto sugli arrotondamenti IVA prima di scrivere una riga',
        text: 'Durante l\'analisi per un nuovo modulo di fatturazione, l\'architetto carica in <strong>NotebookLM</strong> il manuale contabile e la trascrizione dell\'intervista col responsabile amministrativo. Il prompt sui conflitti rivela subito che il manuale arrotonda per riga mentre il responsabile chiedeva l\'arrotondamento sul totale documento. Il dubbio viene sciolto in dieci minuti prima di passare lo schema a <strong>Google AI Studio</strong>.'
      },
      table: {
        title: 'Passaggio di consegne tra artefatti NotebookLM e reparti tecnici successivi',
        headers: ['Artefatto estratto in NotebookLM', 'Fonte originale tipica', 'Dove atterra in Google AI Studio', 'Dove atterra in Google Antigravity'],
        rows: [
          ['Glossario canonico delle entità', 'Manuali operativi e tracciati storici', 'Nomi esatti delle proprietà nel JSON Schema', 'Modelli dati, tipi TypeScript/Python e regole GEMINI.md'],
          ['Regole di calcolo e decisione', 'Normative, contratti e politiche interne', 'System Instructions vincolanti del prompt', 'Logica deterministica di backend e asserzioni unit test'],
          ['Conflitti tra documenti diversi', 'Vecchie procedure vs verbali recenti', 'Chiarimento preventivo col referente prima dei test', 'Decisioni architetturali esplicite nel piano /plan'],
          ['Catalogo di 15-20 casi limite', 'Ticket di errore passati e allegati tecnici', 'Dataset golden di prova per confrontare i modelli', 'Suite di collaudo automatico CI contro le regressioni']
        ]
      },
      choice: {
        choice: 'Dedicare sempre una sessione strutturata su NotebookLM per estrarre glossario, conflitti e casi limite prima di scrivere prompt API o codice.',
        alternative: 'Passare direttamente gli allegati grezzi del cliente a un agente di codifica chiedendogli di dedurre da solo l\'applicazione completa.',
        why: 'Gli agenti scrivono codice eccellente quando le regole sono univoche, ma cristallizzano nel software le ambiguità se le fonti di partenza si contraddicono.',
        tradeoff: 'Aggiunge mezza giornata di analisi documentale all\'avvio del progetto, ripagata dieci volte in minori riscritture.'
      }
    }
  ],
  caseStudy: {
    title: 'Portare a regime un servizio di assistenza normativa su ottanta regolamenti tecnici in cinque giorni',
    context: 'Una società di consulenza sulla sicurezza alimentare deve rispondere rapidamente ai quesiti dei propri ispettori sul campo e preparare una futura web app di verifica etichette. I documenti sono dispersi in centoventi PDF tra regolamenti europei, circolari ministeriali, vecchie bozze superate e registrazioni di tre webinar interni.',
    steps: [
      {
        label: '1. Bonifica e igiene del corpus documentale',
        detail: 'Il referente qualità scarta quaranta bozze obsolete, rinomina gli ottanta testi vigenti con anno e ambito nel titolo e li organizza in due quaderni distinti su NotebookLM Enterprise nella regione europea.'
      },
      {
        label: '2. Pubblicazione in sola-chat e kit di formazione',
        detail: 'I quaderni vengono condivisi in modalità sola-chat con i venticinque ispettori, allegando una Mind Map dei temi sanzionatori, un Audio Overview di diciotto minuti per il ripasso in auto e una guida FAQ certificata.'
      },
      {
        label: '3. Estrazione delle regole per la futura applicazione',
        detail: 'Sul quaderno delle etichette l\'analista esegue i tre prompt di ingegneria dei requisiti, facendo emergere ventidue regole obbligatorie sugli allergeni e tre casi limite sulle diciture multilingua con relative citazioni.'
      },
      {
        label: '4. Passaggio pulito del testimone a Google AI Studio',
        detail: 'La tabella delle ventidue regole verificate viene esportata come specifica formale per costruire in Google AI Studio il validatore JSON di etichette, senza dover indovinare alcuna soglia di legge.'
      }
    ],
    outcome: 'Gli ispettori ottengono subito sul telefono risposte ancorate ai commi ufficiali con tempo di verifica sotto il minuto, zero rischi di fuga dati grazie al perimetro IAM europeo e specifiche software già pronte per lo sviluppo.'
  },
  firstMoves: [
    'Prima di caricare file in un nuovo quaderno NotebookLM, elimina tutte le bozze intermedie e rinomina i documenti ufficiali con un prefisso che mostri data e versione vigente.',
    'Non accettare mai una cifra o una scadenza critica in chat senza aver cliccato almeno una volta sul numero di citazione per leggere il capoverso evidenziato nella fonte originale.',
    'Ricorda di premere il comando di risincronizzazione ogni volta che un Google Doc o una presentazione Google Slides collegata al quaderno subisce aggiornamenti importanti.',
    'Usa la Mind Map come prima mossa su ogni dossier sconosciuto per scoprire l\'indice reale dei temi prima ancora di formulare domande specifiche.',
    'Prima di generare un Audio Overview, scrivi sempre nel riquadro di personalizzazione chi ascolterà il briefing e su quali decisioni o rischi i due conduttori devono concentrarsi.',
    'Quando distribuisci un quaderno informativo ai colleghi in azienda, usa la condivisione in modalità sola-chat di NotebookLM Plus o i ruoli Viewer di NotebookLM Enterprise per blindare le fonti.',
    'Chiudi ogni studio preliminare di progetto esportando da NotebookLM tre elenchi citati — glossario, conflitti risolti e quindici casi limite — da consegnare a Google AI Studio e Antigravity.'
  ]
};

module.exports = { m2 };
