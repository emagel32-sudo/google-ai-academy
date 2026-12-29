'use strict';

// Modulo 11 — Ingegneria dell'output, strategia Buy-before-Build, SAIF, Responsible AI e certificazione Generative AI Leader
const m11 = {
  id: 'm11',
  number: 11,
  code: 'Modulo 11',
  title: 'Ingegneria dell\'output, strategia AI, SAIF, Responsible AI e certificazione Leader',
  question: 'Come si scelgono con rigore economico le leve per migliorare le risposte di un modello, quali sette passi guidano un progetto AI aziendale evitando i rischi di sicurezza SAIF e privacy, e come si affrontano gli scenari della certificazione Google Cloud Generative AI Leader?',
  minutes: 55,
  summary: 'La leadership nell\'Intelligenza Artificiale generativa non consiste nello scrivere l\'algoritmo più complesso, ma nello scegliere la leva più semplice, sicura e misurabile per risolvere un problema reale di business. Questo modulo chiude il percorso coprendo i Domini 3 e 4 della certificazione Google Cloud Generative AI Leader: la diagnosi dei limiti dei foundation model e la scala progressiva dal Prompt Engineering al Grounding fino al Fine-Tuning; la regola Buy-before-Build e i sette passi ufficiali di adozione aziendale; la protezione dell\'intero ciclo di vita tramite il Secure AI Framework (SAIF) e Security Command Center; l\'applicazione concreta della Responsible AI tra anonimizzazione, pseudonimizzazione, equità per sottogruppi e presidio umano; infine il metodo pratico per smascherare le trappole ricorrenti negli scenari d\'esame.',
  chapters: [
    {
      id: 'm11c1',
      title: 'Limiti dei Foundation Model, tecniche di Prompting e parametri di campionamento',
      paragraphs: [
        'Ogni modello fondazionale presenta limiti strutturali che un responsabile deve saper diagnosticare prima di stanziare budget. La <strong>dipendenza dai dati</strong> riguarda la copertura: il modello ignora documenti privati mai visti in addestramento. Il <strong>knowledge cutoff</strong> riguarda invece il tempo: il modello non conosce nulla di ciò che è accaduto dopo la chiusura della raccolta dati. In entrambi i casi, invece di ammettere l\'ignoranza, un modello linguistico tende a produrre <strong>allucinazioni</strong> fluide e sicure di sé.',
        'La regola cardine di Google Cloud abbina a ogni difetto il rimedio più economico seguendo una scala rigorosa. Si parte sempre dal <strong>Prompt Engineering</strong> per correggere formato, tono e struttura senza toccare i pesi. Si passa poi a <strong>Grounding e RAG</strong> quando mancano fatti freschi o proprietari, distinguendo tra dati <em>first-party</em> creati dall\'azienda, dati <em>third-party</em> acquisiti da fornitori e <em>world data</em> pubblici via Google Search. Solo se resta un divario persistente di stile o gergo specialistico si valuta il <strong>Prompt Tuning</strong> con pesi congelati o il <strong>Fine-Tuning</strong> completo.',
        'Anche le tecniche di scrittura del prompt seguono una tassonomia precisa richiesta in sede di progettazione e certificazione. Lo schema <strong>Zero-shot</strong> impartisce solo l\'istruzione; <strong>One-shot</strong> e <strong>Few-shot</strong> aggiungono uno o pochi esempi variegati per fissare uno schema di uscita senza esagerare fino all\'irrigidirsi sugli esempi. Il <strong>Role prompting</strong> assegna un ruolo professionale che orienta vocabolario e taglio, ma non aggiunge mai conoscenze fattuali mancanti.',
        'Quando il compito richiede più passaggi logici entrano in gioco tre architetture superiori. Il <strong>Prompt chaining</strong> spezza un lavoro complesso in prompt sequenziali con output intermedi ispezionabili, portando il controllo qualità a metà catena. Il <strong>Chain-of-Thought</strong> chiede al modello di esplicitare il ragionamento passo dopo passo prima del verdetto, rendendo verificabili calcoli e deduzioni. Lo schema <strong>ReAct</strong> alterna ragionamento e azioni esterne di ricerca o calcolo, costituendo il motore concettuale degli agenti.',
        'A valle del prompt agiscono i parametri di campionamento e sicurezza. La <strong>Temperature</strong> regola quanto nettamente il modello favorisce i token più probabili: abbassarla aumenta la coerenza tra risposte ripetute, ma non elimina mai un\'allucinazione causata da fatti assenti. Il parametro <strong>Top-P</strong> seleziona in modo adattivo il nucleo minimo di parole che raggiunge una probabilità cumulativa, a differenza del numero fisso di <strong>Top-K</strong>. Infine il tetto <strong>Max output tokens</strong> tronca a metà frase le risposte troppo lunghe, mentre i <strong>Safety settings</strong> fissano soglie di blocco per categoria di danno.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'SCALA DI INGEGNERIA OUTPUT',
        title: 'Ordine economico obbligatorio per curare i difetti di un modello',
        caption: 'Sali al gradino successivo solo quando il precedente non basta; non usare mai la temperatura per curare fatti mancanti.',
        nodes: [
          { icon: 'code', tone: 'green', step: '1 · MINUTI E ZERO INFRA', title: 'Prompt Engineering', input: 'Formato confuso o salti logici', action: 'Applica Role prompting, esempi Few-shot, Chain-of-Thought o Prompt chaining', output: 'Tono, schema e deduzioni stabili' },
          { icon: 'db', tone: 'blue', step: '2 · FATTI AGGIORNATI', title: 'Grounding e RAG', input: 'Allucinazioni o knowledge cutoff', action: 'Ancora la risposta a dati first-party, third-party o Google Search', output: 'Fatti freschi e citazioni verificabili' },
          { icon: 'brain', tone: 'amber', step: '3 · STILE PERSISTENTE', title: 'Prompt Tuning o Fine-Tuning', input: 'Gergo o formato ultra-specifico', action: 'Affina soft-prompt o pesi su esempi curati (mai per listini che cambiano)', output: 'Modello specializzato sul dominio' },
          { icon: 'user', tone: 'red', step: '4 · PRESIDIO FINALE', title: 'Parametri, Safety e HITL', input: 'Pratica ad alto impatto reale', action: 'Calibra Max output tokens, Top-P, Safety settings e revisione umana', output: 'Decisione controllata prima dell\'effetto' }
        ]
      },
      formulas: [
        {
          title: 'Scala di costo e manutenzione delle leve di miglioramento dell\'output',
          expr: '1. Prompt Engineering (minuti, zero infra)  <  2. Grounding / RAG (fatti freschi e citati)  <  3. Prompt Tuning / Fine-Tuning (pesi o soft-prompt su centinaia di esempi)  +  HITL sui casi ad alto rischio',
          example: 'Se un assistente assicurativo cita massimali dell\'anno scorso, abbassare la temperatura a zero o riaddestrare il modello ogni mese è un errore progettuale: il rimedio corretto è aggiornare il documento nel Data Store RAG mantenendo revisione umana sulle liquidazioni.'
        }
      ],
      table: {
        title: 'Diagnosi del sintomo e scelta immediata della leva corretta',
        headers: ['Sintomo osservato in esercizio', 'Causa radice reale', 'Rimedio raccomandato da Google Cloud', 'Falso rimedio da evitare'],
        rows: [
          ['Risposta inventata su prezzi o norme recenti', 'Superamento del knowledge cutoff temporale', 'Grounding con Google Search o RAG su listini correnti', 'Abbassare la temperatura o fare fine-tuning continuo'],
          ['Formato disordinato o tono inadatto al destinatario', 'Istruzione ambigua e assenza di esempi guida', 'Role prompting unito a due o tre esempi Few-shot', 'Cambiare piattaforma cloud o addestrare un modello da zero'],
          ['Errori su deduzioni logiche a più passaggi', 'Salto diretto alla conclusione senza passaggi intermedi', 'Chain-of-Thought o scomposizione in Prompt chaining', 'Alzare Top-P o allungare solo il limite di token'],
          ['Risposta corretta che si interrompe a metà frase', 'Raggiungimento del tetto Max output tokens', 'Aumentare Max output tokens e chiedere sintesi nel prompt', 'Ripetere il fine-tuning del modello fondazionale'],
          ['Degrado lento delle prestazioni dopo alcuni mesi', 'Model drift dovuto al mutamento dei dati reali in ingresso', 'Monitoraggio continuo su Agent Platform e ricalibrazione', 'Trattarlo come un guasto di rete temporaneo']
        ]
      },
      choice: {
        choice: 'Fissare in produzione una versione stabile del modello, collaudare ogni nuova versione contro i propri KPI aziendali prima della promozione e presidiare le decisioni critiche con Human-in-the-Loop.',
        alternative: 'Puntare a occhi chiusi all\'alias mobile dell\'ultimo modello rilasciato eliminando la revisione umana appena i primi test sembrano fluidi.',
        why: 'Il prompt engineering e il RAG riducono la frequenza degli errori statistici, ma solo un revisore umano prima dell\'effetto giuridico o finanziario intercetta il singolo caso anomalo ad alto impatto.',
        tradeoff: 'Richiede una coda di approvazione rapida per le pratiche sopra soglia e una sessione periodica di test quando una versione stabile si avvicina al ritiro programmato.'
      }
    },
    {
      id: 'm11c2',
      title: 'Strategia Buy-before-Build, i sette passi di adozione e misura del ROI',
      paragraphs: [
        'Una trasformazione AI efficace parte sempre da un problema aziendale misurabile e lavora a ritroso verso la tecnologia, mai il contrario. Le soluzioni generative ricadono in quattro famiglie: generazione di testo, immagini o video, codice ed <strong>esperienze personalizzate</strong>. La vera personalizzazione genera contenuti sui dati specifici di ciascun individuo e non si limita a ordinare una lista uguale per tutti.',
        'Nella scelta architetturale la decisione incrocia <strong>requisiti di business</strong> — obiettivi, utenti, budget, scadenze e obblighi normativi che restringono il campo — con <strong>vincoli tecnici</strong> come qualità dei dati, integrazioni, competenze e infrastruttura. Il principio guida è <strong>Buy-before-Build</strong>: si sceglie sempre la profondità costruttiva più semplice che soddisfa il requisito. Prima un\'applicazione pronta come Gemini for Workspace o Gemini Enterprise, poi una soluzione ancorata ai dati con Agent Search, quindi un modello affinato; addestrare un foundation model da zero non è quasi mai giustificato per un\'impresa.',
        'Google Cloud raccomanda una sequenza ordinata in <strong>sette passi per integrare la Gen AI</strong>. Si parte definendo visione e casi d\'uso, valutando la prontezza di dati e persone e selezionando la soluzione più adatta. Seguono poi un pilota circoscritto, l\'istituzione di governance e sicurezza, l\'integrazione su scala graduale e la misura continua. Un pilota ben progettato trasforma l\'incertezza in evidenza economica: anche fermare in due settimane un caso con dati immaturi è un pieno successo strategico.',
        'Un errore frequente nei piloti è far provare lo strumento solo ad amministratori dotati di permessi completi, dimenticando di testare i confini di accesso reali prima dell\'apertura ai reparti. Sul fronte organizzativo occorre invece bilanciare la spinta <strong>Top-down</strong> della direzione, che fissa priorità, budget e regole d\'uso, con l\'energia <strong>Bottom-up</strong> dei team operativi che scoprono sul campo gli attriti quotidiani e diventano campioni interni di adozione.',
        'Infine, il valore va dimostrato con <strong>KPI di risultato aziendale</strong> fissati insieme a una linea di base prima del lancio: ore risparmiate per pratica, riduzione del costo per contatto, tasso di conversione o soddisfazione cliente. Contare solo il numero di prompt inviati o i punteggi su benchmark accademici pubblici misura l\'attività ma non il valore. Il calcolo del <strong>ROI</strong> deve sempre confrontare il beneficio totale con il costo totale di esercizio, inclusi preparazione dati, licenze, revisione umana e gestione del cambiamento.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'PERCORSO BUY-BEFORE-BUILD',
        title: 'Dai sette passi di adozione Google Cloud al calcolo del ROI netto',
        caption: 'Parti dal problema di business con baseline misurata e adotta sempre la soluzione pronta più semplice.',
        nodes: [
          { icon: 'check', tone: 'blue', step: 'PASSI 1–2 · VISIONE E DATI', title: 'Baseline e Readiness', input: 'Problema aziendale prioritario', action: 'Fissa KPI di risultato pre-lancio e verifica qualità dati, team e norme', output: 'Use case pronto o stop preventivo' },
          { icon: 'office', tone: 'green', step: 'PASSO 3 · SELEZIONE', title: 'Scala Buy-before-Build', input: 'Requisiti business + vincoli tecnici', action: 'Valuta nell\'ordine: Ready-to-use → Grounded (Agent Search) → Tuned → Custom', output: 'Soluzione a minimo debito tecnico' },
          { icon: 'shield', tone: 'amber', step: 'PASSI 4–5 · PILOTA SICURO', title: 'Utenti reali e governance', input: 'Reparto pilota con ACL normali', action: 'Testa i permessi non-admin sul campo e blinda IAM, SAIF e privacy', output: 'Evidenza verificata per scalare' },
          { icon: 'bolt', tone: 'slate', step: 'PASSI 6–7 · SCALA E ROI', title: 'Adozione e misura valore', input: 'Guida Top-down + campioni Bottom-up', action: 'Integra nei processi core, accompagna le persone e misura KPI contro costi totali', output: 'ROI sostenibile e controllo drift' }
        ]
      },
      formulas: [
        {
          title: 'ROI netto di un\'iniziativa Gen AI su base annua',
          expr: 'ROI (%) = [ (Valore annuo misurato su baseline - Costi totali di licenze, token, dati, governance e formazione) / Costi totali ] * 100',
          example: 'Se un sistema Agent Assist riduce di 90 secondi la gestione di 120.000 chiamate annue generando 75.000 euro di capacità recuperata a fronte di 25.000 euro complessivi tra piattaforma, integrazione e formazione operatori, il ROI netto del primo anno è pari al 200%.'
        }
      ],
      code: {
        title: 'I 7 passi ufficiali Google Cloud per implementare una soluzione Gen AI trasformativa',
        lines: [
          '1. VISIONE E USE CASE  : Parti dal problema di business e fissa KPI e baseline pre-lancio',
          '2. READINESS           : Verifica disponibilità e qualità dei dati, competenze e vincoli legali',
          '3. SELEZIONE SOLUZIONE : Applica la scala Ready-to-use -> Grounded -> Tuned (Buy before Build)',
          '4. PILOTA              : Testa con utenti reali e permessi ristretti per raccogliere evidenze rapide',
          '5. GOVERNANCE & SEC    : Blinda IAM, SAIF, privacy e policy d\'uso prima di allargare il bacino',
          '6. INTEGRAZIONE & SCALA: Collega i processi core e accompagna le persone col change management',
          '7. MISURA E ITERAZIONE : Confronta i KPI di business con la baseline, correggi il drift e ottimizza'
        ],
        note: 'Quando uno scenario aziendale descrive un progetto AI bloccato o deludente, risali sempre a quale dei sette passi è stato saltato: nella maggioranza dei casi manca la verifica dati al passo 2, la governance al passo 5 o la baseline al passo 1.'
      },
      table: {
        title: 'Profondità costruttiva: quando comprare pronto, ancorare o personalizzare',
        headers: ['Livello di adozione', 'Esempio nell\'ecosistema Google', 'Tempo al valore e sforzo tecnico', 'Quando è la scelta vincente'],
        rows: [
          ['1 · Prodotto pronto (Ready-to-use)', 'Gemini app, Gems, Gemini for Workspace, Gemini Enterprise', 'Giorni · Zero sviluppo ML', 'Produttività trasversale dei dipendenti e ricerca interna standard'],
          ['2 · Soluzione ancorata (Grounded)', 'Agent Search, Conversational Agents con Data Store', 'Settimane · Configurazione low-code', 'Risposte citate su cataloghi, polizze o portali clienti aggiornati spesso'],
          ['3 · Modello affinato (Tuned)', 'Fine-tuning su Agent Platform o LoRA su Gemma 3', 'Settimane/Mesi · Dataset curato ed eval', 'Stile proprietario rigido o distillazione su un compito ad altissimo volume'],
          ['4 · Agente custom (Code-first)', 'ADK su Agent Engine, Cloud Run e RAG APIs su misura', 'Mesi · Team software e MLOps', 'Processi core differenzianti intrecciati a transazioni e logiche proprietarie']
        ]
      },
      choice: {
        choice: 'Adottare soluzioni prebuilt governate per la produttività generale dei dipendenti e concentrare il budget di sviluppo custom su Agent Platform solo sui pochi processi clienti davvero differenzianti.',
        alternative: 'Costruire internamente da zero un chatbot aziendale per riassumere email e cercare PDF su Drive quando Gemini for Workspace e Gemini Enterprise lo fanno già nativamente.',
        why: 'Ricostruire in casa funzionalità standard assorbe mesi di ingegneria e manutenzione continua senza creare alcun vantaggio competitivo rispetto ai concorrenti.',
        tradeoff: 'Impone di accettare i flussi standard del prodotto chiavi in mano sulle attività interne non strategiche.'
      }
    },
    {
      id: 'm11c3',
      title: 'Secure AI Framework (SAIF), minacce al ciclo ML e Security Command Center',
      paragraphs: [
        'La <strong>Secure AI</strong> non va confusa né con l\'uso dell\'AI per la cybersecurity né con i soli principi etici di equità. Significa proteggere dati, modelli, infrastrutture e interazioni da attacchi e abusi lungo <strong>tutte le fasi del ciclo di vita ML</strong>. Poiché un attaccante colpisce sempre l\'anello più debole tra ingestione dati, addestramento, rilascio e monitoraggio, quel singolo anello scoperto definisce il rischio reale dell\'intero impianto.',
        'Le minacce specifiche ai sistemi AI agiscono in momenti diversi e richiedono difese distinte. Il <strong>Data poisoning</strong> inquina i dati di addestramento o le fonti documentali per alterare il comportamento futuro del modello. La sola cifratura non lo ferma se il file falsificato entra da un canale autorizzato: servono controlli di provenienza e filtri sulle anomalie. L\'attacco di <strong>Evasion</strong> costruisce invece input ingannevoli in fase di inferenza contro un modello già addestrato, mentre la <strong>Prompt injection</strong> tenta di scavalcare le istruzioni di sistema o sottrarre segreti.',
        'Un vettore di fuga spesso sottovalutato dai team nasce dalle <strong>fonti di Grounding e RAG</strong>. Anche se il modello base non è mai stato addestrato su stipendi o contratti riservati, indicizzare una cartella condivisa senza filtri di permesso consente a qualunque utente interno di estrarre quelle cifre tramite una domanda ben formulata. Il recupero documentale deve quindi applicare sempre i permessi di lettura dell\'utente richiedente.',
        'Per dare alle imprese un metodo organico, Google ha pubblicato il <strong>Secure AI Framework (SAIF)</strong>, un quadro volontario in <strong>sei elementi cardine</strong>. I primi tre chiedono di estendere solide fondamenta di sicurezza cloud, ampliare rilevamento e risposta alle minacce AI e automatizzare le difese. Gli altri tre impongono di armonizzare i controlli di piattaforma, adattare le difese tramite <em>red teaming</em> continuo e contestualizzare i rischi AI nei processi di business.',
        'Su Google Cloud l\'attuazione di SAIF poggia su un modello di <strong>responsabilità condivisa</strong>: Google blinda l\'infrastruttura fisica e la cifratura predefinita, mentre il cliente governa identità, dati e uso accettabile. Ricorda che la cifratura automatica non protegge mai un dato da chi ha ricevuto un permesso IAM eccessivo. Gli strumenti operativi lavorano in squadra: infrastruttura <em>secure-by-design</em>, <strong>IAM</strong> a privilegio minimo, <strong>Security Command Center</strong> per rilevare vulnerabilità di postura su tutta l\'organizzazione come bucket pubblici esposti, <strong>Model Armor</strong> sui prompt e monitoraggio continuo dei carichi.'
      ],
      diagram: {
        kind: 'layers',
        badge: 'SCUDO SAIF END-TO-END',
        title: 'Protezione delle cinque fasi del ciclo ML secondo il Secure AI Framework',
        caption: 'Un attaccante colpisce sempre l\'anello più debole: la sola cifratura automatica non sostituisce mai IAM e ACL.',
        layers: [
          { icon: 'db', tone: 'amber', tag: '1 · INGESTIONE DATI', title: 'Difesa contro il Data Poisoning', detail: 'Controllo di provenienza delle fonti, filtro anomalie e versioning dei dataset prima del training.', meta: 'Integrità a monte' },
          { icon: 'lock', tone: 'blue', tag: '2 · GROUNDING E RAG', title: 'Filtri ACL sull\'utente interrogante', detail: 'L\'indice documentale restituisce solo brani che lo specifico dipendente ha il permesso di leggere.', meta: 'Zero fughe interne' },
          { icon: 'shield', tone: 'red', tag: '3 · INFERENZA E AGENTI', title: 'Model Armor e Red Teaming continuo', detail: 'Blocca Evasion, Prompt injection e jailbreak in tempo reale su input utente e documenti esterni.', meta: 'Difesa attiva' },
          { icon: 'alert', tone: 'green', tag: '4 · POSTURA CLOUD', title: 'Security Command Center e IAM minimo', detail: 'Intercetta bucket pubblici o errori di configurazione nell\'organizzazione e restringe i permessi.', meta: 'Responsabilità cliente' },
          { icon: 'check', tone: 'slate', tag: '5 · ESERCIZIO CONTINUO', title: 'Cloud Audit Logs e monitoraggio carichi', detail: 'Automatizza rilevamento minacce e allinea i controlli tecnici al rischio reale di business.', meta: '6 pilastri SAIF' }
        ]
      },
      table: {
        title: 'Mappa delle minacce AI, fase colpita e presidio Google Cloud secondo SAIF',
        headers: ['Minaccia o vulnerabilità', 'Fase del ciclo ML colpita', 'Perché il controllo classico fallisce', 'Presidio efficace su Google Cloud'],
        rows: [
          ['Data poisoning', 'Ingestione e preparazione dati', 'Il file malevolo è cifrato e arriva da un fornitore autenticato', 'Verifica di provenienza, screening anomalie e versioning dei dataset'],
          ['Evasion e Prompt injection', 'Inferenza e uso dell\'agente', 'Il firewall di rete vede una normale richiesta HTTPS legittima', 'Model Armor in ingresso/uscita, separazione istruzioni e red teaming'],
          ['Esfiltrazione via RAG interno', 'Recupero da Data Store aziendale', 'Il Service Account dell\'app legge tutto l\'archivio senza distinguere chi chiede', 'Permissions-aware grounding allineato alle ACL dell\'utente finale'],
          ['Bucket o endpoint lasciato pubblico', 'Configurazione e deploy cloud', 'Errore umano di configurazione in un progetto secondario', 'Security Command Center a livello Organizzazione e policy restrittive'],
          ['Abuso da chiamante autorizzato', 'Esercizio quotidiano', 'La cifratura a riposo non ferma un account interno compromesso', 'IAM a privilegio minimo, Workload Monitoring e Cloud Audit Logs']
        ]
      },
      choice: {
        choice: 'Attivare Security Command Center a livello organizzazione insieme a IAM a privilegio minimo, Model Armor e verifica dei permessi utente su ogni indice di grounding fin dal pilota.',
        alternative: 'Affidarsi alla sola cifratura automatica a riposo di Google Cloud rimandando la revisione dei permessi IAM e delle posture dei bucket a dopo il lancio in produzione.',
        why: 'La cifratura predefinita protegge i dischi fisici ma decifra trasparentemente i dati per chiunque possieda un ruolo IAM troppo ampio o acceda a una risorsa mal configurata.',
        tradeoff: 'Richiede il coordinamento preventivo tra team AI e sicurezza cloud prima di collegare archivi aziendali veri.'
      }
    },
    {
      id: 'm11c4',
      title: 'Responsible AI in azienda: Privacy, Anonimizzazione, Equità e presidio umano',
      paragraphs: [
        'La <strong>Responsible AI</strong> non è un manifesto filosofico opzionale, ma un requisito operativo che protegge fiducia dei clienti, reputazione del marchio e conformità legale. I <strong>Google AI Principles</strong> poggiano su tre pilastri congiunti: innovazione coraggiosa, sviluppo e rilascio responsabili, progresso collaborativo. Questi principi guidano i prodotti Google, ma la <strong>responsabilità giuridica e l\'accountability finale</strong> per le decisioni prese con l\'AI restano sempre in capo all\'organizzazione che mette in esercizio la soluzione.',
        'Sul fronte della riservatezza occorre padroneggiare due tecniche che gli esami e i garanti distinguono con nettezza chirurgica. L\'<strong>Anonimizzazione</strong> rimuove o trasforma gli identificatori in modo totalmente irreversibile per chiunque, neutralizzando anche i <em>quasi-identificatori</em> come la combinazione di codice postale, data di nascita e professione. La <strong>Pseudonimizzazione</strong> sostituisce invece i nomi diretti con codici o token reversibili tramite una tabella di raccordo custodita separatamente: riduce l\'esposizione durante l\'analisi, ma il dato resta giuridicamente personale finché il ricollegamento è possibile.',
        'Ricorda inoltre che <strong>ogni prompt inviato a un servizio esterno è una comunicazione di dati</strong>: nessun filtro sull\'output può cancellare informazioni riservate già spedite in ingresso su uno strumento consumer non approvato. La difesa corretta combina l\'adozione di servizi enterprise con impegno contrattuale a non addestrare sui dati del cliente, regole chiare per il personale e redazione preventiva dei campi sensibili.',
        'Anche <strong>Trasparenza</strong> e <strong>Spiegabilità</strong> rispondono a due domande diverse. La trasparenza opera a livello di sistema: dichiarare apertamente all\'utente che sta interagendo con un\'intelligenza artificiale e documentare limiti e scopo del modello tramite <em>Model Cards</em>. La spiegabilità riguarda invece il singolo verdetto tramite <em>feature attributions</em> calcolate sul modello stesso. Una giustificazione scritta a posteriori da un LLM può infatti suonare fluida senza riflettere davvero ciò che ha guidato la decisione.',
        'Infine, l\'<strong>Equità (Fairness)</strong> contro i <em>bias</em> non si dimostra mai guardando solo l\'accuratezza media globale o cancellando la colonna del genere o della regione, perché restano variabili proxy correlate. L\'unica prova valida consiste nel <strong>misurare tassi di errore ed esiti separatamente per ciascun sottogruppo</strong>. Sui contenuti multimediali generati, la filigrana impercettibile <strong>SynthID</strong> tutela la tracciabilità dell\'origine artificiale, mentre sulle decisioni ad alto impatto per le persone resta obbligatorio il presidio <strong>Human-in-the-Loop</strong> graduato per rischio prima che l\'esito produca effetti.'
      ],
      diagram: {
        kind: 'compare',
        badge: 'ARCHITETTURA RESPONSIBLE AI',
        title: 'Privacy differenziata, Equità per sottogruppi e Accountability umana',
        caption: 'Come scegliere tra trasformazione irreversibile e token reversibili, garantendo equità verificata e controllo umano.',
        bridge: { label: 'REGOLA D\'ORO DI ACCOUNTABILITY', detail: 'L\'azienda resta sempre responsabile delle decisioni: nessun prompt con PII va in chat consumer e l\'umano firma i casi critici.' },
        zones: [
          {
            icon: 'lock',
            tone: 'red',
            badge: 'IRREVERSIBILE · STUDIO E TEST',
            title: 'Anonimizzazione completa',
            items: [
              'Spezza per sempre ogni legame con l\'individuo',
              'Offusca anche quasi-identificatori (CAP, nascita, ruolo)',
              'Scelta obbligata per dataset esportati in ambienti di test'
            ],
            rule: 'Rimuovere solo nome e cognome lascia l\'utente re-identificabile.'
          },
          {
            icon: 'shield',
            tone: 'blue',
            badge: 'REVERSIBILE · FLUSSI VIVI',
            title: 'Pseudonimizzazione con chiave separata',
            items: [
              'Sostituisce le PII con codici ricollegabili via chiave protetta',
              'Permette di riassociare l\'esito al cliente a fine lavorazione',
              'Resta a tutti gli effetti dato personale soggetto al GDPR'
            ],
            rule: 'Custodisci la tabella di raccordo in un caveau IAM distinto.'
          },
          {
            icon: 'user',
            tone: 'green',
            badge: 'FAIRNESS · SYNTHID · HITL',
            title: 'Equità, trasparenza e controllo',
            items: [
              'Misura gli errori su ogni singolo sottogruppo, mai solo la media',
              'Usa feature attributions o citazioni (non scuse scritte dopo)',
              'Applica Model Cards, SynthID sui media e approvazione HITL'
            ],
            rule: 'Togliere una colonna non cancella le variabili proxy.'
          }
        ]
      },
      table: {
        title: 'Le cinque dimensioni della Responsible AI e come verificarle concretamente',
        headers: ['Dimensione', 'Domanda di controllo per il leader', 'Evidenza concreta richiesta', 'Falsa sicurezza da respingere'],
        rows: [
          ['Privacy dei dati', 'Il dato deve essere irriconoscibile per sempre o ricollegabile a fine analisi?', 'Anonimizzazione sui quasi-identificatori oppure Pseudonimizzazione con chiave isolata', 'Togliere solo nome e cognome lasciando CAP, nascita e storico acquisti'],
          ['Trasparenza', 'L\'utente sa di parlare con un\'AI e conosciamo i confini del modello?', 'Avviso chiaro in interfaccia, Model Card aggiornata e filigrana SynthID sui media', 'Nascondere la natura automatica del bot per sembrare più umani'],
          ['Spiegabilità', 'Possiamo motivare perché questa singola richiesta ha ricevuto questo esito?', 'Citazioni puntuali alle fonti RAG o feature attributions per singola predizione', 'Chiedere a un secondo prompt generativo di inventare una giustificazione plausibile'],
          ['Bias ed Equità', 'Il sistema penalizza sistematicamente una categoria di utenti o territori?', 'Audit comparativo dei tassi di errore e approvazione su ciascun sottogruppo', 'Accontentarsi del 96% di accuratezza media o rimuovere una sola colonna anagrafica'],
          ['Accountability e HITL', 'Chi risponde dell\'esito e chi blocca un errore grave prima che colpisca il cliente?', 'Business owner nominato e approvazione umana preventiva sui casi ad alto rischio', 'Delegare il blocco definitivo alla sola confidenza numerica del modello']
        ]
      },
      choice: {
        choice: 'Applicare l\'anonimizzazione irreversibile quando i dataset escono dal perimetro operativo per studio o test, e usare la pseudonimizzazione con chiave separata in KMS quando il processo richiede di ricollegare l\'esito al cliente.',
        alternative: 'Copiare estratti reali di reclami clienti con nomi e numeri di polizza dentro bucket di test condivisi confidando nel fatto che il bucket è interno all\'azienda.',
        why: 'Un dataset di test non protetto allarga inutilmente la superficie di esposizione dei dati personali e blocca il visto di conformità legale alla vigilia del rilascio.',
        tradeoff: 'Richiede uno stadio automatico di mascheramento o tokenizzazione nella pipeline di preparazione dei dati prima di alimentare ambienti di valutazione.'
      }
    },
    {
      id: 'm11c5',
      title: 'Guida alla certificazione Google Cloud Generative AI Leader: metodo e trappole',
      paragraphs: [
        'La certificazione ufficiale <strong>Google Cloud Generative AI Leader</strong> valida la capacità di guidare l\'adozione aziendale dell\'AI generativa scegliendo i prodotti, le tecniche di miglioramento e le regole di governance corrette senza scrivere codice. L\'esame dura novanta minuti, presenta tra cinquanta e sessanta domande a scelta multipla su scenari di business, ha validità triennale e non richiede prerequisiti tecnici formali.',
        'Il programma ufficiale è ripartito in <strong>quattro domini pesati</strong>. I Fondamenti di Gen AI valgono circa il trenta per cento e l\'Offerta Gen AI di Google Cloud circa il trentacinque per cento. Le Tecniche per migliorare l\'output pesano per il venti per cento, mentre le Strategie di business chiudono al quindici per cento. Quasi due terzi della prova dipendono quindi dalla padronanza cristallina dei concetti base e del catalogo prodotti Google con i nuovi nomi introdotti nel 2026.',
        'La dinamica delle domande segue uno schema costante: tre righe descrivono un\'azienda, un obiettivo concreto e un <strong>vincolo dominante</strong> come rapidità di avvio, freschezza dei dati, riservatezza, assenza di sviluppatori ML o controllo dei costi. I tre distrattori sbagliati raramente citano tecnologie inesistenti: propongono quasi sempre prodotti o tecniche reali di Google Cloud applicati però al problema sbagliato o con uno sforzo ingegneristico sproporzionato.',
        'Per superare la prova al primo tentativo occorre allenare il riflesso sulle <strong>trappole classiche</strong>. Se i fatti aziendali cambiano ogni settimana, il fine-tuning è sempre la risposta errata e vince il Grounding con RAG. Se il modello inventa fatti mancanti, abbassare la temperatura non serve. Se un prodotto pronto come Gemini for Workspace, Gemini Enterprise o Agent Search copre già il bisogno, avviare uno sviluppo custom o addestrare un modello da zero è un distrattore. E nelle decisioni ad alto impatto, qualunque opzione che elimini la revisione umana in nome della velocità va scartata.'
      ],
      diagram: {
        kind: 'decision',
        badge: 'METODO D\'ESAME IN 90 SECONDI',
        title: 'Filtro anti-trappola per risolvere uno scenario Generative AI Leader',
        caption: 'Cerchia il vincolo dominante nel testo e scarta subito le opzioni sproporzionate o i falsi rimedi.',
        gates: [
          { question: 'I fatti aziendali cambiano spesso oppure il modello allucina dati mancanti?', yesTarget: 'Scegli Grounding / RAG su Data Store', yesDetail: 'Scarta sempre Fine-Tuning periodico e Temperature zero: la freschezza richiede fonti collegate.', noLabel: 'Cerca il prodotto pronto → bivio 2' },
          { question: 'Serve ricerca interna per dipendenti, ricerca per clienti esterni o lettura moduli PDF?', yesTarget: 'Applica Buy-before-Build gestito', yesDetail: 'Dipendenti su SharePoint/Jira = Gemini Enterprise; sito clienti = Agent Search; fatture = Document AI.', noLabel: 'Scenario contact center → bivio 3' },
          { question: 'Lo scenario chiede di supportare l\'operatore umano dal vivo durante la chiamata?', yesTarget: 'Seleziona Agent Assist', yesDetail: 'Conversational Agents parla col cliente prima; Conversational Insights analizza a posteriori.', noLabel: 'Vincolo team senza ML o server fisici → bivio 4' },
          { question: 'Dati proprietari etichettati senza ingegneri ML, oppure obbligo di esecuzione in sede?', yesTarget: 'Agent Platform AutoML o Gemma / Distributed Cloud', yesDetail: 'Zero codice ML = AutoML; pesi aperti scaricabili = Gemma; Gemini nel tuo data center = Distributed Cloud.', noLabel: 'Decisione critica su salute, credito o diritti' }
        ],
        fallback: { title: 'Imponi sempre Human-in-the-Loop preventivo', detail: 'Elimina qualsiasi distrattore che sostituisce la conferma umana su decisioni ad alto rischio con i soli Safety settings.' }
      },
      formulas: [
        {
          title: 'Ripartizione strategica dello studio e bussola del tempo in esame',
          expr: 'Peso esame = 30% Fondamenti + 35% Offerta Google Cloud + 20% Miglioramento Output + 15% Strategia, SAIF e Responsible AI   ·   Ritmo = ~90 secondi per scenario',
          example: 'Su 60 domande in 90 minuti hai un minuto e mezzo pieno a quesito: investi i primi 25 secondi per cerchiare obiettivo e vincolo (es. «senza ingegneri ML», «dati che cambiano ogni giorno», «supportare l\'operatore umano in chiamata») e la risposta corretta si isola quasi da sola.'
        }
      ],
      table: {
        title: 'Le otto trappole più frequenti negli scenari Generative AI Leader e come evitarle',
        headers: ['Parola-chiave nello scenario', 'Trappola tipica (distrattore plausibile)', 'Risposta corretta da leader Google Cloud', 'Regola lampo da ricordare'],
        rows: [
          ['«Le polizze o i listini cambiano ogni due settimane»', 'Fare fine-tuning periodico del modello sui nuovi PDF', 'Ancorare le risposte con RAG / Agent Search sul Data Store aggiornato', 'I fatti mutevoli vogliono RAG, mai fine-tuning'],
          ['«Il bot inventa dati con tono molto sicuro»', 'Portare la Temperature a zero per eliminare le invenzioni', 'Collegare una fonte verificata tramite Grounding o RAG', 'La temperatura regola la varietà, non la verità'],
          ['«Aiutare gli operatori umani durante la telefonata»', 'Sostituire il canale con Conversational Agents o leggere Insights', 'Attivare Agent Assist dentro la Customer Engagement Suite', 'Col cliente = Conversational Agents; con l\'operatore live = Agent Assist'],
          ['«Cercare policy interne tra Drive, Jira e SharePoint»', 'Costruire da zero una pipeline RAG custom in Python', 'Adottare Gemini Enterprise con connettori permission-aware', 'Dipendenti interni = Gemini Enterprise; sito clienti = Agent Search'],
          ['«Prototipare agenti aziendali con dati soggetti a IAM»', 'Usare account personali su Google AI Studio gratuito', 'Lavorare in Agent Studio su Gemini Enterprise Agent Platform', 'AI Studio per test rapidi esterni; Agent Studio per perimetro enterprise'],
          ['«Estrarre campi strutturati da migliaia di moduli PDF»', 'Usare Cloud Vision OCR grezzo o addestrare una rete da zero', 'Usare l\'API pre-addestrata Document AI', 'Testo grezzo = Vision; campi di moduli e fatture = Document AI'],
          ['«Eseguire il modello sui propri server per obbligo fisico»', 'Scegliere Gemini Flash nel cloud pubblico cambiando regione', 'Usare pesi aperti Gemma su hardware proprio o Google Distributed Cloud', 'Apertura dei pesi e luogo fisico di esecuzione sono due cose distinte'],
          ['«Automatizzare blocchi fidi o triage clinico più in fretta»', 'Rimuovere la verifica umana fidandosi dei Safety settings', 'Mantenere Human-in-the-Loop preventivo graduato sul rischio', 'Ad alto rischio l\'umano approva sempre prima dell\'effetto']
        ]
      },
      choice: {
        choice: 'Leggere ogni scenario d\'esame e ogni progetto reale cercando la soluzione Google Cloud più semplice, già confezionata e governata che soddisfa esattamente il vincolo dichiarato.',
        alternative: 'Scegliere d\'istinto l\'opzione tecnologicamente più sofisticata, come l\'addestramento custom o il modello con più parametri, anche quando un servizio pronto risolve il problema in metà tempo.',
        why: 'Sia l\'esame Generative AI Leader sia la sana gestione aziendale premiano la proporzionalità tra problema, costo, tempo al valore e controllo del rischio.',
        tradeoff: 'Richiede a chi ha un profilo molto tecnico di frenare la tentazione di costruire su misura ciò che esiste già come servizio gestito.'
      }
    }
  ],
  caseStudy: {
    title: 'Adozione governata Gen AI in una compagnia assicurativa multicanale',
    context: 'Una compagnia assicurativa con ottocento liquidatori e un contact center da due milioni di chiamate annue aveva avviato tre iniziative scoordinate: analisti che incollavano reclami reali in chat pubbliche, uno sviluppo custom bloccato da sei mesi per cercare manuali sinistri e la proposta di riaddestrare un LLM a ogni aggiornamento tariffario. La direzione rischi aveva congelato tutto alla vigilia del rilascio.',
    steps: [
      {
        label: '1 · Riallineamento Buy-before-Build e KPI di baseline',
        detail: 'Il responsabile AI ferma il progetto di fine-tuning continuo, misura i tempi medi attuali di gestione pratica e applica la regola Buy-before-Build: attiva Gemini for Workspace e Gemini Enterprise per la ricerca interna dei dipendenti rispettando le ACL esistenti.'
      },
      {
        label: '2 · Customer Engagement Suite e Document AI sui sinistri',
        detail: 'Nel contact center introduce Conversational Agents solo per le richieste standard di stato pratica, affianca gli operatori umani in chiamata con Agent Assist, usa Document AI per estrarre i campi dai moduli CAI scansionati e analizza le cause di reclamo con Conversational Insights.'
      },
      {
        label: '3 · Blindatura SAIF e Security Command Center',
        detail: 'Prima di scalare il pilota, il team sicurezza applica i sei elementi SAIF: ruoli IAM a privilegio minimo, scansione continua di postura con Security Command Center, filtro Model Armor contro prompt injection nei moduli web e verifica dei permessi utente sui Data Store RAG.'
      },
      {
        label: '4 · Privacy differenziata, audit di equità e HITL',
        detail: 'I dataset storici esportati per la valutazione vengono anonimizzati rimuovendo anche i quasi-identificatori territoriali, mentre nei flussi operativi si usa la pseudonimizzazione reversibile; un audit per sottogruppi verifica l\'assenza di bias geografici e ogni diniego di rimborso richiede firma Human-in-the-Loop.'
      }
    ],
    outcome: 'La compagnia sblocca il visto legale in quattro settimane, riduce del 28% il tempo medio di gestione chiamata grazie ad Agent Assist, azzera l\'uso di strumenti consumer non governati e ottiene un ROI verificato nel primo trimestre con piena tracciabilità SAIF e Responsible AI.'
  },
  firstMoves: [
    'Davanti a risposte imprecise di un modello, segui sempre l\'ordine economico: prima migliora il prompt con istruzioni ed esempi Few-shot, poi collega dati freschi via Grounding o RAG, e ricorri al Fine-Tuning solo come ultima leva per stile o compiti ripetitivi.',
    'Non abbassare mai la Temperature sperando di curare un\'allucinazione su fatti mancanti e non usare mai il Fine-Tuning per rincorrere listini o norme che cambiano ogni mese.',
    'Prima di approvare uno sviluppo custom, verifica se un\'offerta pronta copre già l\'ottanta per cento del bisogno: Gemini Enterprise per la conoscenza interna dei dipendenti, Agent Search per i portali clienti e Customer Engagement Suite per il contact center.',
    'Fissa sempre KPI di valore aziendale e misura la baseline prima di avviare il pilota, collaudando fin da subito i permessi di accesso realistici anziché usare solo utenze amministrative.',
    'Applica i sei pilastri SAIF su ogni stadio del ciclo ML attivando IAM a privilegio minimo, Security Command Center sull\'organizzazione, Model Armor sui canali esposti e filtri di permesso utente sulle fonti RAG.',
    'Distingui con rigore legale Anonimizzazione irreversibile (attenta anche ai quasi-identificatori) e Pseudonimizzazione reversibile con chiave separata, evitando qualsiasi invio di dati personali reali in prompt consumer.',
    'Misura l\'equità del sistema confrontando gli errori sui singoli sottogruppi anziché fidarti della media globale, e mantieni sempre un\'approvazione Human-in-the-Loop preventiva sulle decisioni che impattano diritti, salute o denaro.'
  ]
};

module.exports = { m11 };
