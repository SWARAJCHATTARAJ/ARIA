<div align="center">

<!-- HERO BANNER -->
<br />
<img src="frontend/public/aria-icon.svg" width="72" alt="ARIA logo" />
<h1>ARIA</h1>
<p><strong>Research you can check, claim by claim.</strong></p>

<p>
  Academic Research &amp; Intelligence Architecture: citation-verified synthesis, sentence-level claim verification,<br />
  and publication-grade exports across Web, Windows, and Android.
</p>

<p>
  <a href="https://aria.swarajchattaraj.tech"><img src="https://img.shields.io/badge/Open_the_app-aria.swarajchattaraj.tech-2A57C0?style=flat-square&labelColor=17181B" alt="Open the app" /></a>
  <a href="https://github.com/SWARAJCHATTARAJ/ARIA/releases/latest"><img src="https://img.shields.io/github/v/release/SWARAJCHATTARAJ/ARIA?style=flat-square&label=Release&labelColor=17181B&color=2A57C0" alt="Latest release" /></a>
  <a href="https://github.com/SWARAJCHATTARAJ/ARIA/actions/workflows/build-natives.yml"><img src="https://img.shields.io/github/actions/workflow/status/SWARAJCHATTARAJ/ARIA/build-natives.yml?branch=main&style=flat-square&label=Builds&labelColor=17181B" alt="Native builds" /></a>
  <img src="https://img.shields.io/badge/Platforms-Web_·_Windows_·_Android-3F3F46?style=flat-square&labelColor=17181B" alt="Platforms" />
</p>

<p>
  <img src="https://img.shields.io/badge/FastAPI-1F2024?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/React_18-1F2024?style=flat-square&logo=react&logoColor=white" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript_5-1F2024?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Tauri_v2-1F2024?style=flat-square&logo=tauri&logoColor=white" alt="Tauri v2" />
  <img src="https://img.shields.io/badge/Capacitor_8-1F2024?style=flat-square&logo=capacitor&logoColor=white" alt="Capacitor 8" />
  <img src="https://img.shields.io/badge/PyMuPDF-1F2024?style=flat-square&logo=adobeacrobatreader&logoColor=white" alt="PyMuPDF" />
  <img src="https://img.shields.io/badge/Supabase-1F2024?style=flat-square&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/Azure_VM-1F2024?style=flat-square&logo=microsoftazure&logoColor=white" alt="Azure" />
</p>
<br />

