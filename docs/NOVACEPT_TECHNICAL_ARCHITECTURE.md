# NovaceptAI — Technical Architecture & Design

**Status:** Living document · **Last updated:** 2026-06-01

This document describes the complete technical architecture of the NovaceptAI platform: its
conceptual model, system topology, identity/SSO, the shared AI backend, each product application,
the conversational-AI / voice subsystem, the data model, frontend architecture, request routing,
deployment, integrations, and security posture.

---

## 1. Overview

NovaceptAI is a **multi-product AI platform**. A single marketing/identity surface
(`novaceptai.com`) fronts a growing set of **engine-backed product applications**, each a
self-contained app mounted under the platform domain and reachable after one shared sign-in.

Conceptually the platform is organised as **Platform → NovaLab → Engines → Products**:

- **NovaLab** is the "Infrastructure Intelligence Platform" narrative — a shared cognitive framework
  (Context · Knowledge · Reasoning · Orchestration · Learning) expressed through vertical **engines**.
- **Engines (the "models")**: `ATOM` (research/knowledge), `AURUM` (financial/decision),
  `VITA` (health), `NUTRA` (nutrition), `MOTUS` (movement), `LOGOS` (reasoning/ethics),
  `NEXUS` (orchestration/context). Defined in
  `NovaceptAI_PLATFORM/frontend/src/pages/Engines.jsx`.
- **Products** are built from one or more engines and surfaced on the logged-in **Console**.

### Current products

| Product | Mount | Engines | Summary |
|---|---|---|---|
| **NovaStudy** | `/novastudy` | ATOM · LOGOS · NEXUS | Research & learning notebook + document translation |
| **NovaCaller AI** | `/novacaller` | NEXUS · LOGOS | AI calling assistant: test calls, in-house voice agent, ops/usage |
| **NovaFinance** | `/novafinance` | AURUM · NEXUS | Sahakaar Digital Bank demo — conversational banking ("Mitra AI") |
| **NovaAvatar** | `/novaavatar` | NEXUS · ATOM | Multilingual avatar / spokesperson lip-sync studio |
| **NovaEstate** | `/novaestate` | AURUM · NEXUS | Real-estate demo — conversational property guide ("Aria") |
| **NovaPets** (external) | `novapets.in` | NUTRA · VITA · MOTUS · NEXUS | Pet-care product (separate deployment) |

---

## 2. System topology

```
                          Internet (HTTPS, 3 domains: .com / .in / .online)
                                          │
                                   ┌──────▼───────┐
                                   │    nginx     │  TLS termination, routing, static
                                   │  (reverse    │  serves SPA dist/ folders
                                   │   proxy)     │
                                   └──┬───────┬───┘
              location /  ───────────┘       └────────── location /<product>/  (static SPA dist)
              location /api/                              location /<product>/api/
                    │                                            │
        ┌───────────▼─────────────┐               ┌──────────────▼──────────────────┐
        │  Platform backend :5000 │               │  Shared product backend :5010    │
        │  (Flask / gunicorn)     │               │  (Flask / gunicorn, threads=20)  │
        │  • Identity / SSO       │               │  • calls, inhouse, translate,    │
        │  • Early-access (SMTP)  │               │    sahakaar, realestate, lipsync,│
        │  • Core briefing        │               │    ops  (+ 2 WebSocket streams)  │
        └───────────┬─────────────┘               │  • agent_supervisor + watchdog   │
                    │                              └───────┬───────────────┬──────────┘
                    │                                      │               │
                    └──────────────┬───────────────────────┘               │ spawns per phone call
                                   │                                        ▼
                          ┌────────▼─────────┐                   ┌────────────────────┐
                          │  PostgreSQL      │                   │  pipecat_runner     │
                          │  novastudy_db    │                   │  (subprocess /call) │
                          │  (shared)        │                   │  Sarvam+Groq+11Labs │
                          └──────────────────┘                   │  over LiveKit/SIP   │
                                                                 └────────────────────┘

   External: Sarvam (STT) · Groq (LLM/Whisper) · ElevenLabs (TTS/dub) · LiveKit (WebRTC) ·
             SIP trunk/Twilio (PSTN) · Bland AI (test calls) · Sync Labs (lip-sync) · AWS S3 · SMTP
```

Two Flask services back the whole platform:

