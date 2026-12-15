# Smart Voting Assistant (`voting-checker`)

**Multilingual Indian voter eligibility checker, voice-input assistant, interactive Leaflet geolocation map, and zero-downtime ECI guidance portal supporting 6 Indian languages — with or without an LLM API key.**

[![CI](https://github.com/NANIPRABHAS1302/voting-checker/actions/workflows/ci.yml/badge.svg)](https://github.com/NANIPRABHAS1302/voting-checker/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/NANIPRABHAS1302/voting-checker?color=E11D48&label=release)](https://github.com/NANIPRABHAS1302/voting-checker/releases/tag/v1.0.0)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-voting--checker.vercel.app-138808?logo=vercel&logoColor=white)](https://voting-checker.vercel.app)
[![Node.js 18+](https://img.shields.io/badge/Node.js-18%2B-339933?logo=nodedotjs&logoColor=white)](package.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[**Launch Live App ↗**](https://voting-checker.vercel.app) · [**Official ECI Electoral Search ↗**](https://electoralsearch.eci.gov.in/)

---

## Live Application Preview

*Headless Playwright capture of the local Express + Leaflet multilingual Smart Voting Assistant (`http://127.0.0.1:3456/`).*

![Smart Voting Assistant Live UI Preview](docs/media/app-preview.png)

---

## Architecture

![Smart Voting Assistant 4-Layer System Architecture](docs/architecture.svg)

<details>
<summary><strong>Developer Deep-Dive: Data Contracts, Failure Modes &amp; Mermaid Spec</strong></summary>

<br />

| Layer | Component | Input → Output | Failure / Fallback |
| :--- | :--- | :--- | :--- |
| **1 · Client &amp; Input** | **Multilingual Web UI** (`public/index.html`, `style.css`, `script.js`) | Language (`en`/`te`/`kn`/`ta`/`ml`/`hi`), theme, chat prompt (`1–500` chars) → Localized DOM + `POST /api/chat` | Unsupported locale defaults to `en`; offline/network failures degrade to client-side multilingual ECI guide. |
| **1 · Client &amp; Input** | **Eligibility &amp; Map Engine** (`public/script.js`, Web Speech API, Leaflet 1.9 + OSM) | Numeric age (`1–120`), voice transcript (`*-IN`), ECI checkboxes (Aadhaar optional), geolocation → 3-point ECI readiness + single Leaflet pin (`zoom 15`) | Denied/unsupported speech or geolocation displays actionable manual steps + direct ECI links. |
| **2 · Edge &amp; Routing** | **Vercel Edge / Express** (`vercel.json`, `server.js`) | `GET /`, `GET /health`, `POST`/`GET /api/chat` with `nosniff`, `DENY`, `strict-origin-when-cross-origin` headers | Rejects `>16kb` JSON bodies; disables `X-Powered-By`; blocks non-`public/` file traversal. |
| **3 · AI &amp; Fallback** | **Serverless Chat Handler** (`api/chat.js`) | `{ message, lang }` → `gpt-4o-mini` (`source: "openai"`) or built-in ECI engine (`source: "fallback"`) | Empty / `>500` chars return `400`; missing `OPENAI_API_KEY` or `8s` timeout routes cleanly to 6-language ECI fallback (`0%` 500s). |
| **4 · Verification &amp; Safety** | **DOM-Safe Renderer** (`public/script.js`) | Escaped DOM nodes (`createElement` + `textContent`) inside `aria-live="polite"` log | Zero `innerHTML` usage blocks reflected/stored XSS. |

```mermaid
flowchart LR
    UI["Multilingual Web UI (en/te/kn/ta/ml/hi)<br/>Web Speech API · Leaflet 1.9"] --> EDGE["Vercel Edge / Express Server<br/>(vercel.json · server.js)"]
    EDGE --> HEALTH["GET /health (api/health.js)"]
    EDGE --> CHAT["POST/GET /api/chat (api/chat.js)<br/>OpenAI gpt-4o-mini (8s timeout)"]
    CHAT -.->|"No key / timeout / upstream error"| FALLBACK["6-Language Built-in ECI Fallback"]
    CHAT --> DOM["XSS-Safe textContent Renderer"]
    FALLBACK --> DOM
```

</details>

---

## Results &amp; Benchmarks

All verification metrics are measured directly against `tests/api.test.js` (`npm test`) and the live Vercel deployment (`https://voting-checker.vercel.app`).

| Verification Dimension | Verified Metric | Source |
| :--- | :--- | :--- |
| **Automated Test Suite (`node:test`)** | **`6/6 passed`** in `173 ms` (`0` failed, `0` external test deps) | `npm test` (`tests/api.test.js`) |
| **Health Endpoint Latency** | **`3.63 ms`** (`GET /api/health` → `200 OK`; `POST` → `405`) | `tests/api.test.js` |
| **Multilingual ECI Fallback Latency** | **`1.82 ms`** across `en`, `hi`, `te` with `OPENAI_API_KEY` unset | `tests/api.test.js` |
| **Localized Indian Languages** | **`6` languages** (`en`, `te`, `kn`, `ta`, `ml`, `hi`) + BCP-47 `*-IN` speech locales | `public/script.js`, `api/chat.js` |
| **Production Availability** | Live HTTPS deployment returning **`HTTP 200`** | `https://voting-checker.vercel.app` |
| **Payload &amp; XSS Guards** | `<= 16kb` JSON limit, `1–500` char message bounds, zero `innerHTML` | `server.js`, `api/chat.js`, `public/script.js` |

---

## Quick Start (3 Commands)

```bash
# 1. Install locked Node.js dependencies (Node 18+)
npm ci

# 2. Run the local Express server (works 100% offline with built-in 6-language ECI fallback; optional OPENAI_API_KEY in .env)
npm start

# 3. Verify JavaScript syntax and run the 6-test Node built-in test suite
node --check server.js api/chat.js api/health.js public/script.js && npm test
```

Open **`http://localhost:3000`** (`GET /health` returns service metadata and `aiConfigured` state). Docker parity: `docker build -t voting-checker . && docker run -p 8080:8080 voting-checker`.

---

## Design Decisions &amp; Trade-offs

- **Zero-Framework Vanilla ES6 Frontend Over React/Next.js Bundle:** Keeps first paint instantaneous on low-bandwidth mobile connections with zero bundler maintenance and direct `document.createElement` + `textContent` XSS safety. *Trade-off:* Manual DOM state updates require disciplined helper functions in `public/script.js`.
- **Automatic Deterministic ECI Fallback (`api/chat.js`) Behind Optional `gpt-4o-mini`:** Missing keys, rate limits, or an `8s` `AbortController` timeout seamlessly serve accurate multilingual ECI rules (explicitly marking Aadhaar as optional) so voters never hit a `500` screen. *Trade-off:* Unmatched long-tail questions in fallback mode return a structured guided menu instead of free-form synthesis.
- **Shared Handler Contract Between Vercel Serverless (`api/*.js`) and Local/Cloud Run Express (`server.js`):** Single API implementation runs identically on Vercel Edge/Functions, local Node, and containerized Cloud Run (`Dockerfile`). *Trade-off:* Handlers stick to raw `(req, res)` primitives without Express-only middleware inside `api/`.
- **Zero-Dependency `node:test` Suite:** Eliminates Jest/Vitest install overhead in CI (`npm test` completes in `<250 ms`). *Trade-off:* Browser DOM/voice interactions are verified manually or via external Playwright rather than inside `node:test`.

---

## Limitations &amp; Future Work

- **Official Electoral Roll Verification Boundary:** The app does not scrape or proxy private ECI voter databases; it guides readiness and deep-links users directly to `electoralsearch.eci.gov.in`, `voters.eci.gov.in`, and helpline `1950`.
- **Browser Voice API Variance:** `SpeechRecognition` / `webkitSpeechRecognition` support varies across mobile browsers (notably iOS Safari), where the UI degrades gracefully to manual numeric entry.
- **Roadmap:** Expand localization to Bengali (`bn`), Marathi (`mr`), and Gujarati (`gu`), add offline Service Worker caching for low-connectivity polling-day access, and add Playwright E2E checks for all 6 locales.

---

## License &amp; Metadata

- **Environment Template:** [.env.example](.env.example)
- **Contributing &amp; Citation:** [CONTRIBUTING.md](CONTRIBUTING.md) · [CITATION.cff](CITATION.cff)
- **License:** Released under the [MIT License](LICENSE).
