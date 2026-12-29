'use strict';

// Modulo 7 — Messa in produzione: Cloud Run, BigQuery AI, Firebase e Google Workspace
const m7 = {
  id: 'm7',
  number: 7,
  code: 'Modulo 7',
  title: 'Messa in produzione: Cloud Run, BigQuery AI, Firebase e Google Workspace',
  question: 'Su quale motore esecutivo conviene pubblicare una soluzione AI Google scegliendo tra contenitori Cloud Run, query SQL in BigQuery, app mobile Firebase e automazioni a costo zero su Google Workspace, e come la si mantiene affidabile in esercizio?',
  summary: 'Non esiste un unico binario di rilascio per l\'intelligenza artificiale: l\'ecosistema Google offre quattro superfici esecutive calibrate sulla natura del processo. Cloud Run ospita backend e agenti in contenitori serverless che gestiscono streaming in tempo reale, alta concorrenza I/O e scala a zero quando nessuno li usa. BigQuery porta invece Gemini direttamente dentro il data warehouse tramite SQL e tabelle su Cloud Storage, evitando costosi travasi di milioni di righe. Sul fronte consumer web e mobile, Firebase unisce l\'ambiente Firebase Studio, il framework Firebase Genkit e le chiamate protette da App Check. Per la produttività d\'ufficio e gli strumenti snelli a canone zero, Google Workspace combina Gemini nei documenti, Gems, Flows e Google Apps Script su Sheets e Drive. Tutto poggia sull\'osservabilità di Cloud Logging, Cloud Trace e catene di fallback contro gli errori HTTP 429.',
  minutes: 50,
  chapters: [
    {
      id: 'm7c1',
      title: 'Cloud Run per backend e agenti AI: contenitori serverless, streaming SSE/WebSocket, concorrenza e scala a zero',
      paragraphs: [
        'Quando un agente o un\'API aziendale deve servire richieste web senza costringere il team a gestire macchine virtuali, aggiornamenti del sistema operativo o cluster Kubernetes, la destinazione naturale su Google Cloud è <strong>Cloud Run</strong>. Si impacchetta l\'applicazione in un contenitore standard oppure si invia direttamente il codice sorgente Python, Go o Node.js. La piattaforma fornisce all\'istante un indirizzo HTTPS cifrato, bilanciamento automatico del traffico e isolamento sicuro per ogni revisione pubblicata.',
        'Il comportamento dei carichi AI su Cloud Run è molto diverso dai software tradizionali. Un backend che interroga Gemini non consuma quasi mai processore proprio: trascorre cinque o quindici secondi in attesa di rete mentre Vertex AI elabora la risposta. Per questo la leva decisiva è la <strong>concorrenza per istanza</strong>. Una singola istanza Cloud Run asincrona può mantenere aperte in parallelo cinquanta o ottanta conversazioni, abbattendo drasticamente il numero di contenitori accesi e il costo al secondo.',
        'Sul piano dell\'esperienza utente aspettare quindici secondi davanti a uno schermo immobile è inaccettabile per chiunque lavori in mobilità. Cloud Run supporta nativamente connessioni aperte fino a sessanta minuti con <strong>Server-Sent Events</strong>, detti <em>SSE</em>, e con <strong>WebSocket</strong>. Il backend trasmette così sullo schermo del telefono le prime parole generate da Gemini dopo meno di un secondo dall\'invio. Può inoltre mantenere aperto un canale vocale e visivo bidirezionale continuo con la Gemini Live API.',
        'Sul fronte economico la caratteristica regina è la <strong>scala a zero</strong>: di notte, nei fine settimana o nei momenti senza utenti attivi le istanze scendono a zero e la spesa scende letteralmente a zero centesimi. Il rovescio della medaglia è l\'<em>avvio a freddo</em> di uno o due secondi alla prima chiamata dopo una pausa; per gli sportelli ad altissima reattività basta impostare una singola istanza minima sempre calda. Per elaborazioni pesanti in background esistono infine i <em>Cloud Run Jobs</em> e l\'opzione con GPU serverless per far girare Gemma 3.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'DIAGRAMMA DI FLUSSO',
        title: 'Come respira un servizio AI serverless su Cloud Run',
        caption: 'Dal risveglio automatico allo streaming immediato fino allo spegnimento a costo zero quando gli uffici chiudono.',
        nodes: [
          { icon: 'user', tone: 'blue', step: '1 · INGRESSO HTTPS', title: 'Arrivo richieste utenti', input: 'Domanda da browser o app mobile', action: 'Il bilanciatore Google sveglia un contenitore a Milano e verifica permessi e token', output: 'Connessione cifrata aperta' },
          { icon: 'bolt', tone: 'green', step: '2 · MULTIPLEXING I/O', title: 'Concorrenza 40–80 per istanza', input: 'Decine di chat contemporanee', action: 'Una sola istanza asincrona tiene in volo molte attese verso Vertex AI senza sprecare CPU', output: 'Pochi contenitori, fattura minima' },
          { icon: 'phone', tone: 'amber', step: '3 · FLUSSO CONTINUO', title: 'Streaming SSE o WebSocket', input: 'Primi token generati da Gemini', action: 'Invia subito a schermo parola per parola in meno di un secondo evitando attese mute', output: 'Esperienza fluida in mobilità' },
          { icon: 'cloud', tone: 'slate', step: '4 · QUIETE NOTTURNA', title: 'Scala automatica a zero', input: 'Nessun utente attivo in coda', action: 'Cloud Run spegne i contenitori inattivi fino alla chiamata del mattino seguente', output: '0\u00a0€ spesi a traffico fermo' }
        ]
      },
      formulas: [
        {
          title: 'Dimensionamento delle istanze Cloud Run concorrenti per un backend AI',
          expr: 'Istanze attive medie = (Richieste al secondo × Durata media risposta in secondi) / Concorrenza gestita per istanza',
          example: 'Con 10 richieste al secondo e attesa media Gemini di 8 secondi ci sono 80 richieste contemporanee in volo. Con concorrenza fissata a 40 per contenitore bastano appena 80 / 40 = 2 istanze Cloud Run leggere per reggere l\'intero traffico.'
        }
      ],
      code: {
        title: 'Deploy di un backend AI su Cloud Run a Milano con parametri calibrati',
        lines: [
          'gcloud run deploy assistente-api \\',
          '  --source . \\',
          '  --region europe-west8 \\',
          '  --service-account sa-assistente@acme-prod.iam.gserviceaccount.com \\',
          '  --concurrency 40 \\',
          '  --timeout 300 \\',
          '  --min-instances 0 \\',
          '  --max-instances 15'
        ],
        note: 'Il parametro max-instances agisce anche da limitatore protettivo a monte per non travolgere database a valle o quote Vertex AI durante un picco anomalo.'
      },
      table: {
        title: 'Parametri chiave di Cloud Run da tarare per applicazioni generative',
        headers: ['Parametro Cloud Run', 'Impostazione tipica AI', 'Perché va configurato così', 'Rischio se lasciato errato'],
        rows: [
          ['Concorrenza · concurrency', '40 – 80 su server asincroni', 'Le chiamate AI attendono I/O di rete senza saturare la CPU locale', 'Concorrenza a 1 moltiplica per quaranta i contenitori e la fattura'],
          ['Timeout richiesta', '180 – 300 secondi', 'Ragionamenti lunghi o catene di strumenti possono superare i 60 s', 'Connessione troncata a metà risposta sui compiti più articolati'],
          ['Istanze minime · min-instances', '0 per strumenti interni · 1 per vetrina clienti', 'Bilancia risparmio assoluto a riposo contro assenza di cold start', 'Mettere 5 istanze fisse inutili brucia budget ventiquattro ore su ventiquattro'],
          ['Streaming HTTP / SSE', 'Risposta chunked immediata', 'Mostra subito il primo token riducendo l\'attesa percepita', 'Bufferizzare tutto sul server fa credere all\'utente che l\'app sia bloccata']
        ]
      },
      choice: {
        choice: 'Ospitare backend e API agentiche su Cloud Run con server asincrono, streaming SSE attivo, concorrenza alta e scala a zero predefinita.',
        alternative: 'Noleggiare macchine virtuali sempre accese su Compute Engine o allestire un cluster Kubernetes complesso per esporre tre endpoint AI.',
        why: 'Cloud Run elimina tutta la fatica sistemistica, scala in pochi secondi durante i picchi e non costa nulla quando gli uffici sono chiusi.',
        tradeoff: 'Con min-instances pari a zero il primo utente del mattino percepisce uno o due secondi supplementari di risveglio del contenitore.'
      }
    },
    {
      id: 'm7c2',
      title: 'AI dentro il data warehouse: BigQuery ML (ML.GENERATE_TEXT), ricerca vettoriale in SQL e Cloud Storage',
      paragraphs: [
        'Molte aziende custodiscono già milioni di recensioni clienti, causali di bonifico, note di assistenza e anagrafiche prodotti dentro <strong>BigQuery</strong>, il data warehouse analitico serverless di Google Cloud. L\'errore architetturale classico consiste nello scrivere uno script esterno che scarica centomila righe da BigQuery sulla rete locale del server. Inviare quelle righe una alla volta a un modello AI esterno e ricaricare i risultati nella tabella crea fragilità continue, duplicazioni inutili e pesanti colli di bottiglia operativi.',
        'Il principio cardine dei grandi volumi analitici è opposto: <em>portare l\'intelligenza artificiale esattamente dove risiedono già i dati aziendali</em>. Con <strong>BigQuery ML</strong> gli analisti invocano i modelli Gemini di Vertex AI direttamente dentro una normale interrogazione SQL tramite funzioni native come <strong>ML.GENERATE_TEXT</strong> o il generatore tabellare <em>AI.GENERATE_TABLE</em>. BigQuery gestisce dietro le quinte la parallelizzazione dei lotti, il rispetto delle quote, i tentativi automatici e la scrittura ordinata delle colonne estratte.',
        'Lo stesso motore abilita la <strong>ricerca semantica vettoriale direttamente in SQL</strong>. Con la funzione <em>ML.GENERATE_EMBEDDING</em> si trasformano le descrizioni testuali in vettori numerici e si costruisce un indice scalabile con <em>CREATE VECTOR INDEX</em>. Si cercano poi i record più affini con <em>VECTOR_SEARCH</em>, combinandoli nella stessa query con filtri esatti su fatturato, area geografica o data contabile. Non serve quindi sincronizzare un database vettoriale esterno separato quando il dato vive già nel data warehouse.',
        'La capacità analitica si estende anche ai file non strutturati — fatture PDF, foto di scaffali, registrazioni vocali — depositati nei bucket di <strong>Cloud Storage</strong>. Attraverso le cosiddette <em>Object Tables</em>, BigQuery vede una cartella di centomila PDF su Cloud Storage come una tabella interrogabile in SQL. Con una sola istruzione un analista dati può chiedere a Gemini Flash di estrarre data, fornitore e clausola di penale da ogni documento, unendo subito il risultato ai movimenti contabili ufficiali.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'DIAGRAMMA DI FLUSSO',
        title: 'Portare Gemini ai dati: elaborazione AI dentro BigQuery senza esportazioni',
        caption: 'Milioni di righe e PDF su Cloud Storage vengono arricchiti direttamente in SQL senza tubature esterne.',
        nodes: [
          { icon: 'db', tone: 'blue', step: '1 · DATI FERMI', title: 'Tabelle BigQuery + Object Tables', input: 'Righe storiche e PDF su Cloud Storage', action: 'I dati restano chiusi nel perimetro sicuro del data warehouse senza script che scaricano file', output: 'Vista unificata in puro SQL' },
          { icon: 'brain', tone: 'amber', step: '2 · INVOCAZIONE SQL', title: 'ML.GENERATE_TEXT ed Embedding', input: 'Query SQL scritta dall\'analista BI', action: 'BigQuery smista in parallelo i lotti a Gemini su Vertex AI gestendo quote e ritentativi', output: 'Nuove colonne estratte e vettori' },
          { icon: 'check', tone: 'green', step: '3 · INCROCIO IBRIDO', title: 'VECTOR_SEARCH + filtri contabili', input: 'Ricerca per significato + KPI esatti', action: 'Unisce nella stessa query somiglianza semantica, fatturato cliente, regione e date', output: 'Tabella pronta per decisioni e report' }
        ]
      },
      code: {
        title: 'Classificazione massiva di ticket direttamente in SQL con BigQuery e Gemini',
        lines: [
          'SELECT',
          '  id_ticket,',
          '  testo_cliente,',
          '  ml_generate_text_llm_result AS categoria_e_urgenza',
          'FROM ML.GENERATE_TEXT(',
          '  MODEL `acme_dw.gemini_flash_remoto`,',
          '  (SELECT id_ticket, CONCAT("Classifica urgenza e reparto: ", testo_cliente) AS prompt',
          '   FROM `acme_dw.ticket_giornalieri`),',
          '  STRUCT(0.1 AS temperature, 120 AS max_output_tokens, TRUE AS flatten_json_output)',
          ');'
        ],
        note: 'Chi conosce SQL può arricchire decine di migliaia di righe governate dai permessi BigQuery senza mantenere alcun server applicativo intermedio.'
      },
      example: {
        title: 'Riconciliazione tra foto merce danneggiata e ordini fornitori',
        text: 'Una catena distributiva fotografa i bancali danneggiati allo scarico salvando le immagini su <strong>Cloud Storage</strong>. Una query notturna su <strong>BigQuery</strong> legge la Object Table delle nuove foto, chiede a Gemini Flash di stimare colli rotti ed etichetta visibile sul pacco, e incrocia immediatamente l\'esito con l\'ordine fornitore per aprire la contestazione automatica al mattino.'
      },
      table: {
        title: 'Quando elaborare con AI dentro BigQuery rispetto a un microservizio Cloud Run',
        headers: ['Criterio progettuale', 'BigQuery ML + Object Tables', 'Servizio applicativo su Cloud Run', 'Indicazione pratica'],
        rows: [
          ['Natura del carico', 'Lotti analitici da migliaia o milioni di record', 'Singola richiesta interattiva dell\'utente in tempo reale', 'Batch notturni in BigQuery; chat viva su Cloud Run'],
          ['Competenza richiesta', 'SQL standard senza codice infrastrutturale', 'Python, TypeScript o Go con gestione API web', 'Valorizza subito il team Business Intelligence esistente'],
          ['Movimentazione dati', 'Zero estrazioni: il dato non esce dal warehouse', 'Transito HTTP andata e ritorno verso il contenitore', 'Meno copie dati significa meno rischi di sicurezza'],
          ['Ricerca ibrida SQL + vettori', 'Nativa su tabelle analitiche già presenti', 'Richiede collegamento a Vertex AI Search o database esterno', 'Ideale per incrociare semantica e KPI numerici storici']
        ]
      },
      choice: {
        choice: 'Eseguire arricchimenti massivi, classificazioni batch e ricerche semantiche sui dati aziendali direttamente in SQL dentro BigQuery collegato a Vertex AI.',
        alternative: 'Estrarre ogni notte tabelle da BigQuery in script Python artigianali per ciclare riga per riga sulle API esterne.',
        why: 'Elimina tubature fragili di estrazione e ricaricamento, eredita la sicurezza colonnare del data warehouse e scala su centinaia di migliaia di documenti senza gestire server.',
        tradeoff: 'Non è pensato per servire conversazioni interattive con latenza sotto il secondo verso migliaia di utenti web contemporanei.'
      }
    },
    {
      id: 'm7c3',
      title: 'Applicazioni web e mobile: Firebase Studio, Firebase Genkit e Firebase AI Logic protetta da App Check',
      paragraphs: [
        'Quando il prodotto da costruire è un\'applicazione web moderna o un\'app mobile per iOS e Android rivolta al pubblico, la famiglia di strumenti Google dedicata alla velocità di sviluppo full-stack è <strong>Firebase</strong>. Il punto d\'ingresso rapido nel browser è <strong>Firebase Studio</strong>, evoluzione cloud di Project IDX. Offre uno spazio di lavoro integrato assistito da agenti AI che genera prototipi funzionanti, li mostra in anteprima live e li pubblica su Firebase App Hosting in pochi minuti.',
        'Per strutturare in modo pulito la logica server dell\'intelligenza artificiale in TypeScript, Node.js o Go nasce invece <strong>Firebase Genkit</strong>. È un framework open source pensato per gli sviluppatori applicativi che unifica modelli, prompt versionati, flussi tipizzati, recupero documentale e chiamata a strumenti. Il suo vantaggio quotidiano è l\'interfaccia locale di ispezione per lo sviluppatore, che mostra passo dopo passo input, output, latenza e token di ogni singolo anello del flusso prima di portarlo su Cloud Functions o Cloud Run.',
        'Nelle applicazioni mobile e web esiste anche l\'esigenza di invocare Gemini o Imagen direttamente dal dispositivo dell\'utente per funzionalità interattive veloci senza scrivere un intero backend intermedio. A questo risponde <strong>Firebase AI Logic</strong>, evoluzione degli SDK client Vertex AI in Firebase. Come sappiamo, però, inserire una chiave API dentro un\'app scaricata sullo smartphone è un suicidio economico: un malintenzionato potrebbe decompilare il pacchetto, estrarre l\'accesso e consumare la quota a spese nostre.',
        'Il lucchetto obbligatorio che rende sostenibile l\'accesso client è <strong>Firebase App Check</strong>. Prima di autorizzare la chiamata verso i modelli Google, App Check interroga i servizi nativi di integrità come Play Integrity su Android, App Attest su Apple e reCAPTCHA Enterprise sul web. Verifica così crittograficamente che la richiesta provenga davvero dalla nostra applicazione autentica su un dispositivo integro. Script pirata, emulatori abusivi e cloni contraffatti vengono respinti alla porta prima di consumare un solo token.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'DIAGRAMMA DI FLUSSO',
        title: 'Catena protetta per app mobile e PWA: da smartphone a Gemini senza furto quote',
        caption: 'Come impedire a bot e app clonate di consumare il tuo budget quando l\'utente chiama l\'AI in mobilità.',
        nodes: [
          { icon: 'phone', tone: 'blue', step: '1 · DISPOSITIVO', title: 'App iOS, Android o Web PWA', input: 'Foto cantiere o nota vocale utente', action: 'L\'utente autenticato con Firebase Auth avvia l\'azione senza alcuna API key statica nel pacchetto', output: 'Richiesta firmata dal telefono' },
          { icon: 'shield', tone: 'green', step: '2 · GUARDIA PORTA', title: 'Attestazione Firebase App Check', input: 'Segnale Play Integrity / App Attest', action: 'Verifica che a chiamare sia il binario originale su un telefono vero, bloccando script e bot', output: 'Gettone d\'integrità validato' },
          { icon: 'bolt', tone: 'amber', step: '3A · VIA RAPIDA', title: 'Firebase AI Logic (lato client)', input: 'Compiti visivi o vocali istantanei', action: 'Inoltra direttamente a Vertex AI le funzioni leggere dove non ci sono segreti industriali', output: 'Risposta in 2–3 secondi' },
          { icon: 'code', tone: 'slate', step: '3B · VIA PROTETTA', title: 'Flusso server Firebase Genkit', input: 'Operazioni su DB o regole riservate', action: 'Esegue sul backend TypeScript/Go custodendo prompt proprietari e tracciando ogni passo', output: 'Esito sicuro scritto a sistema' }
        ]
      },
      example: {
        title: 'App mobile per rilievi fotografici nei cantieri edili',
        text: 'Una software house realizza con <strong>Firebase</strong> un\'app smartphone per i direttori lavori. Dal cantiere l\'utente scatta la foto di una lesione muraria e detta una nota vocale; tramite <strong>Firebase AI Logic</strong> protetta da <strong>App Check</strong> e autenticata con Firebase Auth, il telefono ottiene in tre secondi una bozza strutturata di verbale di sopralluogo, mentre i flussi complessi di consolidamento PDF girano sul backend scritto con <strong>Genkit</strong>.'
      },
      table: {
        title: 'Ruolo dei componenti dell\'ecosistema Firebase per le applicazioni AI',
        headers: ['Componente Firebase', 'Dove opera', 'Problema che risolve', 'Presidio di sicurezza associato'],
        rows: [
          ['Firebase Studio', 'Ambiente cloud nel browser', 'Prototipazione full-stack rapida con anteprima e deploy', 'Isolamento workspace e rilascio controllato su Git'],
          ['Firebase Genkit', 'Backend Node.js / TypeScript / Go', 'Flussi AI tipizzati, prompt gestiti e debug visuale dei passi', 'Esegue lato server proteggendo segreti e regole di business'],
          ['Firebase AI Logic', 'SDK client Android, iOS, Web, Flutter', 'Chiamate multimodali dirette dal dispositivo verso Vertex AI', 'Richiede obbligatoriamente App Check e Firebase Auth'],
          ['Firebase App Check', 'Attestazione dispositivo e browser', 'Impedisce l\'abuso delle quote API da client falsificati o bot', 'Verifica crittografica del binario originale e del device']
        ]
      },
      choice: {
        choice: 'Usare Genkit sul backend per i flussi che toccano dati o regole aziendali riservate, abilitando Firebase AI Logic lato client solo per interazioni dirette blindate da App Check e limiti per utente.',
        alternative: 'Chiamare direttamente le API dei modelli dal codice JavaScript del browser con una chiave statica senza App Check.',
        why: 'Qualsiasi chiave presente nel codice scaricato sul browser è pubblica in trenta secondi: App Check più autenticazione utente sono l\'unica barriera reale per le chiamate dal client.',
        tradeoff: 'Per la massima segretezza del system prompt proprietario resta comunque preferibile far passare la richiesta da un flusso Genkit lato server.'
      }
    },
    {
      id: 'm7c4',
      title: 'Automazione leggera nell\'ufficio: Google Workspace con Gemini, Gems, Flows e Google Apps Script',
      paragraphs: [
        'Non ogni esigenza aziendale merita l\'apertura di un cantiere software con contenitori cloud, pipeline di deploy automatico e database relazionali dedicati. Moltissimi colli di bottiglia operativi vivono infatti già dentro la posta elettronica, i fogli di calcolo, i verbali di riunione e le cartelle condivise dei reparti. Per questo livello di prossimità quotidiana la risposta più sobria, immediata ed economica per i team risiede direttamente dentro gli strumenti nativi e collaborativi di <strong>Google Workspace con Gemini</strong>.',
        'Il primo strato operativo non richiede alcuna programmazione informatica. Il pannello laterale di Gemini in Gmail, Docs, Sheets, Slides, Drive e Meet assiste nella sintesi di carteggi, nella stesura di proposte e nella preparazione di tabelle ordinate. Tutti i contenuti aziendali restano protetti e privati nel dominio dell\'impresa senza finire nell\'addestramento pubblico. I <strong>Gems</strong> salvano specialisti riutilizzabili ancorati a file su Drive, mentre <strong>Google Workspace Flows</strong> automatizza sequenze multi-passo tra posta, moduli, fogli e approvazioni.',
        'Quando serve invece cucire regole di business su misura, validazioni esatte e integrazioni con API esterne mantenendo un <strong>modello infrastrutturale a costo zero</strong>, entra in campo <strong>Google Apps Script</strong>. Il codice JavaScript gira direttamente sui server di Google agganciato a <strong>Google Sheets</strong> come magazzino dati ispezionabile a vista e a <strong>Google Drive</strong> per gli archivi documentali. Attraverso il servizio nativo <em>UrlFetchApp</em> e le <em>PropertiesService</em> per custodire le chiavi lontano dai fogli, Apps Script interroga Gemini o Vertex AI costruendo veri gestionali leggeri, bot o impianti automatici a tempo.',
        'Governare con lucidità l\'architettura significa conoscere l\'esatto confine tra questo modello leggero a canone zero e il piano cloud industriale. Apps Script su Sheets è imbattibile per strumenti personali, piccoli team di reparto, prototipi validati sul campo e automazioni asincrone sotto il limite del tempo ciclo di sei minuti per esecuzione. Appena però l\'applicazione deve reggere decine di scritture simultanee al secondo, milioni di righe o SLA critici verso clienti esterni, è il segnale oggettivo per promuovere il servizio su Cloud Run e database dedicati.'
      ],
      diagram: {
        kind: 'decision',
        badge: 'ALBERO DECISIONALE',
        title: 'Restare in Google Workspace a canone 0\u00a0€ o salire su Cloud Run?',
        caption: 'Scegli sempre il gradino più semplice che regge i numeri reali del tuo processo d\'ufficio.',
        gates: [
          { question: 'Ti basta riassumere, tradurre o scrivere bozze assistito dall\'umano sul file aperto?', yesTarget: 'Gemini in Docs, Gmail, Sheets e Meet', yesDetail: 'Zero configurazione: lavori direttamente nel documento restando nel perimetro privato Workspace.', noLabel: 'No, mi serve una regola ripetibile' },
          { question: 'Vuoi un assistente tematico fisso ancorato alle linee guida del team su Drive?', yesTarget: 'Gem personalizzato condiviso', yesDetail: 'Standardizza revisioni e formati per tutti i colleghi in dieci minuti senza scrivere codice.', noLabel: 'No, servono passaggi automatici tra app' },
          { question: 'È una catena lineare standard tra modulo ricevuto, posta, foglio e approvazione?', yesTarget: 'Google Workspace Flows (no-code)', yesDetail: 'Automatizza il flusso d\'ufficio senza server né manutenzione tecnica.', noLabel: 'No, serve logica custom o chiamata API' },
          { question: 'Sono meno di 10 utenti interni, sotto 50.000 righe Sheets e cicli entro 6 minuti?', yesTarget: 'Google Apps Script + Sheets + Gemini', yesDetail: 'Gestionale leggero o trigger automatico a 0\u00a0€ di server fissi con dati ispezionabili a vista.', noLabel: 'No, supero utenti, righe o i 6 minuti' }
        ],
        fallback: {
          title: 'Promozione su Progetto Google Cloud: Cloud Run + database dedicato',
          detail: 'Necessario quando crescono scritture simultanee, clienti esterni, streaming continuo o milioni di record.'
        }
      },
      formulas: [
        {
          title: 'Regola pratica di passaggio dal modello Workspace a costo zero a Cloud Run',
          expr: 'Indice di pressione = Utenti in scrittura simultanea × (Righe attive nel foglio / 50.000) × (Durata ciclo / 240 secondi)',
          example: 'Con 1–3 utenti, 8.000 righe su Sheets e cicli da 15 secondi l\'indice è minuscolo (0,03) e Apps Script a 0\u00a0€ è perfetto. Se gli operatori simultanei salgono a 25 su 100.000 righe, l\'indice esplode ed è tempo di migrare su Cloud Run.'
        }
      ],
      example: {
        title: 'Smistamento offerte fornitori a costo fisso zero su Sheets e Drive',
        text: 'Un ufficio acquisti di quattro persone riceve preventivi PDF in una cartella condivisa su <strong>Google Drive</strong>. Un trigger orario su <strong>Google Apps Script</strong> preleva i nuovi file, invia il documento a Gemini Flash con schema JSON rigido e scrive automaticamente fornitore, importo, tempi di consegna e anomalie in una scheda <strong>Google Sheets</strong> pronta per il confronto immediato, spendendo 0\u00a0€ di server.'
      },
      table: {
        title: 'Gradini di automazione dentro Google Workspace prima di scrivere un software cloud',
        headers: ['Strumento Workspace', 'Chi lo costruisce', 'Caso d\'uso ideale', 'Limite strutturale da ricordare'],
        rows: [
          ['Gemini in Docs, Gmail, Sheets', 'Ogni utente aziendale', 'Bozze, sintesi riunioni Meet, riformulazioni e formule rapide', 'Azione puntuale assistita dall\'umano sul singolo file aperto'],
          ['Gems personalizzati', 'Referenti di funzione o team', 'Assistenti tematici stabili ancorati a linee guida su Drive', 'Conversazionali: non eseguono scritture transazionali su ERP'],
          ['Google Workspace Flows', 'Analisti di processo no-code', 'Catene automatiche tra email ricevute, moduli, Sheets e chat', 'Adatto a flussi lineari standard tra applicazioni Workspace'],
          ['Google Apps Script + Sheets', 'Maker tecnici o sviluppatori', 'Web app interne, validatori, lotti AI su Drive a canone 0\u00a0€', 'Tetto di 6 minuti per esecuzione e bassa concorrenza in scrittura']
        ]
      },
      choice: {
        choice: 'Risolvere bisogni individuali e di piccolo reparto con Gems, Workspace Flows o Apps Script su Sheets e Drive, riservando Cloud Run ai prodotti multi-utente ad alta concorrenza.',
        alternative: 'Allestire microservizi Docker, database SQL e frontend React per un\'automazione interna usata da tre colleghi due volte al giorno.',
        why: 'Risparmia settimane di sviluppo, azzera la manutenzione sistemistica e lascia i dati trasparenti in un foglio Google che il business sa già leggere.',
        tradeoff: 'Richiede disciplina per non forzare un foglio Google Sheets a fare il mestiere di un database transazionale quando la squadra cresce.'
      }
    },
    {
      id: 'm7c5',
      title: 'Osservabilità in esercizio: Cloud Logging, Cloud Trace, gestione errori HTTP 429 e catene di fallback',
      paragraphs: [
        'Mandare online un servizio AI senza strumenti di osservabilità equivale a pilotare un aereo di linea nella nebbia senza cruscotto. Una funzione tradizionale o funziona correttamente o si interrompe subito con un errore netto e visibile. Un sistema generativo può invece degradare in silenzio: la latenza raddoppia lentamente, uno strumento esterno risponde vuoto o il consumo di token triplica dopo una modifica. Il primo pilastro in produzione è quindi <strong>Cloud Logging</strong> alimentato con <em>log strutturati in JSON</em>.',
        'Stampare frasi testuali libere nei log serve a poco quando bisogna analizzare diecimila richieste. Ogni invocazione AI deve emettere un record JSON con identificativo richiesta, modello, versione del prompt, token consumati, millisecondi ed esito di validazione, omettendo sempre i dati personali. Accanto ai log lavora <strong>Cloud Trace</strong>, che disegna la barra temporale esatta di una catena multi-agente. Rivela subito se un ritardo di dodici secondi dipende da Vertex AI Search, da un ERP lento o dal modello.',
        'In esercizio reale l\'anomalia più frequente da progettare a tavolino è il codice <strong>HTTP 429 Too Many Requests</strong>, ovvero l\'esaurimento temporaneo della quota al minuto o una congestione momentanea del nodo regionale selezionato. Un\'applicazione ingenua mostra subito una schermata rossa d\'errore al cliente sul telefono. Peggio ancora, molti script difettosi bombardano l\'endpoint riprovando dieci volte nello stesso secondo, bruciando le risorse residue e aggravando il blocco per tutti gli altri utenti.',
        'L\'ingegneria resiliente adotta due difese automatiche combinate. La prima è l\'<strong>exponential backoff con jitter</strong>: al primo errore 429 o 503 il client attende un secondo più una frazione casuale, poi due, poi quattro secondi prima di riprovare. La seconda difesa per la continuità operativa è la <strong>catena di fallback</strong>. Se dopo due tentativi il modello primario non risponde entro il tempo massimo, l\'orchestratore dirotta la richiesta su un modello più leggero come Gemini Flash-Lite o su una seconda regione europea.'
      ],
      diagram: {
        kind: 'layers',
        badge: 'SCHEMA A STRATI',
        title: 'Cruscotto e rete di salvataggio per un servizio AI sempre acceso',
        caption: 'Come vedere subito dove si perdono i secondi e assorbire i picchi HTTP 429 senza mai mostrare errori all\'utente.',
        layers: [
          { icon: 'doc', tone: 'blue', tag: 'STRATO 1 · REGISTRO', title: 'Cloud Logging strutturato in JSON', detail: 'Annota su ogni chiamata modello, versione prompt, token usati ed esito schema senza mai salvare dati personali.', meta: 'Controllo costi e anomalie' },
          { icon: 'bolt', tone: 'slate', tag: 'STRATO 2 · CRONOMETRO', title: 'Cloud Trace sui passaggi multi-agente', detail: 'Scompone i secondi totali mostrando a colpo d\'occhio se il rallentamento è nel RAG, nell\'ERP o nel modello.', meta: 'Diagnosi colli di bottiglia' },
          { icon: 'alert', tone: 'amber', tag: 'STRATO 3 · AMMORTIZZATORE', title: 'Exponential Backoff con Jitter su HTTP 429', detail: 'Attende 1s, 2s, 4s più un ritardo casuale evitando che cento richieste riprovino nello stesso millisecondo.', meta: 'Assorbe picchi di quota' },
          { icon: 'shield', tone: 'green', tag: 'STRATO 4 · CONTINUITÀ', title: 'Catena di Fallback su modello o regione di riserva', detail: 'Dirotta automaticamente su Gemini Flash-Lite con lo stesso JSON Schema o chiude con messaggio cortese.', meta: 'Zero pagine rosse d\'errore' }
        ]
      },
      formulas: [
        {
          title: 'Formula di attesa progressiva (Exponential Backoff con Jitter)',
          expr: 'Attesa al tentativo n = min(Tetto massimo, Base iniziale × 2^n) + Valore casuale uniforme tra 0 e 500 ms',
          example: 'Con base 1 secondo e tetto 16 secondi, tre tentativi consecutivi attendono circa 1,3 s, poi 2,2 s, poi 4,4 s: il disturbo casuale evita che cento richieste in coda ripartano tutte nello stesso identico millisecondo.'
        }
      ],
      code: {
        title: 'Invocazione resiliente con backoff e fallback su modello secondario',
        lines: [
          'MODELLI_CASCATA = ["gemini-2.5-flash", "gemini-2.5-flash-lite"]',
          '',
          'def genera_con_resilienza(prompt: str) -> str:',
          '    for modello in MODELLI_CASCATA:',
          '        for tentativo in range(3):',
          '            try:',
          '                return chiama_vertex(modello, prompt)',
          '            except ErroreQuota429:',
          '                attendi_backoff_con_jitter(tentativo)',
          '    return messaggio_cortesia_degradazione_controllata()'
        ],
        note: 'Anche nell\'ipotesi estrema in cui tutta la cascata fallisca, l\'utente riceve una risposta di cortesia governata anziché un errore tecnico grezzo.'
      },
      table: {
        title: 'Cruscotto minimo di osservabilità e resilienza per un servizio AI in produzione',
        headers: ['Segnale o evento', 'Strumento di presidio', 'Soglia d\'allarme tipica', 'Reazione automatica o operativa'],
        rows: [
          ['Latenza end-to-end P95', 'Cloud Trace + Cloud Monitoring', 'Oltre 12 secondi sulle chat sincrone', 'Individuare lo span lento tra RAG, tool esterno e modello'],
          ['Picco errori HTTP 429 / 503', 'Cloud Logging strutturato JSON', 'Oltre il 2% delle chiamate in 5 minuti', 'Backoff automatico immediato e salto sul modello di fallback'],
          ['Anomalia token medi per chiamata', 'Metrica custom da log JSON', 'Crescita improvvisa > 50% rispetto alla media', 'Verifica se un documento o una cronologia gonfia il contesto'],
          ['Errore validazione schema JSON', 'Contatore applicativo nei log', 'Oltre l\'1% di risposte malformate', 'Ispezione dei casi falliti e aggiunta al golden dataset']
        ]
      },
      choice: {
        choice: 'Registrare fin dal giorno uno log JSON strutturati con token e latenze, tracciare i flussi multi-passo con Cloud Trace e avvolgere ogni chiamata AI in backoff con catena di fallback.',
        alternative: 'Loggare solo gli errori fatali in testo libero e collegare l\'interfaccia utente a una singola chiamata secca senza tentativi né modello di riserva.',
        why: 'Nel cloud distribuito i rallentamenti transitori di rete o di quota sono fisiologici: chi ha backoff e fallback trasforma un potenziale disservizio in un ritardo impercettibile di due secondi.',
        tradeoff: 'Richiede di verificare nel collaudo che anche il modello di riserva rispetti lo stesso contratto JSON atteso dall\'applicazione.'
      }
    }
  ],
  caseStudy: {
    title: 'Architettura ibrida per una rete retail: analisi recensioni in BigQuery, assistente negozi su Cloud Run e report in Workspace',
    context: 'Una catena italiana con novanta punti vendita vuole valorizzare ogni giorno decine di migliaia di scontrini, sondaggi clienti e segnalazioni dei direttori di negozio. In passato un unico prototipo monolitico cercava di fare tutto insieme andando continuamente in timeout. L\'architetto ridisegna la soluzione assegnando ogni flusso al motore Google più adatto.',
    steps: [
      {
        label: '1. Classificazione notturna in SQL su BigQuery ML',
        detail: 'I ventimila commenti giornalieri dei sondaggi post-acquisto restano nel data warehouse: una query schedulata alle due di notte usa ML.GENERATE_TEXT con Gemini Flash-Lite per estrarre tema, tono ed eventuale prodotto difettoso direttamente in tabella.'
      },
      {
        label: '2. Assistente operativo di punto vendita su Cloud Run',
        detail: 'I tablet dei capinegozio interrogano un backend Python asincrono su Cloud Run a Milano con concorrenza a 50, streaming SSE attivo per mostrare le procedure operative in meno di un secondo e scala a zero dopo la chiusura serale.'
      },
      {
        label: '3. App mobile ispettori protetta da Firebase App Check',
        detail: 'Gli area manager usano un\'app sviluppata con Firebase che invia foto degli allestimenti promozionali; Firebase App Check garantisce che solo i dispositivi aziendali autentici possano consumare le API multimodali.'
      },
      {
        label: '4. Osservabilità JSON, fallback e riepilogo in Sheets',
        detail: 'Ogni chiamata su Cloud Run registra token e latenze su Cloud Logging con fallback automatico in caso di HTTP 429, mentre un leggero flusso Google Apps Script aggiorna a costo zero il cruscotto settimanale su Google Sheets per la direzione commerciale.'
      }
    ],
    outcome: 'I lotti analitici notturni si chiudono in dodici minuti senza spostare un solo file dal data warehouse, l\'assistente dei negozi mantiene una disponibilità del 99,95% anche durante i saldi e i costi server notturni scendono a zero.'
  },
  firstMoves: [
    'Su ogni servizio Cloud Run dedicato all\'AI abilitare subito lo streaming SSE e alzare la concorrenza su framework asincroni per non sprecare contenitori in attesa.',
    'Prima di scrivere uno script che scarica migliaia di righe da un database per passarle a Gemini, verificare se il calcolo può girare direttamente in SQL con BigQuery ML.',
    'Non distribuire mai un\'app mobile o web che invoca modelli dal client senza aver prima attivato e reso obbligatorio Firebase App Check.',
    'Per piccoli flussi d\'ufficio sotto i cinque utenti partire sempre da Gems, Workspace Flows o Google Apps Script su Sheets prima di stanziare budget per nuovi microservizi.',
    'Standardizzare in tutti i progetti una funzione di log JSON che registri modello, token in ingresso, token in uscita e durata in millisecondi senza stampare dati personali.',
    'Avvolgere ogni chiamata verso API generative in una funzione riutilizzabile dotata di exponential backoff con jitter sui codici HTTP 429 e 503.',
    'Definire e testare per ogni servizio critico un modello di fallback più snello capace di rispettare lo stesso identico schema di risposta.'
  ]
};

module.exports = { m7 };