- **Platform backend (`:5000`)** — `NovaceptAI_PLATFORM/backend` — identity authority + marketing endpoints.
- **Shared product backend (`:5010`)** — `novastudy/backend` — all product/tool APIs and the AI/voice subsystem. Despite the `novastudy` folder name, it is the **shared API service** for NovaCaller, NovaFinance, NovaAvatar, NovaEstate, and NovaStudy alike (nginx strips the `/<product>` prefix → `/api/...`).

---

## 3. Repository & directory layout

Each app is its **own git repository / folder** under `…/scratch/`; integration happens at the
URL layer (nginx) and a shared session cookie — not via a monorepo.

```
scratch/
├── NovaceptAI_PLATFORM/        # marketing site + identity service (the "platform")
│   ├── backend/                #   Flask :5000  (app factory, auth, early-access, core_assistant)
│   ├── frontend/               #   React+Vite SPA (landing, NovaLab, Engines, Console, Login)
│   ├── nginx.conf              #   reference copy of the live routing config
│   └── docs/                   #   this document
├── novastudy/                  # SHARED product backend (:5010) + NovaStudy notebook frontend
│   ├── backend/                #   Flask app, blueprints, services/, pipecat_runner/, migrations/
│   └── frontend/               #   NovaStudy SPA (notebook + translate)
├── novacaller/  frontend/      # NovaCaller AI SPA  (calls backend :5010)
├── novafinance/ frontend/      # NovaFinance / Sahakaar bank SPA
├── novaavatar/  frontend/      # NovaAvatar avatar studio SPA
├── novaestate/  frontend/      # NovaEstate real-estate SPA (own light design system)
└── nova-pet-care/, nov_valentine/, ...   # independent products / sites
```

The four "satellite" product frontends (`novacaller`, `novafinance`, `novaavatar`, `novaestate`)
have **no backend of their own**; they call the shared `:5010` service.

---

## 4. Identity & Single Sign-On

The **platform backend owns identity**. Login lives once, at `novaceptai.com/login`; every product
trusts the resulting session.

### Mechanism — stateless shared signed cookie (no session store)

All Flask services share three things, which makes Flask's default signed-cookie sessions
byte-compatible across apps:

| Setting | Value |
|---|---|
| `SECRET_KEY` | identical secret across platform + product backend |
| `SESSION_COOKIE_NAME` | `novacept_session` |
| `SESSION_COOKIE_PATH` | `/` (sent to `/` and every `/<product>`) |
| session key | `novacept_uid` |

- The **platform** (`backend/app/auth_routes.py`, blueprint `/api/auth`) issues the cookie on
  `POST /api/auth/login` or `/login-userid`, and serves `/me`, `/logout`.
- Each **product backend** simply reads the same cookie via `require_auth` / `current_user_id`
  (`novastudy/backend/app/auth.py`) — no auth backend of its own, no shared cache.
- **Logout** clears the cookie everywhere (one domain, path `/`).
- **Identity store:** the platform connects to the **same `novastudy_db`** and maps the existing
  `users` / `test_userids` tables (`backend/app/models.py`). This is required because product tables
  carry FKs to `users.id`; identity cannot live in a separate database. The platform runs **no**
  migrations against that DB (NovaStudy owns `alembic_version`).

### Frontend auth flow

- Each SPA has an `AuthProvider` + `AuthGate`. On mount it calls `GET /<app>/api/auth/me`
  (with `credentials: 'include'`, `cache: 'no-store'`).
- Unauthenticated → full-page redirect to `/login?from=<path>` (outside the SPA basename).
- The API client also redirects to `/login` on any `401`. `cache: 'no-store'` prevents a stale
  cached `200` from making a logged-out user look authenticated across page loads.
- Post-login lands on `/console` (`Console.jsx`), the product launcher.

### Rate limiting & testing access

- `auth.py` holds an in-memory sliding-window limiter (per IP+key). **Caveat:** in-memory and
  per-process — under multiple gunicorn workers the effective limit is ×workers and resets on
  restart. Redis is the intended upgrade (already a dependency).
- A `test_userids` allowlist enables passwordless sign-in during the closed testing phase
  (`/api/auth/login-userid`); to be removed before production.

---

## 5. Platform backend (`:5000`)

`NovaceptAI_PLATFORM/backend` — Flask app factory (`app/__init__.py`):

- **Identity**: `extensions.py` (SQLAlchemy/Migrate), `models.py` (User, TestUserid), `auth.py`
  (session + rate limit), `auth_routes.py` (`/api/auth/*`).
