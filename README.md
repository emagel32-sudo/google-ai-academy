# Google AI Ecosystem Academy v3.1 (`PRJ-037`)

Percorso formativo operativo sull'intero **ecosistema Google per l'Intelligenza Artificiale**, integrato come **18ª Academy v3** in **Solo-CTO Academy Hub**.

## Architettura didattica (9 moduli · 45 capitoli · Mappa 15 stazioni · Dizionario 70 termini)

1. **Modulo 1 — Geografia dell'Ecosistema, Modelli Gemini e Scelta dello Strumento**
   Confini tra NotebookLM, AI Studio, Google Colab, Antigravity, Cloud Console, Vertex AI e Workspace; famiglie Gemini (Neon, Carbon, Helium, Hydrogen, Argon, Flash, Live) e Gemma 3; tokenizzazione multimodale, Context Caching, Batch API e confini di privacy tra piani gratuiti ed enterprise.
2. **Modulo 2 — NotebookLM e Gemini Notebook: Ricerca Fondata sulle Fonti**
   Sintesi ancorata ai documenti con citazioni puntuali, curatela delle fonti, Audio Overview con Modalità Interattiva, Video Overview, Mind Map, NotebookLM Plus ed Enterprise su Google Cloud.
3. **Modulo 3 — Google AI Studio e Gemini API: Laboratorio e Contratti Tipizzati**
   System Instructions, Thinking Budget, Structured Outputs con JSON Schema vs Function Calling, Grounding con Google Search e Maps, URL Context, Code Execution Python, Files API e Gemini Live API full-duplex.
4. **Modulo 4 — Google Antigravity: Sviluppo Software Agentico**
   App multi-agente, IDE VS Code (Tab, Supercomplete, Tab-to-Jump, `Ctrl+I`), CLI `agy` e Python SDK; Orchestrator (planner di frontiera + executor veloce Helium); subagenti paralleli, Browser Subagent, Artifacts e sistema di personalizzazione (`.agents/`, `GEMINI.md`, `SKILL.md`, Plugins, Hooks, MCP).
5. **Modulo 5 — Google Cloud Console: Progetti, IAM, Segreti e Controllo Costi**
   Gerarchia GCP, attivazione API, IAM a privilegio minimo, Workload Identity Federation senza chiavi JSON scaricate, Secret Manager, Cloud Billing con Budget Alert, quote RPM/TPM e residenza dati UE (`europe-west8` Milano).
6. **Modulo 6 — Vertex AI e Gemini Enterprise Agent Platform**
   Passaggio da AI Studio a Vertex AI con SDK unificato, Model Garden (oltre 200 modelli), Vertex AI Search, RAG Engine e Vector Search 2.0 (ScaNN), Agent Development Kit (ADK), Agent Studio, Agent Engine, protocollo A2A, Evaluation Service e Model Armor.
7. **Modulo 7 — Messa in Produzione: Cloud Run, BigQuery AI, Firebase e Workspace**
   Contenitori serverless su Cloud Run con streaming e scala a zero, `ML.GENERATE_TEXT` e `VECTOR_SEARCH` in BigQuery SQL, Firebase Studio, Genkit e App Check, automazione Google Workspace e Apps Script, osservabilità con Cloud Logging e Cloud Trace.
8. **Modulo 8 — Governance, Sicurezza, FinOps AI e Metodo End-to-End**
   Difesa da prompt injection indiretta, unit economics e model routing, conformità EU AI Act e GDPR, flusso operativo in cinque stazioni dal dossier alla produzione e checklist di collaudo pre-rilascio.
9. **Modulo 9 — Google Colab e Colab Enterprise: Notebook Python, GPU Cloud, Data Science Agent e MLOps**
   Runtime effimeri e persistenza Drive/Cloud Storage, Colab Secrets (`userdata.get`), GPU/TPU (`T4`, `L4`, `G4`, `A100`, `H100`) e Compute Units, esecuzione remota con `google-colab-cli` e `colab-mcp`, Gemini in Colab e Data Science Agent, valutazioni batch e fine-tuning LoRA/QLoRA su Gemma 3, e Colab Enterprise su Vertex AI e BigQuery Studio con IAM, VPC privata e schedulazioni headless.

## Comandi

```bash
npm run build
npm test
```
