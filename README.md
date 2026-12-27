# Integration Resolve — SAP CPI Error Analyzer

A working GenAI-ready portfolio project: diagnose failed SAP Cloud Integration message logs, identify likely causes, display the evidence, and get verification steps. Runs without model calls by default; optional AI uses Python, FastAPI, lexical RAG and OpenAI's Responses API.

## Run on Mac or Windows

1. Extract this ZIP and open its folder in Terminal or VS Code.
2. Create a virtual environment:

   macOS:
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   uvicorn main:app --host 127.0.0.1 --port 8000
   ```

   Windows PowerShell:
   ```powershell
   py -m venv .venv
   .\.venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   uvicorn main:app --host 127.0.0.1 --port 8000
   ```

3. Open http://127.0.0.1:8000/ in a browser. Select a sample, then Analyze error. No API key is needed for regular diagnosis.
4. API documentation is available at http://127.0.0.1:8000/docs.

## Enable the genuine GenAI mode (optional)

Copy .env.example to .env. Add an OpenAI API key and model ID that your API project can access. Restart the server. Analyze a sanitized log, then choose Generate AI explanation. Review the log for confidential information before confirming the request. API usage may incur separate charges. Do not paste your key in the browser, commit it to source control, or put it in screenshots.

Model calls are server-side, and store:false is requested. This does not guarantee zero provider retention; review applicable API data controls. Masking is best-effort, not a guarantee. Use synthetic logs for demonstrations. This project is intended for local single-user use, not internet-facing deployment.

## Architecture

- Frontend: HTML/CSS/JavaScript dashboard, log upload, history in browser storage, export.
- Rule engine: 17 runbooks, regex signatures, ranked matches, evidence and unknown-error fallback.
- Python/FastAPI: local server hosting the UI, /api/status, /api/explain.
- Retrieval: lexical/signature-based top-three runbook selection, no vector database necessary (a lightweight RAG approach).
- LLM: configured OpenAI Responses API; retrieved context and a sanitized log (up to 12,000 characters) are provided as data. The model is instructed to identify uncertainty and never bypass security.
- Guardrails: credential masking, explicit consent before external calls, size limits, no automatic execution, safe rendering, confirmed human investigation.
- A real SAP tenant connection is not configured; use copied or uploaded MPL errors. Production read-only monitoring API integration requires authorized tenant credentials, secure storage, access controls and auditing.

## Files

- main.py — backend, retrieval, redaction, model call and API.
- runbooks.json — troubleshooting knowledge base.
- static/ — application interface and rule-based engine.
- test_main.py — local unit tests.
- requirements.txt — Python dependencies.
- .env.example — configurable model settings.

## Test

Run `python -m unittest -v` inside the activated environment. The tests cover every sample signature, unmatched errors, masking and consent. Live LLM testing requires your own configured API project and approved request. The results are suggestions, never a substitute for verified MPL evidence.

## Official references

- SAP Message Processing Logs: https://help.sap.com/docs/cloud-integration/sap-cloud-integration/checking-out-message-processing-log
- SAP Troubleshooting Message Mapping: https://help.sap.com/docs/integration-suite/sap-integration-suite/troubleshooting-message-mapping
- SAP Scripts: https://help.sap.com/docs/cloud-integration/sap-cloud-integration/groovy-script
- OpenAI Responses API: https://platform.openai.com/docs/api-reference/responses

Independent learning project; not affiliated with SAP.
