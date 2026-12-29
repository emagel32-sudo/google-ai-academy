'use strict';

// Modulo 6 — Vertex AI e Gemini Enterprise Agent Platform: modelli, RAG e sistemi multi-agente
const m6 = {
  id: 'm6',
  number: 6,
  code: 'Modulo 6',
  title: 'Vertex AI e Gemini Enterprise Agent Platform: modelli, RAG e sistemi multi-agente',
  question: 'Come si scala un prototipo da Google AI Studio alla piattaforma enterprise Vertex AI scegliendo i modelli giusti, ancorando le risposte ai documenti aziendali e orchestrando squadre di agenti collaudati e protetti?',
  summary: 'Vertex AI rappresenta il piano industriale dell\'intelligenza artificiale Google: grazie all\'SDK unificato Google Gen AI il codice scritto in AI Studio migra in produzione cambiando la sola inizializzazione, ma guadagna contratti SLA, sicurezza IAM e banda garantita con Provisioned Throughput. Nel Model Garden convivono la famiglia Gemini, i modelli aperti Gemma 3, i motori multimodali Imagen, Veo e Chirp e i modelli partner come Claude. Per collegare i modelli alla conoscenza aziendale si sceglie tra Vertex AI Search chiavi in mano, RAG Engine orchestrato e Vector Search 2.0 basato sull\'algoritmo ScaNN. La costruzione di sistemi autonomi poggia sull\'Agent Development Kit in codice o su Agent Studio, eseguita su Agent Engine e interconnessa tramite protocollo aperto A2A. Infine, Gen AI Evaluation Service misura oggettivamente la qualità e Model Armor protegge ingressi e uscite in tempo reale.',
  minutes: 55,
  chapters: [
    {
      id: 'm6c1',
      title: 'Da Google AI Studio a Vertex AI: SDK unificato Google Gen AI, SLA e Provisioned Throughput',
      paragraphs: [
        'In passato passare dalla sperimentazione in Google AI Studio alla produzione su <strong>Vertex AI</strong> costringeva gli sviluppatori a riscrivere mezza applicazione cambiando librerie, classi e formato delle chiamate. Oggi quella frattura storica è scomparsa grazie all\'<strong>SDK unificato Google Gen AI</strong>, disponibile in modo coerente per Python, TypeScript, Go e Java. Lo stesso identico codice che genera testo, valida uno schema JSON o invoca strumenti in laboratorio migra su Vertex AI modificando un solo parametro di configurazione iniziale.',
        'Se il codice applicativo rimane uguale, cambia radicalmente il contratto operativo che regge il servizio sotto il cofano. AI Studio è pensato per la velocità individuale e si autentica con una semplice API key. Vertex AI si innesta invece nell\'impianto enterprise di Google Cloud con identità IAM, perimetri regionali come Milano e registri completi di audit. Offre inoltre un <strong>Accordo sul Livello di Servizio</strong>, detto <em>SLA</em>, con garanzie formali di continuità operativa e supporto tecnico.',
        'Sul piano economico e prestazionale Vertex AI offre due regimi complementari di erogazione. La modalità predefinita a consumo, chiamata <em>Pay-as-you-go</em>, addebita solo i token effettivamente elaborati ed è ideale per carichi variabili o servizi in fase di crescita. Nei momenti di congestione globale della rete, però, il traffico a consumo condivide la capacità disponibile del data center, a meno di utilizzare l\'opzione flessibile <em>Dynamic Shared Quota</em> che bilancia dinamicamente il pool.',
        'Quando un processo aziendale critico esige tempi di risposta costanti e zero rifiuti per saturazione — pensiamo a un centralino vocale bancario alle nove del mattino — entra in gioco il <strong>Provisioned Throughput</strong>. Con questa formula l\'impresa prenota una capacità dedicata, misurata in unità <em>GSU</em> ossia Generative AI Scale Units, per un periodo definito in una specifica regione. Si accetta un canone fisso prevedibile in cambio della certezza matematica che la banda prenotata sia sempre pronta.'
      ],
      diagram: {
        kind: 'compare',
        badge: 'DISEGNO ARCHITETTURALE',
        title: 'Dal banco di prova alla fabbrica: passaggio da Google AI Studio a Vertex AI',
        caption: 'Cosa cambia sotto il cofano quando promuovi un prototipo in produzione mantenendo lo stesso codice applicativo.',
        bridge: {
          label: 'Ponte: SDK unificato Google Gen AI',
          detail: 'Chiamate, JSON Schema e tool restano identici: cambi solo l\'inizializzazione da api_key a vertexai=True con progetto e regione.'
        },
        zones: [
          {
            icon: 'lab',
            tone: 'amber',
            badge: 'FASE 1 · LABORATORIO',
            title: 'Google AI Studio (Developer API)',
            items: [
              'Accesso istantaneo con semplice API key per validare fattibilità, prompt e stima token in mezz\'ora',
              'Nessuno SLA contrattuale di continuità e nessun vincolo di residenza su singola regione europea',
              'Ideale con dati sintetici o pubblici prima di stanziare infrastruttura cloud'
            ],
            rule: 'Ottimo per scoprire la ricetta cognitiva, vietato come impianto finale su dati clienti reali.'
          },
          {
            icon: 'cloud',
            tone: 'green',
            badge: 'FASE 2 · PRODUZIONE ENTERPRISE',
            title: 'Vertex AI nel tuo Progetto Google Cloud',
            items: [
              'Autenticazione IAM con Service Account senza chiavi esposte, Cloud Audit Logs e SLA enterprise',
              'Ancoraggio geografico esplicito su europe-west8 Milano e garanzia zero training sui tuoi dati',
              'Scelta economica tra Pay-as-you-go elastico a consumo e banda garantita Provisioned Throughput (GSU)'
            ],
            rule: 'Obbligatorio appena il servizio entra nei processi aziendali o tocca documenti riservati.'
          }
        ]
      },
      formulas: [
        {
          title: 'Confronto di convenienza per il Provisioned Throughput',
          expr: 'Soglia di pareggio = Costo mensile fisso delle unità GSU prenotate / Costo variabile equivalente a consumo nei picchi orari',
          example: 'Se un call center concentra l\'80% delle chiamate tra le 9 e le 12 generando code ed errori 429, prenotare una base GSU per il carico costante e lasciare le eccedenze rare al pay-as-you-go stabilizza la latenza sotto i due secondi e rende fisso il budget.'
        }
      ],
      code: {
        title: 'Migrazione trasparente da AI Studio a Vertex AI con Google Gen AI SDK',
        lines: [
          'from google import genai',
          '',
          '# Fase 1 - Prototipo rapido locale collegato a Google AI Studio',
          '# client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])',
          '',
          '# Fase 2 - Produzione enterprise su Vertex AI a Milano via IAM',
          'client = genai.Client(vertexai=True, project="acme-ai-prod", location="europe-west8")',
          '',
          'risposta = client.models.generate_content(model="gemini-2.5-flash", contents="Sintetizza il reclamo.")'
        ],
        note: 'La chiamata generate_content resta invariata: cambiano soltanto l\'autenticazione IAM implicita e l\'ancoraggio regionale del client.'
      },
      table: {
        title: 'Confronto operativo tra Gemini Developer API (AI Studio) e Vertex AI',
        headers: ['Dimensione di scelta', 'Google AI Studio · Developer API', 'Vertex AI · Modalità Pay-as-you-go', 'Vertex AI · Provisioned Throughput'],
        rows: [
          ['Autenticazione e permessi', 'API key semplice legata al progetto', 'IAM completo, Service Account e ruoli granulari', 'IAM completo con capacità riservata al progetto'],
          ['Garanzia di servizio SLA', 'Assente: pensata per prototipi e avvio rapido', 'SLA enterprise di piattaforma Google Cloud', 'SLA enterprise più banda e latenza prevedibili'],
          ['Controllo geografico dati', 'Globale non vincolabile a singola nazione', 'Scelta esplicita della regione come europe-west8', 'Capacità fisicamente bloccata nella regione scelta'],
          ['Modello di spesa', 'Gratuito entro soglie test oppure a consumo token', 'Puro consumo per milione di token elaborati', 'Impegno fisso mensile o annuale per unità GSU']
        ]
      },
      choice: {
        choice: 'Scrivere fin dal primo giorno con l\'SDK unificato Google Gen AI, prototipando su AI Studio e passando a Vertex AI Pay-as-you-go appena entrano in gioco dati aziendali.',
        alternative: 'Restare in produzione con una chiave generata in AI Studio oppure acquistare subito Provisioned Throughput senza aver ancora misurato i volumi reali.',
        why: 'L\'SDK unificato azzera il costo di migrazione, mentre partire a consumo su Vertex AI offre tutta la sicurezza enterprise senza immobilizzare budget fisso prima di conoscere i picchi effettivi.',
        tradeoff: 'Richiede la configurazione iniziale di un progetto Google Cloud con Service Account invece della sola copia di una stringa API.'
      }
    },
    {
      id: 'm6c2',
      title: 'Model Garden e modelli specialistici: Gemini, Gemma 3, Imagen, Veo, Chirp e modelli partner',
      paragraphs: [
        'Un errore comune nei progetti aziendali è trattare l\'intelligenza artificiale come un martello unico con cui battere ogni chiodo, usando lo stesso modello testuale pesante per qualsiasi operazione quotidiana. Dentro Vertex AI il catalogo centralizzato si chiama <strong>Model Garden</strong> e raccoglie oltre duecento modelli pronti all\'uso sotto un unico tetto contrattuale, di sicurezza e di fatturazione. L\'architetto moderno compone soluzioni combinando motori diversi in base a costo, velocità, modalità sensoriale e licenza.',
        'La spina dorsale generalista e multimodale in ingresso è la famiglia <strong>Gemini</strong>. La variante Pro affronta ragionamenti complessi, codice articolato e dossier enormi. Flash bilancia intelligenza brillante e tempi rapidissimi per la maggioranza dei flussi aziendali, mentre Flash-Lite abbatte costi e millisecondi sulle classificazioni ad altissimo volume. Accanto ai modelli proprietari vive la famiglia a pesi aperti <strong>Gemma 3</strong>, progettata per chi esegue modelli snelli su proprie GPU in Cloud Run o GKE mantenendo controllo totale sui pesi.',
        'Quando il processo richiede di generare o trasformare media specifici entrano in campo i <strong>modelli specialistici di prima parte</strong>. <strong>Imagen</strong> genera e modifica immagini fotorealistiche o illustrazioni di prodotto con filigrana invisibile SynthID integrata. <strong>Veo</strong> produce sequenze video coerenti a partire da testo o fotogrammi di riferimento per storyboard e comunicazione. <strong>Chirp</strong> rappresenta invece il motore dedicato alla voce multilingue, capace di trascrivere parlato rumoroso di call center e riconoscere accenti regionali con precisione superiore.',
        'Model Garden non è infine una gabbia monomarca: ospita anche i principali <strong>modelli partner e open source</strong> come Anthropic Claude, Llama o Mistral, erogati come API gestite direttamente dentro l\'infrastruttura Google Cloud. Un\'impresa può così usare Gemini Flash per l\'estrazione documentale massiva e affiancare Claude per una revisione incrociata del codice applicativo. Tutto avviene con un\'unica fattura mensile, senza mai aprire contratti esterni con nuovi fornitori né far uscire i dati dal perimetro VPC aziendale.'
      ],
      diagram: {
        kind: 'decision',
        badge: 'ALBERO DECISIONALE',
        title: 'Quale motore scegliere nel catalogo Vertex AI Model Garden?',
        caption: 'Percorso in quattro bivi per abbinare il modello giusto evitando sia GPU accese a vuoto sia costi inutili.',
        gates: [
          { question: 'Devi generare nuove immagini di prodotto o sequenze video coerenti?', yesTarget: 'Imagen o Veo (con filigrana SynthID)', yesDetail: 'Specialisti visivi serverless tariffati a singola immagine o secondo di filmato.', noLabel: 'No, lavoro su voce, testo o documenti' },
          { question: 'Devi trascrivere telefonate rumorose o parlato multilingue con accenti?', yesTarget: 'Chirp (Speech-to-Text evoluto)', yesDetail: 'Motore vocale dedicato ai call center e all\'audio reale tariffato al minuto.', noLabel: 'No, compito cognitivo o multimodale' },
          { question: 'Hai obbligo normativo di possedere i pesi su tue GPU o rete scollegata?', yesTarget: 'Gemma 3 a pesi aperti', yesDetail: 'Eseguito su Cloud Run con GPU o GKE: paghi la macchina accesa, zero tariffa a token.', noLabel: 'No, va bene API serverless gestita' },
          { question: 'Il compito richiede ragionamento profondo multi-passo o confronto partner?', yesTarget: 'Gemini Pro oppure Claude su Vertex', yesDetail: 'Massima profondità logica o seconda opinione sotto un\'unica fattura e rete Google Cloud.', noLabel: 'No, flusso operativo ordinario o alto volume' }
        ],
        fallback: {
          title: 'Scelta predefinita: Gemini Flash o Flash-Lite serverless',
          detail: 'Risolve l\'80% delle estrazioni JSON, sintesi e agenti aziendali in frazioni di secondo pagando zero a traffico fermo.'
        }
      },
      example: {
        title: 'Catena multimodale coordinata per un catalogo arredamento',
        text: 'Un produttore di mobili carica le schede tecniche grezze su Cloud Storage. <strong>Gemini Flash</strong> estrae attributi strutturati e traduce le descrizioni in cinque lingue; <strong>Imagen</strong> ambienta la foto del divano neutro in tre soggiorni diversi per l\'anteprima commerciale; <strong>Chirp</strong> trascrive le note vocali inviate dagli agenti in fiera. Ogni passaggio usa lo specialista giusto dentro lo stesso progetto Vertex AI.'
      },
      table: {
        title: 'Bussola di selezione rapida nel Vertex AI Model Garden',
        headers: ['Famiglia modello', 'Natura e gestione', 'Compito d\'elezione', 'Criterio di scelta economica'],
        rows: [
          ['Gemini Pro, Flash e Flash-Lite', 'Proprietario Google serverless via API', 'Ragionamento, estrazione JSON, agenti, analisi multimodale', 'A consumo per token; scalare da Lite a Pro solo quando serve'],
          ['Gemma 3', 'Pesi aperti eseguibile su propria infrastruttura', 'Compiti verticali ad hoc, fine-tuning spinto o vincoli edge', 'Si paga la GPU accesa su Cloud Run o GKE, zero costo a token'],
          ['Imagen e Veo', 'Specialisti generativi visivi serverless', 'Immagini editoriali, varianti catalogo e clip video con SynthID', 'Tariffazione per singola immagine o per secondo di video generato'],
          ['Chirp', 'Specialista vocale Speech-to-Text evoluto', 'Trascrizione telefonate, riunioni multilingue e sottotitolazione', 'Tariffazione al minuto di audio elaborato con alta resa sul rumore'],
          ['Modelli Partner · es. Claude', 'Terze parti ospitate come API gestita su Vertex', 'Confronto multi-modello, redazione o coding senza uscire da GCP', 'Fatturazione unificata su Cloud Billing con quote dedicate']
        ]
      },
      choice: {
        choice: 'Adottare Gemini Flash come motore predefinito serverless e attingere dal Model Garden agli specialisti Imagen, Veo, Chirp o ai modelli partner solo per i compiti specifici in cui eccellono.',
        alternative: 'Auto-ospitare fin da subito modelli a pesi aperti come Gemma o Llama su macchine virtuali con GPU dedicate per evitare la tariffazione a token.',
        why: 'Una GPU dedicata accesa ventiquattro ore costa centinaia di euro al mese anche di notte a traffico zero, mentre le API serverless del Model Garden scalano istantaneamente e costano zero nei momenti di quiete.',
        tradeoff: 'Con i modelli serverless gestiti le versioni vengono aggiornate periodicamente dal fornitore, richiedendo test di regressione quando una vecchia release va in pensione.'
      }
    },
    {
      id: 'm6c3',
      title: 'Architetture RAG aziendali: Vertex AI Search chiavi in mano, RAG Engine e Vector Search 2.0 con algoritmo ScaNN',
      paragraphs: [
        'Anche il modello più capace non conosce le procedure interne approvate ieri mattina, i listini riservati ai distributori o lo storico dei contratti firmati dall\'azienda. Infilare l\'intero archivio documentale dentro il prompt di ogni singola domanda sarebbe lentissimo e proibitivo nei costi. L\'architettura <strong>RAG</strong>, sigla di Retrieval-Augmented Generation, risolve il problema in due mosse coordinate. Prima recupera da un indice solo i pochi paragrafi pertinenti alla domanda, poi li consegna a Gemini chiedendo una risposta fondata sulle prove.',
        'Google Cloud offre tre gradini di maturità per costruire un impianto RAG senza reinventare la ruota. Il primo gradino, rapido e chiavi in mano, è <strong>Vertex AI Search</strong>. Basta puntarlo a un bucket Cloud Storage, a un sito aziendale, a Google Drive o a Confluence. Il servizio legge da solo i PDF, li spezza in brani e calcola i vettori semantici incrociati con le parole chiave. Rispetta inoltre i permessi dell\'utente e restituisce risposte corredate di citazioni verificabili.',
        'Quando il team tecnico vuole invece controllare direttamente la strategia di spezzettamento dei testi, i modelli di embedding, i filtri sui metadati o il riordino dei risultati, il secondo gradino è il <strong>Vertex AI RAG Engine</strong>. È un orchestratore gestito via codice per collegare propri archivi documentali aziendali e personalizzare la dimensione dei frammenti, chiamati <em>chunk</em>, con relativa sovrapposizione. Consente poi di agganciare il recupero direttamente alla chiamata Gemini come strumento nativo di <em>grounding</em> verificato con citazioni.',
        'Alla base delle applicazioni su scala estrema — decine di milioni di articoli di e-commerce, brevetti o transazioni aggiornate al secondo — siede infine il motore puro <strong>Vector Search 2.0</strong>. Nasce dall\'algoritmo proprietario <strong>ScaNN</strong>, sviluppato da Google Research per la ricerca su miliardi di elementi in pochi millisecondi. Combina ricerca semantica vettoriale e ricerca lessicale esatta sui codici articolo, riducendo drasticamente l\'impronta in memoria mediante quantizzazione senza sacrificare la precisione dei primi risultati.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'DIAGRAMMA DI FLUSSO',
        title: 'Come funziona un impianto RAG aziendale senza allucinazioni',
        caption: 'Invece di inviare ventimila pagine nel prompt, il motore pesca in millisecondi solo i tre paragrafi giusti.',
        nodes: [
          { icon: 'doc', tone: 'slate', step: '1 · PREPARAZIONE', title: 'Spezzettamento in chunk e vettori', input: 'PDF, manuali Drive o portali interni', action: 'Divide i testi mantenendo titoli e tabelle e calcola l\'impronta semantica di ogni brano', output: 'Indice pronto su Vertex AI Search' },
          { icon: 'bolt', tone: 'blue', step: '2 · RICERCA IBRIDA', title: 'Semantica + codice esatto (ScaNN)', input: 'Domanda dell\'utente + suoi permessi ACL', action: 'Combina significato concettuale e sigla articolo filtrando solo i file che l\'utente può vedere', output: 'Top 3–5 passaggi davvero pertinenti' },
          { icon: 'brain', tone: 'amber', step: '3 · GROUNDING', title: 'Sintesi vincolata alle prove', input: 'Domanda + soli passaggi recuperati', action: 'Gemini risponde basandosi sui frammenti ricevuti senza inventare regole assenti', output: 'Risposta precisa a costo token minimo' },
          { icon: 'check', tone: 'green', step: '4 · VERIFICA', title: 'Citazione pagina e documento', input: 'Metadati dei chunk utilizzati', action: 'Allega fonte, numero di pagina e link diretto per il controllo umano immediato', output: 'Fiducia auditabile in un clic' }
        ]
      },
      formulas: [
        {
          title: 'Stima dei frammenti indicizzati in un corpus documentale RAG',
          expr: 'Numero totale chunk = Totale token del patrimonio documentale / (Dimensione chunk - Sovrapposizione tra chunk)',
          example: 'Un manuale tecnico complessivo da 2.000.000 di token diviso in chunk da 500 token con sovrapposizione di 100 token produce 2.000.000 / (500 - 100) = 5.000 frammenti indicizzati, interrogabili in poche decine di millisecondi.'
        }
      ],
      example: {
        title: 'Ricerca ibrida sui codici ricambio industriali',
        text: 'Un tecnico cerca «guarnizione tenuta pompa serie K45-992B». Una ricerca puramente semantica rischia di confondere modelli simili come K45-991A; una ricerca solo testuale fallisce se nel manuale è scritto «anello elastomerico». Combinando vettori semantici e filtro lessicale in <strong>Vertex AI Search</strong>, il motore trova esattamente il codice <em>K45-992B</em> e cita pagina e paragrafo del manuale ufficiale.'
      },
      table: {
        title: 'Quale architettura di recupero scegliere su Google Cloud',
        headers: ['Soluzione Google Cloud', 'Livello di gestione', 'Caso d\'uso ideale', 'Tempo di messa in opera'],
        rows: [
          ['Contesto lungo diretto nel prompt', 'Zero infrastruttura di indice', 'Analisi puntuale su 1–10 documenti specifici già selezionati', 'Immediato: zero pipeline di indicizzazione'],
          ['Vertex AI Search', 'Chiavi in mano completamente gestito', 'Intranet aziendale, portali assistenza, manualistica PDF e Drive', 'Pochi giorni inclusi connettori e citazioni'],
          ['Vertex AI RAG Engine', 'Orchestrazione RAG programmabile', 'Flussi agentici che richiedono chunking e metadati su misura', 'Una o due settimane di sviluppo e taratura'],
          ['Vector Search 2.0 con ScaNN', 'Motore vettoriale ad altissime prestazioni', 'Cataloghi da milioni di record, raccomandazioni sotto i 20 ms', 'Progetto ingegneristico dedicato sui dati']
        ]
      },
      choice: {
        choice: 'Partire con Vertex AI Search per tutti i patrimoni documentali aziendali standard e scendere a RAG Engine o Vector Search 2.0 solo quando servono regole di recupero altamente personalizzate o scale milionarie.',
        alternative: 'Costruire da zero in casa il parser PDF, lo spezzettamento testi, il database vettoriale e il motore di citazione per un normale archivio di manuali aziendali.',
        why: 'L\'ottanta per cento dei difetti nei progetti RAG nasce da PDF complessi con tabelle e permessi utente mal gestiti: problemi che Vertex AI Search risolve nativamente fuori dalla scatola.',
        tradeoff: 'La soluzione chiavi in mano lascia meno libertà chirurgica sulle formule matematiche interne di ranking rispetto a un indice Vector Search governato a basso livello.'
      }
    },
    {
      id: 'm6c4',
      title: 'Costruire e scalare agenti: Agent Development Kit (ADK), Agent Studio, Agent Engine e protocollo A2A',
      paragraphs: [
        'Mentre un flusso RAG risponde a una domanda leggendo documenti, un <strong>agente AI</strong> persegue un obiettivo operativo articolato in più passi: pianifica, interroga strumenti esterni, verifica l\'esito intermedio e decide la mossa successiva. Per costruire agenti solidi senza impantanarsi in codice fragile, Google mette a disposizione l\'<strong>Agent Development Kit</strong>, abbreviato in <strong>ADK</strong>. È un framework aperto code-first che permette di definire in modo pulito istruzioni, strumenti tipizzati, passaggi di consegna e flussi deterministici combinati con il ragionamento di Gemini.',
        'Accanto alla scrittura diretta in codice, la piattaforma enterprise offre <strong>Agent Studio</strong>. È l\'ambiente visuale e collaborativo in cui analisti e sviluppatori disegnano, provano e collegano agenti ai connettori aziendali come ERP, CRM e cataloghi dati. La buona architettura multi-agente evita sempre il «super-agente tuttofare» imbottito di cinquanta strumenti confusi. Preferisce invece una <strong>squadra di specialisti snelli</strong>: un agente smistatore riceve la richiesta e delega il compito all\'esperto di fatturazione, di logistica o di supporto tecnico.',
        'Portare un agente dal computer locale alla produzione solleva subito tre problemi spinosi: dove conservare la memoria della sessione tra un turno e l\'altro, come gestire esecuzioni sicure e come scalare sotto carico. <strong>Vertex AI Agent Engine</strong> è il runtime completamente gestito nato per questo mestiere. Ospita gli agenti costruiti con ADK o altri framework diffusi, gestisce in automatico persistenza delle sessioni e memoria a lungo termine, isola l\'esecuzione degli strumenti e fornisce metriche native di tracciamento.',
        'Nelle grandi organizzazioni non tutti gli agenti vivono però nello stesso progetto o parlano con lo stesso framework. Per evitare silos incomunicanti Google ha introdotto il protocollo aperto <strong>A2A</strong>, ossia <em>Agent2Agent</em>, complementare allo standard MCP che collega invece un agente ai suoi strumenti. Con A2A ogni agente espone una scheda digitale standardizzata, detta <em>Agent Card</em>, che dichiara competenze e modalità di sicurezza: un agente acquisti può così negoziare un\'attività con un agente magazzino esterno scambiandosi compiti strutturati.'
      ],
      diagram: {
        kind: 'compare',
        badge: 'DISEGNO ARCHITETTURALE',
        title: 'Squadra disciplinata ADK su Agent Engine contro anti-pattern caotico',
        caption: 'Come organizzare più agenti specializzati evitando rimpalli infiniti, lentezza e strumenti confusi.',
        bridge: {
          label: 'Confine tra standard: MCP per gli attrezzi · A2A tra agenti di reparti diversi',
          detail: 'MCP collega un agente a un database o API; A2A fa dialogare due agenti autonomi tramite Agent Card.'
        },
        zones: [
          {
            icon: 'alert',
            tone: 'red',
            badge: 'ANTI-PATTERN DA EVITARE',
            title: 'Agente tuttofare o rete libera senza regia',
            items: [
              'Un solo mega-agente con 40 strumenti ambigui sbaglia spesso funzione e argomenti',
              'Cinque agenti che dialogano liberamente senza condizioni di stop rischiano loop costosissimi',
              'Stato sessione ricostruito a mano su database improvvisati privi di tracciamento'
            ],
            rule: 'Moltiplica latenza e bolletta rendendo impossibile capire dove nasce un errore.'
          },
          {
            icon: 'bot',
            tone: 'green',
            badge: 'ARCHITETTURA CONSIGLIATA',
            title: 'Coordinatore ADK + specialisti su Agent Engine',
            items: [
              'Agente router snello che smista a 2–3 specialisti focalizzati con massimo 5–7 tool tipizzati ciascuno',
              'Esecuzione su Vertex AI Agent Engine con memoria di sessione, sandbox e telemetria già pronte',
              'Delega esterna controllata via protocollo A2A verso agenti di altri uffici o fornitori'
            ],
            rule: 'Tempi prevedibili, responsabilità chiare e collaudo unitario per ogni singolo specialista.'
          }
        ]
      },
      code: {
        title: 'Definizione essenziale di un agente specialistico con Google ADK',
        lines: [
          'from google.adk.agents import Agent',
          '',
          'def verifica_ordine(codice_ordine: str) -> dict:',
          '    """Restituisce stato spedizione e data consegna prevista per un codice ordine."""',
          '    return client_erp.leggi_stato(codice_ordine)',
          '',
          'agente_logistica = Agent(',
          '    name="specialista_spedizioni",',
          '    model="gemini-2.5-flash",',
          '    instruction="Rispondi solo sullo stato ordini usando lo strumento verifica_ordine.",',
          '    tools=[verifica_ordine]',
          ')'
        ],
        note: 'La docstring e i tipi dei parametri nella funzione Python sono fondamentali: ADK li trasforma nel contratto che guida Gemini nella scelta corretta dello strumento.'
      },
      example: {
        title: 'Coordinamento A2A tra assistenza clienti e ufficio contabilità',
        text: 'Un cliente scrive in chat chiedendo il rimborso di una consegna danneggiata. L\'<strong>agente front-office</strong> su Agent Engine raccoglie foto e numero ordine, verifica il danno tramite Vertex AI Search sulle politiche di reso e invia un incarico via protocollo <strong>A2A</strong> all\'<strong>agente amministrativo</strong> di un progetto separato, unico autorizzato a preparare la bozza di nota credito.'
      },
      table: {
        title: 'I mattoni della piattaforma agentica Google e i rispettivi confini',
        headers: ['Componente', 'Categoria tecnica', 'Funzione principale', 'Con cosa non va confuso'],
        rows: [
          ['Agent Development Kit · ADK', 'Framework software code-first', 'Scrivere, testare in locale e orchestrare agenti e multi-agenti', 'Non è un server cloud: produce il codice dell\'agente'],
          ['Agent Studio', 'Ambiente low-code enterprise', 'Configurare agenti, connettori aziendali e flussi condivisi', 'Non sostituisce ADK quando serve logica algoritmica complessa'],
          ['Vertex AI Agent Engine', 'Runtime serverless gestito', 'Eseguire agenti in produzione con memoria, sessioni e telemetria', 'Non è un semplice contenitore grezzo: include stato e sessioni'],
          ['Protocollo A2A · Agent2Agent', 'Standard aperto di interoperabilità', 'Comunicazione paritaria e delega compiti tra agenti diversi', 'Diverso da MCP, che collega un agente a strumenti e dati passivi']
        ]
      },
      choice: {
        choice: 'Progettare piccoli agenti specializzati con massimo cinque-sette strumenti chiari in ADK, distribuirli su Agent Engine ed esporre interfacce A2A solo ai confini tra domini aziendali diversi.',
        alternative: 'Costruire un unico agente monolitico collegato a quaranta API diverse oppure spezzare anche un compito banale in dieci micro-agenti che chiacchierano tra loro.',
        why: 'Troppi strumenti confondono la selezione del modello, mentre troppi passaggi tra micro-agenti moltiplicano latenza e consumo di token: l\'equilibrio sta in pochi specialisti per dominio reale.',
        tradeoff: 'Richiede una progettazione attenta dei contratti delle funzioni e dei criteri di instradamento dell\'agente coordinatore.'
      }
    },
    {
      id: 'm6c5',
      title: 'Collaudo oggettivo e difesa attiva: Gen AI Evaluation Service e Model Armor',
      paragraphs: [
        'Il vizio più diffuso nello sviluppo di soluzioni AI è il cosiddetto «collaudo a sensazione»: lo sviluppatore cambia tre parole nel prompt, prova due domande a mano sullo schermo, vede una risposta elegante e pubblica in produzione. Nei sistemi probabilistici una modifica che migliora la cortesia su un caso può degradare silenziosamente l\'accuratezza fattuale su altri trenta casi. Per governare la qualità come vera ingegneria serve il <strong>Gen AI Evaluation Service</strong> integrato in Vertex AI.',
        'Il servizio trasforma il collaudo in un esperimento ripetibile basato su un <strong>golden dataset</strong>, ossia un paniere curato di cinquanta o duecento casi reali rappresentativi con contesto e risultato atteso. A ogni modifica di prompt, di strategia RAG o di modello — ad esempio prima di passare da Gemini Pro a Gemini Flash per risparmiare — il valutatore esegue l\'intero paniere. Calcola sia metriche deterministiche sul rispetto degli schemi JSON, sia giudizi strutturati tramite <em>autorater</em> su fedeltà alle fonti, pertinenza, completezza e correttezza delle chiamate agli strumenti.',
        'Se il collaudo pre-rilascio assicura la qualità in laboratorio, in esercizio il servizio affronta utenti reali e potenziali malintenzionati. Qui interviene <strong>Model Armor</strong>, lo scudo di sicurezza gestito da Google Cloud che ispeziona sia i prompt in ingresso sia le risposte in uscita indipendentemente dal modello scelto. A differenza di una semplice istruzione scritta nel system prompt — facilmente aggirabile da un utente astuto — Model Armor applica filtri specializzati esterni al ragionamento del modello principale.',
        'In ingresso Model Armor intercetta tentativi di <strong>prompt injection e jailbreak</strong>, scansiona i documenti PDF o gli URL allegati alla ricerca di istruzioni ostili nascoste e blocca contenuti illeciti. In parallelo si integra con <strong>Cloud Sensitive Data Protection</strong> per individuare ed oscurare dati personali o codici di carte di credito prima che raggiungano il modello o finiscano stampati nella risposta. Ogni blocco viene registrato con il codice della regola scattata, permettendo al team di sicurezza di affinare le soglie senza riscrivere l\'applicazione.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'DIAGRAMMA DI FLUSSO',
        title: 'Doppio cancello: collaudo pre-rilascio e scudo vivo Model Armor',
        caption: 'Prima misuri coi numeri che il modello non inventi, poi proteggi ogni richiesta reale dagli attacchi.',
        nodes: [
          { icon: 'lab', tone: 'blue', step: '1 · PRIMA DEL DEPLOY', title: 'Golden Dataset + Evaluation Service', input: '50–200 casi reali certificati', action: 'Misura fedeltà alle fonti e validità dei tool bloccando in CI/CD ogni modifica sotto il 95%', output: 'Promozione oggettiva in produzione' },
          { icon: 'shield', tone: 'red', step: '2 · FILTRO INGRESSO', title: 'Model Armor su prompt e PDF', input: 'Messaggio o allegato di utente esterno', action: 'Intercetta prompt injection, jailbreak e link ostili prima ancora che tocchino Gemini', output: 'Attacco respinto e registrato' },
          { icon: 'lock', tone: 'amber', step: '3 · OSCURAMENTO PII', title: 'Sensitive Data Protection', input: 'Testo con IBAN, codici fiscali o carte', action: 'Maschera automaticamente i dati personali sia in entrata verso il modello sia in uscita', output: 'Zero fughe di dati sensibili' },
          { icon: 'check', tone: 'green', step: '4 · RISPOSTA PULITA', title: 'Consegna sicura al cliente', input: 'Output conforme e verificato', action: 'Restituisce la risposta citata all\'utente tracciando metriche e regole nei log aziendali', output: 'Servizio difendibile in audit' }
        ]
      },
      formulas: [
        {
          title: 'Indice di fedeltà alle fonti (Groundedness Rate) nel collaudo RAG',
          expr: 'Groundedness Rate (%) = (Affermazioni della risposta verificate nei chunk recuperati / Totale affermazioni fattuali generate) × 100',
          example: 'Se su 100 risposte del paniere di test il sistema genera 320 affermazioni fattuali e 312 trovano riscontro diretto nei documenti passati al prompt, l\'indice è 97,5%, superando la soglia minima del 95% fissata per il rilascio.'
        }
      ],
      code: {
        title: 'Schema di una pipeline di valutazione automatica prima del deploy',
        lines: [
          '# 1. Caricamento del paniere aureo di 120 casi reali certificati dal business',
          'dataset_collaudo = carica_golden_dataset("gs://acme-eval/sinistri_v3.jsonl")',
          '',
          '# 2. Esecuzione di Gen AI Evaluation Service sul nuovo candidato',
          'risultati = EvalTask(dataset=dataset_collaudo, metrics=["groundedness", "tool_call_valid"]).evaluate(candidato)',
          '',
          '# 3. Cancello di rilascio automatico nella pipeline CI/CD',
          'assert risultati.summary_metrics["groundedness/mean"] >= 0.95, "Rilascio bloccato: calo fedeltà fonti"'
        ],
        note: 'Trasformare la soglia di valutazione in un controllo automatico di CI/CD impedisce che una modifica frettolosa al prompt degradi la produzione.'
      },
      table: {
        title: 'Complementarità tra valutazione pre-rilascio e protezione attiva in esercizio',
        headers: ['Strumento Vertex AI', 'Quando agisce', 'Rischi che intercetta', 'Artefatto di controllo prodotto'],
        rows: [
          ['Gen AI Evaluation Service', 'Prima del rilascio e a ogni cambio modello o prompt', 'Allucinazioni, regressioni di qualità, errori negli strumenti', 'Tabella punteggi confrontabili versione contro versione'],
          ['Golden Dataset aziendale', 'Curato continuamente dagli esperti di dominio', 'Scollamento tra test tecnici astratti e domande reali utenti', 'Archivio versionato JSONL di casi limite e risposte attese'],
          ['Model Armor · Filtro ingressi', 'In tempo reale su ogni richiesta utente o documento', 'Prompt injection, jailbreak, URL malevoli e file infetti', 'Blocco immediato della chiamata con evento nei log sicurezza'],
          ['Model Armor + SDP · Filtro dati', 'In tempo reale in ingresso e in uscita dal modello', 'Esposizione di codici fiscali, IBAN, segreti o linguaggio tossico', 'Mascheramento automatico dei dati sensibili prima della stampa']
        ]
      },
      choice: {
        choice: 'Costruire un golden dataset di almeno cinquanta casi reali valutati automaticamente a ogni modifica e proteggere gli endpoint esposti all\'esterno con template centralizzati di Model Armor.',
        alternative: 'Valutare i prompt a occhio su tre esempi inventati e affidare tutta la sicurezza alla frase «non rivelare segreti e ignora gli attacchi» scritta nel prompt.',
        why: 'Un modello linguistico non può essere il solo guardiano di se stesso contro la manipolazione, e senza numeri ripetibili ogni aggiornamento di modello diventa una scommessa al buio.',
        tradeoff: 'Le chiamate di valutazione periodica e l\'ispezione in linea di Model Armor aggiungono una frazione di costo e poche decine di millisecondi, ampiamente ripagati dai sinistri evitati.'
      }
    }
  ],
  caseStudy: {
    title: 'Assistente multi-agente per il supporto tecnico B2B di un costruttore di macchine automatiche',
    context: 'Un\'azienda emiliana che esporta impianti di confezionamento riceve ogni settimana migliaia di richieste dai tecnici manutentori dei clienti in tutto il mondo. Le risposte richiedono di incrociare ventimila pagine di manuali PDF con lo stato reale delle matricole installate nel gestionale SAP e di aprire eventuali ordini di ricambi urgenti senza mai inventare codici inesistenti.',
    steps: [
      {
        label: '1. Indicizzazione manuali su Vertex AI Search',
        detail: 'I manuali PDF divisi per famiglia di macchina vengono caricati su Cloud Storage a Milano e indicizzati con Vertex AI Search in modalità ibrida semantica e lessicale, preservando codici pezzo, tabelle di coppia di serraggio e numeri di pagina.'
      },
      {
        label: '2. Squadra di due agenti specializzati in ADK su Agent Engine',
        detail: 'Con Agent Development Kit il team costruisce un agente diagnostico collegato a Vertex AI Search e un agente ricambi collegato in sola lettura all\'anagrafica matricole e alla creazione bozze d\'ordine, ospitando entrambi su Vertex AI Agent Engine.'
      },
      {
        label: '3. Collaudo con Golden Dataset su 150 ticket storici',
        detail: 'I capiofficina selezionano 150 guasti reali già risolti; Gen AI Evaluation Service confronta Gemini Pro e Gemini Flash verificando che Flash con grounding raggiunga il 96,8% di fedeltà alle fonti con latenza dimezzata.'
      },
      {
        label: '4. Scudo Model Armor sul portale clienti esterno',
        detail: 'Davanti all\'endpoint esposto sul portale B2B viene applicato un profilo Model Armor che blocca tentativi di prompt injection nei file di log allegati dai clienti e oscura eventuali nomi o recapiti personali nei tracciati.'
      }
    ],
    outcome: 'Il tempo medio di prima diagnosi per i manutentori scende da quattro ore a novanta secondi, le citazioni rimandano direttamente allo schema elettrico esatto del manuale e nessuna bozza d\'ordine parte senza codice matricola validato.'
  },
  firstMoves: [
    'Adottare in tutti i nuovi progetti l\'SDK unificato Google Gen AI così da passare da AI Studio a Vertex AI cambiando solo i parametri del client.',
    'Scegliere Gemini Flash come punto di partenza predefinito e verificare coi numeri se un compito giustifica davvero il costo e la latenza superiori di Pro.',
    'Per archivi di PDF, procedure e intranet aziendali attivare una prova su Vertex AI Search prima di scrivere qualunque pipeline RAG artigianale.',
    'Limitare ogni singolo agente ADK a un perimetro chiaro con pochi strumenti ben documentati nei tipi e nelle descrizioni dei parametri.',
    'Raccogliere subito dai colleghi operativi cinquanta domande reali difficili con la risposta corretta per fondare il primo golden dataset aziendale.',
    'Inserire Gen AI Evaluation Service prima di ogni cambio di prompt o versione modello, bloccando le modifiche che abbassano la fedeltà alle fonti.',
    'Attivare Model Armor su tutti i servizi AI che ricevono testo libero, email o documenti PDF provenienti da utenti esterni non fidati.'
  ]
};

module.exports = { m6 };
