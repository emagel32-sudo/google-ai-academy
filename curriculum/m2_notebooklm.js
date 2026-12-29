'use strict';

// Modulo 2 — NotebookLM e Gemini Notebook: ricerca e sintesi fondate sulle fonti e ponte verso Workspace e Cloud
const m2 = {
  id: 'm2',
  number: 2,
  code: 'Modulo 2',
  title: 'NotebookLM e Gemini Notebook: ricerca fondata sulle fonti e ponte verso Google Cloud',
  question: 'Come si trasforma un mucchio disordinato di PDF, riunioni e slide in una base priva di invenzioni, qual è la differenza tra Google Workspace e Google Cloud e perché ogni script serio va collegato a un Progetto Cloud?',
  summary: 'NotebookLM, integrato nell\'ecosistema come Gemini Notebook, ribalta il comportamento delle chat generative generaliste grazie al paradigma source-grounded. Invece di pescare dalla memoria statistica di internet, il modello risponde esclusivamente dentro il perimetro dei documenti caricati nel quaderno e allega citazioni cliccabili a ogni affermazione. Per ottenere sintesi affidabili occorre governare l\'igiene delle fonti multimodali e sfruttare i canali visivi e vocali di Studio: Mind Map, Audio Overview interattivi e Video Overview. Passando all\'uso professionale diventa fondamentale capire il confine architetturale tra Google Workspace (la palazzina uffici a canone fisso) e Google Cloud (lo stabilimento industriale organizzato in Progetti isolati), e perché collegare sia NotebookLM Enterprise sia le proprie automazioni Apps Script a un Progetto Google Cloud dedicato sblocchi audit, IAM, log centralizzati e quote enterprise.',
  minutes: 48,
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
      diagram: {
        kind: 'compare',
        badge: 'DISEGNO CONCETTUALE · CHAT APERTA VS STANZA CHIUSA',
        title: 'Cosa succede dentro il motore quando fai una domanda su una clausola mancante',
        caption: 'In NotebookLM la chat è effimera: solo ciò che verifichi sulle citazioni e salvi come Nota diventa mattone stabile del progetto.',
        zones: [
          {
            icon: 'alert',
            tone: 'red',
            badge: 'CHAT AI GENERALISTA APERTA',
            title: 'Pesca dalla memoria statistica del web',
            items: [
              'Mescola il tuo testo con milioni di abitudini lette su internet',
              'Se manca il comma esatto, inventa una clausola verosimile',
              'Nessun rimando cliccabile alla riga originale del tuo PDF'
            ],
            rule: 'Pericolosa per contratti, norme, capitolati e procedure interne'
          },
          {
            icon: 'check',
            tone: 'green',
            badge: 'NOTEBOOKLM SOURCE-GROUNDED',
            title: 'Legge esclusivamente le fonti spuntate nel quaderno',
            items: [
              'Perimetro sigillato sui soli PDF, Docs, URL e audio che hai scelto',
              'Se il dato non c\'è, dichiara apertamente l\'assenza nelle fonti',
              'Ogni cifra porta un badge numerato che apre il capoverso esatto'
            ],
            rule: 'Audit umano in 3 secondi: un clic sulla citazione prima di decidere'
          }
        ]
      },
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
      diagram: {
        kind: 'flow',
        badge: 'PIPELINE DI QUALITÀ · IGIENE DELLE FONTI',
        title: 'I quattro filtri obbligatori prima di fare la prima domanda a NotebookLM',
        caption: 'Attenzione: Google Docs e Slides importati sono fotografie statiche; dopo ogni modifica su Drive premi sempre Risincronizza.',
        nodes: [
          {
            icon: 'doc',
            tone: 'slate',
            step: '1 · CERNITA',
            title: 'Scarta Bozze e Storici',
            input: 'Cartella disordinata di reparto',
            action: 'Elimina versioni v1/v2 superate ed email ridondanti',
            output: 'Solo documenti ufficiali vigenti'
          },
          {
            icon: 'check',
            tone: 'blue',
            step: '2 · ETICHETTATURA',
            title: 'Rinomina Parlante',
            input: 'File con nomi criptici',
            action: 'Aggiungi prefisso stato e data nel nome file',
            output: 'Citazioni subito riconoscibili a vista'
          },
          {
            icon: 'lab',
            tone: 'green',
            step: '3 · INDICIZZAZIONE',
            title: 'Mix Multimodale Pulito',
            input: '10–30 fonti tra PDF, Docs e MP3',
            action: 'Unifica testo scritto e trascrizioni audio',
            output: 'Perimetro coerente ad alto segnale'
          },
          {
            icon: 'bolt',
            tone: 'amber',
            step: '4 · MANUTENZIONE',
            title: 'Risincronizza da Drive',
            input: 'Google Doc aggiornato ieri',
            action: 'Premi Risincronizza sulla singola fonte modificata',
            output: 'Quaderno riallineato all\'ultima versione'
          }
        ]
      },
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
      diagram: {
        kind: 'layers',
        badge: 'SEQUENZA DI STUDIO · PANNELLO STUDIO',
        title: 'Come usare in sequenza i 4 strumenti Studio per padroneggiare 300 pagine in un\'ora',
        caption: 'Esplora con mappa e voce, ma prima di firmare un numero verifica sempre il comma scritto cliccando la citazione in chat.',
        layers: [
          {
            icon: 'brain',
            tone: 'blue',
            tag: 'PASSO 1 · VISIONE AEREA',
            title: 'Mind Map Navigabile',
            detail: 'Apri l\'albero dei concetti ed espandi i rami per scoprire subito struttura ed eccezioni nascoste.',
            meta: '3 minuti'
          },
          {
            icon: 'phone',
            tone: 'amber',
            tag: 'PASSO 2 · IMMERSIONE VOCALE',
            title: 'Audio Overview + Modalità Interattiva',
            detail: 'Ascolta il dialogo in mobilità e interrompi a voce i conduttori sui punti critici per il tuo ruolo.',
            meta: '15–20 minuti'
          },
          {
            icon: 'user',
            tone: 'green',
            tag: 'PASSO 3 · ALLINEAMENTO TEAM',
            title: 'Video Overview, Briefing e Flashcard',
            detail: 'Condividi slide narrate e FAQ prima della riunione per portare tutti i colleghi allo stesso livello.',
            meta: '10 minuti'
          },
          {
            icon: 'check',
            tone: 'slate',
            tag: 'PASSO 4 · COLLAUDO LETTERALE',
            title: 'Verifica Citazioni in Chat',
            detail: 'Controlla soglie, date e penali direttamente sul capoverso evidenziato del PDF originale.',
            meta: 'Certezza 100%'
          }
        ]
      },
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
      title: 'Google Workspace vs Google Cloud, NotebookLM Enterprise e collegamento dei Progetti Cloud',
      paragraphs: [
        'Quando si passa dallo studio individuale ai flussi governati, occorre avere chiarissima la differenza architetturale tra <strong>Google Workspace</strong> e <strong>Google Cloud</strong>. Google Workspace è la <strong>palazzina uffici a canone fisso per persona</strong>: ospita Gmail, Drive, Fogli, Documenti, NotebookLM Plus e i tuoi script di ufficio Apps Script. Google Cloud è invece lo <strong>stabilimento industriale a consumo</strong>, organizzato in recinti isolati chiamati <strong>Progetti Cloud</strong>. Ogni Progetto Cloud fornisce quattro impianti assenti negli uffici: contatore elettrico Cloud Billing, quadro interruttori delle API, portineria dei badge IAM e OAuth, e scatola nera dei registri Cloud Logging.',
        'Questa distinzione spiega subito anche perché, quando crei applicazioni in <strong>Apps Script</strong>, conviene collegarle a un tuo <strong>Progetto Google Cloud</strong> esplicito. Di fabbrica ogni Apps Script nasce su un progettino ombra invisibile che basta per macro semplici, ma nasconde log storici, schermata OAuth, API avanzate e quote. Incollando il numero del tuo Progetto Cloud nelle impostazioni di Apps Script, trasformi una macro isolata in un impianto agganciato a quadro elettrico, portineria IAM e registri del tuo stabilimento.',
        'La stessa progressione vale per NotebookLM. <strong>NotebookLM Plus</strong> vive nella palazzina Google Workspace: amplia le quote e aggiunge la preziosa condivisione in modalità <strong>sola-chat</strong>, così un team consulta i documenti ufficiali senza poter alterare o cancellare le fonti curate dal responsabile. L\'ufficio tecnico o legale mantiene così la proprietà esclusiva dei file certificati offrendo comunque a decine di colleghi risposte verificate in pochi secondi.',
        'Quando subentrano requisiti normativi stringenti si sale nello stabilimento industriale attivando <strong>NotebookLM Enterprise</strong> dentro un Progetto Google Cloud dedicato. Qui l\'architetto fissa la residenza geografica dei dati nella multi-regione europea, isola la rete con VPC Service Controls e può cifrare gli archivi con chiavi proprietarie <strong>CMEK</strong>. Ogni lettura o modifica viene infine governata con ruoli granulari <strong>IAM</strong> e registrata in modo immutabile nei <strong>Cloud Audit Logs</strong>.'
      ],
      diagram: {
        kind: 'compare',
        badge: 'DISEGNO ARCHITETTURALE · WORKSPACE VS CLOUD',
        title: 'La Palazzina Uffici (Workspace) e lo Stabilimento Industriale (Progetto Google Cloud)',
        caption: 'Collegare Apps Script a un Progetto Google Cloud significa staccare la spina dal progettino invisibile di default e allacciarla al quadro elettrico, ai log e alla sicurezza del tuo stabilimento.',
        bridge: {
          label: 'Numero Progetto GCP',
          detail: 'Allaccia Apps Script a API, OAuth, Log e Billing'
        },
        zones: [
          {
            icon: 'office',
            tone: 'blue',
            badge: 'PALAZZINA UFFICI · CANONE PER UTENTE',
            title: 'Google Workspace (Produttività & Apps Script)',
            items: [
              'Gmail, Google Drive, Fogli Sheets, Docs e NotebookLM Plus',
              'Apps Script nasce qui con un micro-progetto nascosto limitato',
              'Perfetto per lavoro quotidiano delle persone e Web App leggere'
            ],
            rule: 'Senza allaccio Cloud non vedi Cloud Logging, quote API né Vertex AI'
          },
          {
            icon: 'cloud',
            tone: 'green',
            badge: 'STABILIMENTO INDUSTRIALE · RECINTO ISOLATO',
            title: 'Progetto Google Cloud (GCP Project)',
            items: [
              'Quadro interruttori API + Contatore Cloud Billing e Budget Alert',
              'Portineria IAM, Service Account e schermata consenso OAuth',
              'Scatola nera Cloud Logging / Audit Logs, Vertex AI e NotebookLM Enterprise'
            ],
            rule: 'Obbligatorio per governare API avanzate, errori, costi e conformità UE'
          }
        ]
      },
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
        title: 'Confronto netto: Apps Script su progetto nascosto vs collegato a un Progetto Google Cloud',
        headers: ['Funzione di governo', 'Apps Script con progetto predefinito nascosto', 'Apps Script collegato al tuo Progetto Cloud', 'NotebookLM Enterprise su Progetto Cloud'],
        rows: [
          ['Visibilità errori e log storici', 'Solo ultime esecuzioni volatili nell\'editor', 'Storico completo e ricercabile in Cloud Logging', 'Cloud Audit Logs immutabili su ogni accesso'],
          ['Attivazione API Google avanzate', 'Limitata ai servizi Workspace base', 'Quadro completo API Library e Vertex AI', 'API Gemini Notebook e connettori governati'],
          ['Controllo identità e consenso', 'Schermata OAuth generica automatica', 'OAuth Brand configurabile e ruoli IAM dedicati', 'IAM granulare e Workforce Identity aziendale'],
          ['Controllo costi, quote e regione', 'Quote standard fisse non ispezionabili', 'Pannello Quote RPM/TPM e Budget Alert attivi', 'Scelta regione dati UE e chiavi CMEK proprietarie']
        ]
      },
      choice: {
        choice: 'Usare Workspace e NotebookLM Plus per la collaborazione rapida d\'ufficio, ma collegare sempre gli Apps Script importanti e i quaderni regolamentati a un Progetto Google Cloud dedicato.',
        alternative: 'Lasciare decine di Web App Apps Script sul progetto invisibile predefinito senza log centralizzati né visibilità sulle quote API.',
        why: 'Il Progetto Cloud è l\'unico contenitore che ti offre quadro interruttori API, contatore costi e registri diagnostici quando qualcosa si inceppa.',
        tradeoff: 'Richiede tre minuti una tantum nella Cloud Console per creare il progetto, configurare la schermata OAuth interna e copiare il Project Number.'
      }
    },
    {
      id: 'm2c5',
      title: 'Da NotebookLM alla progettazione software: estrarre requisiti, glossari e casi limite',
      paragraphs: [
        'Nella linea a quattro reparti dell\'ecosistema Google AI, NotebookLM non è un punto isolato ma la rampa di lancio più solida per qualunque sviluppo software. I difetti più costosi di un\'applicazione aziendale nascono raramente da un errore tecnico di sintassi. Nascono quasi sempre da un requisito ambiguo, da due uffici che usano lo stesso termine con significati opposti o da un\'eccezione operativa nascosta a pagina novanta di un allegato.',
        'Prima di aprire Google AI Studio o assegnare compiti agli agenti di Antigravity, il progettista raccoglie nel quaderno tutte le fonti grezze del dominio. Carica manuali vigenti, tracciati PDF, campioni di ticket storici e file audio delle interviste con gli utenti finali. Da questo perimetro estrae subito il primo mattone ingegneristico: il <strong>glossario canonico del dominio</strong>, dove ogni entità riceve nome univoco, formato atteso, unità di misura e sinonimi vietati.',
        'Il secondo mattone fondamentale è la <strong>matrice delle regole e delle contraddizioni</strong> tra fonti diverse. Chiedendo esplicitamente a NotebookLM di elencare ogni punto in cui due documenti indicano soglie o passaggi discordanti, i conflitti emergono il primo giorno anziché dopo il collaudo. Il terzo mattone è il catalogo citato di quindici o venti <strong>casi limite reali</strong>, prezioso sia per tarare gli schemi JSON sia per scrivere i test automatici.',
        'Dopo una verifica rapida sulle citazioni originali, questi tre elenchi vengono esportati in un documento pulito di specifica. Il glossario alimenta le <strong>System Instructions</strong> e lo schema JSON in Google AI Studio. Le regole e i casi limite guidano gli agenti di <strong>Google Antigravity</strong> nella scrittura del codice e dei test. Infine, quando l\'automazione atterra su <strong>Apps Script o Cloud Run collegati al Progetto Google Cloud</strong>, l\'impianto unisce regole di business certificate a monte con badge IAM, quote API e log tracciati a valle.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'CATENA DEL VALORE · DAL PDF AL CODICE',
        title: 'Come i tre elenchi estratti da NotebookLM diventano software solido e governato',
        caption: 'Risolvere un conflitto tra due PDF in NotebookLM costa 5 minuti; scoprirlo dopo aver scritto l\'app costa tre giorni di rifacimento.',
        nodes: [
          {
            icon: 'doc',
            tone: 'blue',
            step: '1 · ESTRAZIONE CITATA',
            title: 'NotebookLM',
            input: 'PDF norme, manuali, audio',
            action: 'Estrae Glossario, Conflitti e 15 Casi Limite',
            output: 'File SPEC.md verificato sulle fonti'
          },
          {
            icon: 'code',
            tone: 'amber',
            step: '2 · CONTRATTO DATI',
            title: 'Google AI Studio',
            input: 'Glossario + casi limite',
            action: 'Traduce i nomi in campi JSON Schema obbligatori',
            output: 'Prompt tarato su Gemini Flash'
          },
          {
            icon: 'bot',
            tone: 'green',
            step: '3 · COSTRUZIONE & TEST',
            title: 'Google Antigravity',
            input: 'SPEC.md + JSON Schema',
            action: 'Trasforma i 15 casi limite in test automatici CI',
            output: 'Codice Apps Script o Cloud Run verde'
          },
          {
            icon: 'shield',
            tone: 'slate',
            step: '4 · ALLACCIO CLOUD',
            title: 'Progetto GCP Dedicato',
            input: 'Script o servizio pubblicato',
            action: 'Aggancia Project Number, chiave Paid API e Log',
            output: 'App governata, sicura e ispezionabile'
          }
        ]
      },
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
        headers: ['Artefatto estratto in NotebookLM', 'Fonte originale tipica', 'Dove atterra in Google AI Studio', 'Dove atterra in Antigravity e GCP'],
        rows: [
          ['Glossario canonico delle entità', 'Manuali operativi e tracciati storici', 'Nomi esatti delle proprietà nel JSON Schema', 'Modelli dati, colonne Sheets e regole GEMINI.md'],
          ['Regole di calcolo e decisione', 'Normative, contratti e politiche interne', 'System Instructions vincolanti del prompt', 'Logica deterministica di backend e asserzioni unit test'],
          ['Conflitti tra documenti diversi', 'Vecchie procedure vs verbali recenti', 'Chiarimento preventivo col referente prima dei test', 'Decisioni architetturali esplicite nel piano /plan'],
          ['Catalogo di 15-20 casi limite', 'Ticket di errore passati e allegati tecnici', 'Dataset golden di prova per confrontare i modelli', 'Test automatici CI e allarmi in Cloud Logging sul Progetto GCP']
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
    context: 'Una società di consulenza sulla sicurezza alimentare deve rispondere rapidamente ai quesiti dei propri ispettori sul campo e preparare una web app Apps Script di verifica etichette. I documenti sono dispersi in centoventi PDF tra regolamenti europei, circolari ministeriali, vecchie bozze superate e registrazioni di tre webinar interni.',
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
        label: '4. Validazione in AI Studio e Apps Script agganciato al Progetto Cloud',
        detail: 'La tabella delle ventidue regole diventa un JSON Schema in Google AI Studio e poi una Web App Apps Script collegata al Progetto Google Cloud aziendale per avere Cloud Logging centralizzato, quote Paid API e controllo accessi IAM.'
      }
    ],
    outcome: 'Gli ispettori ottengono subito sul telefono risposte ancorate ai commi ufficiali con tempo di verifica sotto il minuto, zero rischi di fuga dati grazie al perimetro europeo e una Web App tracciata nel Progetto Cloud aziendale.'
  },
  firstMoves: [
    'Prima di caricare file in un nuovo quaderno NotebookLM, elimina tutte le bozze intermedie e rinomina i documenti ufficiali con un prefisso che mostri data e versione vigente.',
    'Non accettare mai una cifra o una scadenza critica in chat senza aver cliccato almeno una volta sul numero di citazione per leggere il capoverso evidenziato nella fonte originale.',
    'Ricorda di premere il comando di risincronizzazione ogni volta che un Google Doc o una presentazione Google Slides collegata al quaderno subisce aggiornamenti importanti.',
    'Usa la Mind Map come prima mossa su ogni dossier sconosciuto per scoprire l\'indice reale dei temi prima ancora di formulare domande specifiche.',
    'Prima di generare un Audio Overview, scrivi sempre nel riquadro di personalizzazione chi ascolterà il briefing e su quali decisioni o rischi i due conduttori devono concentrarsi.',
    'Tieni sempre distinta la palazzina uffici Google Workspace dallo stabilimento Google Cloud, e collega gli Apps Script seri a un tuo Progetto Cloud esplicito per sbloccare log, OAuth, quote e API.',
    'Chiudi ogni studio preliminare di progetto esportando da NotebookLM tre elenchi citati — glossario, conflitti risolti e quindici casi limite — da consegnare a Google AI Studio e Antigravity.'
  ]
};

module.exports = { m2 };