- **Marketing**: early-access registration (`/api/early-access/register`) → SMTP confirmation +
  CSV log; a "core briefing" assistant endpoint (`/api/core/respond`, `core_assistant.py`);
  `/api/health`.
- **CORS**: credentialed `after_request` driven by `CORS_ORIGINS`.
- **Runtime**: gunicorn `0.0.0.0:5000`, sync workers (×2), via `wsgi:app`; systemd unit
  `novaceptai-backend.service` with `EnvironmentFile=backend/.env`.

---

## 6. Shared product backend (`:5010`)

`novastudy/backend` — the workhorse Flask service. App factory in `app/__init__.py` registers all
product blueprints and the WebSocket streams, binds the agent supervisor, and warms the LiveKit
client.

### 6.1 Route surface (blueprints)

| Blueprint | Prefix | Responsibility |
|---|---|---|
| `api` | `/api` | ping, `/auth/me`, `/auth/logout` (login lives on the platform) |
| `calls` | `/api/calls` | Bland AI **test calling** (outbound call demos with personas) |
| `inhouse` | `/api/inhouse` | **In-house voice agent** — browser WebRTC + outbound SIP phone sessions |
| `translation` | `/api/translate` | Document translation (PDF/DOCX/TXT → 10 languages) |
| `sahakaar` | `/api/sahakaar` | NovaFinance "Mitra AI" voice/chat bootstrap, respond, callback |
| `realestate` | `/api/realestate` | NovaEstate "Aria" voice/chat bootstrap, respond, callback |
| `lipsync` | `/api/lipsync` | NovaAvatar lip-sync / auto-dub job submission + status |
| `ops` | `/api/ops` | Usage dashboard: provider usage snapshots, call logs/details |
| *(WebSocket)* | `/api/sahakaar/voice/stream`, `/api/realestate/voice/stream` | Live streaming voice (flask-sock) |

### 6.2 Services (`app/services/`)

| Module | Role |
|---|---|
| `agent_supervisor.py` | Lifecycle of spawned voice-agent subprocesses; **watchdog** reaps stale/orphaned call rows on restart and on timeout |
| `livekit_client.py` | Long-lived LiveKit server client (eager-warmed at boot to cut first-call latency) |
| `sip.py` | Outbound PSTN calls via a configured SIP outbound trunk; E.164 validation |
| `bland.py`, `call_prompts.py` | Bland AI provider integration + persona prompts for test calls |
| `sahakaar_mitra.py` | NovaFinance agent — large deterministic intent engine (gold loan/accounts/insurance/complaints/navigation) + **Groq LLM fallback** |
| `realestate_agent.py` | NovaEstate "Aria" agent — lean: quick replies + navigation + safety + **Groq LLM**, same 3-function interface (`get_initial_replies`, `get_quick_reply_response`, `handle_mitra_message`) |
| `dubbing.py` | Auto-dub pipeline (Groq Whisper transcription → translation → ElevenLabs TTS) |
| `lipsync.py` | Sync Labs (sync.so) lip-sync job orchestration; S3 staging for large media |
| `translation.py` | Groq-backed document translation; `python-docx`/`pypdf` parsing |
| `usage.py` | Provider usage estimation/snapshots + alert thresholds for the ops dashboard |
| `voices.py` | Voice catalogue (per-language male/female keys, avatar metadata) |

### 6.3 Concurrency model & the watchdog

- gunicorn: **2 workers × 20 threads**, `timeout=300`, sync worker class — suited to long-lived
  streaming/WebRTC and document jobs.
- The **agent watchdog must run in exactly one worker.** `gunicorn_config.py` elects a single worker
  via an `O_EXCL` lockfile in `post_worker_init`; the winner runs the startup orphan-reap and the
  watchdog loop. `worker_exit` releases the lock so a replacement can claim it. (`on_starting` clears
  a stale lockfile from a previous run.)

---

## 7. Conversational-AI / Voice subsystem

This is the platform's signature capability, shared by NovaFinance and NovaEstate (and the in-house
caller). Two transports lead to one agent brain.

### 7.1 The agent contract

The voice routes/stream call the domain agent through exactly **three functions**, all returning a
uniform dict (`response()` shape):

```
get_initial_replies(language) -> [ {id, label}, ... ]
get_quick_reply_response(reply_id, language, voice_key) -> response
handle_mitra_message(*, message, current_path, language, session_state,
                     conversation_history, allow_groq, voice_key) -> response

response = { message, quickReplies[], uiAction, intent, disclaimer,
             provider, prompt_tokens, completion_tokens }
```

