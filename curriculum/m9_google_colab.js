'use strict';

// Modulo 9 — Google Colab e Colab Enterprise: notebook Python, GPU/TPU, Data Science Agent e MLOps
const m9 = {
  id: 'm9',
  number: 9,
  code: 'Modulo 9',
  title: 'Google Colab e Colab Enterprise: notebook Python, GPU cloud, Data Science Agent e MLOps',
  question: 'Quando conviene aprire un notebook Google Colab invece di scrivere un microservizio, come si governano GPU e Compute Units senza perdere dati nei runtime effimeri e quando occorre passare a Colab Enterprise su Google Cloud?',
  minutes: 50,
  summary: 'Google Colab è il banco di calcolo elastico dell\'ecosistema Google AI: una macchina Linux temporanea con Python, librerie scientifiche e acceleratori GPU o TPU già pronti nel browser o pilotabili da terminale e da Antigravity. Permette di esplorare dati con il Data Science Agent, calcolare milioni di embedding in pochi secondi, collaudare la Gemini API su centinaia di casi reali e rifinire modelli aperti come Gemma 3 senza comprare schede grafiche. La regola fondamentale è separare il calcolo effimero dalla persistenza su Drive o Cloud Storage e custodire le chiavi nei Colab Secrets. Quando subentrano dati riservati, reti private VPC, permessi IAM o esecuzioni schedulate notturne, il lavoro passa senza attriti a Colab Enterprise dentro Vertex AI e BigQuery Studio.',
  chapters: [
    {
      id: 'm9c1',
      title: 'Anatomia di Google Colab: runtime effimeri, persistenza e Colab Secrets',
      paragraphs: [
        'Nella catena degli strumenti Google AI capita spesso un lavoro troppo pesante per il portatile o per i sei minuti di Apps Script, ma troppo esplorativo per giustificare subito un servizio su Cloud Run. Convertire tremila PDF scansionati in testo pulito, calcolare le somiglianze tra centomila righe di catalogo o verificare un prompt Gemini su cinquecento casi storici richiede un laboratorio elastico. <strong>Google Colab</strong> risponde esattamente a questo bisogno fornendo in pochi secondi una macchina virtuale Linux ospitata da Google e guidata tramite un quaderno interattivo di celle Python e testo.',
        'Per usare Colab senza brutte sorprese bisogna capire la natura <strong>effimera del suo runtime</strong>. Ogni volta che premi Connetti, Google ti assegna un contenitore fresco con Python, PyTorch, CUDA e l\'SDK <em>google-genai</em> già installati. Lo spazio di lavoro locale, montato nella cartella <em>/content</em>, è velocissimo ma temporaneo. Se chiudi la scheda a lungo, superi il limite orario della sessione o cambi tipo di acceleratore hardware, la macchina viene distrutta e tutto ciò che stava solo in <em>/content</em> sparisce per sempre.',
        'La disciplina operativa separa quindi nettamente il documento dal motore e i file temporanei dai risultati. Il file del quaderno con estensione <em>.ipynb</em> vive al sicuro su Google Drive o in un repository GitHub. Gli artefatti prodotti durante il calcolo vanno invece salvati progressivamente montando una cartella dedicata di Drive o scrivendo su un bucket Cloud Storage. Anche da <strong>Google AI Studio</strong> puoi passare a Colab con un solo clic tramite l\'esportazione diretta del codice, trovando il tuo prototipo già pronto per essere eseguito su lotti di dati reali.',
        'Un errore classico nei notebook condivisi tra colleghi è incollare le chiavi API in chiaro dentro la prima cella di codice. Quando quel file viene inviato o salvato su GitHub, la chiave viaggia insieme al testo e alle stampe salvate sotto le celle. Colab risolve il problema alla radice con il pannello laterale <strong>Colab Secrets</strong>. Salvi la chiave <em>GEMINI_API_KEY</em> nel tuo caveau personale, attivi l\'interruttore solo per i quaderni fidati e la leggi in Python senza mai scriverla nel file condiviso.'
      ],
      diagram: {
        kind: 'compare',
        badge: 'DISEGNO ARCHITETTURALE',
        title: 'Anatomia di una sessione Colab: zona effimera contro zona persistente',
        caption: 'Tutto ciò che vive nella macchina virtuale scompare a fine sessione; sopravvive solo ciò che sincronizzi fuori.',
        bridge: { label: 'PONTE CHECKPOINT OGNI 5–10 MIN', detail: 'Estrai gli archivi in /content per sfruttare il disco SSD locale, ma salva risultati e progressi su Drive o Cloud Storage.' },
        zones: [
          {
            icon: 'alert',
            tone: 'red',
            badge: 'ZONA VOLATILE · SI CANCELLA',
            title: 'Macchina virtuale temporanea',
            items: [
              'RAM Python: variabili, liste e DataFrame in memoria',
              'Cartella locale /content: file estratti e calcoli intermedi',
              'Sessione GPU/CPU: distrutta per inattività o cambio hardware'
            ],
            rule: 'Non affidare mai ore di elaborazione solo alla memoria locale.'
          },
          {
            icon: 'lock',
            tone: 'green',
            badge: 'ZONA PERSISTENTE · AL SICURO',
            title: 'Storage esterno e caveau segreti',
            items: [
              'Google Drive montato (/content/drive) e bucket Cloud Storage',
              'Quaderno .ipynb custodito su Drive o versionato su GitHub',
              'Colab Secrets (userdata): chiavi API isolate dall\'esportazione'
            ],
            rule: 'Scrivi qui checkpoint incrementali, CSV finali e token.'
          }
        ]
      },
      formulas: [
        {
          title: 'Bilancio di sopravvivenza dei dati in una sessione effimera',
          expr: 'Lavoro massimo perso in caso di disconnessione = Tempo trascorso dall\'ultimo checkpoint salvato su Drive o Cloud Storage',
          example: 'Se un processo di estrazione su 2.000 documenti dura 90 minuti e salva su Drive ogni 100 documenti, un arresto improvviso del runtime al minuto 80 fa perdere al massimo 4,5 minuti di calcolo invece dell\'intera ora e mezza.'
        }
      ],
      code: {
        title: 'Lettura sicura di GEMINI_API_KEY dai Colab Secrets e salvataggio incrementale',
        lines: [
          'from google.colab import userdata, drive',
          'from google import genai',
          '',
          'drive.mount("/content/drive")',
          'client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))',
          'resp = client.models.generate_content(model="gemini-3.8-flash", contents="Sintetizza il lotto 1")'
        ],
        note: 'Il caveau userdata risponde solo alle sessioni interattive aperte dall\'utente proprietario nel browser: se un collega apre una copia del tuo notebook, il codice usa automaticamente la sua chiave personale e non la tua.'
      },
      example: {
        title: 'Dal prototipo singolo in AI Studio al collaudo su 400 fatture reali',
        text: 'Un responsabile amministrativo mette a punto in Google AI Studio uno schema JSON che estrae imponibile, aliquota IVA e codice fornitore da una fattura PDF. Funziona bene su tre esempi scelti a mano, ma prima di integrarlo nel gestionale vuole sapere se regge su <strong>quattrocento fatture sporche dell\'ultimo anno</strong>. Esporta lo snippet in Google Colab, monta la cartella Drive con i PDF, legge la chiave dal pannello Secrets e lancia un ciclo Python che salva una riga CSV su Drive ogni venti documenti elaborati. In dodici minuti ottiene una tabella completa degli errori e scopre due casi di fatture multi-pagina da gestire nello schema.'
      },
      table: {
        title: 'Dove vivono codice, stato e file durante una sessione Google Colab',
        headers: ['Elemento', 'Dove risiede fisicamente', 'Sopravvive al riavvio del runtime?', 'Regola pratica di igiene'],
        rows: [
          ['Variabili Python in memoria', 'RAM della macchina virtuale attiva', 'No, azzerate a ogni riavvio o cambio GPU', 'Non affidare mai risultati lunghi solo a liste in RAM'],
          ['Disco locale /content', 'Disco scratch SSD del contenitore', 'No, cancellato alla chiusura della sessione', 'Usalo come banco veloce per decomprimere archivi pesanti'],
          ['File notebook .ipynb', 'Google Drive o repository GitHub', 'Sì, salvato nel cloud documentale', 'Pulisci gli output sensibili prima di condividere il file'],
          ['Cartella montata /content/drive', 'Il tuo Google Drive personale', 'Sì, persistente tra tutte le sessioni', 'Scrivi qui checkpoint periodici, modelli e tabelle finali'],
          ['Colab Secrets (userdata)', 'Caveau cifrato legato al tuo account', 'Sì, privato e mai esportato nel file .ipynb', 'Nega sempre l\'accesso ai segreti sui notebook scaricati da terzi']
        ]
      },
      choice: {
        choice: 'Copiare gli archivi zip dal Drive montato al disco locale /content all\'inizio dello script, elaborarli in locale e ricopiare su Drive solo i file finali e i checkpoint.',
        alternative: 'Leggere e scrivere decine di migliaia di piccoli file direttamente dentro il percorso montato /content/drive.',
        why: 'Il collegamento di rete verso Google Drive ha un\'ottima banda sui file grandi ma soffre di forte latenza quando apre migliaia di micro-file uno per uno, rallentando anche di dieci volte la GPU.',
        tradeoff: 'Richiede due righe iniziali di decompressione su /content e l\'accortezza di sincronizzare periodicamente gli output sul Drive persistente.'
      }
    },
    {
      id: 'm9c2',
      title: 'GPU, TPU, Compute Units e uso da terminale con CLI e MCP',
      paragraphs: [
        'Il secondo superpotere di Google Colab è l\'accesso elastico ad <strong>acceleratori hardware dedicati</strong> che su una workstation locale costerebbero migliaia o decine di migliaia di euro. Dal menu Runtime puoi passare in pochi istanti da una semplice CPU a schede grafiche NVIDIA come <strong>T4, L4, G4 Blackwell, A100 o H100</strong>, fino ai chip proprietari Google <strong>TPU</strong>. Attenzione però a distinguere sempre la memoria di sistema RAM dalla memoria video <strong>VRAM</strong> della scheda grafica: è la VRAM a decidere se i pesi di un modello aperto entrano nella scheda o vanno in errore.',
        'Sui piani Colab Pro, Pro+ e negli abbonamenti <strong>Google AI Pro e Google AI Ultra</strong> trovi una dotazione mensile di unità di calcolo cumulabili fino a novanta giorni. Colab non fattura in euro fissi all\'ora ma scala <strong>Compute Units</strong> a velocità diversa secondo l\'hardware allocato. Una scheda L4 da 24 gigabyte di VRAM consuma meno di due unità all\'ora e offre un ottimo equilibrio tra avvio rapido, memoria e costo. Schede di fascia estrema come A100, H100 o G4 da 96 gigabyte consumano invece molte più unità a parità di tempo.',
        'Poiché il pool hardware di Colab consumer è condiviso a livello globale, la disponibilità della singola scheda risponde alla domanda del momento. Un flusso ben progettato non dà mai per scontato di ottenere sempre una H100 al primo colpo. All\'avvio interroga quale scheda è stata realmente assegnata col comando <em>nvidia-smi</em> e adatta di conseguenza la dimensione del lotto alla VRAM rilevata. Appena finito il lavoro pesante, disconnettere subito il runtime ferma all\'istante il consumo di unità.',
        'Colab non è più confinato a una scheda aperta nel browser. Google mette oggi a disposizione lo strumento ufficiale da riga di comando <strong>google-colab-cli</strong>, l\'estensione per VS Code, il server <strong>colab-mcp</strong> e l\'integrazione diretta come Skill per gli agenti di <strong>Google Antigravity</strong>. Dal tuo terminale o tramite un agente puoi accendere in remoto una macchina con GPU e spedirle uno script pesante di trascrizione audio o embedding. Ritiri poi il file dei risultati e spegni subito la macchina remota, lasciando silenziosa la ventola del portatile.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'CICLO COMPUTE UNITS',
        title: 'Disciplina in quattro passi per usare GPU cloud senza sprechi',
        caption: 'Le Compute Units scorrono per ogni minuto di allocazione: accendi l\'acceleratore solo sul calcolo matriciale vero.',
        nodes: [
          { icon: 'code', tone: 'slate', step: '1 · PREPARA SU CPU', title: 'Debug a costo zero', input: 'Dati campione e codice grezzo', action: 'Collauda lettura file, pulizia Pandas e logica senza GPU attiva', output: 'Script pulito pronto al lancio' },
          { icon: 'gpu', tone: 'blue', step: '2 · AGGANCIA GPU', title: 'Switch L4 o lancio CLI', input: 'Job vettoriale o addestramento', action: 'Seleziona GPU L4 o lancia google-colab-cli e verifica VRAM con nvidia-smi', output: 'Batch calibrato sulla VRAM reale' },
          { icon: 'bolt', tone: 'amber', step: '3 · CALCOLO PIENO', title: 'Saturazione acceleratore', input: 'Lotto completo di documenti o pesi', action: 'Esegue embedding, OCR o QLoRA salvando checkpoint su storage esterno', output: 'Artefatti finali depositati' },
          { icon: 'check', tone: 'green', step: '4 · SPEGNI SUBITO', title: 'Rilascio immediato VM', input: 'Conferma scrittura risultati', action: 'Disconnette ed elimina il runtime fermando all\'istante l\'addebito CU', output: 'Budget preservato per nuovi lotti' }
        ]
      },
      formulas: [
        {
          title: 'Autonomia oraria delle Compute Units e costo effettivo per lotto',
          expr: 'Ore disponibili = Saldo Compute Units / Consumo orario hardware (CU/ora)   ·   Costo in CU del job = (Minuti di allocazione / 60) * CU/ora',
          example: 'Con 200 Compute Units mensili incluse nel piano e un runtime GPU L4 che consuma circa 1,94 CU/ora ottieni oltre 103 ore di calcolo GPU. Un job batch di embedding che dura 6 minuti consuma appena 0,194 unità, a patto di spegnere subito il runtime a fine script.'
        }
      ],
      code: {
        title: 'Verifica GPU in Python ed esecuzione remota one-shot con google-colab-cli',
        lines: [
          '# 1. Da terminale locale o agente: lancia job su GPU L4 passando il segreto via --env e spegni a fine corsa',
          'colab run embed_catalogo.py --gpu L4 --env GEMINI_API_KEY="$GEMINI_API_KEY"',
          '',
          '# 2. Dentro una cella Colab: controlla sempre scheda e VRAM effettivamente assegnate',
          '!nvidia-smi --query-gpu=name,memory.total --format=csv'
        ],
        note: 'Quando esegui Colab in modalità headless da terminale tramite google-colab-cli, il pannello grafico Secrets del browser non è attivo: passa sempre i token necessari con il flag --env e termina la sessione a lavoro concluso.'
      },
      table: {
        title: 'Profili hardware tipici in Google Colab e casi d\'uso consigliati',
        headers: ['Profilo Runtime', 'Risorse indicative', 'Velocità di consumo CU', 'Quando sceglierlo senza sprechi'],
        rows: [
          ['CPU Standard / High-RAM', 'Da 2 a 12+ core CPU, zero VRAM GPU', 'Minima', 'Pulizia tabelle Pandas, chiamate HTTP alla Gemini API, test logici'],
          ['GPU NVIDIA T4', '16 GB VRAM, fascia ingresso economica', 'Bassa (circa 1,2 CU/ora)', 'Inferenza leggera, Whisper audio, OCR PDF, primi esperimenti PyTorch'],
          ['GPU NVIDIA L4', '24 GB VRAM, 12 core CPU, ~52 GiB RAM', 'Media-bassa (circa 1,9 CU/ora)', 'Punto ottimo per embedding massivi, Gemma 3 quantizzato e LoRA veloce'],
          ['GPU A100 / H100 / G4', '40–96 GB VRAM ad altissima banda', 'Alta (da 5 a oltre 10 CU/ora)', 'Addestramento fine-tuning pesante, contesti lunghi su modelli aperti grandi'],
          ['Google Cloud TPU (v5e / v6e)', 'Acceleratore matriciale JAX / PyTorch XLA', 'Media-alta', 'Ricerca su tensori massivi ottimizzati specificamente per librerie XLA']
        ]
      },
      choice: {
        choice: 'Sviluppare e testare tutta la logica di pulizia dati e lettura file su runtime CPU gratuito, commutando su GPU L4 o A100 solo nel momento in cui parte il vero ciclo di calcolo matriciale.',
        alternative: 'Accendere subito una GPU A100 e tenerla allocata per due ore mentre si scrive il codice, si leggono i messaggi di errore e si cercano le colonne giuste del CSV.',
        why: 'Le Compute Units si consumano per ogni minuto in cui la macchina GPU resta riservata a te, anche se la scheda grafica è ferma allo zero per cento mentre rifletti davanti allo schermo.',
        tradeoff: 'Il passaggio da CPU a GPU riavvia la macchina virtuale, quindi lo script deve essere ordinato dall\'alto in basso per rieseguire le importazioni in modo pulito.'
      }
    },
    {
      id: 'm9c3',
      title: 'Gemini in Colab e Data Science Agent: analisi autonoma dai dati grezzi',
      paragraphs: [
        'Storicamente i quaderni Jupyter creavano una barriera netta tra chi conosceva a memoria le librerie statistiche Python e chi possedeva invece la conoscenza del business. Con l\'integrazione profonda di <strong>Gemini dentro Google Colab</strong> e soprattutto con il <strong>Data Science Agent</strong>, questa frizione crolla. Non si tratta di un semplice autocompletamento di singole righe, ma di un agente analitico capace di orchestrare un\'intera indagine esplorativa dentro il quaderno.',
        'Il flusso parte caricando uno o più file CSV, Excel, JSON o Parquet — oppure collegando un Foglio Google — e descrivendo in linguaggio naturale l\'obiettivo dell\'indagine. Ad esempio: individuare quali famiglie di prodotto perdono margine dopo gli sconti promozionali, controllare la stagionalità e costruire un modello predittivo di riacquisto. Il <strong>Data Science Agent</strong> ispeziona prima le intestazioni e i tipi reali delle colonne, poi formula un piano visibile di passaggi analitici che puoi approvare o correggere prima dell\'esecuzione.',
        'Una volta avviato, l\'agente genera le celle di codice, le esegue realmente nel kernel Python di Colab, legge le tabelle e i grafici risultanti e interpreta i numeri emersi. Se incontra date formattate male, valori nulli o un errore di libreria, legge il <em>traceback</em> Python e <strong>corregge autonomamente la cella</strong> finché l\'esecuzione fila liscia. A differenza di una chat testuale che tira a indovinare le somme, qui ogni numero stampato nel rapporto finale proviene da calcoli deterministici eseguiti da Pandas, Polars o Scikit-Learn.',
        'L\'enorme vantaggio rispetto a un foglio elettronico tradizionale è la <strong>riproducibilità trasparente</strong>. Ogni trasformazione resta scritta in chiaro nelle celle del notebook: un analista o un revisore può leggere esattamente quale filtro ha escluso le righe anomale e rilanciare lo stesso quaderno il mese successivo sul nuovo file vendite. In chiusura, Colab permette anche di montare in dieci righe una piccola interfaccia interattiva con librerie come Gradio per far provare il modello a un collega prima ancora di coinvolgere lo sviluppo web.'
      ],
      diagram: {
        kind: 'flow',
        badge: 'FLUSSO AGENTE ANALITICO',
        title: 'Come opera il Data Science Agent dentro il kernel Python di Colab',
        caption: 'Nessuna somma indovinata a testo: ogni numero nasce da codice Python eseguito, verificato e auto-corretto.',
        nodes: [
          { icon: 'doc', tone: 'blue', step: '1 · PIANO VISIBILE', title: 'Lettura schema e obiettivo', input: 'CSV, Parquet o Sheets + quesito', action: 'Ispeziona le colonne reali e propone i passi analitici da approvare', output: 'Scaletta di indagine validata' },
          { icon: 'shield', tone: 'amber', step: '2 · AUDIT DATI', title: 'Controllo igiene tabellare', input: 'Dataset grezzo importato', action: 'Misura nulli, duplicati, tipi errati e valori fuori scala prima dei grafici', output: 'Tabella pulita e documentata' },
          { icon: 'code', tone: 'slate', step: '3 · AUTO-CORREZIONE', title: 'Esecuzione e cura traceback', input: 'Celle Pandas / Scikit-Learn', action: 'Esegue nel kernel; se emerge un errore legge lo stack trace e riscrive la cella', output: 'Statistiche e modelli verificati' },
          { icon: 'check', tone: 'green', step: '4 · CONSEGNA CHIARA', title: 'Notebook ripetibile', input: 'Grafici e conclusioni', action: 'Lascia ogni filtro ispezionabile in chiaro per il mese successivo', output: 'Analisi certificata o demo Gradio' }
        ]
      },
      table: {
        title: 'Confronto tra strumenti Google per l\'analisi di un dataset tabellare o testuale',
        headers: ['Strumento', 'Forza principale', 'Limite strutturale', 'Scenario ideale'],
        rows: [
          ['Fogli Google + Gemini', 'Collaborazione immediata in griglia visiva', 'Soffre oltre centinaia di migliaia di righe o modelli ML complessi', 'Budget operativi, cruscotti condivisi, tabelle sotto 50.000 righe'],
          ['NotebookLM', 'Sintesi citata su testi, PDF e verbali', 'Non è progettato per regressioni statistiche su milioni di record', 'Dossier normativi, contratti, ricerca qualitativa multi-documento'],
          ['Colab + Data Science Agent', 'Esecuzione Python vera, grafici avanzati e ML', 'Sessione effimera legata al singolo esecutore', 'Esplorazione statistica profonda, clustering, pulizia e feature engineering'],
          ['BigQuery + Colab Enterprise', 'Scala a miliardi di righe senza spostare i dati', 'Richiede progetto Google Cloud con fatturazione e IAM', 'Data warehouse aziendale, serie storiche pluriennali e dati regolamentati']
        ]
      },
      choice: {
        choice: 'Chiedere sempre al Data Science Agent una cella preliminare di audit qualità dati (conteggio nulli, duplicati, estremi fuori scala e tipi colonna) prima di accettare qualsiasi grafico o previsione.',
        alternative: 'Saltare direttamente all\'addestramento del modello predittivo o al grafico riassuntivo fidandosi del dataset grezzo appena esportato dal gestionale.',
        why: 'Un codice Python impeccabile applicato a colonne dove i resi hanno segno sbagliato o i codici articolo hanno zeri iniziali troncati produce grafici eleganti ma decisioni aziendali disastrose.',
        tradeoff: 'Aggiunge tre minuti di verifica iniziale con l\'esperto di processo, che ripagano evitando ore di analisi costruite su premesse sporche.'
      }
    },
    {
      id: 'm9c4',
      title: 'Banco di collaudo AI: eval sistematiche, embedding GPU e fine-tuning di Gemma 3',
      paragraphs: [
        'Anche quando la tua applicazione finale girerà su Cloud Run o dentro Google Apps Script, Google Colab svolge un ruolo insostituibile durante il progetto: è il <strong>banco di collaudo scientifico</strong> per misurare e preparare i componenti AI. In Google AI Studio provi tre o quattro prompt a vista su singoli esempi. In Colab carichi invece duecento casi reali con la risposta attesa e misuri matematicamente se il nuovo prompt o modello migliora davvero sui casi difficili.',
        'Un secondo impiego ad altissimo rendimento riguarda la <strong>preparazione massiva di vettori ed estrazioni</strong>. Su una GPU L4 puoi calcolare in pochi minuti gli embedding semantici di cinquantamila schede tecniche, trascrivere centinaia di ore di audio o estrarre tabelle da archivi PDF scansionati. Il quaderno deposita alla fine un file Parquet pulito pronto da caricare nel database di produzione, senza mai appesantire i server applicativi.',
        'Colab è inoltre la palestra naturale per i modelli open-weight <strong>Gemma 3</strong>. Quando ti serve un classificatore ultra-specializzato ed eseguibile in autonomia senza costi per token, carichi Gemma 3 nella VRAM della GPU Colab con quantizzazione a 4 bit. Applichi poi un adattamento leggero <strong>LoRA o QLoRA</strong>: invece di riaddestrare miliardi di parametri, congeli il modello base e alleni solo sottili matrici aggiuntive da poche decine di megabyte.',
        'Prima di lanciare qualsiasi fine-tuning vale però una regola d\'oro di ingegneria economica: <strong>il fine-tuning insegna forma, stile e formato compatto, non fatti aziendali che cambiano ogni settimana</strong>. Per i fatti mutevoli servono Grounding o RAG. Il fine-tuning in Colab entra in campo solo dopo aver spremuto System Instructions e Structured Outputs, quando vuoi distillare un compito preciso dentro un modello piccolo e velocissimo.'
      ],
      diagram: {
        kind: 'decision',
        badge: 'ALBERO DECISIONALE',
        title: 'Prompting, Context Caching, RAG o Fine-Tuning LoRA in Colab?',
        caption: 'Parti sempre da una valutazione numerica su almeno 100 casi reali prima di salire di complessità.',
        gates: [
          { question: 'Con System Instructions, JSON Schema e 5 esempi Few-shot superi già il 95% sul set di test?', yesTarget: 'Fermati a Prompt + Structured Outputs', yesDetail: 'Soluzione più economica, immediata e semplice da aggiornare in esercizio.', noLabel: 'Precisione insufficiente o servono fonti → bivio 2' },
          { question: 'Molte richieste consecutive interrogano sempre lo stesso blocco stabile di manuali?', yesTarget: 'Attiva Context Caching su Gemini', yesDetail: 'Riduci costi e latenza sul prefisso ripetuto senza gestire un indice vettoriale.', noLabel: 'Corpus ampio o mutevole → bivio 3' },
          { question: 'I fatti aziendali cambiano ogni settimana o serve citare pagina e documento?', yesTarget: 'Costruisci RAG ed Embedding su GPU L4', yesDetail: 'Il fine-tuning non aggiorna i fatti: indicizza i testi e aggiorna solo i dati.', noLabel: 'Fatti stabili ma serve distillazione → bivio 4' },
          { question: 'Devi servire milioni di chiamate identiche a costo token zero su tuo hardware?', yesTarget: 'Fine-Tuning QLoRA 4-bit su Gemma 3', yesDetail: 'Allena in Colab adattatori leggeri per ottenere uno specialista compatto e veloce.', noLabel: 'Erogazione gestita cloud senza GPU proprie' }
        ],
        fallback: { title: 'Supervised Fine-Tuning su Vertex AI', detail: 'Imponi stile o formato proprietario rigoroso restando su endpoint serverless gestito.' }
      },
      formulas: [
        {
          title: 'Stima rapida della VRAM necessaria per caricare e adattare un modello aperto con QLoRA',
          expr: 'VRAM necessaria (GB) ≈ (Miliardi di parametri * 0,55 GB in 4-bit) + 2,5 GB per attivazioni, contesto e adattatori LoRA',
          example: 'Un modello Gemma 3 da 12 miliardi di parametri quantizzato a 4 bit richiede circa (12 * 0,55) + 2,5 = 9,1 GB di VRAM: entra comodamente nei 16 GB di una GPU T4 o con ampio margine per lotti più grandi nei 24 GB di una GPU L4.'
        }
      ],
      code: {
        title: 'Valutazione batch di un prompt con Structured Outputs su centinaia di casi in Colab',
        lines: [
          'import pandas as pd',
          'from google import genai',
          '',
          'df = pd.read_csv("/content/drive/MyDrive/eval/golden_200.csv")',
          'esiti = [valida_caso(client, r.input_testo, r.categoria_attesa) for _, r in df.iterrows()]',
          'print(f"Accuratezza verificata: {sum(esiti) / len(esiti):.1%}")'
        ],
        note: 'Per set superiori a qualche centinaio di esempi non urgenti, invia il file JSONL tramite la Batch API di Gemini direttamente da Colab dimezzando del 50% il costo in token della valutazione.'
      },
      table: {
        title: 'Quando usare Prompting, RAG o Fine-Tuning in Colab',
        headers: ['Leva tecnica', 'Cosa risolve meglio', 'Costo iniziale e manutenzione', 'Segnale che è la scelta giusta'],
        rows: [
          ['Prompt + Structured Outputs', 'Regole esplicite, estrazione campi JSON, ragionamento generale', 'Minimo: si itera in minuti senza addestramento', 'Con 5 buoni esempi nel prompt il modello supera già il 95% di precisione'],
          ['Context Caching', 'Interrogazioni ripetute sullo stesso corpus stabile di documenti', 'Basso: azzera la rilettura ripetuta del prefisso', 'Molte domande consecutive sugli stessi manuali nella stessa ora'],
          ['RAG / Ricerca Vettoriale', 'Conoscenza aziendale vasta, aggiornata ogni giorno e citabile', 'Medio: richiede pipeline di indicizzazione', 'I dati cambiano spesso e serve citare riga e documento di origine'],
          ['Fine-Tuning LoRA su Gemma / Gemini', 'Tono proprietario fisso, latenza estrema, distillazione su modello piccolo', 'Più alto: richiede centinaia di esempi curati e ri-test', 'Vuoi che un modello piccolo ed economico replichi un compito ripetuto milioni di volte']
        ]
      },
      choice: {
        choice: 'Costruire prima in Colab una tabella di valutazione automatica da almeno cento casi reali e misurare il punteggio del modello base prima di tentare qualsiasi fine-tuning.',
        alternative: 'Lanciare subito un addestramento LoRA su una GPU costosa senza avere un punteggio numerico di partenza con cui confrontare il modello addestrato.',
        why: 'Senza una linea di base oggettiva non saprai mai se tre ore di addestramento hanno migliorato la precisione reale o hanno solo reso il modello più rigido e prono a dimenticare altri casi.',
        tradeoff: 'Richiede di investire un paio d\'ore nella preparazione e verifica umana dei cento esempi campione del dataset golden.'
      }
    },
    {
      id: 'm9c5',
      title: 'Colab Enterprise su Vertex AI e BigQuery Studio: governance, VPC e schedulazione',
      paragraphs: [
        'Il Google Colab tradizionale nasce per la produttività individuale su account consumer o Workspace: i file poggiano su Drive, la rete esce liberamente su internet e la scheda grafica dipende dal pool condiviso del momento. Quando però un team lavora su anagrafiche clienti, dati sanitari o pipeline che devono girare puntuali ogni notte alle due, serve la versione aziendale. Entra allora in gioco <strong>Colab Enterprise</strong>, integrato nativamente dentro <strong>Vertex AI</strong> e dentro <strong>BigQuery Studio</strong>.',
        'In Colab Enterprise l\'interfaccia delle celle e l\'assistente Gemini restano familiari, ma sotto il cofano cambia tutto il modello di governo. Il notebook vive dentro il tuo <strong>Progetto Google Cloud</strong> nella regione scelta, ad esempio <em>europe-west8</em> a Milano. Non esistono Compute Units prepagate: paghi in fattura Google Cloud i minuti effettivi della macchina virtuale e della GPU definita in un <strong>Runtime Template</strong>. L\'amministratore fissa così taglia hardware garantita e permessi <strong>IAM</strong> per singolo utente o Service Account.',
        'Sul piano della sicurezza aziendale il salto è netto. Un Runtime Template di Colab Enterprise può nascere <strong>senza indirizzo IP pubblico</strong>, disabilitare l\'accesso a internet aperto e bloccare le credenziali personali dell\'utente, operando chiuso dentro il perimetro <strong>VPC Service Controls</strong> aziendale. Aprendo un notebook direttamente da <strong>BigQuery Studio</strong>, alterni celle SQL su miliardi di righe e celle Python DataFrames senza mai scaricare un solo file CSV sul computer locale dell\'analista.',
        'C\'è infine una differenza operativa decisiva per l\'automazione: poiché la versione consumer di Colab ha dismesso l\'esecuzione pianificata, <strong>Colab Enterprise è l\'unico ambiente Colab che consente di schedulare esecuzioni automatiche ricorrenti</strong>. Puoi programmare un notebook parametrico ogni lunedì mattina con un Service Account dedicato, fargli depositare previsioni o report in una tabella BigQuery e registrare eventuali modelli nel Vertex AI Model Registry. Ricorda solo un dettaglio FinOps importante: imposta sempre lo spegnimento automatico per inattività e cancella i runtime inutilizzati, perché i dischi persistenti continuano a maturare un piccolo costo orario anche a macchina spenta.'
      ],
      diagram: {
        kind: 'compare',
        badge: 'CONFRONTO ARCHITETTURALE',
        title: 'Quando restare in Google Colab consumer e quando salire a Colab Enterprise',
        caption: 'La stessa ergonomia a celle Python, ma due regimi opposti di sicurezza, rete e automazione.',
        bridge: { label: 'CONFINE DI MIGRAZIONE', detail: 'Prototipa con dati sintetici in Colab consumer; sposta il file .ipynb in Colab Enterprise appena tocchi PII reali o job schedulati.' },
        zones: [
          {
            icon: 'lab',
            tone: 'amber',
            badge: 'ESPLORAZIONE INDIVIDUALE',
            title: 'Google Colab (Free / Pro / Ultra)',
            items: [
              'Archiviazione su Google Drive e rete internet pubblica aperta',
              'GPU assegnate dal pool globale a consumo di Compute Units',
              'Solo esecuzione manuale o via CLI on-demand (zero scheduler cron)'
            ],
            rule: 'Perfetto per studio, prove su dati finti e benchmark rapidi.'
          },
          {
            icon: 'shield',
            tone: 'blue',
            badge: 'PERIMETRO CLOUD AZIENDALE',
            title: 'Colab Enterprise (Vertex AI e BigQuery)',
            items: [
              'Regione fissa europe-west8 Milano, IAM e Service Account dedicato',
              'Runtime Template in VPC privata senza IP pubblico né credenziali utente',
              'Esecuzioni notturne schedulate e celle SQL dirette su BigQuery'
            ],
            rule: 'Attiva idle shutdown ed elimina i dischi persistenti a fine ciclo.'
          }
        ]
      },
      formulas: [
        {
          title: 'Costo reale di un runtime Colab Enterprise tra calcolo attivo e disco persistente',
          expr: 'Costo totale = (Ore macchina accesa * Tariffa VM + GPU) + (Ore esistenza runtime anche spento * Tariffa dischi persistenti)',
          example: 'Un runtime standard con GPU L4 acceso 3 ore a settimana costa poche decine di centesimi o pochi dollari per il calcolo attivo, ma se viene lasciato solo arrestato per tutto il mese invece che eliminato, i suoi dischi persistenti continuano ad addebitare circa 0,03 dollari per ciascuna delle 720 ore mensili.'
        }
      ],
      code: {
        title: 'Regole chiave di un Runtime Template blindato in Colab Enterprise',
        lines: [
          'REGIONE            : europe-west8 (Milano) per residenza dati UE',
          'RETE               : Subnet VPC privata con Private Google Access (--no-enable-internet-access)',
          'IDENTITA           : Service Account dedicato a privilegio minimo (--no-enable-euc)',
          'IDLE SHUTDOWN      : Spegnimento automatico dopo 60 minuti di inattività (--idle-shutdown-timeout=1h)',
          'SCHEDULAZIONE      : Esecuzione headless notturna su parametri fissi con output su tabella BigQuery'
        ],
        note: 'Disabilitare le End-User Credentials (--no-enable-euc) impedisce che uno script nel notebook erediti per sbaglio tutti i permessi personali ampi del data scientist che lo ha aperto.'
      },
      example: {
        title: 'Pipeline settimanale di scoring clienti direttamente dentro BigQuery Studio',
        text: 'Un\'azienda retail con quattro milioni di carte fedeltà in BigQuery vuole classificare ogni domenica notte il rischio di abbandono e generare con Gemini su Vertex AI tre righe di sintesi per i responsabili regionali. Con il Colab gratuito qualcuno dovrebbe esportare dati sensibili su Drive e lanciare il file a mano. Adottando <strong>Colab Enterprise dentro BigQuery Studio</strong> nella regione di Milano, l\'analista scrive un notebook misto SQL e Python su rete VPC privata, imposta una <strong>schedulazione automatica domenicale</strong> eseguita da un Service Account ristretto e scrive i risultati direttamente in una tabella BigQuery governata, con zero file scaricati sui portatili.'
      },
      table: {
        title: 'Confronto diretto tra Google Colab consumer (Free / Pro / Ultra) e Colab Enterprise',
        headers: ['Dimensione', 'Google Colab (Free / Pro / AI Ultra)', 'Colab Enterprise (Vertex AI e BigQuery)', 'Impatto per chi governa il progetto'],
        rows: [
          ['Fatturazione', 'Gratuito o a Compute Units mensili con rollover 90 giorni', 'A consumo orario Google Cloud per VM, GPU e dischi', 'Colab consumer ottimo per R&D individuale; Enterprise per centri di costo'],
          ['Controllo accessi e rete', 'Condivisione tipo Google Drive con uscita internet aperta', 'Ruoli IAM granulari, VPC privata senza internet, VPC-SC e CMEK', 'Obbligatorio Enterprise in presenza di dati personali o segreti industriali'],
          ['Scelta regione e hardware', 'Regione automatica e GPU assegnata in base al pool libero', 'Regione fissa scelta dal cliente e macchina definita dal Template', 'Enterprise garantisce residenza UE e riproducibilità hardware identica'],
          ['Esecuzioni schedulate', 'Non disponibile (solo sessioni interattive o CLI on-demand)', 'Schedulatore headless integrato con cron, parametri e log', 'Per job ricorrenti notturni senza presidio umano serve Colab Enterprise'],
          ['Integrazione dati aziendali', 'Montaggio Google Drive o upload file nel contenitore', 'Celle SQL native su BigQuery e collegamento diretto a Cloud Storage', 'Elimina estrazioni CSV manuali fuori dal data warehouse']
        ]
      },
      choice: {
        choice: 'Prototipare rapidamente algoritmi, test su dati sintetici ed esperimenti open-source su Google Colab consumer, migrando il quaderno su Colab Enterprise appena tocca dati reali dei clienti o diventa un processo schedulato.',
        alternative: 'Usare Colab consumer su account personali per elaborare estratti reali del database clienti o, al contrario, costringere ogni minimo test didattico dentro un perimetro VPC enterprise rigido.',
        why: 'Combina la velocità zero-burocrazia nella fase di studio su dati finti con la piena conformità GDPR, IAM e di rete non appena entrano in gioco dati aziendali veri.',
        tradeoff: 'Richiede la disciplina ferrea di non caricare mai esportazioni con dati personali reali nei quaderni consumer durante la fase esplorativa.'
      }
    }
  ],
  caseStudy: {
    title: 'Bonifica semantica di 45.000 schede articolo e passaggio alla schedulazione su BigQuery',
    context: 'Una centrale acquisti deve individuare duplicati nascosti e attributi mancanti su quarantacinquemila referenze accumulate in dieci anni. Un tentativo precedente con uno script sequenziale su foglio elettronico si interrompeva sempre dopo sei minuti, mentre l\'acquisto di un server GPU fisso in ufficio era stato bocciato per costi e manutenzione.',
    steps: [
      {
        label: '1 · Prototipo su campione anonimizzato in Colab',
        detail: 'L\'analista esporta mille descrizioni prive di prezzi riservati, apre Google Colab con GPU L4 e usa il Data Science Agent per ripulire unità di misura, abbreviazioni e caratteri spuri, salvando le chiavi API esclusivamente in Colab Secrets.'
      },
      {
        label: '2 · Embedding GPU e verifica soglia di similarità',
        detail: 'In meno di due minuti sulla GPU calcola i vettori semantici e confronta tutte le coppie candidate, validando su cento casi controllati a mano la soglia esatta che separa i veri duplicati dalle varianti legittime di formato.'
      },
      {
        label: '3 · Migrazione del quaderno in Colab Enterprise a Milano',
        detail: 'Validato il metodo, il notebook viene importato in Colab Enterprise dentro BigQuery Studio nella regione europe-west8, agganciato a un Runtime Template privato con Service Account a privilegio minimo e spegnimento automatico dopo trenta minuti di inattività.'
      },
      {
        label: '4 · Schedulazione settimanale senza esportazioni CSV',
        detail: 'Una schedulazione headless del lunedì notte legge direttamente i nuovi articoli caricati in BigQuery, calcola gli abbinamenti, chiama Gemini su Vertex AI solo sulle coppie dubbie e scrive la coda di revisione in una tabella pronta per il team master data.'
      }
    ],
    outcome: 'Il tempo di bonifica dell\'intero archivio scende da settimane di filtri manuali a diciotto minuti di calcolo notturno, con zero file sensibili scaricati sui computer personali e una spesa cloud inferiore a pochi euro al mese.'
  },
  firstMoves: [
    'Sposta subito ogni chiave API dalle celle di codice al pannello laterale Colab Secrets leggendola con userdata.get, e nega sempre l\'accesso ai segreti ai notebook scaricati da fonti esterne.',
    'Tratta la cartella /content come una lavagna cancellabile a fine ora: monta Google Drive o scrivi su Cloud Storage salvando un checkpoint su disco ogni cinque o dieci minuti nei job lunghi.',
    'Scrivi e collauda il codice di caricamento e pulizia dati su runtime CPU gratuito, passando a una GPU L4 o superiore solo quando parte il vero calcolo vettoriale o di addestramento.',
    'Inserisci sempre in cima ai notebook GPU un controllo automatico del dispositivo realmente assegnato dal pool e disconnetti immediatamente il runtime appena terminato il lotto per non bruciare Compute Units a vuoto.',
    'Quando usi il Data Science Agent su tabelle aziendali, chiedigli come primo passo un profilo di qualità dei dati (valori mancanti, duplicati ed estremi anomali) prima di generare qualsiasi previsione.',
    'Prima di tentare un fine-tuning LoRA su Gemma 3 in Colab, costruisci un dataset golden di almeno cento casi reali e misura l\'accuratezza ottenibile con soli System Instructions e Structured Outputs.',
    'Appena un notebook deve leggere dati personali reali dei clienti o girare in automatico a orari fissi, portalo su Colab Enterprise con Runtime Template privato, spegnimento idle attivo ed eliminazione dei dischi non più usati.'
  ]
};

module.exports = { m9 };
