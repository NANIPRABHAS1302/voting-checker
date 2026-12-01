<div align="center">

# Smart Voting Assistant (India)

**Multilingual Indian Voter Eligibility Checker, Geolocation Map, Voice Input & AI-Powered ECI Guidance Portal**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-voting--checker.vercel.app-138808?style=for-the-badge&logo=vercel&logoColor=white)](https://voting-checker.vercel.app)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Leaflet](https://img.shields.io/badge/Maps-Leaflet%201.9-199900?style=for-the-badge&logo=leaflet&logoColor=white)](https://leafletjs.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-ff9933?style=for-the-badge)](LICENSE)

[**Launch Live App ↗**](https://voting-checker.vercel.app) · [**Official ECI Electoral Search ↗**](https://electoralsearch.eci.gov.in/) · [**API Reference**](#api-reference) · [**Local Setup**](#local-setup)

</div>

---

## Problem Statement

First-time and regional-language voters in India often face confusion around official **Election Commission of India (ECI)** rules—such as whether Aadhaar is mandatory (it is **optional**), which photo IDs are accepted alongside Electoral Roll enrollment, how to submit Form 6, and where to verify their polling station. Most government portals are text-heavy and overwhelming on mobile devices.

**Smart Voting Assistant** solves this with a fast, accessible, zero-framework web application backed by a resilient serverless API that works seamlessly in **6 Indian languages**—with or without an external LLM key.

---

## Key Features

- **6-Language Support**: Full UI localization and assistant responses in **English (`en`)**, **Telugu (`te`)**, **Kannada (`kn`)**, **Tamil (`ta`)**, **Malayalam (`ml`)**, and **Hindi (`hi`)**.
- **ECI-Accurate Eligibility Engine**: Validates numeric age (`1–120`, threshold `>= 18`), Electoral Roll registration, and any ECI-approved Photo ID—while explicitly marking **Aadhaar as optional** per ECI guidelines and displaying exact missing requirements.
- **Locale-Aware Voice Input**: Uses the Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`) with automatic BCP-47 locale switching (`en-IN`, `te-IN`, `kn-IN`, `ta-IN`, `ml-IN`, `hi-IN`) and graceful browser fallbacks.
- **Interactive Geolocation Map + Official ECI Links**: Powered by **Leaflet.js** and OpenStreetMap with single-marker updates (`zoom 15`), clean geolocation permission error handling, and one-click deep links to `electoralsearch.eci.gov.in` and `voters.eci.gov.in`.
- **Resilient AI + Built-In ECI Assistant (`/api/chat`)**: Calls OpenAI `gpt-4o-mini` when `OPENAI_API_KEY` is configured, and automatically falls back to a built-in multilingual ECI knowledge engine (covering age, IDs, Form 6/8, polling booth search, EVM/VVPAT, and NRI rules) so production chat never breaks.
- **Theme Persistence & Accessibility**: Persistent Dark/Light mode (`localStorage`), semantic HTML5 landmarks, keyboard-friendly forms, `aria-live` status regions, and XSS-safe DOM rendering.

---

## System Architecture

![System Architecture](docs/architecture.svg)

<details>
<summary><strong>Developer Deep-Dive: Data Contracts &amp; Mermaid Spec</strong></summary>

### Component Data Contracts &amp; Failure Modes

| Layer | Component | Input → Output | Failure / Fallback |
| :--- | :--- | :--- | :--- |
| **1 · CLIENT & INPUT** | **Multilingual Web UI** (`public/index.html`, `style.css`, `script.js`) | User language (`en`/`te`/`kn`/`ta`/`ml`/`hi`), theme toggle, chat prompt (`1–500` chars) → Localized DOM state + `POST /api/chat` JSON `{ message, lang }` | `localStorage` access errors ignored gracefully; unsupported language defaults to `en`; offline/network failure falls back to client-side multilingual ECI guide. |
| **1 · CLIENT & INPUT** | **Eligibility & Map Engine** (`public/script.js`, Web Speech API, Leaflet 1.9 + OSM) | Numeric age (`1–120`), spoken voice transcript (`*-IN`), ECI checkboxes (Aadhaar optional), Geolocation coords → 3-point ECI readiness score, missing-criteria breakdown, single Leaflet marker (`zoom 15`) | Invalid/blank age warns without crash; unsupported SpeechRecognition displays manual-entry hint; denied/timeout/unavailable geolocation falls back to official ECI portal links. |
| **2 · EDGE & ROUTING** | **Vercel Edge / Express Server** (`vercel.json`, `server.js`) | Incoming HTTP/HTTPS traffic (`GET /`, `GET /health`, `POST`/`GET /api/chat`) → Static `public/*` assets or routed API execution with `nosniff` / `DENY` / `strict-origin-when-cross-origin` headers | Requests to backend files (e.g., `/server.js`) or unknown `/api/*` routes return `404`; oversized JSON bodies (`>16kb`) are rejected; `X-Powered-By` disabled. |
| **2 · EDGE & ROUTING** | **Health & Readiness Probe** (`api/health.js`, `server.js`) | `GET` or `HEAD /health` (rewritten to `/api/health` on Vercel) → `200 OK` JSON `{ status: "ok", service, aiConfigured, timestamp }` with `Cache-Control: no-store` | Non-`GET`/`HEAD` requests return `405 Method Not Allowed`. |
| **3 · AI & FALLBACK ENGINE** | **Serverless Chat Handler** (`api/chat.js`) | `POST` JSON `{ message, lang }` or `GET ?message=...&lang=...` → `200 OK` JSON `{ reply, source: "openai", lang }` via `gpt-4o-mini` | Empty or `>500`-char messages return `400`; invalid methods return `405`; missing `OPENAI_API_KEY`, upstream non-2xx error, or `8s` `AbortController` timeout routes seamlessly to Multilingual ECI Fallback. |
| **3 · AI & FALLBACK ENGINE** | **Multilingual ECI Fallback** (`api/chat.js`) | Sanitized message string + validated language code → `200 OK` JSON `{ reply, source: "fallback", lang }` covering age, IDs (Aadhaar optional), Form 6/8/6A, booth lookup (`1950`), and EVM/VVPAT | Unmatched queries return a localized guided menu of ECI topics so production chat never returns `500`. |
| **4 · VERIFICATION & SAFETY** | **DOM-Safe Renderer** (`public/script.js`) | API JSON `{ reply, source, lang }` or offline fallback text → Escaped DOM nodes (`document.createElement` + `textContent`) in `aria-live="polite"` chat log with `AI` / `ECI Guide` / `Offline Guide` badges | Zero `innerHTML` usage blocks reflected/stored XSS; malformed API responses gracefully render the offline multilingual guide. |
| **4 · VERIFICATION & SAFETY** | **ECI Verification Gate** (`public/index.html`, `public/script.js`) | Eligibility status + geolocation outcome → Actionable missing-step messages and verified outbound links (`electoralsearch.eci.gov.in`, `voters.eci.gov.in`, helpline `1950`) with `rel="noopener noreferrer"` | Even if Leaflet tiles or browser geolocation fail, users retain direct one-click access to official ECI electoral roll search and Form 6/8 registration portals. |

### Mermaid Specification (`docs/architecture.mmd`)

```mermaid
flowchart LR
    subgraph L1["1. CLIENT & INPUT"]
        UI["Multilingual Web UI (public/index.html, style.css, script.js)"]
        ENG["Eligibility & Map Engine (ECI Rules, Web Speech API, Leaflet + OSM)"]
    end

    subgraph L2["2. EDGE & ROUTING"]
        EDGE["Vercel Edge / Express Server (vercel.json, server.js)"]
        HEALTH["Health Probe (api/health.js — GET /health)"]
    end

    subgraph L3["3. AI & FALLBACK ENGINE"]
        CHAT["Serverless Chat Handler (api/chat.js — POST/GET /api/chat + gpt-4o-mini)"]
        FALLBACK["Multilingual ECI Fallback (api/chat.js — 6-Language Built-in Rules)"]
    end

    subgraph L4["4. VERIFICATION & SAFETY"]
        DOM["DOM-Safe Renderer (textContent / Zero innerHTML XSS Gate)"]
        GATE["ECI Verification Gate (electoralsearch.eci.gov.in & voters.eci.gov.in)"]
    end

    UI -->|"POST /api/chat { message, lang }"| EDGE
    EDGE -.->|"Static public/* bundle"| UI
    EDGE -->|"GET /health"| HEALTH
    EDGE -->|"/api/chat route"| CHAT
    CHAT -.->|"No OPENAI_API_KEY / Timeout / Error"| FALLBACK
    CHAT -->|"Verified AI JSON reply"| DOM
    FALLBACK -->|"Verified ECI fallback reply"| DOM
    FALLBACK -->|"Official ECI links & 1950"| GATE
    ENG -->|"ECI readiness & geo status"| GATE
```

</details>

---

## User & Data Workflow

```mermaid
sequenceDiagram
    actor Voter
    participant UI as Frontend (public/script.js)
    participant API as Serverless Handler (/api/chat)
    participant AI as OpenAI GPT-4o-mini
    participant ECI as Built-in ECI Fallback

    Voter->>UI: Select language (en / te / kn / ta / ml / hi)
    UI-->>Voter: Localize labels, speech locale & chat prompts

    Voter->>UI: Speak or enter age + check Electoral Roll & Photo ID
    UI-->>Voter: Compute 3-point ECI readiness score & missing steps

    Voter->>UI: Click "Locate My Area"
    UI-->>Voter: Pin single Leaflet marker (zoom 15) + ECI portal links

    Voter->>UI: Submit question in Voting Rules Assistant
    UI->>API: POST /api/chat { message, lang }
    alt OPENAI_API_KEY configured & reachable
        API->>AI: Prompt GPT-4o-mini with ECI rules + target lang
        AI-->>API: Structured localized answer
        API-->>UI: 200 OK { reply, source: "openai", lang }
    else No API key or upstream failure
        API->>ECI: Match multilingual ECI knowledge base
        ECI-->>API: Verified ECI rule response in target lang
        API-->>UI: 200 OK { reply, source: "fallback", lang }
    end
    UI-->>Voter: Render reply safely via textContent (XSS-safe)
```

---

## Project Structure

```text
voting-checker/
├── .github/
│   ├── workflows/
│   │   └── ci.yml                 # GitHub Actions CI (Node 20, npm ci, syntax check, npm test)
│   ├── ISSUE_TEMPLATE/
│   │   └── bug_report.md          # Structured bug report template
│   └── PULL_REQUEST_TEMPLATE.md   # Pull request verification checklist
├── api/
│   ├── chat.js                    # Vercel Serverless & Express handler for /api/chat (OpenAI + ECI fallback)
│   └── health.js                  # Serverless health check handler for /health
├── docs/
│   ├── architecture.json          # Structured 4-layer architecture, contracts & failure-mode spec
│   ├── architecture.svg           # Pure CSS/SMIL dark-mode swimlane architecture diagram
│   └── architecture.mmd           # Horizontal Mermaid flowchart mirroring the 4 swimlanes
├── public/
│   ├── data/
│   │   └── eci-resources.json     # Structured official ECI forms, portals, IDs & 1950 helpline data
│   ├── index.html                 # Semantic, accessible UI shell (no inline CSS/JS, PWA manifest link)
│   ├── manifest.json              # PWA Web App Manifest
│   ├── style.css                  # Responsive light/dark theme styling with Indian tricolor accents
│   └── script.js                  # Modular client logic: i18n, ECI checker, voice, Leaflet map, safe chat
├── tests/
│   └── api.test.js                # Zero-dependency Node built-in test suite (node:test)
├── Dockerfile                     # Lightweight node:20-alpine container for Google Cloud Run
├── .dockerignore                  # Excludes dev/test/git artifacts from container builds
├── .env.example                   # Sample environment variables (PORT, OPENAI_API_KEY)
├── server.js                      # Local / Cloud Run Express server (serves only public/ + /api/chat + /health)
├── vercel.json                    # Vercel config: serves public/, configures api/*.js & security headers
├── package.json                   # Project metadata, scripts (start, test) & Express dependency
├── package-lock.json              # Locked dependency tree for reproducible builds
├── CONTRIBUTING.md                # Local workflow and contribution standards
├── CITATION.cff                   # Software citation metadata
├── .gitignore                     # Excludes node_modules, .env, .vercel, logs, OS files
├── LICENSE                        # MIT License
└── README.md                      # Project documentation & architecture diagrams
```

---

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript (ES6+) | Fast, zero-bundler responsive UI across 6 Indian languages |
| **Mapping** | Leaflet.js 1.9 + OpenStreetMap Tiles | Interactive single-marker geolocation map |
| **Voice Input** | Web Speech API (`SpeechRecognition`) | Hands-free multilingual age entry (`*-IN` locales) |
| **Serverless API** | Node.js 18+ Serverless Functions (`api/`) | `/api/chat` and `/health` endpoints on Vercel |
| **Local / Container Server** | Express.js 4 | Local development & Google Cloud Run parity (`server.js`) |
| **AI + Fallback** | OpenAI `gpt-4o-mini` + Built-in ECI Engine | Live AI responses with guaranteed zero-downtime fallback |
| **Deployment** | Vercel | Global static CDN (`public/`) + automatic serverless functions |

---

## API Reference

### `POST /api/chat` (also supports `GET /api/chat?message=...&lang=...`)

Answers Indian voting questions in the user's selected language.

**Request Body (`POST`)**
```json
{
  "message": "Is Aadhaar mandatory for voting in India?",
  "lang": "en"
}
```

| Parameter | Type | Required | Description |
| :--- | :--- | :---: | :--- |
| `message` | `string` | Yes | User question (1–500 characters) |
| `lang` | `string` | No | Language code: `en`, `te`, `kn`, `ta`, `ml`, or `hi` (default: `en`) |

**Response (`200 OK`)**
```json
{
  "reply": "Your name must be on the Electoral Roll to vote. Carry your Voter ID (EPIC) or any ECI-approved photo ID such as Passport, Driving Licence, PAN Card, Aadhaar (optional, not mandatory), or Service ID.",
  "source": "fallback",
  "lang": "en"
}
```

### `GET /health`

Returns service health and whether OpenAI integration is active.

**Response (`200 OK`)**
```json
{
  "status": "ok",
  "service": "voting-checker",
  "aiConfigured": false,
  "timestamp": "2026-12-01T18:00:00.000Z"
}
```

---

## Local Setup

### Prerequisites
- **Node.js 18+** (uses native `fetch`)
- **npm**

### Run Locally
```bash
# 1. Clone the repository
git clone https://github.com/NANIPRABHAS1302/voting-checker.git
cd voting-checker

# 2. Install dependencies
npm install

# 3. (Optional) Configure OpenAI API key for live GPT-4o-mini answers
# Without this variable, the built-in multilingual ECI fallback responds automatically.
export OPENAI_API_KEY="your-openai-api-key"

# 4. Start the server
npm start
```

Visit **`http://localhost:8080`** in your browser and **`http://localhost:8080/health`** to verify the API.

---

## Security & Accessibility Highlights

- **XSS Prevention**: All chat messages and dynamic UI text are rendered strictly with `document.createElement` and `textContent`—never `innerHTML`.
- **Least-Privilege Static Serving**: Express serves exclusively from `public/` (`express.static(path.join(__dirname, "public"))`), ensuring `server.js`, `package.json`, and `api/` source files are never publicly exposed.
- **Hardened HTTP Headers**: Both `vercel.json` and `server.js` enforce `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, and `Referrer-Policy: strict-origin-when-cross-origin`, with `X-Powered-By` disabled.
- **Input & Payload Guards**: `/api/chat` enforces HTTP method checks, JSON payload size limits (`16kb`), 500-character message bounds, and an 8-second upstream timeout.
- **Accessible by Design**: Includes semantic landmarks, explicit form labels, `aria-live="polite"` regions for voice/map/chat feedback, keyboard-submittable chat, and high-contrast Light/Dark themes.

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