`uiAction` drives the frontend: `navigate_and_highlight {url, selector}`,
`open_callback_modal {payload}`, `highlight {selector}`. This is how the assistant "navigates the
site" for the user. Swapping the agent module + persona TOML yields a new domain assistant with no
change to the transport — exactly how NovaEstate reuses NovaFinance's plumbing.

### 7.2 Browser voice — two paths

1. **Streaming (preferred)** — `…/voice/stream` WebSocket (flask-sock). Browser captures mic audio,
   downsamples to 16 kHz PCM, streams base64 frames. Server runs **Sarvam streaming STT** with VAD
   speech events; on a final transcript it calls `handle_mitra_message`, then **ElevenLabs TTS** for
   the reply audio. Protocol messages: `ready`, `speech_event`, `transcript_final`, `assistant`,
   `error`.
2. **HTTP fallback** — `POST …/voice/respond` with a recorded audio blob (browser VAD records a turn,
   posts it). Server transcribes (Sarvam), runs the agent, synthesises (ElevenLabs), returns text +
   base64 audio. The frontend (`FloatingMitraChat.jsx` / `AriaAssistant.jsx`) automatically falls
   back to this if the WebSocket can't connect.

Both paths log structured turns (`inhouse_call_turns`) with timings, providers, and token usage.

### 7.3 Phone calls (outbound automated calls & callbacks)

- `POST …/callback/call` mints a **LiveKit** access token, creates an `inhouse_call_jobs` row, and
  **spawns a `pipecat_runner` subprocess** for that call.
- `pipecat_runner` (`novastudy/backend/pipecat_runner/`, its own `requirements.txt`) runs a
  Pipecat pipeline: **Sarvam STT → Groq LLM (persona) → ElevenLabs TTS** over a LiveKit room, bridged
  to the PSTN via the **SIP outbound trunk** (Twilio). It loads the persona by `persona_key`
  (`personas/<key>.toml`).
- `agent_supervisor` tracks the subprocess PID, waits for readiness, and the watchdog reaps the row
  on hangup/timeout/restart. Per-user and org-wide call-rate caps apply.

### 7.4 Personas

Persona TOMLs in `novastudy/backend/app/personas/` define `first_sentence`, `opening_question`,
and a `task` system prompt with `en`/`hi`/`mr` locales and hard voice limits (≤28 words/turn) and
safety rules (never collect OTP/PIN/card/full account). Examples: `sahakaar_mitra.toml` (Mitra AI),
`novaestate_assistant.toml` (Aria).

---

## 8. Data model (PostgreSQL `novastudy_db`)

SQLAlchemy 2.0 ORM, Flask-Migrate/Alembic migrations (owned by NovaStudy). Connection via
`psycopg` (v3). Tables:

| Table | Purpose |
|---|---|
| `users` | Identity (email, password_hash, is_active, timestamps). Owned by the platform. |
| `test_userids` | Passwordless testing allowlist (FK → users). |
| `call_jobs` | Bland test-call records (provider, external_id, phone, persona, status, transcript, recording). |
| `inhouse_call_jobs` | In-house voice sessions (mode browser/phone, persona, room_name, agent_pid, status, end_reason). |
| `inhouse_call_events` | Structured lifecycle/timing events per call. |
| `inhouse_call_turns` | Finalised transcript turns + per-turn latency, audio seconds, token counts. |
| `lipsync_jobs` | NovaAvatar lip-sync/auto-dub jobs (mode, target language, S3 URLs, output URLs, status). |
| `provider_usage_snapshots` | Provider/locally-estimated usage windows for the ops dashboard. |
| `usage_alerts` | Current usage alert state + thresholds. |
| `alembic_version` | Migration head (NovaStudy-owned). |

All product tables FK to `users.id` (`ON DELETE CASCADE`/`SET NULL`) — the reason identity stays in
this database. (Notebook/RAG features pull in `pgvector`, `anthropic`, `voyageai`, `tiktoken`,
`celery[redis]` — present as dependencies for upcoming NovaStudy notebook work.)

---

## 9. Frontend architecture

- **Stack:** React 19 + React Router 7, built with **Vite 7**. The marketing site additionally uses
  `three` / `@react-three/fiber` / `drei` for the NovaLab 3D "intelligence core".
