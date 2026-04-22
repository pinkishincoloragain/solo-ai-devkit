# 🤖 solo-ai-devkit

> An opinionated template for **solo developers orchestrating multiple AI agents**.
> Built to maximize delegation, minimize human bottleneck.

[![Template](https://img.shields.io/badge/Use%20this-template-brightgreen?style=flat-square&logo=github)](https://github.com/pinkishincoloragain/solo-ai-devkit/generate)
[![Made for](https://img.shields.io/badge/made%20for-solo%20devs-blue?style=flat-square)](https://github.com/pinkishincoloragain)

## 🎯 What is this?

A **GitHub template repository** that preconfigures everything you need to run an AI-delegation-first workflow:

- 📝 **Agent-ready docs** — `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md` with sane defaults
- 🎟️ **Issue/PR templates** optimized for AI assignment
- 🔄 **GitHub Actions** for auto-labeling, Sentry-to-issue, daily digests
- 🛡️ **Branch protection patterns** for "safe auto-merge" zones
- 📊 **Ops dashboard** — embeddable project status page (`/_ops`)
- 🧩 **Stack templates** — Vite+React, FastAPI, or full monorepo

## 🚀 Quickstart

```bash
# 1. Use this template
gh repo create my-new-project --template pinkishincoloragain/solo-ai-devkit --private

# 2. Run setup
cd my-new-project
./scripts/init.sh

# 3. Pick your stack
./scripts/apply-template.sh monorepo  # or fastapi-only, vite-only
```

## 🧠 Philosophy

This template encodes three beliefs:

1. **The bottleneck is decision-making, not coding** — so the tooling prioritizes fast review over clever automation.
2. **AI agents need explicit rules, not examples** — so we write them down in `CLAUDE.md` and `AGENTS.md`.
3. **Dashboards beat notifications** — instead of Slack noise, you check one URL.

See [`docs/PHILOSOPHY.md`](docs/PHILOSOPHY.md) for the full rationale.

## 📂 What's inside

```
.github/
├── ISSUE_TEMPLATE/       # feature, bug, chore, prod-incident
├── PULL_REQUEST_TEMPLATE.md
├── workflows/             # CI, auto-label, sentry-to-issue, daily-digest
└── prompts/               # Reusable AI prompts for repeated tasks

docs/
├── PHILOSOPHY.md          # Why this exists
├── PLAYBOOK.md            # How to operate daily
├── adr/                   # Architecture Decision Records
└── runbooks/              # Incident response procedures

scripts/
├── init.sh                # First-time setup
├── apply-template.sh      # Apply a stack template
└── new-adr.sh             # Scaffold a new ADR

tools/
└── dashboard/             # Embeddable /_ops status page

templates/
├── monorepo/              # pnpm workspace (web + api)
├── fastapi-only/          # Backend only
└── vite-only/             # Frontend only

CLAUDE.md                   # Living context for Claude agents
AGENTS.md                   # Rules for Codex and other agents
CONTRIBUTING.md             # Git/PR/code conventions
```

## 📖 Documentation

- **[Philosophy](docs/PHILOSOPHY.md)** — Why this way
- **[Playbook](docs/PLAYBOOK.md)** — Daily/weekly operating rhythm
- **[Setup Guide](docs/SETUP.md)** — From `gh repo create` to first merged PR
- **[Customization](docs/CUSTOMIZING.md)** — Adapt to your stack

## 🪪 License

MIT. Use freely. Credit appreciated.

---

Made by [@pinkishincoloragain](https://github.com/pinkishincoloragain) to scratch my own itch.
