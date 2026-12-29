'use strict';

// Modulo 4 — Google Antigravity: sviluppo software multi-agente e personalizzazione
const m4 = {
  id: 'm4',
  number: 4,
  code: 'Modulo 4',
  title: 'Google Antigravity: sviluppo software multi-agente e personalizzazione',
  question: 'Come si passa dallo scrivere codice riga per riga al dirigere una squadra di agenti autonomi dotata di memoria procedurale, browser di verifica, sandbox di sicurezza e collaudo continuo?',
  summary: 'Google Antigravity trasforma lo sviluppo software in un processo di direzione ingegneristica distribuito su quattro superfici coordinate: Antigravity App multi-agente con Auxiliary Pane, Antigravity IDE basato su VS Code con estensioni ufficiali, terminale agy e Python SDK. Il motore Orchestrator separa l\'architettura dall\'esecuzione abbinando un modello pianificatore di punta — Gemini Neon, Carbon o Argon — all\'esecutore rapido Gemini Helium. Il lavoro complesso viene scomposto tra subagenti paralleli, task daemon in background, Browser Subagent per il collaudo visivo reale e Artifacts strutturati. Attraverso la cartella .agents il team codifica una sola volta Rules, Skills a caricamento progressivo, Plugins, Hooks deterministici e server Model Context Protocol, governando il cantiere con /grill-me, /plan, /goal, /learn e test automatici.',
  minutes: 55,
  chapters: [
    {
      id: 'm4c1',
      title: 'Le quattro superfici di Antigravity: App multi-agente, IDE VS Code, CLI agy e Python SDK',
      paragraphs: [
        '<strong>Google Antigravity</strong> non è un semplice componente aggiuntivo chiuso in un editor, ma una piattaforma di sviluppo AI-first articolata su quattro superfici complementari. La cabina di regia principale è la <strong>Antigravity App</strong>: un ambiente desktop e cloud progettato per lanciare e sorvegliare più flussi agentici in parallelo. Accanto alla barra dei progetti, alle attività pianificate e alla tela di chat con menzioni contestuali, l\'App espone l\'<strong>Auxiliary Pane</strong>. Da questo pannello laterale si ispezionano in diretta subagenti attivi, task in background, Artifacts prodotti, file modificati e terminali.',
        'Per chi lavora direttamente dentro il codice sorgente opera <strong>Antigravity IDE</strong>, ambiente standalone basato su VS Code affiancato dalle estensioni ufficiali per VS Code, JetBrains, Android Studio, Visual Studio, Zed, Xcode ed Eclipse. Nell\'editor convivono tre velocità di assistenza. Il tasto passivo <strong>Tab</strong> anticipa l\'intenzione successiva con <strong>Supercomplete</strong> per diff multi-riga, <strong>Tab-to-Jump</strong> per saltare subito al punto di modifica seguente e importazioni automatiche. La scorciatoia istruttiva <strong>Ctrl+I</strong> applica invece refactoring mirati sul blocco evidenziato, mentre l\'agente laterale orchestra interventi su più file.',
        'La terza superficie è la riga di comando leggera <strong>Antigravity CLI</strong>, avviabile digitando <strong>agy</strong> direttamente nel terminale locale o in sessioni remote SSH. Oltre a eseguire compiti completi sul repository senza interfaccia grafica, offre comandi immediati di controllo operativo. Con <strong>/usage</strong> ogni utente visualizza l\'avanzamento in tempo reale delle finestre di quota a cinque ore e settimanali o il consumo Pay-As-You-Go. Il comando <strong>/credits</strong> permette invece ai soli titolari di account personali di gestire i crediti Google One supplementari.',
        'Chiude il quartetto l\'<strong>Antigravity Python SDK</strong>, pensato per affittare sessioni d\'agente via codice, esporre strumenti Python su misura e innescare verifiche o migrazioni direttamente dalle pipeline aziendali. Nella scelta della superficie va ricordata una regola importante sui profili di accesso. Mentre la Antigravity App, la CLI agy e le estensioni IDE supportano sia account personali sia domini <strong>Google Workspace</strong>, Team ed Enterprise con SSO, l\'IDE standalone è riservato ai soli account Google personali.'
      ],
      diagram: {
        kind: 'compare',
        badge: 'DISEGNO ARCHITETTURALE',
        title: 'Le quattro superfici Antigravity e il confine tra Account Personale e Aziendale',
        caption: 'Quale strumento aprire e quali comandi di quota usare in base al tipo di account Google con cui accedi.',
        bridge: {
          label: 'Stesso motore multi-agente e stessa cartella .agents/',
          detail: 'App, IDE, CLI agy e Python SDK condividono modelli, regole di repository e memoria procedurale.'
        },
        zones: [
          {
            icon: 'user',
            tone: 'blue',
            badge: 'ACCOUNT PERSONALE (@gmail.com)',
            title: 'Piani Free, Plus, AI Pro e AI Ultra',
            items: [
              'Accesso completo a tutte e 4 le superfici incluso Antigravity IDE standalone basato su VS Code',
              'Assistenza rapida in codice con Tab, Supercomplete, Tab-to-Jump e modifiche mirate Ctrl+I',
              'Controllo finestre quota con /usage e acquisto crediti extra Google One con /credits'
            ],
            rule: 'Ideale per progetti individuali; non usare mai piani gratuiti consumer su dati aziendali riservati.'
          },
          {
            icon: 'office',
            tone: 'green',
            badge: 'DOMINIO AZIENDALE WORKSPACE / GCP',
            title: 'Team Standard/Premium, PAYG e Gemini Enterprise',
            items: [
              'Si lavora su Antigravity App con Auxiliary Pane, terminale CLI agy, Python SDK ed estensioni IDE ufficiali',
              'Antigravity IDE standalone non è abilitato sui profili Workspace: si usa l\'estensione dentro VS Code o JetBrains',
              'Monitoraggio quota individuale 5h/7g con /usage; budget e crediti governati dall\'admin in Gemini Admin Console'
            ],
            rule: 'Telemetria disattivata e protezione contrattuale dei dati aziendali fuori dall\'addestramento modelli.'
          }
        ]
      },
      code: {
        title: 'Comandi rapidi di orientamento sulle superfici Antigravity',
        lines: [
          'agy                         # Avvia l\'agente interattivo nel terminale sulla cartella corrente',
          '/usage                      # Mostra consumo live delle finestre 5h/7g o saldo crediti PAYG org',
          '/credits                    # Gestione crediti Google One (solo account personali, mai Workspace)',
          'Tab / Tab-to-Jump / Ctrl+I  # Predizione diff Supercomplete, salto cursore e modifica inline in IDE'
        ],
        note: 'Su account aziendali Google Workspace usa sempre Antigravity App, CLI agy o le estensioni ufficiali nel tuo editor.'
      },
      table: {
        title: 'Mappa d\'uso delle quattro superfici di Google Antigravity',
        headers: ['Superficie', 'Modalità di lavoro prevalente', 'Account supportati', 'Scenario in cui eccelle'],
        rows: [
          ['Antigravity App', 'Regia multi-agente con Auxiliary Pane e Scheduled Tasks', 'Personali, Workspace, Team, PAYG, Enterprise', 'Coordinare feature ampie, subagenti paralleli e revisioni Artifacts'],
          ['Antigravity IDE + Estensioni', 'Scrittura assistita Tab, Supercomplete e Ctrl+I in linea', 'IDE solo personali · Estensioni anche Workspace', 'Rifinitura chirurgica del codice, fix diagnostici e revisione diff visivi'],
          ['Antigravity CLI (agy)', 'Terminale puro, script locali e server remoti via SSH', 'Personali, Workspace, Team, PAYG, Enterprise', 'Interventi rapidi da shell, ambienti cloud remoti e verifica /usage'],
          ['Antigravity Python SDK', 'Orchestrazione programmatica da script e pipeline Python', 'Secondo credenziali dell\'ambiente ospite', 'Refactoring ricorrenti su decine di repository e tool custom in pipeline']
        ]
      },
      choice: {
        choice: 'Usare la Antigravity App per orchestrare funzionalità multi-file e subagenti, passando a Tab e Ctrl+I nell\'editor solo per le rifiniture puntuali.',
        alternative: 'Costringere una chat laterale a fare micro-ritocchi di una riga o provare a fare refactoring di venti file solo a colpi di autocompletamento.',
        why: 'Abbina la visione panoramica dell\'Auxiliary Pane sui cantieri grandi alla velocità muscolare della tastiera sulle modifiche istantanee.',
        tradeoff: 'Richiede al team di prendere confidenza con due posture diverse: direzione ad alto livello nell\'App e coppia ravvicinata nell\'editor.'
      }
    },
    {
      id: 'm4c2',
      title: 'Modelli dedicati e Orchestrator: abbinare un pianificatore di frontiera a un esecutore rapido',
      paragraphs: [
        'Un incarico di ingegneria software reale non presenta mai una difficoltà uniforme dall\'inizio alla fine del lavoro. Nei primi due minuti serve intuizione architetturale profonda per capire dove si annida una corsa critica o come evolvere uno schema dati senza rompere cinque moduli dipendenti. Nei venti minuti successivi serve invece velocità disciplinata per aggiornare file, allineare importazioni, lanciare test e correggere piccoli errori di compilazione.',
        'Usare un unico modello statico per entrambe le fasi costringe il progettista a un compromesso perdente. Se si tiene fisso un modello pesante di frontiera con ragionamento massimo su ogni singola modifica banale, i tempi di attesa lievitano e la finestra di quota a cinque ore si esaurisce presto. Se al contrario si affida tutto il cantiere a un modello leggero, l\'esecuzione corre veloce ma rischia di imboccare all\'inizio una strada strutturale sbagliata.',
        'La modalità <strong>Orchestrator</strong> di Google Antigravity supera il dilemma separando in modo netto i ruoli tra <em>planner</em> ed <em>executor</em>. Nel ruolo di mente pianificatrice lavora un grande modello di ragionamento come <strong>Gemini Neon</strong> o <strong>Gemini Carbon</strong> sui piani Pro, Ultra, Team e Pay-As-You-Go, oppure <strong>Gemini Argon</strong> sulle installazioni aziendali <strong>Gemini Enterprise</strong>. Il pianificatore studia il contesto del repository, scompone il problema in tappe verificabili e fissa le decisioni architetturali.',
        'L\'attuazione operativa dei singoli passi passa invece a <strong>Gemini Helium</strong>, il modello rapido ad alta efficienza costruito per flussi di codifica ad alta frequenza e lavoro parallelo sui file. Qualora Helium non risultasse temporaneamente raggiungibile, Orchestrator ripiega in automatico su <strong>Gemini Hydrogen</strong> garantendo continuità operativa su tutti i piani. In ogni momento resta inoltre regolabile la profondità sui livelli di thinking <strong>Low</strong>, <strong>Medium</strong>, <strong>High</strong> ed <strong>Extra</strong> per i passaggi più delicati.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'DIAGRAMMA DI FLUSSO',
        title: 'La staffetta di Orchestrator: mente di frontiera e braccio veloce',
        caption: 'Come Antigravity ottiene qualità architetturale massima risparmiando oltre metà della quota a cinque ore.',
        nodes: [
          { icon: 'brain', tone: 'blue', step: '1 · PIANIFICAZIONE', title: 'Planner Neon, Carbon o Argon', input: 'Richiesta multi-file + regole repository', action: 'Analizza dipendenze e rischi con thinking High o Extra fissando la sequenza esatta dei passi', output: 'Piano strutturato senza ambiguità' },
          { icon: 'bolt', tone: 'green', step: '2 · ESECUZIONE RAPIDA', title: 'Executor Gemini Helium', input: 'Singoli task di codice dal piano', action: 'Modifica rapidamente i file, aggiorna importazioni e macina cicli di compilazione in parallelo', output: 'Patch applicate in pochi secondi' },
          { icon: 'shield', tone: 'amber', step: '3 · CONTINUITÀ', title: 'Riserva automatica Hydrogen', input: 'Eventuale picco o saturazione rete', action: 'Subentra senza fermare il cantiere su qualunque piano mantenendo livelli di thinking regolabili', output: 'Zero blocchi operativi' },
          { icon: 'check', tone: 'slate', step: '4 · COLLAUDO FINALE', title: 'Verifica del Planner sui test', input: 'Esito suite test e diff completati', action: 'Il modello pianificatore controlla la coerenza complessiva prima di chiudere l\'incarico', output: 'Codice certificato a quota minima' }
        ]
      },
      formulas: [
        {
          title: 'Risparmio di tempo e quota nel ciclo Orchestrator rispetto a un modello unico pesante',
          expr: 'Costo ciclo Orchestrator = 1 × Passo di pianificazione (Neon/Carbon High) + N × Passi esecutivi e test (Helium veloce)',
          example: 'Su una funzionalità che richiede 1 piano iniziale e 18 passaggi tra scrittura file ed esecuzione test, delegare i 18 giri operativi a Gemini Helium dimezza i tempi morti e preserva oltre il 65% della quota pregiata.'
        }
      ],
      example: {
        title: 'Migrazione sicura di un modulo di autenticazione su dodici file',
        text: 'Attivando <strong>Orchestrator</strong>, <strong>Gemini Neon</strong> legge i file coinvolti e disegna la sequenza esatta per introdurre i token effimeri senza spegnere le sessioni attive. Subito dopo <strong>Gemini Helium</strong> applica rapidamente le modifiche sui dodici file, aggiorna i test unitari e rilancia la suite finché tutti i controlli risultano verdi, restituendo la parola al pianificatore solo per la verifica conclusiva.'
      },
      table: {
        title: 'Divisione dei compiti tra modelli pianificatori ed esecutori in Antigravity',
        headers: ['Ruolo in Antigravity', 'Modelli protagonisti', 'Piani in cui operano', 'Attività tipica assegnata'],
        rows: [
          ['Planner di punta', 'Gemini Neon · Gemini Carbon', 'Pro pagato, Ultra, Team, PAYG, Enterprise', 'Disegno architettura, analisi cause radice e revisione sicurezza'],
          ['Planner enterprise cloud', 'Gemini Argon', 'Gemini Enterprise (Cloud Console / API)', 'Pianificazione governata sotto policy centralizzate aziendali'],
          ['Executor primario veloce', 'Gemini Helium', 'Tutti i piani Antigravity (default Free/Plus)', 'Scrittura codice focalizzata, cicli edit-test e subagenti paralleli'],
          ['Executor versatile e fallback', 'Gemini Hydrogen', 'Tutti i piani Antigravity', 'Continuità automatica di Orchestrator e compiti misti quotidiani']
        ]
      },
      choice: {
        choice: 'Impostare Orchestrator come modalità di riferimento per i cantieri multi-file e usare direttamente Gemini Helium sui compiti rapidi già ben circoscritti.',
        alternative: 'Tenere Gemini Neon con livello Extra bloccato fisso anche per rinominare variabili, formattare tabelle o scrivere test ripetitivi.',
        why: 'Mantiene l\'intelligenza massima dove si decide la struttura del software e la massima reattività dove si macinano modifiche verificabili.',
        tradeoff: 'Richiede di fornire un obiettivo iniziale chiaro affinché il passaggio di consegne tra pianificatore ed esecutore sia netto.'
      }
    },
    {
      id: 'm4c3',
      title: 'Subagenti paralleli, Browser Subagent, task daemon in background e Artifacts verificabili',
      paragraphs: [
        'In una sessione tradizionale a singolo filo, ogni ricerca nel codice, ogni log prolisso di compilazione e ogni tentativo intermedio restano accumulati nella stessa conversazione principale. Dopo mezz\'ora la finestra di contesto si riempie di scorie tecniche che distraggono il modello dall\'obiettivo reale. Google Antigravity elimina questo collo di bottiglia permettendo all\'agente coordinatore di lanciare <strong>subagenti paralleli</strong>, ciascuno dotato di un contesto pulito e di una consegna ben delimitata.',
        'Quando occorre esplorare un grande repository senza inquinare la chat, l\'agente delega l\'indagine a un subagente <em>research</em> in sola lettura, oppure avvia più subagenti indipendenti su moduli separati. Per le applicazioni web entra in scena uno specialista decisivo: il <strong>Browser Subagent</strong>. Invece di limitarsi a sondare una porta con comandi ciechi da terminale, questo subagente apre un browser integrato isolato, naviga l\'interfaccia reale renderizzata in JavaScript, clicca pulsanti, compila moduli e verifica visivamente il DOM.',
        'Lo sviluppo di servizi moderni richiede inoltre processi che rimangano attivi in sottofondo, come un server web locale o un osservatore di ricompilazione continua. Antigravity li governa tramite <strong>task daemon in background</strong> che sopravvivono alla fine del singolo comando. L\'agente avvia il demone senza restare fermo in attesa e senza sprecare token in controlli ripetitivi. Il motore di messaggistica reattiva risveglia infatti la sessione appena un task asincrono o un subagente termina il lavoro.',
        'Per impedire che piani progettuali e rapporti di collaudo spariscano lungo metri di messaggi scorrevoli, Antigravity raccoglie i documenti strutturati sotto forma di <strong>Artifacts verificabili</strong>. Un Artifact può essere un documento Markdown con diagrammi architetturali Mermaid o un widget HTML interattivo autocontenuto per l\'anteprima immediata. Può anche essere un segnalibro URL verso una pull request o un server locale attivo. Chi dirige il progetto esamina così un elaborato ordinato e aggiornabile anziché inseguire frammenti nella chat.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'DIAGRAMMA DI FLUSSO',
        title: 'Squadra coordinata: subagenti, server daemon, Browser Subagent e Artifacts',
        caption: 'Come Antigravity mantiene pulito il contesto principale e collauda davvero le pagine web come un utente.',
        nodes: [
          { icon: 'bot', tone: 'blue', step: '1 · INDAGINE PULITA', title: 'Subagenti research paralleli', input: 'Repository ampio e moduli multipli', action: 'Esplorano file e test in contesti isolati restituendo al coordinatore solo la sintesi utile', output: 'Chat principale leggera e lucida' },
          { icon: 'cloud', tone: 'slate', step: '2 · SERVER VIVO', title: 'Task daemon in background', input: 'Comando dev server con IsDaemon', action: 'Mantiene attiva l\'app locale tra un turno e l\'altro con risveglio reattivo senza polling', output: 'Porta localhost pronta al test' },
          { icon: 'check', tone: 'green', step: '3 · PROVA VISIVA', title: 'Collaudo Browser Subagent', input: 'URL locale renderizzato in JS', action: 'Apre il browser isolato, clicca pulsanti, compila form e controlla DOM e layout mobile', output: 'Bug visivi scovati prima del rilascio' },
          { icon: 'doc', tone: 'amber', step: '4 · CONSEGNA', title: 'Artifacts strutturati', input: 'Piani, schemi Mermaid e widget HTML', action: 'Separa i documenti decisionali e le anteprime verificabili dal flusso dei messaggi', output: 'Revisione rapida nell\'Auxiliary Pane' }
        ]
      },
      code: {
        title: 'Orchestrazione coordinata di demone locale, Browser Subagent e Artifact di esito',
        lines: [
          '1. run_command (IsDaemon: true) -> Avvia npm run dev su localhost:3000 senza bloccare il turno',
          '2. invoke_subagent (browser)    -> Naviga http://localhost:3000, compila il form e verifica il DOM reale',
          '3. Subagent research paralleli  -> Controllano in sola lettura copertura test e assenza segreti',
          '4. Artifact Markdown / HTML     -> Consegna report di collaudo, diagramma Mermaid e link verificato'
        ],
        note: 'Un server avviato con una semplice e commerciale da shell morirebbe a fine turno: la modalità daemon lo mantiene vivo per il collaudo.'
      },
      example: {
        title: 'Scoperta di un bug CSS invisibile ai test di backend grazie al Browser Subagent',
        text: 'Tutte le API di un nuovo carrello acquisti restituiscono codice 200 nei test da terminale. Quando però l\'agente principale delega la prova d\'uso al <strong>Browser Subagent</strong> sul server locale avviato come <strong>task daemon</strong>, emerge subito che su schermo mobile un banner copre il pulsante di conferma ordine. Il difetto viene corretto e documentato in un <strong>Artifact</strong> prima che tocchi gli utenti.'
      },
      table: {
        title: 'I quattro moltiplicatori operativi di una sessione Antigravity',
        headers: ['Meccanismo agentico', 'Problema che risolve', 'Come ispezionarlo nell\'App', 'Regola d\'oro di utilizzo'],
        rows: [
          ['Subagenti paralleli (research/self)', 'Saturazione del contesto su ricerche o task multipli', 'Scheda Subagents nell\'Auxiliary Pane', 'Dare a ogni subagente un obiettivo chiuso e un output sintetico'],
          ['Browser Subagent', 'Falsi positivi dei soli test API su pagine JavaScript', 'Anteprima browser e fatti verificati dall\'host', 'Definire sempre una condizione chiara di completamento visivo'],
          ['Task daemon in background', 'Server locali che cadono a fine comando o bloccano l\'agente', 'Scheda Background Tasks e log dedicati', 'Usare IsDaemon per processi continui e mai fare polling manuale'],
          ['Artifacts (.md, .html, .url.json)', 'Piani e report persi nel flusso lungo dei messaggi', 'Scheda Artifacts e schede interattive in chat', 'Usarli per piani eseguibili, diagrammi Mermaid e anteprime UI']
        ]
      },
      choice: {
        choice: 'Verificare sempre le interfacce web avviando il server come daemon e delegando il controllo reale al Browser Subagent, raccogliendo il piano e l\'esito in Artifacts.',
        alternative: 'Considerare finita una pagina web solo perché il compilatore non dà errori o perché curl restituisce la pagina HTML iniziale.',
        why: 'Un errore di stato client o un pulsante non cliccabile emergono solo eseguendo davvero il JavaScript nel browser come farebbe l\'utente.',
        tradeoff: 'Richiede qualche secondo in più a fine sviluppo per il giro di verifica nel browser isolato, evitando però brutte figure al rilascio.'
      }
    },
    {
      id: 'm4c4',
      title: 'Il sistema di personalizzazione .agents/: Rules (GEMINI.md, AGENTS.md), Skills (SKILL.md con progressive disclosure), Plugins, Hooks (hooks.json) e server Model Context Protocol (mcp_config.json)',
      paragraphs: [
        'Ripetere a ogni nuova conversazione quali librerie sono vietate, come si lanciano i test o quale procedura seguire per il rilascio è uno spreco identico a formare da zero un collaboratore ogni mattina. Il sistema di personalizzazione di Antigravity trasforma il progetto in una memoria condivisa versionata su Git. L\'agente esplora infatti gerarchicamente le cartelle dalla posizione corrente fino alla radice del repository cercando la directory <strong>.agents/</strong>, con priorità superiore rispetto alle configurazioni globali della macchina.',
        'Il primo mattone sono le <strong>Rules</strong>, scritte nei file <strong>GEMINI.md</strong> e <strong>AGENTS.md</strong> o nella sottocartella delle regole di progetto. Qui vivono i vincoli brevi e permanenti su stile, architettura e sicurezza, deduplicati automaticamente per percorso. Il secondo mattone sono le <strong>Skills</strong>, manuali operativi salvati in <strong>SKILL.md</strong> secondo il principio della <strong>Progressive Disclosure</strong>. All\'avvio l\'agente legge soltanto nome e descrizione sintetica di ogni Skill, caricando l\'intero manuale e gli script allegati solo quando il compito attivo lo richiede.',
        'Il terzo mattone sono gli <strong>Hooks</strong> configurati nel file <strong>hooks.json</strong>, veri cancelli deterministici agganciati agli eventi del ciclo di vita dell\'agente. Possono intervenire all\'avvio della sessione oppure immediatamente prima e dopo l\'invocazione di uno strumento specifico. Filtrando ad esempio le esecuzioni da terminale, uno script di hook blocca comandi distruttivi o avvia il linter appena viene salvato un file, senza mai dipendere dalla memoria probabilistica del modello.',
        'Completano l\'ecosistema di estensione i server <strong>Model Context Protocol</strong> dichiarati in <strong>mcp_config.json</strong> e i <strong>Plugins</strong> descritti da plugin.json. Lo standard aperto MCP connette l\'agente a database, tracker e servizi interni tramite canali locali stdio o remoti HTTPS con strumenti tipizzati. I Plugins confezionano infine in un solo pacchetto distribuibile Skills, Rules, configurazioni MCP e strumenti autenticati via OAuth verso Google Drive, Sheets, Docs, Gmail, Calendar, GitHub e Google Cloud.'
      ],
      diagram: {
        kind: 'layers',
        badge: 'SCHEMA A STRATI',
        title: 'L\'imbuto .agents/: memoria di squadra senza gonfiare il contesto',
        caption: 'Come Antigravity separa regole permanenti, manuali caricati solo al bisogno e blocchi deterministici.',
        layers: [
          { icon: 'doc', tone: 'blue', tag: '1 · SEMPRE ATTIVE', title: 'Rules snelle (GEMINI.md e AGENTS.md)', detail: 'Massimo poche decine di righe su architettura, comandi di test ufficiali e divieti sui segreti.', meta: 'Lette a ogni turno' },
          { icon: 'brain', tone: 'green', tag: '2 · PROGRESSIVE', title: 'Skills procedurali (SKILL.md)', detail: 'All\'avvio pesa solo l\'indice da 40 token; l\'intero manuale si apre solo se il compito lo richiede.', meta: 'Risparmio contesto 95%' },
          { icon: 'shield', tone: 'red', tag: '3 · DETERMINISTICI', title: 'Hooks di ciclo (hooks.json)', detail: 'Script automatici PreToolUse e PostToolUse che bloccano comandi vietati e lanciano il linter.', meta: 'Infallibili al 100%' },
          { icon: 'cloud', tone: 'amber', tag: '4 · CONNETTORI', title: 'Plugins OAuth e server MCP (mcp_config.json)', detail: 'Collegano in modo tipizzato e sicuro Google Workspace, GitHub, Google Cloud e database aziendali.', meta: 'Strumenti esterni' }
        ]
      },
      formulas: [
        {
          title: 'Risparmio di contesto grazie alla Progressive Disclosure sulle Skills',
          expr: 'Token fissi all\'avvio = Numero totale Skills × ~40 token (nome + descrizione) + Contenuto completo delle sole Skills attivate',
          example: 'Un team con 30 procedure operative da 2.500 token l\'una spenderebbe 75.000 token a ogni turno se le incollasse tutte nelle regole fisse. Con SKILL.md spende circa 1.200 token di indice e carica i 2.500 token solo della procedura usata.'
        }
      ],
      code: {
        title: 'Struttura tipo della cartella .agents/ versionata nel repository di squadra',
        lines: [
          'GEMINI.md                          # Regole essenziali sempre attive su architettura e test',
          '.agents/skills/deploy-run/SKILL.md # Procedura passo-passo caricata on-demand (progressive)',
          '.agents/hooks.json                 # PreToolUse / PostToolUse su run_command per sicurezza e lint',
          '.agents/plugins/ & mcp_config.json # Pacchetti plugin.json e connettori standard MCP esterni'
        ],
        note: 'La precedenza premia sempre le personalizzazioni del workspace corrente rispetto a quelle globali in ~/.gemini/config/.'
      },
      table: {
        title: 'Quale dei cinque strumenti di personalizzazione scegliere per ogni esigenza',
        headers: ['Elemento', 'File di riferimento', 'Quando entra in azione', 'Impiego corretto in ingegneria'],
        rows: [
          ['Rules', 'GEMINI.md · AGENTS.md', 'Sempre attivo o contestuale alla sottocartella', 'Convenzioni codice, divieti su segreti e comandi test ufficiali'],
          ['Skills', '.agents/skills/nome-skill/SKILL.md', 'On-demand tramite Progressive Disclosure', 'Runbook multi-passo di deploy, migrazione DB o audit qualità'],
          ['Hooks', '.agents/hooks.json', 'Eventi deterministici PreToolUse e PostToolUse', 'Bloccare comandi vietati e imporre linter o verifiche automatiche'],
          ['MCP Servers', 'mcp_config.json', 'Chiamata strumenti tipizzati stdio o HTTPS', 'Esporre all\'agente query controllate su sistemi e basi dati interne'],
          ['Plugins', 'plugins/nome-plugin/plugin.json', 'Unità condivisa o collegata dal catalogo OAuth', 'Distribuire pacchetti completi o connettere Workspace e GitHub']
        ]
      },
      choice: {
        choice: 'Tenere GEMINI.md snello sotto le poche decine di regole critiche, spostare le procedure lunghe in SKILL.md e affidare i divieti rigidi a hooks.json.',
        alternative: 'Scrivere un unico file GEMINI.md gigantesco da tremila righe sperando che il modello ricordi ogni singola clausola.',
        why: 'Regole snelle restano sempre al centro dell\'attenzione, le Skills entrano solo quando servono e gli Hooks eseguono codice deterministico infallibile.',
        tradeoff: 'Richiede una mezz\'ora iniziale per separare con ordine ciò che è principio generale, ciò che è procedura e ciò che è blocco automatico.'
      }
    },
    {
      id: 'm4c5',
      title: 'Metodo di direzione ingegneristica: /plan, /grill-me, /goal, /learn, sandbox e collaudo CI',
      paragraphs: [
        'Disporre di una squadra di agenti rapidi moltiplica i risultati di un metodo ingegneristico rigoroso, ma moltiplica altrettanto in fretta il caos se l\'ordine iniziale è vago. Dirigere con profitto Google Antigravity significa scandire ogni cantiere attraverso i comandi slash dedicati. Nessun file di produzione deve essere modificato prima di aver chiarito i compromessi architetturali e stabilito un criterio oggettivo di verifica.',
        'Quando un\'esigenza presenta ancora zone d\'ombra sui requisiti o sui casi particolari, la mossa di apertura ideale è <strong>/grill-me</strong>. L\'agente conduce una breve intervista interattiva per far emergere decisioni implicite e vincoli dimenticati. Chiarito il perimetro, si lancia <strong>/plan</strong> per ottenere un piano esecutivo passo-passo — presentato come Artifact leggibile — che elenca file coinvolti, modifiche ai dati e nuovi test prima di chiedere il via libera.',
        'Se invece l\'obiettivo è già misurabile tramite una batteria di controlli ma richiede un lavoro lungo e profondo, entra in gioco il comando <strong>/goal</strong>. Con questa modalità l\'agente opera con tenacia supplementare e non si ferma finché tutti i requisiti e i test non risultano pienamente soddisfatti. Quando infine durante una sessione si corregge un errore sottile o si mette a punto un ambiente complesso, il comando <strong>/learn</strong> consolida la soluzione in una regola o Skill riutilizzabile.',
        'Tutta questa velocità poggia su due guardie di sicurezza irrinunciabili: il <strong>confine dei permessi</strong> e il <strong>collaudo automatico CI</strong>. Nelle impostazioni di progetto si attivano la <strong>Terminal Sandbox</strong> e politiche prudenti sui comandi come request-review o proceed-in-sandbox. Si bloccano inoltre scritture fuori dal workspace e navigazioni web verso domini non autorizzati. Nessun compito viene mai accettato sulla fiducia: chiude il cantiere soltanto il semaforo verde dell\'intera suite di test e dei controlli sui segreti.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'DIAGRAMMA DI FLUSSO',
        title: 'Il ciclo di direzione ingegneristica: da /grill-me al semaforo verde CI',
        caption: 'Nessuna riga di produzione viene toccata prima del piano approvato e nessun lavoro è finito senza test verdi.',
        nodes: [
          { icon: 'user', tone: 'amber', step: '1 · ALLINEAMENTO', title: 'Intervista /grill-me e /plan', input: 'Idea o specifica da NotebookLM', action: 'L\'agente fa emergere i casi dubbi e consegna in un Artifact la mappa dei file e dei test per il via libera', output: 'Piano firmato prima del codice' },
          { icon: 'lock', tone: 'blue', step: '2 · RECINTO SICURO', title: 'Esecuzione in Terminal Sandbox', input: 'Comandi con proceed-in-sandbox', action: 'Opera confinato nella cartella di progetto con denylist attiva contro azioni distruttive o esterne', output: 'Macchina e segreti protetti' },
          { icon: 'check', tone: 'green', step: '3 · VERIFICA OGGETTIVA', title: 'Tenacia /goal + suite CI e Browser', input: 'Codice modificato su più file', action: 'Esegue test unitari, controllo segreti e Browser Subagent correggendo finché tutto è verde', output: 'Zero regressioni silenziose' },
          { icon: 'brain', tone: 'slate', step: '4 · CAPITALIZZAZIONE', title: 'Memoria permanente con /learn', input: 'Difetto risolto o setup complesso', action: 'Cristallizza la correzione in una nuova regola o Skill dentro .agents/ per tutto il team', output: 'Errore mai più ripetuto' }
        ]
      },
      code: {
        title: 'Protocollo in cinque mosse per dirigere una modifica critica senza regressioni',
        lines: [
          '1. /grill-me -> Scioglie ambiguità su dati, permessi ed errori attesi con domande mirate',
          '2. /plan     -> Produce il piano dei file toccati e dei nuovi test prima di modificare codice',
          '3. Sandbox   -> Esecuzione confinata nel workspace con denylist sui comandi distruttivi',
          '4. /goal     -> Implementazione + test unitari/E2E + Browser Subagent fino a semaforo verde',
          '5. /learn    -> Salva la lezione appresa o il setup risolto dentro .agents/ per il futuro'
        ],
        note: 'Più l\'obiettivo è autonomo con /goal, più la batteria di test automatici deve essere severa e indipendente.'
      },
      example: {
        title: 'Trasformare una correzione sofferta su fusi orari in uno standard permanente col comando /learn',
        text: 'Durante lo sviluppo di un pianificatore turni, il progettista usa <strong>/grill-me</strong> e <strong>/plan</strong> per blindare la gestione del cambio ora legale. Scoperto e risolto un sottile difetto di conversione UTC nei fogli Google, lancia <strong>/learn</strong>: Antigravity registra regola ed esempio di test nella cartella di progetto, impedendo che il difetto si ripresenti nei dieci moduli successivi.'
      },
      table: {
        title: 'Comandi di direzione e guardie di sicurezza nel ciclo di vita Antigravity',
        headers: ['Comando o guardia', 'Momento in cui usarlo', 'Effetto operativo immediato', 'Rischio se viene saltato'],
        rows: [
          ['/grill-me', 'Inizio di una feature con decisioni aperte', 'Intervista interattiva che chiude i buchi di specifica', 'L\'agente riempie i vuoti con assunzioni non volute'],
          ['/plan', 'Prima di qualunque refactoring o nuovo modulo', 'Consegna un piano strutturato da approvare o correggere', 'Riscritture costose dopo aver già toccato venti file'],
          ['/goal', 'Lavorazioni lunghe con criterio di verifica chiaro', 'Esecuzione tenace e completa fino al superamento di tutti i check', 'Consegne parziali che lasciano casi secondari incompleti'],
          ['/learn', 'Dopo una correzione importante o un setup riuscito', 'Persiste la conoscenza procedurale in regole o Skills riusabili', 'Ripetere la stessa correzione manuale nelle chat seguenti'],
          ['Sandbox + Suite CI', 'Sempre attive su ogni progetto professionale', 'Isola comandi/file e certifica oggettivamente il risultato', 'Comandi fuori perimetro o regressioni silenziose in produzione']
        ]
      },
      choice: {
        choice: 'Pretendere sempre la sequenza /plan approvata prima delle modifiche ampie e legare il completamento al superamento oggettivo dei test in sandbox.',
        alternative: 'Lanciare richieste generiche di una riga con permessi illimitati sulla macchina senza suite di collaudo automatico.',
        why: 'Cinque minuti investiti a correggere un piano di venti righe risparmiano ore spese a districare tremila righe di codice andate nella direzione sbagliata.',
        tradeoff: 'Richiede al responsabile tecnico di leggere attivamente il piano e di investire nella qualità dei test automatici del repository.'
      }
    }
  ],
  caseStudy: {
    title: 'Industrializzare un team di sviluppo di sei persone con Antigravity App, Orchestrator e cartella .agents/',
    context: 'Una software house B2B gestisce otto portali web per la logistica: ogni sviluppatore usa prompt improvvisati, gli agenti dimenticano puntualmente le regole di sicurezza sulle chiavi API, i bug di interfaccia scappano in produzione e le quote dei modelli di punta finiscono a metà settimana.',
    steps: [
      {
        label: '1. Allineamento superfici Workspace e Orchestrator',
        detail: 'Il team adotta la Antigravity App e la CLI agy sui propri account aziendali Google Workspace Team, impostando Orchestrator con Gemini Neon come pianificatore e Gemini Helium come esecutore rapido monitorato via /usage.'
      },
      {
        label: '2. Codifica dello standard di squadra in .agents/',
        detail: 'Nel repository modello vengono committati un file GEMINI.md snello, tre Skills progressive SKILL.md per migrazioni e rilasci, e un file hooks.json che blocca in PreToolUse qualsiasi comando pericoloso e lancia i test di sicurezza contro chiavi esposte.'
      },
      {
        label: '3. Protocollo obbligatorio /grill-me e /plan',
        detail: 'Per ogni nuova scheda cliente gli sviluppatori aprono la sessione con /grill-me sulle specifiche estratte da NotebookLM e fanno approvare l\'Artifact generato da /plan prima di far partire la scrittura del codice in Terminal Sandbox.'
      },
      {
        label: '4. Verifica reale con Browser Subagent e consolidamento /learn',
        detail: 'Prima di aprire ogni pull request, il server locale viene avviato come task daemon e collaudato sui flussi critici dal Browser Subagent, usando /learn a fine sprint per trasformare ogni anomalia scoperta in nuova conoscenza condivisa.'
      }
    ],
    outcome: 'Il consumo settimanale di quota pregiata cala del sessanta per cento grazie a Gemini Helium, le regressioni grafiche in produzione scendono quasi a zero e ogni nuovo sviluppatore eredita al primo clone tutte le procedure e le guardie automatiche del team.'
  },
  firstMoves: [
    'Scegli la superficie giusta per il tuo profilo: se lavori su dominio aziendale Google Workspace usa Antigravity App, la CLI agy o le estensioni IDE ufficiali e controlla la quota con /usage.',
    'Attiva Orchestrator per i lavori multi-file così da riservare Gemini Neon o Carbon alle scelte architetturali e sfruttare la velocità di Gemini Helium nell\'esecuzione.',
    'Crea oggi nella radice del tuo repository un file GEMINI.md di massimo cinquanta righe con architettura, comandi di test ufficiali e divieti assoluti sui segreti.',
    'Appena ti accorgi di spiegare per la seconda volta una procedura di deploy o verifica, spostala in una cartella dedicata dentro .agents/skills/ con il suo file SKILL.md per sfruttare la Progressive Disclosure.',
    'Aggiungi un file .agents/hooks.json con controlli PreToolUse e PostToolUse per automatizzare formattazione, lint e blocco dei comandi distruttivi.',
    'Non far scrivere subito codice su funzionalità complesse: usa prima /grill-me per chiarire i dubbi di design e /plan per approvare la mappa dei file toccati.',
    'Quando lavori su un\'interfaccia web, avvia il server locale come task daemon e fai verificare il funzionamento reale dei pulsanti e dei moduli al Browser Subagent.'
  ]
};

module.exports = { m4 };