- **Per-product app pattern** (identical scaffold, independent build):
  - `vite.config.js` sets `base: '/<product>/'` and a dev proxy `/<product>/api → :5010` (prefix stripped).
  - `.env`: `VITE_BASENAME=/<product>`, `VITE_API_BASE=/<product>/api`.
  - `src/auth/` (AuthContext + AuthGate), `src/api/client.js` (a trimmed, product-specific client),
    a layout shell, the pages/components, and `styles/theme.css`.
- **Design systems:** the platform + most tools share a dark-lavender token set; **NovaEstate ships
  its own light/airy design system** (`novaestate/.../styles/theme.css` + `realestate/realestate.css`)
  to showcase frontend range. Token-driven (CSS custom properties), no UI framework dependency.
- **Code-splitting:** heavy modules are lazy-loaded (e.g. `livekit-client` ~500 KB only on the
  in-house caller; Sahakaar bank module; lip-sync module).
- **AI assistant reuse:** the floating assistant's voice mechanics (VAD, MediaRecorder, WebSocket
  streaming + HTTP fallback, audio playback) are a self-contained, domain-agnostic core. New products
  copy it, swap the API method names, empty the local-reply set, and re-skin the render — which is how
  NovaEstate's **Aria** reuses NovaFinance's **Mitra** mechanics behind a different look.

---

## 10. Request routing (nginx)

Live config: `/etc/nginx/sites-available/novaceptai.online` (3 HTTPS `server` blocks for
`.com` / `.in` / `.online`). A repo reference copy lives at `NovaceptAI_PLATFORM/nginx.conf`
(authoritative is the live file).

Per server block:

- TLS 1.2/1.3, HSTS-capable, HTTP→HTTPS redirect.
- `location /` → platform SPA `dist/` (try_files → `/index.html`).
- `location /api/` → `127.0.0.1:5000` (platform identity/marketing).
- For each product `<p>` in {novastudy, novacaller, novafinance, novaavatar, novaestate}:
  - `location /<p>/` → `alias …/<p>/frontend/dist/;` `try_files … /<p>/index.html;` (SPA).
  - `location /<p>/api/` → `proxy_pass http://127.0.0.1:5010/api/;` with **WebSocket upgrade headers**
    and `proxy_read_timeout 3600s` (long-lived voice streams). nginx longest-prefix matching ensures
    `/<p>/api/` beats `/<p>/`.

> Operational note: product links must use a trailing slash (`/novaestate/`); a bare `/<product>`
> falls through to the platform SPA. Optionally add `location = /<product> { return 301 /<product>/; }`.

---

## 11. Deployment & runtime

- **Process managers:** systemd units run gunicorn for each backend
  (`novaceptai-backend.service` → :5000; `novastudy-backend.service` → :5010), each with
  `EnvironmentFile=…/.env`, `Restart=always`.
- **WSGI:** `wsgi:app` via gunicorn; configs in each `gunicorn_config.py`
  (platform: sync ×2 @5000; product: sync ×2, threads=20, timeout=300 @5010 + watchdog hooks).
- **Static delivery:** nginx serves the built `frontend/dist/` of each SPA directly; "deploying" a
  frontend = `npm run build` (no service restart). Backend changes require a service restart;
  routing changes require `nginx -t && systemctl reload nginx`.
- **Secrets/config:** per-service `.env` (untracked) provide `SECRET_KEY`, `DATABASE_URL`,
  `CORS_ORIGINS`, and all provider keys; injected via systemd `EnvironmentFile` (and `python-dotenv`
  for local runs).
- **TLS certs:** per-domain certs under `/etc/nginx/ssl/<domain>/`.

---

## 12. External integrations & configuration

