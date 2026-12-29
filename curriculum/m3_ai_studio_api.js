'use strict';

// Modulo 3 — Google AI Studio e Gemini API: laboratorio modelli e contratti dati
const m3 = {
  id: 'm3',
  number: 3,
  code: 'Modulo 3',
  title: 'Google AI Studio e Gemini API: laboratorio modelli e contratti dati',
  question: 'Come si trasforma un modello linguistico probabilistico in un componente software prevedibile, tipizzato, ancorato a dati reali e capace perfino di dialogare a voce in tempo reale?',
  summary: 'Google AI Studio è il banco di collaudo dove le regole estratte dalle fonti diventano un contratto software rigoroso sulla Gemini API. Governare le System Instructions, la temperatura e il Thinking Budget consente di bilanciare precisione deterministica, profondità di analisi e tempi di risposta. Con Structured Outputs basati su JSON Schema il modello smette di restituire prosa imprevedibile e produce oggetti tipizzati pronti per il database, mentre il Function Calling delega azioni controllate ai sistemi aziendali. Gli strumenti nativi — Grounding su Google Search e Maps, URL Context e Code Execution Python — eliminano dati obsoleti ed errori aritmetici. Infine Files API, Context Caching, Batch API e Gemini Live API su WebSocket e WebRTC aprono la strada a grandi archivi multimodali e interfacce vocali e visive immediate.',
  minutes: 52,
  chapters: [
    {
      id: 'm3c1',
      title: 'Anatomia di Google AI Studio: System Instructions, temperatura e Thinking Budget',
      paragraphs: [
        'Aprire <strong>Google AI Studio</strong> significa entrare nella cabina di taratura ufficiale della <strong>Gemini API</strong> prima di scrivere un solo file di backend. A differenza di una chat per utenti finali, qui ogni manopola corrisponde a un parametro esatto della chiamata HTTP o dell\'SDK unificato Google Gen AI. In un unico schermo il progettista sceglie il modello, legge il conteggio istantaneo dei token, confronta due configurazioni affiancate ed esporta il codice pronto.',
        'Il primo organo di governo è il riquadro delle <strong>System Instructions</strong>, cioè il mandato permanente che definisce ruolo, vincoli, tono e divieti operativi dell\'assistente. Separare le istruzioni di sistema dal messaggio variabile dell\'utente non serve solo a tenere ordinato il progetto. I modelli Gemini attribuiscono alle System Instructions un\'autorità gerarchica superiore rispetto al testo in ingresso, riducendo il rischio che un input ambiguo o ostile faccia deviare il sistema dal suo perimetro.',
        'Sul pannello destro si regolano i parametri di generazione, a partire dalla <strong>temperatura</strong> e dal limite massimo di token in uscita. Nei compiti di estrazione dati, classificazione contabile o smistamento ticket conviene mantenere una configurazione sobria e stabile, evitando variazioni creative inutili da una chiamata all\'altra. Sui modelli di ragionamento Gemini moderni va però evitato di forzare a caso vecchie ricette: il parametro davvero decisivo per l\'accuratezza logica è infatti la quota di pensiero interno.',
        'Il <strong>Thinking Budget</strong>, affiancato sui modelli più recenti dal <strong>Thinking Level</strong> da Low fino a Extra, stabilisce quanto ragionamento intermedio il modello può svolgere prima di emettere la risposta finale. Impostare un budget minimo o nullo abbatte la latenza sotto il secondo per traduzioni, riformulazioni ed estrazioni lineari. Assegnare invece un budget generoso consente al modello di verificare vincoli incrociati, pianificare codice complesso e autocorreggersi prima di rispondere, pagando i token di pensiero come token di output.'
      ],
      diagram: {
        kind: 'layers',
        badge: 'SCHEMA A STRATI',
        title: 'Anatomia di una chiamata Gemini API in Google AI Studio',
        caption: 'Come si impilano regole fisse, pratica variabile e quota di ragionamento interno prima dell\'uscita finale.',
        layers: [
          { icon: 'shield', tone: 'blue', tag: '1 · MANDATO FISSO', title: 'System Instructions ad alta priorità', detail: 'Ruolo, glossario, formato e divieti permanenti che governano il modello sopra qualsiasi input.', meta: 'Fisso in testa al prompt' },
          { icon: 'doc', tone: 'slate', tag: '2 · DATO VARIABILE', title: 'Contenuto della pratica utente', detail: 'Testo, PDF o immagine del singolo caso operativo trattato sempre come dato esterno non fidato.', meta: 'Cambia a ogni chiamata' },
          { icon: 'brain', tone: 'amber', tag: '3 · PENSIERO INTERNO', title: 'Thinking Budget / Level (Low → Extra)', detail: 'Passaggi nascosti di verifica logica: minimo su estrazioni rapide, alto su calcoli, codice e vincoli.', meta: 'Pesa sui token di output' },
          { icon: 'check', tone: 'green', tag: '4 · RISPOSTA FINALE', title: 'Output visibile controllato', detail: 'Risposta sintetica o JSON tipizzato consegnato all\'applicazione entro il tetto max_output_tokens.', meta: 'Temperatura sobria' }
        ]
      },
      formulas: [
        {
          title: 'Impatto del Thinking Budget su latenza e token fatturati in uscita',
          expr: 'Token output fatturati = Token di ragionamento interno (thinking) + Token della risposta finale visibile',
          example: 'Un\'estrazione JSON da 180 token visibili con Thinking Budget a 0 fattura 180 token out e risponde in 0,7 secondi. Un problema di pianificazione turni con 1.500 token di thinking e 220 visibili fattura 1.720 token out ma risolve vincoli altrimenti impossibili.'
        }
      ],
      code: {
        title: 'Chiamata pulita con SDK unificato @google/genai esportata da AI Studio',
        lines: [
          'import { GoogleGenAI } from "@google/genai";',
          'const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });',
          'const res = await ai.models.generateContent({',
          '  model: "gemini-3.8-flash",',
          '  contents: testoPraticaUtente,',
          '  config: { systemInstruction: regoleDominio, thinkingConfig: { thinkingBudget: 512 } }',
          '});'
        ],
        note: 'La chiave non compare mai scritta nel file: viene letta sempre da variabile d\'ambiente o da Secret Manager sul backend.'
      },
      table: {
        title: 'Taratura consigliata dei parametri in Google AI Studio per famiglia di compito',
        headers: ['Famiglia di compito', 'Modello tipico', 'Thinking Budget o Level', 'Effetto su qualità e tempi'],
        rows: [
          ['Classificazione rapida o routing', 'Gemini 3.8 Flash o Helium', 'Minimo o Low (0 – 128 token)', 'Risposta sotto il secondo e spesa ridotta all\'osso'],
          ['Estrazione campi da fattura o PDF', 'Gemini 3.8 Flash', 'Contenuto (256 – 512 token)', 'Verifica coerenza tra righe e totali senza rallentare il flusso'],
          ['Diagnosi bug o architettura software', 'Gemini Neon o Carbon', 'Alto o Extra (2.048+ token)', 'Esplora dipendenze e casi limite prima di proporre la patch'],
          ['Brainstorming redazionale guidato', 'Gemini Hydrogen o Neon', 'Medio con temperatura moderata', 'Varietà espressiva controllata dentro i paletti di sistema']
        ]
      },
      choice: {
        choice: 'Tarare sempre in Google AI Studio il Thinking Budget minimo che supera il cento per cento dei casi limite estratti da NotebookLM.',
        alternative: 'Lasciare ovunque il ragionamento al massimo livello possibile senza misurare quanti token interni consuma ogni chiamata.',
        why: 'I token di pensiero pesano sia sulla bolletta di output sia sui secondi attesi dall\'utente: vanno spesi solo dove alzano davvero la precisione.',
        tradeoff: 'Richiede dieci minuti di prove comparative in laboratorio su dieci-quindici esempi reali prima di fissare la configurazione.'
      }
    },
    {
      id: 'm3c2',
      title: 'Structured Outputs con JSON Schema e Function Calling: contratti tipizzati vs azioni esterne',
      paragraphs: [
        'Chi integra per la prima volta un modello generativo in un programma commette quasi sempre lo stesso errore fragile: scrive nel prompt «rispondi solo in JSON senza testo aggiuntivo». Nove volte su dieci funziona, ma alla decima chiamata il modello aggiunge un saluto cortese, racchiude la risposta in blocchi di codice o rinomina un campo da singolare a plurale. L\'istruzione di lettura JSON va in errore e l\'applicazione si blocca davanti all\'utente.',
        'La soluzione industriale della Gemini API si chiama <strong>Structured Outputs</strong> con schema tipizzato. Passando nella configurazione il formato JSON insieme a un <strong>JSON Schema</strong> formale, il vincolo non resta affidato alla cortesia del prompt ma governa direttamente il motore di decodifica. A ogni singolo passo il campionamento scarta fisicamente qualunque token che violerebbe la sintassi, i tipi numerici o booleani, le proprietà obbligatorie e gli elenchi chiusi di valori ammessi.',
        'Anche sulle risposte lunghe inviate a flusso continuo, lo <strong>streaming JSON parziale valido</strong> mantiene l\'interfaccia reattiva senza rinunciare al contratto dati. I frammenti che arrivano progressivamente convergono con certezza matematica verso lo schema dichiarato in partenza. Con un lettore incrementale sul client o attendendo la chiusura dei singoli oggetti dell\'elenco, una tabella può già popolare le prime righe estratte. Nel frattempo il modello completa in coda gli ultimi elementi senza bloccare lo schermo.',
        'Non bisogna infine confondere gli Structured Outputs con il <strong>Function Calling</strong>, perché presidiano due momenti opposti del flusso. Gli Structured Outputs formattano la <em>risposta finale</em> destinata al programma chiamante. Il Function Calling interviene invece a metà ragionamento quando al modello serve leggere un gestionale o comandare un\'azione esterna. Gemini non tocca mai il database da solo: propone nome funzione e argomenti validati. Il tuo backend controlla i permessi, esegue la chiamata reale e restituisce il dato al modello.'
      ],
      diagram: {
        kind: 'compare',
        badge: 'DISEGNO ARCHITETTURALE',
        title: 'Uscita tipizzata JSON Schema contro ciclo a quattro tempi del Function Calling',
        caption: 'Due strumenti che non si sostituiscono ma presidiano momenti diversi della stessa elaborazione.',
        bridge: {
          label: 'Catena completa nella stessa pratica',
          detail: 'Prima il Function Calling interroga il gestionale sul tuo server, poi lo Structured Output confeziona l\'oggetto JSON finale.'
        },
        zones: [
          {
            icon: 'code',
            tone: 'green',
            badge: 'USCITA DIRETTA TIPIZZATA',
            title: 'Structured Outputs (JSON Schema)',
            items: [
              'Obbliga matematicamente Gemini a rispettare proprietà, tipi numerici ed elenchi chiusi enum',
              'Abilita streaming JSON parziale valido per riempire tabelle a schermo senza errori di parsing',
              'Si usa alla chiusura del ragionamento quando il destinatario è un database o un foglio'
            ],
            rule: 'Mai scrivere solo a parole «rispondi in JSON»: dichiara sempre il responseSchema formale.'
          },
          {
            icon: 'bolt',
            tone: 'blue',
            badge: 'AZIONE ESTERNA IN 4 TEMPI',
            title: 'Function Calling delegato al backend',
            items: [
              '1–2: l\'app invia pratica e catalogo funzioni; Gemini si ferma e propone funzione + argomenti',
              '3: il tuo backend verifica il badge dell\'utente ed esegue davvero la lettura o scrittura sull\'ERP',
              '4: il backend restituisce il dato reale a Gemini, che completa la risposta ragionata'
            ],
            rule: 'Gemini non tocca mai i tuoi archivi da solo: propone l\'azione, il tuo codice comanda.'
          }
        ]
      },
      code: {
        title: 'Contratto JSON Schema tipizzato nella configurazione della Gemini API',
        lines: [
          'responseMimeType: "application/json",',
          'responseSchema: {',
          '  type: "OBJECT",',
          '  required: ["codiceFornitore", "importoNetto", "esitoControllo"],',
          '  properties: {',
          '    codiceFornitore: { type: "STRING" },',
          '    importoNetto:    { type: "NUMBER" },',
          '    esitoControllo:  { type: "STRING", enum: ["APPROVATO", "DA_VERIFICARE", "SCARTATO"] }',
          '  }',
          '}'
        ],
        note: 'Usare sempre liste chiuse enum per gli stati operativi: impedisce al modello di inventare etichette sinonime che romperebbero i filtri a valle.'
      },
      example: {
        title: 'Combinare Function Calling e JSON Schema nella gestione di un reclamo',
        text: 'Un cliente scrive segnalando un pacco danneggiato. Il modello usa prima il <strong>Function Calling</strong> per invocare sul backend la funzione di lettura stato spedizione col numero d\'ordine. Ricevuti i dati ufficiali dal corriere, chiude il giro restituendo al gestionale uno <strong>Structured Output</strong> JSON con categoria guasto, importo rimborso proposto e bozza di risposta pronta per l\'operatore.'
      },
      table: {
        title: 'Quando usare Structured Outputs, Function Calling o entrambi nella stessa pratica',
        headers: ['Meccanismo API', 'Scopo nel flusso software', 'Chi esegue l\'azione reale', 'Esempio applicativo concreto'],
        rows: [
          ['Structured Outputs (JSON Schema)', 'Garantire che l\'uscita finale rispetti campi, tipi ed enum', 'Il parser del tuo backend legge direttamente l\'oggetto', 'Trasformare un PDF di bolla in una riga pronta per database'],
          ['Function Calling singolo', 'Chiedere al sistema ospite un dato vivo o un\'operazione', 'Il tuo codice valida i permessi ed esegue la funzione', 'Controllare la giacenza reale in magazzino durante una chat'],
          ['Function Calling parallelo', 'Raccogliere più informazioni indipendenti in un solo turno', 'Il tuo backend esegue le query in parallelo e risponde', 'Leggere insieme anagrafica cliente, fido residuo e ordini aperti'],
          ['Catena Function + JSON Schema', 'Prima raccogliere dati esterni, poi emettere esito tipizzato', 'Backend per gli strumenti + schema vincolato sull\'uscita', 'Istruttoria automatica di un ticket con scheda decisionale finale']
        ]
      },
      choice: {
        choice: 'Imporre sempre un JSON Schema formale su ogni chiamata Gemini il cui risultato venga letto da codice, fogli elettronici o database.',
        alternative: 'Chiedere il formato JSON solo a parole dentro il prompt e ripulire la stringa con espressioni regolari artigianali.',
        why: 'La decodifica vincolata dallo schema azzera gli errori di sintassi e i campi mancanti su migliaia di esecuzioni consecutive.',
        tradeoff: 'Schemi eccessivamente annidati o con decine di campi facoltativi inutili appesantiscono la chiamata: meglio schemi piatti ed essenziali.'
      }
    },
    {
      id: 'm3c3',
      title: 'Strumenti nativi integrati: Grounding con Google Search e Maps, URL Context e Code Execution Python',
      paragraphs: [
        'Anche il modello più potente del mondo soffre di due limiti strutturali se lasciato chiuso nella propria memoria statica. Primo: non conosce gli eventi accaduti cinque minuti fa, i listini aggiornati stamattina o gli orari effettivi di un punto vendita. Secondo: essendo un motore probabilistico sui token, può sbagliare una radice quadrata, un tasso composto o la somma di quarantotto righe contabili. La Gemini API risolve entrambi i punti con quattro <strong>strumenti nativi gestiti da Google</strong> attivabili in configurazione.',
        'Il primo strumento è il <strong>Grounding con Google Search</strong> per ancorare il modello a fatti attuali verificabili. Quando è attivo, Gemini valuta se la domanda richiede notizie recenti, lancia ricerche mirate su Google, legge le fonti pertinenti e confeziona una risposta corredata da <em>grounding metadata</em>. Questi metadati elencano le query eseguite, gli URL consultati e i segmenti esatti sostenuti da ciascuna pagina, permettendo alla tua interfaccia di mostrare citazioni cliccabili.',
        'Per le applicazioni legate al mondo fisico si affianca il <strong>Grounding con Google Maps</strong>, che collega le risposte a indirizzi certificati, distanze reali, orari di apertura e punti di interesse aggiornati. A volte però non serve esplorare l\'intero web: occorre invece analizzare pagine specifiche già note, come una delibera appena pubblicata o una pagina di documentazione ufficiale. In questi casi lo strumento <strong>URL Context</strong> scarica e porta direttamente nel contesto di lettura il testo aggiornato degli indirizzi indicati.',
        'Il quarto strumento nativo è <strong>Code Execution</strong>, una sandbox Python isolata che gira direttamente sui server Google senza infrastruttura a tuo carico. Appena la domanda richiede calcoli finanziari, statistiche, simulazioni o verifiche su tabelle numeriche, Gemini scrive in autonomia uno script Python e lo esegue nella sandbox. Se incontra un\'eccezione corregge il codice e riprova sul posto. Nella risposta finale entra così il valore esatto calcolato dal processore anziché una stima verbale a memoria.'
      ],
      diagram: {
        kind: 'decision',
        badge: 'ALBERO DECISIONALE',
        title: 'Quale strumento nativo Google accendere nella chiamata API?',
        caption: 'Quattro interruttori gestiti da Google che eliminano dati obsoleti, luoghi inventati ed errori aritmetici.',
        gates: [
          { question: 'Servono notizie recenti, prezzi aggiornati o norme uscite dopo il training?', yesTarget: 'Grounding con Google Search', yesDetail: 'Cerca sul web vivo e restituisce fonti cliccabili dentro groundingMetadata.', noLabel: 'No, nessuna ricerca web aperta' },
          { question: 'Contano indirizzi reali, distanze stradali, orari o sedi sul territorio?', yesTarget: 'Grounding con Google Maps', yesDetail: 'Verifica luoghi, coordinate e aperture reali sulla cartografia Google.', noLabel: 'No, nessun dato geografico' },
          { question: 'Hai già 1–20 link pubblici precisi da far leggere senza scrivere uno scraper?', yesTarget: 'URL Context', yesDetail: 'Scarica e inietta nel contesto il testo aggiornato delle pagine indicate.', noLabel: 'No, nessun URL specifico' },
          { question: 'La risposta richiede somme, percentuali, statistiche o simulazioni esatte?', yesTarget: 'Code Execution (sandbox Python)', yesDetail: 'Gemini scrive ed esegue Python sui server Google calcolando il numero al centesimo.', noLabel: 'No, nessun calcolo matematico' }
        ],
        fallback: {
          title: 'Chiamata chiusa sui soli dati del prompt',
          detail: 'Latenza minima e zero costi extra di ricerca quando tutti gli elementi sono già forniti nella pratica.'
        }
      },
      code: {
        title: 'Attivazione combinata degli strumenti nativi Google nella richiesta API',
        lines: [
          'config: {',
          '  tools: [',
          '    { googleSearch: {} },',
          '    { urlContext: {} },',
          '    { codeExecution: {} }',
          '  ]',
          '}',
          '// Nella risposta: res.candidates[0].groundingMetadata contiene fonti e citazioni web'
        ],
        note: 'Non serve scrivere né mantenere alcuno scraper web o server Python esterno: l\'esecuzione avviene interamente lato Google.'
      },
      example: {
        title: 'Verifica in dieci secondi di un fornitore estero con ricerca web e calcolo indici',
        text: 'Un buyer passa a un servizio Gemini l\'URL del bilancio pubblico di un nuovo fornitore. Grazie a <strong>URL Context</strong> e <strong>Grounding con Google Search</strong> il modello raccoglie i dati ufficiali e le notizie recenti, poi attiva <strong>Code Execution</strong> in Python per calcolare esattamente gli indici di liquidità e indebitamento senza errori di arrotondamento, allegando tutti i link verificabili.'
      },
      table: {
        title: 'Bussola di scelta tra i quattro strumenti nativi della Gemini API',
        headers: ['Strumento nativo', 'Problema che elimina', 'Cosa restituisce oltre al testo', 'Quando non va attivato'],
        rows: [
          ['Grounding con Google Search', 'Conoscenza ferma alla data di training del modello', 'Metadati con query, URL fonti e mappa citazioni', 'Su analisi che devono restare chiuse ai soli documenti privati'],
          ['Grounding con Google Maps', 'Indirizzi inventati, locali chiusi o geografia imprecisa', 'Riferimenti a luoghi certificati, orari e coordinate', 'Quando non esiste alcuna componente geografica o logistica'],
          ['URL Context', 'Costruire scraper fragili per leggere pagine web note', 'Analisi diretta fino a venti URL passati nel prompt', 'Su portali interni chiusi dietro login aziendale o VPN privata'],
          ['Code Execution (Python)', 'Errori di calcolo aritmetico o statistico a memoria', 'Codice Python generato ed esito numerico dell\'esecuzione', 'Se il calcolo è fisso e già scritto nel tuo backend applicativo']
        ]
      },
      choice: {
        choice: 'Abilitare Code Execution ogni volta che il modello deve fare calcoli su dati non strutturati e Grounding con Search ogni volta che contano fatti esterni aggiornati.',
        alternative: 'Lasciare che il modello calcoli percentuali e totali a parole o risponda su leggi e prezzi attuali affidandosi alla sola memoria interna.',
        why: 'Sostituisce la stima linguistica con l\'esecuzione matematica reale in Python e ancora i fatti al web vivo con fonti esplicite.',
        tradeoff: 'Il Grounding web comporta una voce di costo dedicata sulle query eseguite e aggiunge uno o due secondi di latenza alla risposta.'
      }
    },
    {
      id: 'm3c4',
      title: 'Files API, Context Caching e Batch API per grandi volumi multimodali',
      paragraphs: [
        'Finché si inviano brevi testi o una singola fotografia leggera, incorporare i byte direttamente nel corpo della richiesta HTTP è semplice e immediato. Appena però il flusso tocca registrazioni di riunioni da un\'ora, filmati di ispezione impiantistica o manuali PDF da centinaia di megabyte, codificare tutto in Base64 a ogni domanda diventa insostenibile. Si saturano i limiti di dimensione del pacchetto di rete e si costringe il server a ritrasmettere gli stessi byte decine di volte.',
        'La <strong>Files API</strong> di Google AI Studio e Gemini API nasce proprio per sganciare il trasporto dei file pesanti dalle singole chiamate di ragionamento. Il backend carica una sola volta il video, l\'audio lungo o il fascicolo PDF ottenendo un riferimento URI protetto, mantenuto temporaneamente per quarantotto ore sui sistemi Google. Tutte le domande successive inviano soltanto quel riferimento leggero, azzerando i tempi di ricaricamento e il consumo inutile di banda.',
        'Quando sullo stesso file caricato — o sullo stesso blocco massiccio di istruzioni e codice — occorre porre molte domande ravvicinate, la Files API si sposa con il <strong>Context Caching esplicito</strong>. Creando un oggetto di cache con una durata programmata Time-To-Live, Gemini pre-calcola una volta sola la rappresentazione interna dei token multimodali. Le interrogazioni seguenti saltano la rilettura pesante, rispondono molto più in fretta e beneficiano di una tariffa fortemente scontata sui token memorizzati.',
        'Per chiudere il cerchio sui grandi volumi asincroni interviene infine la <strong>Batch API</strong>. L\'applicazione prepara un file in formato JSON Lines in cui ogni riga rappresenta una pratica completa — arricchita con URI multimodali e JSON Schema — e sottomette un unico lavoro di lotto. Google smaltisce migliaia di richieste in parallelo entro ventiquattro ore applicando il <strong>cinquanta per cento di sconto</strong>, per poi restituire un tracciato ordinato pronto da versare nel gestionale.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'DIAGRAMMA DI FLUSSO',
        title: 'Catena multimodale ad alto volume: Files API, Context Caching e Batch API',
        caption: 'Come elaborare centinaia di video, audio o PDF pesanti tagliando banda di rete e dimezzando la fattura.',
        nodes: [
          { icon: 'cloud', tone: 'blue', step: '1 · UPLOAD UNICO', title: 'Caricamento su Files API', input: 'Video, audio lungo o PDF voluminoso', action: 'Trasferisce i byte una volta sola evitando pesanti codifiche Base64 a ogni chiamata', output: 'Riferimento leggero URI valido 48 ore' },
          { icon: 'bolt', tone: 'amber', step: '2 · PREFISSO CALDO', title: 'Context Caching esplicito', input: 'URI file + griglia regole fissa', action: 'Memorizza i token già letti con durata TTL scelta per decine di domande consecutive', output: 'Forte sconto e risposta accelerata' },
          { icon: 'db', tone: 'green', step: '3 · LOTTO NOTTURNO', title: 'Esecuzione su Batch API', input: 'File JSONL con migliaia di pratiche', action: 'Smaltisce il carico entro 24 ore su quote separate senza rallentare gli utenti attivi', output: 'Risultati JSON al 50% di sconto' },
          { icon: 'lock', tone: 'slate', step: '4 · PULIZIA', title: 'Scrittura su ERP e revoca URI', input: 'Tracciato finale validato', action: 'Importa le righe nel database e cancella subito file temporanei e cache non più usate', output: 'Zero costi orari residui' }
        ]
      },
      formulas: [
        {
          title: 'Punto di pareggio del Context Caching esplicito su un file multimodale',
          expr: 'Conviene la cache esplicita quando: Risparmio su N letture scontate > Costo iniziale creazione + Costo orario di sosta TTL',
          example: 'Un video tecnico da 300.000 token interrogato una sola volta non richiede cache esplicita. Se un team o una pipeline gli pone 25 domande in trenta minuti, la cache abbatte oltre il 70% della spesa complessiva e dimezza l\'attesa.'
        }
      ],
      example: {
        title: 'Analisi di duecento ore di telefonate di assistenza clienti senza bloccare i sistemi',
        text: 'Un call center carica a fine giornata le registrazioni audio tramite <strong>Files API</strong>, fissa in cache la griglia di valutazione qualità da quindicimila token e sottomette un unico lavoro alla <strong>Batch API</strong>. Durante la notte Gemini estrae per ogni chiamata motivo del contatto, sentimento ed esito in JSON tipizzato a metà prezzo, cancellando poi i file temporanei dopo l\'importazione.'
      },
      table: {
        title: 'Architettura di trasporto ed elaborazione in base a peso file e urgenza',
        headers: ['Scenario operativo', 'Metodo di invio dati', 'Meccanismo di costo e quota', 'Regola di pulizia a fine ciclo'],
        rows: [
          ['Immagine o PDF piccolo (< 15 MB) una tantum', 'Dati inline nella singola chiamata API', 'Tariffa sincrona standard; zero stato residuo', 'Nessuna pulizia richiesta lato server'],
          ['Video, audio lungo o PDF interrogato più volte', 'Upload preliminare tramite Files API (URI)', 'Zero ri-upload; scadenza automatica a 48 ore', 'Cancellare esplicitamente l\'URI appena chiusa la pratica'],
          ['Corpus fisso > 32k token letto decine di volte/ora', 'Files API + Context Caching esplicito con TTL', 'Forte sconto sui token letti + piccolo canone orario', 'Impostare un TTL sobrio per non pagare ore a vuoto'],
          ['Migliaia di documenti o righe senza utente in attesa', 'File JSONL inviato alla Batch API asincrona', '50% di sconto netto e quote separate dal traffico live', 'Verificare gli stati riga per riga prima di scrivere su DB']
        ]
      },
      choice: {
        choice: 'Passare sempre dalla Files API sopra i pochi megabyte o dalla seconda domanda sullo stesso file, abbinando Context Caching sulle sessioni intense e Batch API sul back-office.',
        alternative: 'Spedire grandi payload codificati in Base64 dentro chiamate sincrone ripetute una dopo l\'altra.',
        why: 'Elimina colli di bottiglia di rete, errori di memoria sul tuo server e sprechi economici sulla rilettura degli stessi token.',
        tradeoff: 'Richiede di gestire nel codice lo stato di elaborazione attiva dei video caricati e la cancellazione ordinata delle risorse temporanee.'
      }
    },
    {
      id: 'm3c5',
      title: 'Gemini Live API: sessioni vocali e visive full-duplex su WebSocket e WebRTC',
      paragraphs: [
        'Le classiche applicazioni vocali costruite a catena — un modulo che trascrive la voce in testo, un modello che legge il testo, un sintetizzatore che rilegge la risposta — soffrono di due difetti gravi. Accumulano tre o quattro secondi di silenzio innaturale a ogni battuta e perdono completamente l\'intonazione, le esitazioni, i rumori ambientali e ciò che l\'utente sta inquadrando con la fotocamera. La <strong>Gemini Live API</strong> supera questa architettura a staffetta con uno streaming multimodale nativo da estremo a estremo.',
        'Aprendo una sessione persistente, dispositivo e modello scambiano senza sosta pacchetti audio PCM, fotogrammi video dalla fotocamera o catture dello schermo insieme a eventi di controllo. La conversazione è autenticamente <strong>full-duplex</strong> con rilevamento automatico dell\'attività vocale VAD. Se l\'utente interrompe l\'assistente a metà frase dicendo «fermati, guarda questo cavo rosso», Gemini arresta subito l\'audio generato, invia il segnale di interruzione al client e ricalibra la risposta sul nuovo fotogramma.',
        'Anche dentro una sessione vocale in tempo reale restano pienamente operativi gli strumenti esterni come il <strong>Function Calling</strong> e il Grounding. Mentre dialoga con un manutentore davanti a un macchinario aperto, il modello può invocare in sottofondo una funzione per leggere lo storico guasti della matricola inquadrata. Può inoltre registrare a sistema i valori dettati a voce dall\'operatore. Tutto il flusso procede così a mani libere, senza mai interrompere l\'ispezione fisica per digitare su una tastiera.',
        'Sul piano dell\'architettura di rete e sicurezza la scelta del trasporto segue una regola ferrea. Nelle connessioni tra server, come un centralino vocale ospitato su Cloud Run, lo standard naturale è una sessione <strong>WebSocket</strong> autenticata sul backend. Quando invece a trasmettere audio e video è il browser o il telefono dell\'utente, la chiave API principale non deve mai scendere sul dispositivo. Si staccano dal proprio server <strong>token effimeri</strong> monouso a scadenza breve, oppure si interpone un canale <strong>WebRTC</strong> capace di assorbire eco acustico e reti mobili instabili.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'DIAGRAMMA DI FLUSSO',
        title: 'Sessione vocale e visiva Gemini Live API senza esporre chiavi sul telefono',
        caption: 'Come l\'utente parla, inquadra un guasto e interrompe l\'assistente in meno di un secondo in piena sicurezza.',
        nodes: [
          { icon: 'user', tone: 'slate', step: '1 · BADGE UTENTE', title: 'Richiesta avvio dal dispositivo', input: 'Tecnico loggato su smartphone', action: 'Chiede al tuo backend Cloud Run di aprire una sessione senza avere alcuna API key locale', output: 'Identità utente verificata' },
          { icon: 'lock', tone: 'blue', step: '2 · BIGLIETTO BREVE', title: 'Token effimero o ponte WebRTC', input: 'Chiave master custodita su server', action: 'Cloud Run stacca un Ephemeral Token monouso a vita breve oppure media il flusso WebRTC', output: 'Canale Live aperto a rischio zero' },
          { icon: 'phone', tone: 'green', step: '3 · FULL-DUPLEX', title: 'Flusso continuo voce + fotocamera', input: 'Audio PCM e frame video live', action: 'Gemini vede, ascolta e invoca Function Calling sul gestionale mentre l\'operatore ha le mani occupate', output: 'Risposta vocale in 0,5 secondi' },
          { icon: 'alert', tone: 'amber', step: '4 · BARGE-IN', title: 'Interruzione naturale a metà frase', input: 'L\'utente parla sopra l\'assistente', action: 'Al segnale interrupted=true l\'app svuota subito l\'audio in coda e riascolta il nuovo dettaglio', output: 'Zero voci accavallate' }
        ]
      },
      formulas: [
        {
          title: 'Vantaggio di latenza percepita della Live API rispetto alla catena STT + LLM + TTS',
          expr: 'Latenza turno tradizionale (2,5 – 4,5 s) = Fine parlato + Trascrizione STT + Primo token LLM + Sintesi TTS vs Live API nativa (circa 0,4 – 0,8 s)',
          example: 'Eliminando i due passaggi intermedi di conversione in testo scritto, il tempo di reazione vocale scende sotto il secondo e conserva tono emotivo, accenti e contesto visivo.'
        }
      ],
      code: {
        title: 'Schema di sicurezza con token effimero per collegare un client alla Gemini Live API',
        lines: [
          '1. Browser/App mobile -> Chiede avvio sessione vocale al proprio backend Cloud Run autenticato',
          '2. Backend Cloud Run  -> Verifica utente e richiede a Gemini API un Ephemeral Token a breve scadenza',
          '3. Browser/App mobile -> Apre stream audio/video Live API col solo token effimero (zero API key esposte)',
          '4. Evento barge-in    -> Al segnale interrupted=true il client ferma subito il buffer audio in riproduzione'
        ],
        note: 'Svuotare immediatamente il buffer audio locale quando arriva il segnale di interruzione è il segreto per un dialogo naturale senza voci accavallate.'
      },
      table: {
        title: 'Scelta dell\'architettura per sessioni Gemini Live API in produzione',
        headers: ['Topologia di connessione', 'Protocollo consigliato', 'Come si protegge la chiave API', 'Caso d\'uso ideale'],
        rows: [
          ['Client browser/mobile con token effimero', 'WebSocket diretto o WebRTC client', 'Il backend emette un token monouso a scadenza breve', 'Tutor linguistici, simulatori colloquio e app consumer leggere'],
          ['Client mobile attraverso media gateway', 'WebRTC lato utente + WebSocket backend', 'La chiave o credenziale IAM resta chiusa su Cloud Run', 'Assistenza tecnica sul campo su reti 4G/5G instabili con tool'],
          ['Centralino telefonico o bot server-side', 'WebSocket persistente server-to-server', 'Secret Manager e identità di servizio sul server', 'Receptionist vocale telefonico e smistamento chiamate h24'],
          ['Prototipo rapido di laboratorio', 'Pannello Stream Realtime in AI Studio', 'Sessione autenticata del progettista nel browser', 'Collaudo immediato di voce, videocamera e condivisione schermo']
        ]
      },
      choice: {
        choice: 'Progettare le esperienze Gemini Live con token effimeri o proxy Cloud Run e gestione esplicita dello svuotamento audio sulle interruzioni.',
        alternative: 'Inserire la chiave Gemini API fissa nell\'app web per aprire il WebSocket dal browser o riprodurre l\'audio fino in fondo ignorando chi parla.',
        why: 'Impedisce il furto immediato della chiave da parte di chiunque ispezioni la pagina e rende la conversazione reattiva come tra due persone.',
        tradeoff: 'Richiede un piccolo endpoint di backend per autenticare l\'utente, staccare il token effimero e presidiare la durata massima della sessione.'
      }
    }
  ],
  caseStudy: {
    title: 'Dal bando cartaceo al controllo vocale in magazzino: due contratti Gemini API progettati in AI Studio',
    context: 'Un\'azienda di distribuzione ricambi industriali vuole risolvere due colli di bottiglia: l\'ufficio acquisti impiega venti minuti a caricare a mano ogni listino PDF dei fornitori esteri, mentre gli addetti all\'accettazione merce perdono tempo a posare i pacchi per compilare al PC le segnalazioni di imballo danneggiato.',
    steps: [
      {
        label: '1. Contratto Structured Outputs per i listini PDF',
        detail: 'In Google AI Studio l\'analista mette a punto su Gemini 3.8 Flash uno schema JSON rigoroso con codici articolo, valute validate tramite enum e Thinking Budget a 256 token, abilitando Code Execution per verificare che sconti e prezzi netti quadrino al centesimo.'
      },
      {
        label: '2. Automazione massiva su Files API e Batch API',
        detail: 'I listini stagionali da centinaia di pagine vengono caricati tramite Files API ed elaborati di notte con la Batch API al cinquanta per cento di sconto, depositando al mattino righe già validate per l\'ERP.'
      },
      {
        label: '3. Postazione a mani libere con Gemini Live API',
        detail: 'Per la banchina di scarico viene prototipata in Stream Realtime una sessione Gemini Live: l\'operatore inquadra col telefono l\'etichetta e il collo ammaccato parlando a voce alta, mentre il modello invoca via Function Calling l\'apertura del reclamo.'
      },
      {
        label: '4. Blindatura delle chiavi con token effimeri',
        detail: 'Prima del rilascio agli operatori, la chiave di laboratorio viene rimossa da ogni client e sostituita da un microservizio su Cloud Run che autentica il badge aziendale ed emette token effimeri di sessione.'
      }
    ],
    outcome: 'Il caricamento dei listini fornitori scende da giorni a pochi minuti di verifica sulle sole anomalie segnalate, le contestazioni di magazzino vengono registrate in trenta secondi a mani libere con foto e dati tipizzati e nessuna chiave API è esposta sui dispositivi.'
  },
  firstMoves: [
    'Prima di scrivere codice applicativo che chiama Gemini, costruisci sempre il prototipo completo in Google AI Studio e salvalo con almeno dieci casi reali di collaudo.',
    'Sostituisci oggi stesso ogni richiesta testuale del tipo «rispondi in JSON» con uno Structured Output dotato di JSON Schema formale, campi obbligatori ed enumerazioni chiuse.',
    'Separa sempre ciò che appartiene alle System Instructions fisse da ciò che arriva dall\'input variabile dell\'utente, trattando il secondo come dato non fidato.',
    'Attiva lo strumento nativo Code Execution Python in tutte le chiamate in cui il modello deve sommare importi, calcolare margini o confrontare soglie numeriche.',
    'Non codificare mai file audio, video o PDF pesanti in Base64 dentro chiamate ripetute: caricali una volta sola tramite Files API e riutilizza l\'URI restituito.',
    'Quando collaudi un flusso vocale o visivo, apri prima Stream Realtime in Google AI Studio per testare a costo zero la resa con microfono e condivisione schermo.',
    'Vieta tassativamente le chiavi Gemini API statiche nel codice browser o mobile: usa chiamate dal tuo backend oppure token effimeri a scadenza breve per la Live API.'
  ]
};

module.exports = { m3 };
