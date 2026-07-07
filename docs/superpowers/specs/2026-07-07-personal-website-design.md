# Raoof Naushad — Founder/Architect Personal Website

**Date:** 2026-07-07
**Status:** Approved design

## Purpose

A distinctive, "cool techy" personal website positioning Raoof Naushad as an **AI Solutions Architect / founder-engineer**. It should read as deeply technical and senior, showcase signature work (secure LLM gateways, multi-agent platforms, patent-pending GenAI), and give recruiters/partners/collaborators a fast, memorable impression with clear paths to contact.

## Audience

Hiring managers, potential co-founders/partners, engineering peers, and collaborators in the AI/ML space.

## Aesthetic

- **Theme:** Dark "techy terminal." Near-black canvas (`#0a0a0a` / zinc-950), subtle animated dot-grid background.
- **Accent:** Electric violet → indigo (`#8b5cf6 → #6366f1`), used for glows, gradients, links, active states.
- **Type:** Monospace (JetBrains Mono / Geist Mono) for terminal, code, and tag chips; clean sans (Inter / Geist Sans) for prose and headings.
- **Motion:** Framer Motion. Auto-typing terminal, animated architecture graph edges, scroll-reveal on sections, hover glow on cards/chips. Respect `prefers-reduced-motion`.

## Stack

- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling:** Tailwind CSS + shadcn/ui (dark theme)
- **Animation:** Framer Motion
- **Components:** 21st.dev Magic MCP for hero terminal + architecture graph scaffolding, refined by hand
- **Fonts:** `next/font` (Geist Sans + Geist Mono, or Inter + JetBrains Mono)
- **Deploy target:** Vercel
- **Content:** Static (single-page). No backend, no CMS. Content lives in a typed `src/data/` module so it is easy to edit.

## Information Architecture

Single-page vertical scroll with a sticky top nav (anchors: Home · What I Build · Work · Skills · Research · Contact). Smooth-scroll to sections. Mobile: hamburger/condensed nav.

### 1. Hero — Live Terminal
- **Left column:** `Raoof Naushad`, role `AI Solutions Architect`, one-line mission, primary CTA (View Work) + secondary CTA (Get in touch), inline social icon row (LinkedIn, GitHub, Medium, ResearchGate, Email).
- **Right column:** Animated terminal window that auto-types a short sequence on load:
  - `$ whoami` → `AI Solutions Architect · 8+ yrs · building secure, agentic AI`
  - `$ cat mission.txt` → mission line
  - `$ ls skills/` → key domains
  - Blinking cursor; typing respects `prefers-reduced-motion` (renders final state instantly if reduced).

### 2. About
- 3–4 sentence bio (enterprise-grade AI, regulated GCC wealth-management, team leadership, research background).
- Stat chips: `8+ yrs` · `13+ eng team led` · `Patent-pending GenAI` · `3 publications`.

### 3. What I Build — Animated Architecture Graph (centerpiece)
- Animated node graph illustrating a secure agentic system:
  `User → LLM Gateway [PII/SPII anonymization · prompt-injection defense · policy-driven model routing] → Agent Orchestration (LangGraph) ↔ MCP Tools → RAG / Vector Search`.
  Flowing/animated edges, glowing nodes, subtle pulse. Static SVG fallback for reduced motion.
- Adjacent capability cards: **Secure LLM Gateways**, **Multi-Agent Platforms**, **Document Intelligence**, **Hybrid RAG**. Each: one-line description.

### 4. Signature Work (curated)
Cards, most recent first:
- **AsbiTech (Watar Partners) — AI Architect, Sep 2025–Present, Dubai UAE.** Lead 13+ eng team building AI Core (Document Intelligence, RAG Gateway, Agentic Workflows, MCPs) for GCC wealth management. Impact bullets: secure LLM Gateway w/ policy routing; Claude-style agentic assistant over private MCP tools; fine-grained RBAC; private open-source model inference (Qwen/Kimi/DeepSeek); Azure-native pipelines; vector-first hybrid RAG.
- **Royal Bank of Canada (RBC) — Data & AI Architect, Nov 2023–Sep 2025, Toronto.** Patent-pending GenAI Personal Statement generator; SafeAI adoption process; private LLM inference pattern; 5M+ client records RAG (23% faster); MLOps w/ MLflow; Llama 3 8B fine-tuning PoC (96.3% cost reduction potential).
- **Earlier (condensed) — Factspan (Sr. Data Science Analyst) + UST Global (Data & ML Engineer).** PySpark/Databricks at scale; BERT IVR NLP; AWS Step Functions pipelines (60% faster). Awards noted.