| Provider | Use | Key env |
|---|---|---|
| **Sarvam AI** | Streaming/over-HTTP STT (Indian languages) | `SARVAM_API_KEY`, `SARVAM_STT_*` |
| **Groq** | LLM (`llama-3.3-70b-versatile`) for agents/translation; Whisper for dubbing | `GROQ_API_KEY`, `GROQ_CHAT_MODEL` |
| **ElevenLabs** | TTS + dubbing | `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID`, `ELEVENLABS_MODEL` |
| **LiveKit** | WebRTC rooms / agent media transport | `LIVEKIT_URL`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET` |
| **SIP trunk / Twilio** | Outbound PSTN calls | `SIP_OUTBOUND_TRUNK_ID`, `SIP_FROM_NUMBER`, `TWILIO_AUTH_TOKEN` |
| **Bland AI** | Test-calling demos | `BLAND_API_KEY`, `BLAND_FROM_NUMBER`, `BLAND_MAX_CALL_MINUTES` |
| **Sync Labs (sync.so)** | Lip-sync generation | `SYNC_LABS_API_KEY` |
| **AWS S3** | Media staging for large dub/lip-sync assets | `AWS_*`, `S3_BUCKET`, `S3_PREFIX` |
| **SMTP** | Early-access confirmation emails (platform) | `SMTP_*` |

---

## 13. Security posture

**In place:** HTTPS everywhere with modern TLS; HttpOnly/SameSite=Lax session cookies, `Secure` in
production; production `SECRET_KEY` enforcement; credentialed CORS restricted by allowlist; voice
personas hard-coded never to solicit OTP/PIN/card/full-account; input validation on phone numbers and
callbacks; the watchdog prevents orphaned call subprocesses.

**Known risks / hardening backlog:**

- **Secrets hygiene** — provider keys live in per-service `.env` on the host; ensure all `.env` are
  git-ignored and rotate any key that has ever been committed. Treat the shared `SECRET_KEY` as
  production-grade and identical across services (cookie `Secure` flag must match, or SSO breaks over
  HTTPS).
- **Rate limiting is in-memory/per-process** — move to Redis for correctness under multiple workers.
- **Authorization is coarse** — any authenticated user can reach any product (no per-tool roles yet).
- **Testing affordances** — `test_userids` passwordless login must be removed before production.
- **Deployment path** — services currently run from a scratch directory; production should run from
  `/srv` or `/opt` and the repo `nginx.conf` should be reconciled with the live config.

---

## 14. Build & development workflow

```bash
# Frontend (per app)
cd <app>/frontend && npm install && npm run dev      # Vite dev server w/ /api proxy → :5010
npm run build                                         # emits dist/ that nginx serves

# Backend (shared product service)
cd novastudy/backend
./myenv/bin/python -c "from app import create_app; create_app()"   # import/boot check
sudo systemctl restart novastudy-backend             # load new blueprint/agent code

# nginx
sudo nginx -t && sudo systemctl reload nginx          # after routing changes
```

End-to-end smoke (through nginx, `Host: novaceptai.com`):
`/login` → `/console` lists products → open a product (`/novaestate/`) → browse pages → open the
floating assistant → text reply (Groq), voice records & plays back, a quick reply navigates the site,
"Request a callback" posts to `…/callback/call`. SSO check: `/<product>/api/auth/me` is `401`
logged-out, `200` with the platform cookie.

---

## 15. Design principles & rationale

- **One identity, many products.** A stateless shared-cookie SSO avoids a session store while letting
  independently-deployed SPAs share a login.
- **Shared AI plumbing, swappable brains.** The voice transport + 3-function agent contract let a new
  conversational product (e.g. NovaEstate) reuse a hardened voice stack by writing only a lean agent +
  persona — minimising risk and time-to-demo.
- **Independent frontends.** Each product is its own Vite app and git repo, wired only by nginx + the
  cookie, so products ship and scale independently and can present distinct design languages.
- **Engine-aligned product story.** Products map to NovaLab engines, keeping the marketing narrative
  and the product catalogue coherent.

---

## Appendix A — Port & service map

| Service | Port | Path | Unit |
|---|---|---|---|
| Platform identity/marketing | 5000 | `NovaceptAI_PLATFORM/backend` | `novaceptai-backend.service` |
| Shared product backend | 5010 | `novastudy/backend` | `novastudy-backend.service` |
| PostgreSQL | 5432 | `novastudy_db` | system |
| nginx | 80/443 | — | system |

## Appendix B — Adding a new conversational-AI product

1. **Backend:** clone `app/sahakaar.py` + `app/sahakaar_stream.py` (swap blueprint prefix, persona key,
   greeting; rename the stream's `@sock.route` view function to avoid an endpoint collision). Add a lean
   `app/services/<x>_agent.py` implementing the 3 agent functions, and a `personas/<x>.toml`. Register
   the blueprint + stream in `app/__init__.py`; restart `:5010`.
2. **Frontend:** scaffold a new Vite app (`base:/<x>/`, `.env`, auth, api client with `*Voice*` methods);
   copy the floating-assistant voice core, swap API methods, empty the local-reply set, re-skin.
3. **Routing/console:** add the `/<x>/` + `/<x>/api/` nginx blocks (live + repo), add a Console card with
   its engine tag, `npm run build`, reload nginx.
