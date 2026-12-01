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

```mermaid
flowchart LR
    FE["Frontend (HTML/CSS/JS + Leaflet + Web Speech)"] -->|"Static Assets / API Calls"| EDGE["Vercel Edge / Express Server"]
    EDGE -->|"GET / (public/)"| STATIC["Static Frontend Bundle (public/)"]
    EDGE -->|"POST / GET /api/chat"| CHAT["/api/chat Serverless Handler"]
    EDGE -->|"GET /health"| HEALTH["/api/health Endpoint"]
    CHAT -->|"OPENAI_API_KEY present"| OPENAI["OpenAI GPT-4o-mini API"]
    CHAT -->|"No key / API timeout / error"| FALLBACK["Built-in Multilingual ECI Knowledge Fallback"]
    OPENAI -->|"Localized Answer"| CHAT
    FALLBACK -->|"Localized Answer"| CHAT
    CHAT -->|"JSON { reply, source, lang }"| FE
```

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
├── api/
│   ├── chat.js          # Vercel Serverless & Express handler for /api/chat (OpenAI + ECI fallback)
│   └── health.js        # Serverless health check handler for /health
├── public/
│   ├── index.html       # Semantic, accessible UI shell (no inline CSS/JS)
│   ├── style.css        # Responsive light/dark theme styling with Indian tricolor accents
│   └── script.js        # Modular client logic: i18n, ECI checker, voice, Leaflet map, safe chat
├── server.js            # Local / Cloud Run Express server (serves only public/ + /api/chat + /health)
├── vercel.json          # Vercel config: serves public/, configures api/*.js & security headers
├── package.json         # Project metadata & Express dependency
├── .gitignore           # Excludes node_modules, .env, .vercel, logs, OS files
├── LICENSE              # MIT License
└── README.md            # Project documentation & architecture diagrams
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