### 5. Tech Arsenal
Grouped skill grid, monospace tag chips with hover glow:
- **Generative AI:** LangChain, LangGraph, LlamaIndex, Vector DBs, Azure AI Foundry, MCP, vLLM, Ollama, Hugging Face
- **LLM Security & Governance:** PII/SPII Anonymization, Prompt-Injection Defense, Data Classification & Model Routing, RBAC, Guardrails, Grounding Evaluation
- **Models:** Anthropic, OpenAI, Qwen, Kimi, DeepSeek, Llama, Mistral
- **ML & Data:** PyTorch, TensorFlow, NumPy, Pandas, spaCy, Scikit-Learn
- **Databases:** Postgres (pgvector), MongoDB, Pinecone, RDS, MySQL
- **MLOps & Cloud:** MLflow, Docker, FastAPI, GitHub Actions, Azure (Functions, Service Bus, Event Grid, Container Apps), AWS, Kubernetes
- **Languages:** Python, Go, SQL, Bash, R, ReactJS, NextJS

### 6. Research & Writing
- Naushad, R.; Kaur, T.; Ghaderpour, E. *Deep Transfer Learning for Land Use and Land Cover Classification.* Sensors 2021, 21, 8083. https://doi.org/10.3390/s21238083
- Naushad, R. et al. *Plastic waste segregation using Raman spectroscopy.* AIP Conference Proceeding. https://doi.org/10.1063/5.0004262
- Open Source Contributor — LlamaIndex
- Links to Medium (writing) and ResearchGate.

### 7. Contact + Footer
- Email: raoofnaushad.7@gmail.com
- Social: LinkedIn, GitHub, Medium, ResearchGate
- Simple footer (built with Next.js, © 2026).

## Contact / Link Data

- **Email:** raoofnaushad.7@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/raoofnaushad/
- **GitHub:** https://github.com/raoofnaushad
- **Medium:** https://raoofnaushad7.medium.com/
- **ResearchGate:** https://www.researchgate.net/profile/Raoof-Naushad-2

No contact form (no backend) — email + social links only.

## Component Boundaries

Each section is an isolated component under `src/components/sections/`, fed by typed content from `src/data/content.ts`. Shared primitives (`TerminalWindow`, `ArchitectureGraph`, `SectionHeading`, `TagChip`, `StatChip`, `SocialLinks`, `DotGridBackground`) live under `src/components/ui/` or `src/components/`. This keeps each unit small, independently understandable, and easy to edit without touching layout.

- `content.ts` — single source of truth for all copy/links; no prose hardcoded in components.
- `TerminalWindow` — takes a script (array of command/output steps); handles typing + reduced-motion.
- `ArchitectureGraph` — takes nodes/edges; handles animated edges + static fallback.

## Non-Goals (YAGNI)

- No blog engine, CMS, or MDX pipeline (Medium hosts writing).
- No contact form / server actions / database.
- No i18n, no auth, no analytics dashboard (Vercel Analytics optional, one line, later).
- No full 5-role timeline — "Earlier" roles condensed into one card.

## Success Criteria

- Loads fast (static), Lighthouse ≥ 95 performance/accessibility.
- Hero terminal + architecture graph animate on load and degrade gracefully with reduced motion.
- Fully responsive (mobile → desktop).
- All external links correct and open in new tab with `rel="noopener"`.
- Deployable to Vercel with `next build` clean (no type errors).

## Verification

- `npm run build` passes with no TypeScript/lint errors.
- Manual: drive the site in a browser (desktop + mobile viewport), confirm each section renders, animations run, reduced-motion path works, and every link resolves.