[Launch Web App](https://aria.swarajchattaraj.tech) · [Download Desktop & APK](https://github.com/SWARAJCHATTARAJ/ARIA/releases) · [Architecture](#architecture) · [Quick Start](#quick-start)

</div>

---

## Why ARIA?

Most AI tools generate fluent answers first and treat accuracy as an afterthought. **ARIA** is engineered from the ground up as a **verifiable research instrument**—every response runs through a concurrent multi-tier retrieval and deterministic claim-entailment pipeline, paired with a high-craft editorial interface built for deep reading.

<!-- Add screenshots at docs/assets/workspace-desktop.png and docs/assets/workspace-mobile.png before uncommenting:
<div align="center">
  <table>
    <tr>
      <td align="center" width="66%">
        <img src="docs/assets/workspace-desktop.png" alt="ARIA Desktop Workspace" />
        <br />
        <sub><b>Desktop &amp; Web Workspace</b> — Editorial reading canvas &amp; 3-tab Research Inspector</sub>
      </td>
      <td align="center" width="34%">
        <img src="docs/assets/workspace-mobile.png" alt="ARIA Android App" />
        <br />
        <sub><b>Native Android (.apk)</b> — Ink theme &amp; direct Downloads/ARIA export</sub>
      </td>
    </tr>
  </table>
</div>
-->

---

## What's New in v2.1

- **A calmer, editorial interface** — New Ink, Lab, Graphite, and Paper themes on a single token system, serif headlines, a redesigned sign-in, and consistent 200 ms motion throughout.
- **Research library** — Your open thread survives reloads and app restarts; every finished report is saved with its sources and reopens instantly, even offline, from History, Collections, or the home screen.
- **Searchable History** — Grouped by day, with one-click re-run for fresh sources.
- **Reliability fixes** — Switching to History or Settings no longer interrupts a running answer; follow-up suggestions are now always grammatical and self-contained.
- **Offline-ready native apps** — Fonts are bundled, so the Windows and Android apps render correctly without network access.

---
## Core Capabilities

| Capability | What It Does |
| :--- | :--- |
| **4-Stage Verified Pipeline** | Executes `PLAN → RETRIEVE → SYNTHESIZE → VERIFY` in real time over SSE with live kinetic stage indicators and a 25s inactivity stream watchdog. |
| **Click-to-Proof Citations** | Click any inline `[1]` badge to open the **Research Inspector**, jump straight to the primary source card, and highlight the exact supporting `evidence_quote` sentence. |
| **Academic Source Controls** | Scope across **9 discipline branches**, **2 research modes** (`Synthesis` / `Deep Compare`), **Strict Academic** entailment gating, **Peer-Reviewed Only** (OpenAlex, arXiv, Crossref, Semantic Scholar, PubMed), and publication recency (`2Y` / `5Y` / `All`). |
| **Publication-Grade Exports** | Export formatted **Academic Paper** or **Executive Brief** PDFs (PyMuPDF + Unicode/LaTeX math + optional Claim Verification Ledger + Matplotlib plots), Overleaf-ready **`.tex`**, Zotero **`.ris`**, **`.bib`**, **`.md`**, and one-click **APA 7 / IEEE / Chicago / BibTeX** citations. |
| **Curiosity Pathways** | Every report ends with 3 topic-grounded exploration cards—**Deep Dive**, **Counter-View**, and **Applied**—turning answers into structured research loops. |
| **Research Library** | The open thread survives tab switches, reloads, and app restarts. Every finished report is saved with its sources, so History and Collections reopen instantly and offline, with one-click re-run for fresh sources. History is searchable and grouped by day. |
| **Cross-Platform Native UX** | One unified codebase powering **Web**, **Windows `.exe`** (Tauri v2), and **Android `.apk`** (Capacitor 8 + custom `DirectDownloadPlugin` via `MediaStore.Downloads` into `Downloads/ARIA/`). |
| **Authenticated Access** | Mandatory workspace authentication powered by **Supabase Email/Password** (with password recovery) and **GitHub OAuth PKCE**, plus in-settings permanent account deletion. |
| **4 Curated Themes** | **Ink**, **Lab**, **Graphite**, and **Paper** across Dark, Light, and System surfaces, built on a single token system (CSS variables consumed by Tailwind). Bundled Inter Tight, Source Serif 4, and JetBrains Mono fonts work fully offline in the native apps. |

---

## Architecture

```mermaid
flowchart LR
    subgraph Client ["Cross-Platform Clients"]
        W["Web App (Vercel)"]
        D["Windows .exe (Tauri v2)"]
        A["Android .apk (Capacitor 8)"]
    end

    subgraph Edge ["Secure Edge & Auth"]
        CF["Caddy TLS Proxy (Azure VM)"]
        AUTH["Supabase JWT Auth Guard"]
    end

    subgraph Engine ["ARIA Research Engine (FastAPI + SSE)"]
        P["1. PLAN<br/>Intent & Sub-queries"]
        R["2. RETRIEVE<br/>OKF · pgvector · OpenAlex · arXiv · Crossref · PubMed · MediaWiki"]
        S["3. SYNTHESIZE<br/>Domain-Adaptive Scholarly Prose"]
        V["4. VERIFY<br/>Deterministic Claim Entailment"]
        PDF["PyMuPDF PDF + .TEX / .RIS / .BIB"]
    end

    W & D & A -->|HTTPS / SSE| CF --> AUTH --> P
    P --> R --> S --> V
    V -->|Streamed Tokens & Audit| Client
    V --> PDF -->|Direct Native Save| Client
```

---

## Design System

ARIA's interface is built to read like a research publication, not a chatbot:

- **One token system** — Every color is a CSS variable per theme preset (`frontend/src/styles/index.css`), exposed to Tailwind as semantic utilities (`bg-surface`, `text-fg-secondary`, `border-line`, `bg-accent/12`). Dark, Light, and all four presets (Ink, Lab, Graphite, Paper) come from the same markup, with no per-theme overrides.
- **Editorial typography** — Inter Tight for the interface, Source Serif 4 for headings and the optional serif reading mode, JetBrains Mono only where monospace carries meaning (code, DOIs, keyboard shortcuts). All fonts are bundled, so the Windows and Android apps work fully offline.
- **Fast, calm motion** — 180–240 ms transforms on a single ease-out curve, one `transition-ui` utility for every interactive control, and full `prefers-reduced-motion` support.
- **Local-first research library** — The open thread, finished reports, and saved collections live in on-device storage (`frontend/src/services/storage.ts`), so reopening past research is instant and costs no API calls.

---

## Security & Engineering Standards

ARIA is built with defense-in-depth across backend services, web clients, and native shells:

- **SSRF & DNS-Rebinding Hardening** — Outbound figure and source fetchers resolve hostnames and re-verify peer socket IPs (`SSRFSafeTransport`), strictly blocking loopback (`127.0.0.0/8`, `::1`), RFC1918 private subnets, non-HTTP(S) schemes/ports, redirects to internal hosts, and cloud metadata IPs (`169.254.169.254`).
- **Strict Input & Rate Controls** — Enforced Pydantic v2 payload bounds, 8 KB query body cap (4 MB for PDF export), per-user and per-IP sliding-window rate limiting (`429 Retry-After`), and hardened HTTP headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`).
- **Safe Rendering & Error Masking** — Strict URL protocol allowlisting (`https:` / `http:` / `mailto:`), XSS-safe Markdown/KaTeX (`trust: false`) rendering, and correlation-ID error handling that never leaks raw Python stack traces.
- **Automated Native CI/CD** — `.github/workflows/build-natives.yml` compiles signed-ready **Windows `.exe`** (NSIS/Tauri v2) and **Android `.apk`** (Node.js 22, Java 21, Android SDK 36) artifacts on pushes to `main` and version tags.

---

## Quick Start

### Prerequisites

- **Python** `3.11+`
- **Node.js** `22+` & **npm**
- *(Optional for native builds)* **Rust** (`x86_64-pc-windows-msvc`, Tauri v2) & **Java 21 + Android SDK 36** (Capacitor 8)

### 1. Clone & Configure

```bash
git clone https://github.com/SWARAJCHATTARAJ/ARIA.git
cd ARIA
```

<details>
<summary><b>Environment Variables (<code>backend/.env</code> &amp; <code>frontend/.env</code>)</b></summary>

```env
# backend/.env (see backend/.env.example)
GROQ_API_KEY=your_groq_api_key_here
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_here
SUPABASE_JWT_SECRET=your_supabase_jwt_secret_here
JWT_AUTH_ENABLED=false
ENVIRONMENT=development
ALLOWED_ORIGINS=http://localhost:5173,https://aria.swarajchattaraj.tech

# frontend/.env (see frontend/.env.example)
VITE_API_URL=http://127.0.0.1:8000
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

</details>

### 2. Run Backend (FastAPI)

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows PowerShell: .\venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

> [!WARNING]
> **Python 3.12+ Dependency Note:**
> `backend/requirements.txt` pins `numpy<2.0.0` (`1.26.4`) and `matplotlib<3.10` for clean compatibility with `fastembed` and ONNX/LaTeX rendering dependencies.

### 3. Run Frontend (Web / Desktop / Android)

```bash
cd frontend
npm install
npm run dev                      # Web dev server at http://localhost:5173
```

<details>
<summary><b>Build Native Desktop (<code>.exe</code>) &amp; Android (<code>.apk</code>)</b></summary>

```bash
# Build production frontend bundle first
cd frontend
npm run build
cd ..

# Windows desktop binary (Tauri v2, run from repo root)
npx @tauri-apps/cli@^2 build

# Android APK (Capacitor 8, run from repo root)
npx cap sync android
cd android && ./gradlew assembleDebug    # Windows: .\gradlew.bat assembleDebug
```

</details>

---

## Deployment

ARIA ships to three targets. A frontend-only change (UI, themes, research library) needs **no backend redeploy**.

| Target | Hosted on | How it updates |
| :--- | :--- | :--- |
| **Web app** | Vercel (`aria.swarajchattaraj.tech`) | Automatically on every push to `main` (root directory `frontend`). `frontend/vercel.json` proxies `/api/*` and `/health` to the backend. |
| **Windows `.exe` & Android `.apk`** | GitHub Releases | `.github/workflows/build-natives.yml` builds both on pushes to `main` and version tags (`v*`). |
| **Backend API** | Azure VM (Ubuntu, Caddy → uvicorn on `127.0.0.1:8000`, systemd) | Manually over SSH, see below. |

<details>
<summary><b>Update the backend on the Azure VM</b></summary>

The VM runs a git clone at `~/aria` in the admin user's home directory; the `aria-backend` systemd service runs `~/aria/backend/venv/bin/uvicorn` from `~/aria/backend`.

```bash
ssh <admin-user>@<vm-public-ip>

cd ~/aria
git pull origin main
backend/venv/bin/pip install -r backend/requirements.txt   # no-op when nothing changed
sudo systemctl restart aria-backend
sleep 5 && curl -fsS http://127.0.0.1:8000/health && echo " backend OK"
```

No SSH client? Use **Azure portal → VM → Operations → Run command → RunShellScript** and run the same commands (prefix `cd /home/<admin-user>/aria`).

Logs: `sudo journalctl -u aria-backend -f`. Reference unit files and a provisioning script are in `infra/`.

</details>

---

## Project Structure

```text
ARIA/
├── backend/
│   ├── main.py                  # FastAPI app, SSE streaming, security middleware & /api/export/pdf
│   ├── config.py                # Pydantic settings & CORS origin allowlist
│   ├── pipeline/                # LangGraph state & 4-stage PLAN -> RETRIEVE -> SYNTHESIZE -> VERIFY
│   ├── routers/                 # Auxiliary export (.bib/.ris) and OKF knowledge graph routers
│   └── utils/                   # OpenAlex/arXiv/Crossref/PubMed/MediaWiki search, SSRF guard, media, PyMuPDF PDF
├── frontend/
│   └── src/
│       ├── components/          # ThreadView, 3-tab Research Inspector, 4-section SettingsView, Modals
│       ├── context/             # AuthContext (Supabase PKCE) & unified SettingsContext (useSettingsStore)
│       ├── services/            # Hardened API client, SSE watchdog parser, local-first research library storage
│       ├── styles/              # Design tokens per theme preset (consumed by tailwind.config.js)
│       └── utils/               # Citation formatters (APA 7/IEEE/Chicago/.tex/.ris/.bib), native downloader, haptics, pulse
├── android/                     # Capacitor 8 Android project + DirectDownloadPlugin.java
├── src-tauri/                   # Tauri v2 Windows desktop shell (Rust)
├── data/                        # Curated OKF Markdown ontology notes
├── infra/                       # Azure VM: setup script, systemd units, Caddy reverse proxy
└── .github/workflows/
    └── build-natives.yml        # Automated CI/CD for Windows .exe & Android .apk
```

---

## Author

<div align="center">

Built &amp; maintained by **[Swaraj Chattaraj](https://github.com/SWARAJCHATTARAJ)**

<p>
  <a href="https://aria.swarajchattaraj.tech">
    <img src="https://img.shields.io/badge/Website-aria.swarajchattaraj.tech-2A57C0?style=flat-square&labelColor=17181B" alt="Website" />
  </a>
  <a href="https://github.com/SWARAJCHATTARAJ">
    <img src="https://img.shields.io/badge/GitHub-@SWARAJCHATTARAJ-3F3F46?style=flat-square&logo=github&logoColor=white&labelColor=17181B" alt="GitHub" />
  </a>
</p>

<sub>If ARIA helped your research workflow, consider starring the repository.</sub>

</div>
