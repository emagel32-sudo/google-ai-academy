'use strict';

// Modulo 5 — Google Cloud Console: progetti, identità IAM, segreti e controllo costi
const m5 = {
  id: 'm5',
  number: 5,
  code: 'Modulo 5',
  title: 'Google Cloud Console: progetti, identità IAM, segreti e controllo costi',
  question: 'Come si organizza l\'infrastruttura su Google Cloud Console per trasformare un prototipo AI in un servizio aziendale sicuro, tracciabile, isolato per ambiente e protetto dalle spese impreviste?',
  summary: 'Passare dal laboratorio personale alla produzione aziendale significa entrare in Google Cloud Console con un impianto ordinato. La gerarchia tra Organizzazione, Cartelle e Progetti traccia confini netti di fatturazione, permessi e attivazione delle API di servizio. La sicurezza abbandona le fragili chiavi statiche e i vecchi file JSON scaricati sui portatili, adottando Service Account a privilegio minimo e Workload Identity Federation per i rilasci automatici da GitHub Actions. Secret Manager centralizza e ruota i segreti applicativi separando sviluppo e produzione, mentre Cloud Billing unisce Budget Alert progressivi e tetti rigidi sulle quote RPM e TPM. Infine, la scelta della regione europea come Milano europe-west8, le chiavi crittografiche CMEK, i perimetri VPC Service Controls e i registri immutabili di Cloud Audit Logs garantiscono sovranità dei dati e piena verificabilità normativa.',
  minutes: 50,
  chapters: [
    {
      id: 'm5c1',
      title: 'Architettura della Google Cloud Console: Organizzazione, Cartelle, Progetti e API di servizio',
      paragraphs: [
        'Quando si sperimenta in Google AI Studio basta un account personale e una chiave rapida per interrogare un modello. Appena quella prova diventa un servizio usato da colleghi o clienti, serve una fondazione amministrativa solida: la <strong>Google Cloud Console</strong>. Il suo primo compito è ordinare le risorse dentro una gerarchia a quattro livelli che ricalca l\'organigramma di un\'impresa ben governata. In cima siede il nodo <strong>Organizzazione</strong>, agganciato al dominio aziendale su Cloud Identity o Google Workspace, che fissa le politiche inderogabili valide per chiunque.',
        'Sotto l\'Organizzazione si aprono le <strong>Cartelle</strong>, utili per raggruppare direzioni aziendali, linee di prodotto o ambienti operativi condivisi. Alla base della piramide vivono i <strong>Progetti</strong>, che rappresentano l\'unità atomica di isolamento tecnico e contabile su Google Cloud. Ogni risorsa reale — un contenitore applicativo, un archivio di segreti, un registro di log o un endpoint AI — appartiene sempre a un singolo progetto preciso. Le regole di sicurezza scendono dall\'alto per ereditarietà: un divieto imposto sull\'Organizzazione blocca automaticamente tutte le cartelle e i progetti sottostanti.',
        'Un progetto appena creato è una scatola vuota e inerte in cui nessun motore è ancora acceso. Per evitare consumi accidentali e ridurre la superficie d\'attacco, Google richiede l\'attivazione esplicita delle singole <strong>API di servizio</strong> necessarie al lavoro. Nei sistemi basati su intelligenza artificiale quattro interfacce costituiscono l\'ossatura ricorrente. L\'interfaccia aiplatform.googleapis.com accende Vertex AI; generativelanguage.googleapis.com serve le chiamate dirette della Gemini Developer API; run.googleapis.com abilita i contenitori serverless di Cloud Run; secretmanager.googleapis.com custodisce le credenziali cifrate.',
        'Governare questi interruttori cliccando a mano nei menu grafici della console funziona per il primo esperimento ma scala malissimo. Non lascia traccia storica del perché un servizio sia stato acceso e rende faticoso replicare un ambiente identico per il collaudo. Per questo il lavoro professionale affianca subito al pannello web lo strumento a riga di comando <strong>gcloud CLI</strong>. Attraverso comandi testuali ripetibili o script versionati su Git, l\'attivazione delle API, l\'etichettatura dei costi e la configurazione regionale diventano operazioni documentate e riproducibili in pochi secondi.'
      ],
      diagram: {
        kind: 'layers',
        badge: 'SCHEMA A STRATI',
        title: 'Gerarchia Google Cloud Console: dal dominio aziendale alle singole API',
        caption: 'Le regole di sicurezza scendono dall\'alto per ereditarietà, mentre costi, quote e risorse restano chiusi nel singolo Progetto.',
        layers: [
          { icon: 'office', tone: 'blue', tag: 'LIVELLO 1 · RADICE', title: 'Nodo Organizzazione (dominio Workspace / Cloud Identity)', detail: 'Fissa i divieti inderogabili per tutta l\'azienda: solo regioni UE e blocco chiavi JSON statiche.', meta: 'Ereditato da tutto' },
          { icon: 'doc', tone: 'slate', tag: 'LIVELLO 2 · REPARTI', title: 'Cartelle (es. Sviluppo vs Produzione)', detail: 'Raggruppano linee di business o cicli di vita applicando permessi e controlli di spesa omogenei.', meta: 'Ordine organizzativo' },
          { icon: 'shield', tone: 'green', tag: 'LIVELLO 3 · ISOLAMENTO', title: 'Progetti separati (app-ai-dev e app-ai-prod)', detail: 'Confine stagno di fatturazione, quote RPM/TPM e permessi IAM: un guasto in dev non tocca mai prod.', meta: 'Unità contabile atomica' },
          { icon: 'bolt', tone: 'amber', tag: 'LIVELLO 4 · MOTORI', title: 'API di servizio accese via gcloud CLI', detail: 'Si abilitano solo i mattoni usati — Vertex AI, Cloud Run, Secret Manager — lasciando spento tutto il resto.', meta: 'Superficie minima' }
        ]
      },
      code: {
        title: 'Inizializzazione ripetibile di un progetto AI con gcloud CLI',
        lines: [
          '# Selezione del progetto isolato e della regione predefinita a Milano',
          'gcloud config set project acme-ai-assistente-prod',
          'gcloud config set run/region europe-west8',
          '',
          '# Attivazione esplicita delle sole API necessarie al servizio',
          'gcloud services enable \\',
          '  aiplatform.googleapis.com \\',
          '  run.googleapis.com \\',
          '  secretmanager.googleapis.com'
        ],
        note: 'Accendere solo le API effettivamente usate impedisce che un utente con permessi troppo ampi avvii per errore macchine virtuali o cluster costosi nello stesso progetto.'
      },
      example: {
        title: 'Separazione pulita per una PMI manifatturiera',
        text: 'Un\'azienda con tre iniziative digitali evita il classico progetto unico ribattezzato «test-varie» in cui convivono esperimenti e servizi critici. Crea sotto l\'Organizzazione due cartelle, <em>Sviluppo</em> e <em>Produzione</em>, e assegna all\'assistente tecnico post-vendita due progetti gemelli: <strong>assistente-ricambi-dev</strong> e <strong>assistente-ricambi-prod</strong>. Se uno sviluppatore esaurisce una quota in laboratorio, l\'assistente usato dai tecnici sul campo non subisce alcun rallentamento.'
      },
      table: {
        title: 'Livelli gerarchici e API fondamentali in un progetto Google Cloud per l\'AI',
        headers: ['Elemento architetturale', 'Ruolo nel governo cloud', 'Esempio pratico di utilizzo', 'Errore tipico da evitare'],
        rows: [
          ['Nodo Organizzazione', 'Radice aziendale delle politiche di sicurezza e conformità', 'Vincolare tutte le risorse alle sole regioni dell\'Unione Europea', 'Lavorare con account Gmail personali slegati dal dominio aziendale'],
          ['Cartelle · Folders', 'Raggruppamento per reparto, prodotto o ciclo di vita', 'Applicare limiti di spesa e permessi distinti tra Ricerca e Produzione', 'Appiattire decine di progetti eterogenei senza alcuna classificazione'],
          ['Progetto · Project', 'Confine isolato per API, quote, identità IAM e riga di fattura', 'Dedicato a un singolo prodotto AI in uno specifico ambiente', 'Mescolare nello stesso progetto tre app diverse e dati di collaudo'],
          ['aiplatform e generativelanguage', 'API per invocare modelli Gemini su Vertex AI o Developer API', 'Generazione testo, embedding vettoriali e orchestrazione agenti', 'Attivare entrambe senza chiarire quale SDK e contratto SLA si usa'],
          ['run e secretmanager', 'API per eseguire il codice backend e leggere credenziali sicure', 'Servizio Cloud Run che legge token esterni da Secret Manager', 'Lasciare attive API inutilizzate come Compute Engine senza necessità']
        ]
      },
      choice: {
        choice: 'Creare un progetto Google Cloud distinto per ogni prodotto e per ogni ambiente, attivando via gcloud CLI soltanto le API strettamente indispensabili.',
        alternative: 'Concentrare tutti i prototipi, i database e i servizi AI aziendali dentro un unico progetto condiviso per risparmiare cinque minuti di configurazione iniziale.',
        why: 'Il progetto è il confine nativo delle quote, dei permessi e della fatturazione: separare i progetti isola i guasti, rende trasparente il costo di ogni iniziativa e riduce il raggio d\'azione di un errore.',
        tradeoff: 'Richiede una convenzione ordinata sui nomi dei progetti e uno script iniziale di allestimento per mantenere allineati sviluppo e produzione.'
      }
    },
    {
      id: 'm5c2',
      title: 'IAM, Service Account a privilegio minimo e Workload Identity Federation',
      paragraphs: [
        'La prima differenza strutturale tra un prototipo rapido e un impianto enterprise riguarda il modo in cui il software dimostra la propria identità. Una semplice <strong>API key</strong>, come quelle generate in AI Studio per i test veloci, è un biglietto al portatore: chiunque ne entri in possesso può usarla da qualunque rete finché non viene revocata. Il sistema <strong>IAM</strong>, sigla di Identity and Access Management, sostituisce il possesso di un codice segreto con un modello rigoroso fondato su tre domande: <em>chi</em> agisce, <em>quale ruolo</em> possiede e <em>su quale risorsa</em> precisa può operare.',
        'Quando a chiamare Vertex AI o a leggere un secchio di documenti non è un essere umano ma un programma su Cloud Run, entra in scena il <strong>Service Account</strong>. Si tratta di un\'identità tecnica dedicata esclusivamente a quel singolo componente software. La regola aurea è il <strong>principio del privilegio minimo</strong>: all\'assistente che deve solo interrogare Gemini si assegna il ruolo granulare Vertex AI User, mai i ruoli onnipotenti Editor o Owner. Se quel contenitore venisse compromesso, l\'attaccante non potrebbe né cancellare archivi né leggere segreti altrui.',
        'Per anni l\'errore più pericoloso nel mondo cloud è stato scaricare sul disco una <strong>chiave JSON statica</strong> associata al Service Account per infilarla nei server esterni o nei portatili degli sviluppatori. Un file JSON esportato dura anni, finisce dimenticato nelle cartelle di download o caricato per sbaglio in un archivio Git ed equivale a una chiave universale senza sorveglianza. Oggi l\'ingegneria cloud impone l\'abbandono definitivo delle chiavi JSON scaricate: dentro Google Cloud l\'identità viene fornita automaticamente dal metadato dell\'infrastruttura, mentre in locale si usa l\'autenticazione personale temporanea.',
        'Resta il caso dei sistemi esterni che devono operare sul progetto, come una catena di rilascio automatico su <strong>GitHub Actions</strong> incaricata di pubblicare una nuova versione su Cloud Run. Anche qui zero chiavi salvate nei segreti del repository: la soluzione standard è la <strong>Workload Identity Federation</strong>. Google Cloud viene configurato per fidarsi dei gettoni crittografici OIDC firmati da GitHub per uno specifico repository e ramo. All\'avvio del rilascio, GitHub scambia il proprio gettone con una credenziale Google temporanea che scade da sola dopo pochi minuti.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'DIAGRAMMA DI FLUSSO',
        title: 'Autenticazione senza chiavi JSON: da GitHub Actions a Cloud Run',
        caption: 'Come eliminare per sempre i file segreti statici sostituendoli con gettoni temporanei a scadenza rapida.',
        nodes: [
          { icon: 'code', tone: 'slate', step: '1 · PUSH SU GIT', title: 'Avvio pipeline GitHub Actions', input: 'Commit approvato sul ramo main', action: 'GitHub emette un gettone OIDC firmato che attesta identità esatta di repository e ramo', output: 'Prova crittografica d\'origine' },
          { icon: 'shield', tone: 'blue', step: '2 · SCAMBIO FEDERATO', title: 'Workload Identity Federation', input: 'Gettone OIDC di GitHub', action: 'Google Cloud verifica il pool di fiducia e rilascia un token temporaneo valido pochi minuti', output: 'Zero file JSON salvati su disco' },
          { icon: 'lock', tone: 'green', step: '3 · PRIVILEGIO MINIMO', title: 'Service Account dedicato', input: 'Ruolo granulare Vertex AI User', action: 'Il servizio su Cloud Run opera con la propria identità nativa potendo toccare solo ciò che gli compete', output: 'Raggio d\'impatto confinato' }
        ]
      },
      code: {
        title: 'Autenticazione senza chiavi JSON da GitHub Actions con Workload Identity Federation',
        lines: [
          '- name: Autenticazione federata OIDC verso Google Cloud',
          '  uses: google-github-actions/auth@v2',
          '  with:',
          '    workload_identity_provider: "projects/123456789/locations/global/workloadIdentityPools/github-pool/providers/github-oidc"',
          '    service_account: "deployer-run@acme-ai-assistente-prod.iam.gserviceaccount.com"'
        ],
        note: 'Nessuna chiave privata viene salvata su GitHub: la fiducia vale solo per il repository autorizzato e produce un token effimero a scadenza rapida.'
      },
      table: {
        title: 'Confronto tra i meccanismi di autenticazione nell\'ecosistema Google AI',
        headers: ['Metodo di accesso', 'Come funziona', 'Contesto corretto d\'uso', 'Livello di rischio e limiti'],
        rows: [
          ['API key semplice', 'Stringa segreta allegata alla richiesta HTTP', 'Prototipi rapidi in Google AI Studio o script personali isolati', 'Alto se esposta: non distingue l\'identità del processo chiamante'],
          ['Chiave JSON di Service Account', 'File con chiave privata a lunga scadenza scaricato su disco', 'Solo rarissimi sistemi legacy impossibilitati a usare OIDC', 'Critico: facile da smarrire o copiare; va bloccata per policy aziendale'],
          ['Service Account nativo allegato', 'Credenziale effimera iniettata automaticamente da Cloud Run', 'Qualsiasi backend, worker o agente ospitato su Google Cloud', 'Minimo: zero file da gestire e rotazione trasparente continua'],
          ['Workload Identity Federation', 'Scambio di token OIDC esterno con credenziale IAM breve', 'Pipeline CI/CD su GitHub Actions, GitLab o carichi multi-cloud', 'Molto basso: elimina ogni segreto statico tra piattaforme diverse']
        ]
      },
      choice: {
        choice: 'Vietare tramite policy d\'Organizzazione la creazione di chiavi JSON dei Service Account e adottare identità allegate su Cloud Run più Workload Identity Federation per GitHub Actions.',
        alternative: 'Generare un file chiave JSON con ruolo Editor e copiarlo manualmente su GitHub, sui server e sui computer dei collaboratori.',
        why: 'Elimina alla radice la causa numero uno di furto credenziali nel cloud: ciò che non esiste come file statico non può essere rubato né dimenticato in un archivio.',
        tradeoff: 'Richiede una mezz\'ora iniziale per configurare il pool OIDC e mappare con precisione gli attributi del repository GitHub autorizzato.'
      }
    },
    {
      id: 'm5c3',
      title: 'Secret Manager, rotazione delle credenziali e isolamento tra sviluppo e produzione',
      paragraphs: [
        'Anche eliminando tutte le chiavi interne a Google Cloud, un\'applicazione AI reale deve spesso dialogare con servizi terzi che richiedono ancora un segreto. Può trattarsi del token di un CRM aziendale, della chiave di un gateway di messaggistica, di una firma webhook o della password di un database esterno. Scrivere questi valori direttamente nel codice sorgente o nei file di configurazione caricati su Git è una violazione grave: la cronologia dei commit conserva infatti ogni stringa anche dopo la cancellazione apparente.',
        'Anche iniettare i segreti come semplici variabili d\'ambiente in chiaro nella scheda di Cloud Run presenta limiti evidenti, perché chiunque abbia permessi di sola lettura sulla configurazione del servizio può visualizzarli sullo schermo. Il caveau progettato per questo scopo è <strong>Google Cloud Secret Manager</strong>. Il servizio custodisce stringhe e certificati cifrati a riposo, registra nei log ogni singola lettura e permette di decidere con precisione chirurgica quale Service Account può leggere quale singolo segreto.',
        'La caratteristica più preziosa di Secret Manager per la continuità operativa è il <strong>versionamento nativo</strong> abbinato alla rotazione periodica. Un segreto non è una casella fissa ma una pila ordinata di versioni numerate, ciascuna con stato attivo, disabilitato o distrutto. Quando occorre sostituire una chiave esterna, si carica la nuova versione nel caveau e si aggiorna il servizio senza fermare il traffico. Si revoca poi la versione precedente solo dopo aver verificato che nessun processo la usi più.',
        'Il quadro si chiude con l\'<strong>isolamento netto tra ambienti</strong>. Il progetto di sviluppo possiede il proprio Secret Manager popolato esclusivamente con chiavi di sabbiera, account di test e limiti ridotti; il progetto di produzione custodisce le credenziali reali dei clienti. Il codice applicativo resta identico nei due ambienti perché interroga lo stesso nome logico del segreto. Il confine IAM di progetto garantisce però che un agente in collaudo non possa mai toccare gli archivi o i canali ufficiali.'
      ],
      diagram: {
        kind: 'compare',
        badge: 'DISEGNO ARCHITETTURALE',
        title: 'Caveau Secret Manager: stesso codice, ambienti stagni e rotazione numerata',
        caption: 'Perché un test sbagliato in sviluppo non potrà mai inviare ordini o messaggi ai clienti veri.',
        bridge: {
          label: 'Stesso nome logico nel codice (es. crm-api-token)',
          detail: 'Zero chiavi nei file .env o su Git: il contenitore legge il valore cifrato dal Secret Manager del proprio Progetto.'
        },
        zones: [
          {
            icon: 'lab',
            tone: 'amber',
            badge: 'PROGETTO SVILUPPO (app-ai-dev)',
            title: 'Caveau di collaudo con chiavi sandbox',
            items: [
              'Contiene solo token di prova con fidi finti e destinazioni email interne',
              'Alias latest comodo per sperimentare cambi rapidi durante i test',
              'Nessun permesso IAM di attraversamento verso il progetto di produzione'
            ],
            rule: 'Anche se un agente impazzisce in test, tocca solo dati finti.'
          },
          {
            icon: 'lock',
            tone: 'green',
            badge: 'PROGETTO PRODUZIONE (app-ai-prod)',
            title: 'Caveau reale con versione numerata fissa',
            items: [
              'Cloud Run punta a una versione esplicita verificata come crm-api-token:4',
              'Permesso secretAccessor concesso al solo Service Account di quel microservizio',
              'Rotazione in 3 minuti: carichi versione 5, sposti il puntatore, disabiliti la 4'
            ],
            rule: 'Ogni lettura è registrata nei log e il rollback alla versione precedente è istantaneo.'
          }
        ]
      },
      code: {
        title: 'Creazione di un segreto e montaggio sicuro su Cloud Run',
        lines: [
          '# Creazione del segreto leggendo il valore da standard input senza salvarlo nella history',
          'printf "%s" "$CRM_TOKEN" | gcloud secrets create crm-api-token --data-file=-',
          '',
          '# Concessione del permesso di sola lettura al Service Account del backend',
          'gcloud secrets add-iam-policy-binding crm-api-token \\',
          '  --member="serviceAccount:bot-crm@acme-prod.iam.gserviceaccount.com" \\',
          '  --role="roles/secretmanager.secretAccessor"',
          '',
          '# Collegamento della versione specifica al contenitore Cloud Run',
          'gcloud run services update bot-crm --set-secrets="CRM_TOKEN=crm-api-token:2"'
        ],
        note: 'Puntare a una versione numerata esplicita in produzione evita che il caricamento errato di un nuovo valore rompa istantaneamente tutte le istanze al primo riavvio.'
      },
      example: {
        title: 'Rotazione indolore dopo l\'uscita di un fornitore esterno',
        text: 'Un consulente esterno termina la collaborazione su un portale integrato con il gestionale ordini. Invece di cercare in decine di script dove fosse copiata la chiave del gestionale, il responsabile genera un nuovo token sul gestionale, lo salva come <strong>versione 4</strong> in Secret Manager, sposta il riferimento di Cloud Run dalla versione 3 alla 4 e disabilita la 3. L\'intera messa in sicurezza dura tre minuti senza un solo secondo di disservizio.'
      },
      table: {
        title: 'Pratiche di gestione delle credenziali a confronto',
        headers: ['Dove risiede il segreto', 'Visibilità e tracciabilità', 'Facilità di rotazione', 'Giudizio architetturale'],
        rows: [
          ['Scritto nel codice o in file .env su Git', 'Visibile a chiunque cloni l\'archivio anche anni dopo', 'Pessima: impone modifiche al codice e nuovo commit', 'Vietato in assoluto anche nei progetti interni'],
          ['Variabile d\'ambiente in chiaro su Cloud Run', 'Leggibile da chi ispeziona la scheda del servizio', 'Media: richiede riconfigurazione manuale del deploy', 'Accettabile solo per parametri non riservati'],
          ['Secret Manager con alias latest', 'Cifrato, protetto da IAM e tracciato nei log', 'Immediata al riavvio o alla lettura dinamica', 'Ottimo per sviluppo e collaudo rapido'],
          ['Secret Manager con versione numerata fissa', 'Cifrato, isolato per progetto e verificabile', 'Controllata con promozione esplicita e rollback istantaneo', 'Standard consigliato per la produzione aziendale']
        ]
      },
      choice: {
        choice: 'Custodire ogni credenziale esterna in Secret Manager separato per progetto, collegando in produzione versioni numerate esplicite con permesso secretAccessor sul singolo segreto.',
        alternative: 'Passare le chiavi tramite variabili d\'ambiente testuali o condividere lo stesso segreto di produzione anche nell\'ambiente di sviluppo per comodità.',
        why: 'Impedisce la fuga accidentale di credenziali dai pannelli di configurazione, documenta chi ha letto ogni segreto e consente il ritorno immediato alla versione precedente se una nuova chiave è difettosa.',
        tradeoff: 'Aggiunge un piccolo costo di pochi centesimi per versione attiva e un passaggio esplicito di aggiornamento versione durante la rotazione.'
      }
    },
    {
      id: 'm5c4',
      title: 'Cloud Billing, Budget Alert automatici e quote RPM/TPM contro le spese fuori controllo',
      paragraphs: [
        'Nei servizi software tradizionali il costo infrastrutturale cresce lentamente con il numero di server accesi; nell\'intelligenza artificiale generativa il conto corre invece a consumo per ogni singolo token letto o scritto. Basta un ciclo infinito nel codice di un agente o un prompt che allega cento pagine inutili a ogni domanda. Anche un attacco esterno di richieste automatizzate può bruciare in una notte il budget di un trimestre. Il governo economico in <strong>Cloud Billing</strong> non è quindi contabilità a fine mese, ma ingegneria di protezione preventiva.',
        'Il primo strumento da attivare prima ancora di scrivere una riga di codice è il sistema dei <strong>Budget Alert</strong>. Su ogni progetto si fissa una soglia mensile attesa e si configurano avvisi progressivi, ad esempio al cinquanta, ottanta e cento per cento sia della spesa già maturata sia della spesa proiettata a fine mese. È fondamentale ricordare una verità tecnica che sorprende molti neofiti: di per sé un Budget Alert invia email o messaggi Pub/Sub ma <em>non spegne automaticamente</em> i servizi in produzione per non causare interruzioni catastrofiche a sorpresa.',
        'Per costruire un vero salvavita fisico contro i consumi anomali occorre affiancare agli avvisi finanziari il dimensionamento deliberato delle <strong>quote API</strong>. Google Cloud misura la portata dei modelli generativi su due grandezze principali: <strong>RPM</strong>, ossia richieste al minuto, e <strong>TPM</strong>, ossia token totali al minuto. Conviene abbassare manualmente la quota del progetto di sviluppo e tarare quella di produzione sul picco reale più un margine prudenziale. La quota diventa così un fusibile elettrico: oltre quella soglia le richieste eccedenti vengono respinte con codice 429 senza addebiti infiniti.',
        'La trasparenza economica si completa applicando <strong>etichette di costo</strong> coerenti, chiamate <em>labels</em>, ai servizi Cloud Run e alle chiamate Vertex AI, ed attivando l\'esportazione giornaliera dei dati di fatturazione verso BigQuery. In questo modo il responsabile può distinguere quanto spende l\'assistente del servizio clienti rispetto al classificatore dei documenti logistici. Negli ambienti di puro laboratorio è infine possibile collegare la notifica Pub/Sub del budget a una piccola funzione automatica che disabilita la fatturazione o riduce a zero la concorrenza se viene superato il tetto massimo.'
      ],
      diagram: {
        kind: 'layers',
        badge: 'SCHEMA A STRATI',
        title: 'I quattro fusibili FinOps contro le spese AI fuori controllo',
        caption: 'Perché il solo Budget Alert via email non basta e va sempre accoppiato alle quote al minuto.',
        layers: [
          { icon: 'code', tone: 'slate', tag: 'FUSIBILE 1 · SINGOLA CHIAMATA', title: 'Tetto max_output_tokens nel codice', detail: 'Impedisce a una singola risposta impazzita o prolissa di generare decine di migliaia di token.', meta: 'Agisce in millisecondi' },
          { icon: 'bolt', tone: 'red', tag: 'FUSIBILE 2 · SINGOLO MINUTO', title: 'Quote di progetto RPM e TPM calibrate', detail: 'Vero salvavita meccanico: frena subito loop infiniti o attacchi respingendo l\'eccesso con HTTP 429.', meta: 'Blocco fisico istantaneo' },
          { icon: 'alert', tone: 'amber', tag: 'FUSIBILE 3 · MESE IN CORSO', title: 'Cloud Billing Budget Alert (50% · 80% · 100%)', detail: 'Invia allarmi su spesa reale e prevista via email o Pub/Sub, ma da solo non spegne la produzione.', meta: 'Preavviso gestionale' },
          { icon: 'db', tone: 'green', tag: 'FUSIBILE 4 · CONTABILITÀ', title: 'Labels per reparto ed export su BigQuery', detail: 'Imputa ogni euro al singolo servizio AI e nei progetti sandbox può azzerare il laboratorio via Pub/Sub.', meta: 'Controllo di gestione' }
        ]
      },
      formulas: [
        {
          title: 'Tetto massimo di spesa oraria imposto dalle quote TPM',
          expr: 'Esborso massimo orario = (Quota TPM × 60 minuti / 1.000.000) × Prezzo medio ponderato per milione di token',
          example: 'Con una quota fissata a 200.000 TPM su un modello dal costo medio ponderato di 0,80 dollari per milione di token, anche sotto attacco continuo per un\'ora il consumo non può superare (12.000.000 / 1.000.000) × 0,80 = 9,60 dollari l\'ora, dando tutto il tempo di intervenire.'
        }
      ],
      example: {
        title: 'Il ciclo ricorsivo bloccato in venti minuti',
        text: 'Durante un test serale in ambiente di sviluppo, un agente con uno strumento mal configurato entra in un ciclo in cui interroga se stesso a raffica per correggere un errore JSON. Grazie alla quota del progetto dev abbassata a <strong>30 RPM</strong> e a un Budget Alert da <strong>20\u00a0€</strong> con soglia al 50%, il sistema frena subito la raffica con errori 429 e invia l\'avviso sul telefono del team quando la spesa reale è ferma a appena 11\u00a0€.'
      },
      table: {
        title: 'I quattro livelli di difesa contro le spese AI impreviste',
        headers: ['Meccanismo di controllo', 'Cosa presidia esattamente', 'Effetto al superamento soglia', 'Configurazione raccomandata'],
        rows: [
          ['Budget Alert su spesa reale e prevista', 'Andamento cumulato mensile in euro o dollari', 'Notifica immediata via email, Slack o canale Pub/Sub', 'Soglie al 50%, 80%, 100% reale e 100% previsionale'],
          ['Quote di progetto RPM e TPM', 'Velocità istantanea di richieste e token al minuto', 'Blocco netto delle chiamate eccedenti con stato HTTP 429', 'Basse in sviluppo; calibrate sul picco reale × 1,5 in produzione'],
          ['Limiti applicativi max_output_tokens', 'Lunghezza massima di ogni singola risposta generata', 'Troncamento pulito della risposta troppo prolissa', 'Impostato esplicitamente su ogni chiamata in base al compito'],
          ['Interruttore automatico su Pub/Sub', 'Tetto assoluto invalicabile nei laboratori sperimentali', 'Sospensione del servizio di test o sgancio del billing', 'Attivo sui progetti sandbox; evitato sui servizi critici clienti']
        ]
      },
      choice: {
        choice: 'Combinare sempre Budget Alert previsionali con tetti espliciti sulle quote RPM e TPM commisurati al traffico reale di ciascun ambiente.',
        alternative: 'Affidarsi esclusivamente alle quote massime predefinite di Google Cloud controllando la fattura riepilogativa a fine mese.',
        why: 'L\'avviso di budget ha una latenza contabile di alcune ore, mentre la quota TPM agisce nel singolo minuto come un limitatore meccanico istantaneo.',
        tradeoff: 'Se il traffico legittimo cresce improvvisamente per una campagna commerciale, occorre alzare per tempo la quota TPM per non servire errori temporanei agli utenti.'
      }
    },
    {
      id: 'm5c5',
      title: 'Residenza dati nell\'Unione Europea (europe-west8 Milano), chiavi CMEK, VPC Service Controls e Cloud Audit Logs',
      paragraphs: [
        'Quando un\'impresa europea porta documenti contrattuali, ticket di assistenza o anagrafiche dentro un sistema AI, la domanda dell\'ufficio legale e del responsabile sicurezza è immediata: dove vengono elaborati fisicamente questi dati e chi può accedervi? Su Google Cloud la risposta parte dalla <strong>residenza regionale dei dati</strong>. Scegliendo un endpoint localizzato nell\'Unione Europea, come la regione italiana <strong>europe-west8 a Milano</strong> o le regioni sorelle di Francoforte e Belgio, l\'elaborazione e l\'archiviazione a riposo avvengono entro i confini geografici selezionati.',
        'Per impedire che uno sviluppatore distratto crei per sbaglio un servizio o un indice vettoriale oltreoceano, la scelta della regione non si lascia alla buona volontà individuale. A livello di Organizzazione si applica il vincolo automatico <em>Resource Location Restriction</em> ristretto all\'Unione Europea: qualsiasi comando che tenti di istanziare risorse fuori perimetro viene respinto all\'istante dalla piattaforma. Inoltre, sui servizi enterprise di Vertex AI Google garantisce contrattualmente che prompt, file e risposte dei clienti non vengano mai utilizzati per addestrare i propri modelli fondazionali.',
        'Nei settori regolamentati — banche, assicurazioni, sanità, pubblica amministrazione — due ulteriori presidi blindano i dati più sensibili. Le chiavi <strong>CMEK</strong> gestite in Cloud KMS permettono all\'azienda di possedere e revocare in autonomia la chiave crittografica di archivi e indici. Se la chiave viene disabilitata dall\'azienda, i dati diventano immediatamente illeggibili per chiunque. I <strong>VPC Service Controls</strong> costruiscono invece un fossato di rete attorno al progetto che impedisce l\'esfiltrazione di dati anche in presenza di credenziali rubate.',
        'L\'ultimo pilastro della governance tecnica è la verificabilità forense garantita dai <strong>Cloud Audit Logs</strong>. La piattaforma distingue due flussi complementari. I registri <em>Admin Activity</em>, sempre attivi e gratuiti, annotano ogni modifica a permessi, segreti e configurazioni. I registri <em>Data Access</em>, attivabili su misura, tracciano invece chi ha letto un documento riservato o invocato un endpoint AI e da quale indirizzo. Conservare questi tracciati in un archivio immutabile consente di superare ispezioni di conformità ricostruendo con certezza ogni evento.'
      ],
      diagram: {
        kind: 'compare',
        badge: 'DISEGNO ARCHITETTURALE',
        title: 'Sovranità europea a Milano (europe-west8) e scudi per settori regolamentati',
        caption: 'Quali presidi attivare sempre su ogni azienda europea e quali aggiungere per banche, sanità e segreti industriali.',
        bridge: {
          label: 'Garanzia contrattuale Vertex AI Enterprise',
          detail: 'I prompt, i PDF e le risposte del tuo progetto Google Cloud non vengono mai usati per addestrare i modelli Google.'
        },
        zones: [
          {
            icon: 'cloud',
            tone: 'blue',
            badge: 'BASE OBBLIGATORIA PER OGNI IMPRESA UE',
            title: 'Confine regionale Milano + Cloud Audit Logs',
            items: [
              'Policy Organizzazione Resource Location Restriction bloccata sull\'Unione Europea',
              'Parametro location=europe-west8 fissato nel codice SDK per elaborazione e dati a riposo in Italia',
              'Cloud Audit Logs Admin Activity sempre attivi più Data Access sugli endpoint di produzione'
            ],
            rule: 'Conformità GDPR immediata e ricostruzione forense di chi ha fatto cosa e quando.'
          },
          {
            icon: 'shield',
            tone: 'green',
            badge: 'BLINDATURA EXTRA SETTORI CRITICI',
            title: 'Chiavi proprietarie CMEK + VPC Service Controls',
            items: [
              'CMEK in Cloud KMS: l\'azienda possiede e può revocare in un istante la chiave di cifratura',
              'VPC Service Controls: fossato di rete che blocca copie dati verso progetti esterni anche con credenziali rubate',
              'Archiviazione immutabile dei tracciati di sicurezza per ispezioni bancarie o sanitarie'
            ],
            rule: 'Da attivare sui carichi ad alto rischio dove lo impongono norme o contratti.'
          }
        ]
      },
      formulas: [
        {
          title: 'Dimensionamento dell\'archivio mensile dei Cloud Audit Logs',
          expr: 'Volume mensile log (GB) = (Eventi tracciati al giorno × 30 giorni × Dimensione media record in KB) / 1.048.576',
          example: 'Un servizio enterprise con 40.000 invocazioni AI tracciate al giorno e record di audit da 2,5 KB produce (40.000 × 30 × 2,5) / 1.048.576 = circa 2,86 GB al mese, con un costo di conservazione su Cloud Logging inferiore a pochi euro.'
        }
      ],
      table: {
        title: 'Presidi di sovranità, cifratura e controllo perimetrale su Google Cloud',
        headers: ['Presidio di sicurezza', 'Minaccia o requisito coperto', 'Dove si configura', 'Quando diventa indispensabile'],
        rows: [
          ['Regione UE europe-west8 Milano', 'Sovranità geografica e bassa latenza per utenti italiani', 'Policy Organizzazione più parametro location negli SDK', 'Sempre per aziende europee con dati clienti o dipendenti'],
          ['Chiavi crittografiche CMEK', 'Controllo diretto del ciclo di vita e revoca della cifratura', 'Cloud KMS collegato a Storage, BigQuery e Vertex AI', 'Settori bancario, sanitario, legale o clausole enterprise rigide'],
          ['VPC Service Controls', 'Esfiltrazione dati verso progetti esterni non autorizzati', 'Perimetro di sicurezza a livello di Organizzazione', 'Trattamento di segreti industriali o patrimoni dati ad alto rischio'],
          ['Cloud Audit Logs', 'Ricostruzione forense di chi ha fatto cosa e quando', 'IAM & Admin Audit Logs con sink su Storage o BigQuery', 'Admin Activity sempre; Data Access sui progetti di produzione']
        ]
      },
      choice: {
        choice: 'Vincolare via policy d\'Organizzazione le risorse alle regioni UE come europe-west8, attivando Audit Logs completi in produzione e riservando CMEK e VPC Service Controls ai carichi realmente critici.',
        alternative: 'Lasciare le regioni predefinite globali o attivare alla cieca CMEK e VPC Service Controls anche sui piccoli prototipi interni privi di dati sensibili.',
        why: 'La policy regionale e gli Audit Logs danno subito conformità europea a costo operativo quasi nullo, mentre CMEK e perimetri VPC richiedono competenze di rete dedicate che vanno concentrate dove il rischio lo giustifica.',
        tradeoff: 'Alcuni modelli sperimentali appena annunciati compaiono in anteprima sulle regioni statunitensi o sull\'endpoint global qualche settimana prima della disponibilità su europe-west8.'
      }
    }
  ],
  caseStudy: {
    title: 'Messa in sicurezza di un assistente sinistri assicurativi sulla regione di Milano',
    context: 'Una compagnia assicurativa italiana ha validato in Google AI Studio un prototipo capace di leggere perizie PDF ed estrarre una scheda strutturata per i liquidatori. Il prototipo gira però sul portatile di un analista con una API key personale in chiaro e punta a endpoint non regionalizzati. Prima di collegarlo alle pratiche reali, la direzione sicurezza impone isolamento degli ambienti, zero chiavi statiche, residenza italiana dei dati e tetto rigido di spesa.',
    steps: [
      {
        label: '1. Struttura progetti e vincolo geografico su Milano',
        detail: 'Il team crea sotto l\'Organizzazione aziendale i progetti sinistri-ai-dev e sinistri-ai-prod, applica la policy che consente risorse solo in europe-west8 Milano e attiva via gcloud CLI unicamente Vertex AI, Cloud Run e Secret Manager.'
      },
      {
        label: '2. Identità IAM minime e rilascio federato OIDC',
        detail: 'Viene rimossa ogni API key e bloccata per policy l\'emissione di chiavi JSON. Il servizio Cloud Run riceve un Service Account dedicato con i soli permessi Vertex AI User e Secret Accessor, mentre GitHub Actions rilascia il codice tramite Workload Identity Federation.'
      },
      {
        label: '3. Segreti versionati e cifratura CMEK sulle perizie',
        detail: 'Le credenziali del gestionale sinistri vengono caricate in Secret Manager con versione numerata fissa per ambiente, mentre l\'archivio Cloud Storage delle perizie e i log vengono cifrati con chiave CMEK custodita in Cloud KMS.'
      },
      {
        label: '4. Fusibili economici con Budget Alert e quote TPM',
        detail: 'Su Cloud Billing vengono attivati avvisi automatici a 150\u00a0€, 300\u00a0€ e 400\u00a0€ mensili, affiancati da una quota massima TPM calibrata su 1.200 perizie al giorno per bloccare sul nascere qualsiasi ciclo anomalo.'
      }
    ],
    outcome: 'Il servizio supera l\'audit di conformità al primo controllo: tutte le perizie restano confinate a Milano europe-west8, nessun segreto statico risiede nei repository o sui PC e la spesa mensile effettiva si stabilizza a 210\u00a0€ senza sorprese.'
  },
  firstMoves: [
    'Separare subito ogni iniziativa in almeno due progetti Google Cloud distinti per sviluppo e produzione, evitando il progetto unico promiscuo.',
    'Accendere tramite script gcloud CLI soltanto le API realmente usate dal servizio e documentare il comando nel repository del progetto.',
    'Attivare sull\'Organizzazione il divieto di creazione delle chiavi JSON dei Service Account e configurare Workload Identity Federation per le pipeline GitHub Actions.',
    'Creare un Service Account dedicato per ciascun servizio applicativo assegnando ruoli granulari specifici invece dei ruoli generici Editor o Owner.',
    'Spostare tutte le chiavi di terze parti in Secret Manager, referenziando in produzione una versione numerica esplicita invece dell\'alias mobile latest.',
    'Impostare prima del lancio un Budget Alert con soglia previsionale su Cloud Billing e ridimensionare le quote RPM e TPM del progetto di sviluppo.',
    'Fissare europe-west8 Milano o un\'altra regione dell\'Unione Europea sia nella policy di Organizzazione sia nel parametro location del codice che invoca Vertex AI.'
  ]
};

module.exports = { m5 };
