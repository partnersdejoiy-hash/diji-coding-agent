<div align="center">

<img src="web/favicon.svg" width="84" alt="Diji mascot">

# Diji — the joyful coding agent

**An open coding agent by [Dejoiy](https://dejoiy.com).** Works with every major AI provider and any open-source model, writes real files with a live preview, follows 28 built-in skills, and drives its own cloud browser.

[![CI](https://github.com/partnersdejoiy-hash/diji-coding-agent/actions/workflows/ci.yml/badge.svg)](https://github.com/partnersdejoiy-hash/diji-coding-agent/actions/workflows/ci.yml) [![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md) [![Good first issues](https://img.shields.io/github/issues/partnersdejoiy-hash/diji-coding-agent/good%20first%20issue)](https://github.com/partnersdejoiy-hash/diji-coding-agent/labels/good%20first%20issue)

**Live: [diji-pi.vercel.app](https://diji-pi.vercel.app)** · [**Deploy your own on Vercel**](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpartnersdejoiy-hash%2Fdiji-coding-agent&root-directory=web&project-name=diji) · [Run the server on Oracle Cloud (free)](#2-cloud-server-on-oracle-always-free)

</div>

![Diji building a landing page with live preview](docs/desktop.jpg)

## What it does

- **Any model, your key.** Bring your own key for OpenAI, Anthropic Claude, Google Gemini, Groq, OpenRouter, Mistral, DeepSeek, xAI Grok, Together, Cerebras and Hugging Face, or plug in **any** OpenAI- or Anthropic-compatible endpoint (Muse, Azure, Fireworks, your company's model). Self-hosted open models via Ollama, LM Studio, vLLM or llama.cpp. **Diji Free** works with no key at all. "Fetch models" lists whatever the provider offers today.
- **A real coding agent loop.** Diji writes complete files into a workspace, sees the current files on every turn, and edits by rewriting them. Tool calls are plain-text tags, so the agent works even on models without native function calling.
- **Ship to your own GitHub and Vercel.** Add a GitHub token and a Vercel token in Settings → GitHub & Vercel, then push the workspace to a new or existing repo in one commit, or deploy it live to your Vercel account, straight from the workspace panel.
- **Live preview + code + ZIP.** Multi-file web apps run instantly in a sandboxed preview (local CSS/JS inlined), open in a new tab, or download as a ZIP.
- **Its own cloud browser.** Diji ships with a built-in Chromium in the cloud (an Oracle Always Free VM behind Diji's `/api/browser` proxy), so every visitor can search the web, read docs and click, type and scroll a real page from the panel with nothing to set up. Run your own private one with one command if you like.
- **28 skills.** Playbooks for frontend design, minimalist/brutalist/brand-style UI, redesigns, responsive layouts, motion, Three.js, lazy-senior-dev coding, full output, debugging, code review, React/Next.js, backend APIs, databases, testing with Playwright, security, performance, accessibility, deploying to Vercel/Oracle/AWS, git, docs, charts, PDF/Word/Excel/PowerPoint, Python automation, AI apps, DSA interview prep and video prompts. Diji auto-picks up to three per message, you can pin your favourites, and you can **import any open-source `SKILL.md`** by link or paste.
- **Notifications.** Toasts, a notification center, and system notifications when Diji finishes while you are in another tab.
- **Every screen.** Built and tested from 320px phones to 1440px+ desktops, light and dark, keyboard and screen-reader friendly, reduced-motion aware.
- **Private by design.** Chats, files and keys stay in your browser. Keys only travel inside the request to the provider they belong to, through a stateless proxy that never logs them.

| Phone | Skills | Cloud browser |
|---|---|---|
| ![Phone](docs/phone.jpg) | ![Skills](docs/skills.jpg) | ![Cloud browser](docs/cloud-browser.jpg) |

## Vibe-coding features

Inspired by the best open-source builders ([bolt.diy](https://github.com/stackblitz-labs/bolt.diy), [Dyad](https://github.com/dyad-sh/dyad), [Cline](https://github.com/cline/cline)) and built natively into Diji:

| Feature | What it does |
|---|---|
| **Build / Plan / Ask modes** | Plan thinks it through with no file changes, then *Build it* in one click; Ask explains without touching code (Cline plan/act). |
| **Checkpoints & History** | Every change is a version with per-file `+/−` stats. Restore any version, or undo one reply from the chat (Cline, bolt.diy). |
| **Diff view & review mode** | See exactly what changed in a file; optionally approve or reject each change before it lands (Cline approvals). |
| **Fix with Diji** | The live preview catches runtime errors and failed loads; one click sends them to Diji to fix (Dyad). |
| **Select element** | Click any element in the preview and tell Diji what to change about it (Dyad). |
| **Images & mockups** | Paste or attach screenshots and sketches; vision models rebuild them (bolt.diy). |
| **Voice prompting** | Talk to Diji with the mic button (bolt.diy). |
| **Prompt enhancer** | Turns a rough idea into a detailed build prompt (bolt.diy). |
| **Templates** | Start from React, Tailwind, Three.js, dashboard, portfolio or game starters (bolt.diy, Dyad). |
| **@mentions** | `@file.js` pulls a workspace file into the message; `@https://…` reads a page with the cloud browser first. |
| **Project rules** | Global rules in Settings plus `.dijirules`, `AGENTS.md`, `.clinerules` or `.cursorrules` in the workspace (Cline). |
| **File locks** | Lock a file and Diji will never change it (bolt.diy). |
| **Code editor & search** | Edit any file by hand (Ctrl+S saves a checkpoint) and search across all files (bolt.diy). |
| **Import from GitHub** | Bring a public (or, with a token, private) repo into a chat (bolt.diy git clone). |
| **Open in StackBlitz** | Run full Node/npm projects (Vite, Next.js…) in the browser for free (bolt.diy runs on the same WebContainer engine). |
| **Token estimate** | Each reply shows roughly how many tokens it used. |

## Architecture

```mermaid
flowchart LR
  U[Browser: Diji UI] -- "chat (BYOK)" --> V[Vercel functions /api/chat, /api/models]
  U -- "browser actions" --> O[Oracle VM: Diji server]
  V --> P[(OpenAI · Claude · Gemini · Groq · OpenRouter · any OpenAI/Anthropic API)]
  O --> P
  O --> C[Headless Chromium via Playwright]
  O -. "optional" .-> L[(Ollama / vLLM / Dejoiy AI Gateway)]
```

```
web/                 Static UI + Vercel functions (no build step)
  index.html, app.css
  js/                app shell, agent loop, workspace, cloud browser client, skills, settings, notifications, mascot
  shared/catalog.js  provider catalog shared by UI and proxy
  api/               chat + models proxy (Web Request/Response handlers)
  skills/            28 built-in SKILL.md playbooks + index.json
server/              Oracle server: cloud browser + chat proxy + serves the UI
  index.js, browser.js, Dockerfile, deploy/ (compose, Caddy, setup script), test/
```

## Quick start (local)

Needs Node 20+.

```bash
git clone https://github.com/partnersdejoiy-hash/diji-coding-agent
cd diji-coding-agent/server
npm install
npm run setup      # downloads Chromium for the cloud browser
npm start          # http://localhost:8787  (UI + chat proxy + cloud browser)
```

Open http://localhost:8787, then **Settings → Cloud server** → `http://localhost:8787` to turn on the browser. For local Ollama models start with `ALLOW_LOCAL_LLM=1 npm start` and choose **Send chats through: My Diji server**.

Run the tests (streaming, BYOK errors, key redaction, SSRF blocking, real Chromium):

```bash
cd server && npm test
```

## Deploy

### 1. App on Vercel

Click **Deploy the app on Vercel** above, or import the repo in Vercel and set **Root Directory = `web`**. No build command, no env vars needed. Optional env vars:

| Variable | What it does |
|---|---|
| `DIJI_CODE_API_KEY` | Turns on **Diji Code**, Diji's own model tier on [OpenCode Zen](https://opencode.ai/zen) (key from the OpenCode console). Optional: `DIJI_CODE_MODEL` (comma-separated fallback list, default `kimi-k2.7-code,deepseek-v4.1-flash,glm-5.3`), `DIJI_CODE_BASE_URL`, `DIJI_CODE_PER_IP` (requests per visitor per hour before falling back to Diji Free, default 60). Without a key, Diji Code uses the free tier. |
| `NVIDIA_API_KEY`, `GEMINI_API_KEY`, `GROQ_API_KEY`, `MISTRAL_API_KEY` | Free model providers (no card needed) chained into Diji's free tier: NVIDIA NIM (Kimi K2.6, DeepSeek V4.1 Flash, GLM 5.3 Flash), Google Gemini, Groq (GPT-OSS 120B), Mistral (Codestral). Override the models with `NVIDIA_MODELS`, `GEMINI_MODELS`, `GROQ_MODELS`, `MISTRAL_MODELS`. |
| `DIJI_FREE_BASE_URL`, `DIJI_FREE_API_KEY`, `DIJI_FREE_MODEL` | Point "Diji Free" at your own endpoint (e.g. an OpenRouter key with free models, or your Dejoiy AI Gateway). Defaults to a public keyless endpoint. |
| `CORS_ORIGIN` | Restrict which sites may call the API (default `*`). |
| `DIJI_BROWSER_URL`, `DIJI_SERVER_TOKEN` | Turn on the built-in cloud browser for every visitor: your Diji server's https URL and its token (kept server-side). |

To give every visitor the cloud browser automatically, put your server URL in `web/config.js`.

### 2. Cloud server on Oracle Always Free

1. Create an **Always Free** Ubuntu VM in Oracle Cloud (Ampere A1 ARM or AMD micro).
2. In the console, open TCP **80** and **443**: Networking → Virtual cloud networks → your VCN → Security Lists → Add Ingress Rules (source `0.0.0.0/0`).
3. SSH in and run:

```bash
curl -fsSL https://raw.githubusercontent.com/partnersdejoiy-hash/diji-coding-agent/main/server/deploy/oracle-setup.sh | CORS_ORIGIN=https://your-app.vercel.app bash
```

The script installs Docker, opens the VM firewall, and starts Diji behind Caddy with automatic HTTPS on a free `<your-ip>.sslip.io` hostname (or your own domain via `DIJI_DOMAIN`). It prints the **server URL** and an **access token**: paste both into Diji → Settings → Cloud server.

| Server variable | Default | Purpose |
|---|---|---|
| `DIJI_SERVER_TOKEN` | random | Required header `x-diji-token` for all API calls |
| `CORS_ORIGIN` | `*` | Your Vercel URL |
| `DIJI_MAX_BROWSERS` | `4` | Concurrent browser sessions |
| `ALLOW_LOCAL_LLM` | `0` | Allow http/private model URLs (self-hosted models on a trusted box) |
| `DIJI_FREE_BASE_URL`, `DIJI_FREE_API_KEY`, `DIJI_FREE_MODEL` | | Model used by the chat apps (same as on Vercel; `DIJI_FREE_MODEL` can be a comma-separated fallback list) |
| `DIJI_CHANNEL_ALLOW` | | Telegram user ids, Slack user ids and WhatsApp numbers allowed to talk to Diji |
| `TELEGRAM_BOT_TOKEN` | | Turns on the Telegram bot (long polling, no webhook needed) |
| `SLACK_BOT_TOKEN`, `SLACK_SIGNING_SECRET` | | Turns on Slack; events URL is `https://<server>/api/channels/slack` |
| `WHATSAPP_ENABLED` | `0` | `1` links WhatsApp Web by QR code (unofficial; a spare number is safest) |

Chat apps status and the WhatsApp QR code live at `https://<server>/channels.html` (needs the server token).

## Agents and plugins

- **Agents** (sidebar → Agents): ready-made specialists (UI Designer, Bug Hunter, Code Reviewer, Interview Coach, …) and your own, with instructions and starter prompts. Export and import them as JSON.
- **Plugins (MCP)** (Settings → Plugins): connect any remote MCP server over Streamable HTTP. Diji lists its tools to the model and calls them with `<diji-mcp server="…" tool="…">{json}</diji-mcp>` through the `/api/mcp` relay.

## How the agent works

1. Diji builds a system prompt from its base instructions, the active skills and the current workspace files.
2. The reply streams in. Fenced blocks with `file=path` become workspace files; `<diji-search query="…"/>` and `<diji-browse url="…"/>` become tool calls.
3. Tools run on the cloud browser, results go back to the model as the next message, and the loop continues (up to 6 steps).

## Security notes

- The proxy blocks private, loopback and cloud-metadata addresses for custom model URLs and inside the cloud browser (including redirects and sub-requests).
- Upstream error messages are passed through with anything that looks like a key redacted.
- Model output is rendered as escaped Markdown; the live preview runs in a sandboxed iframe without same-origin access.

## Contributing

Contributions are very welcome, and no build step means you can start in minutes. The easiest first PR is a new skill: one Markdown file plus one line in `web/skills/index.json`. Pick a [good first issue](https://github.com/partnersdejoiy-hash/diji-coding-agent/labels/good%20first%20issue), read [CONTRIBUTING.md](CONTRIBUTING.md), and say hi in the issue. Please follow the [Code of Conduct](CODE_OF_CONDUCT.md) and report security problems privately ([SECURITY.md](SECURITY.md)).

## License

MIT © Dejoiy. Built-in skills are original playbooks written for Diji. Imported skills keep their own licenses.
