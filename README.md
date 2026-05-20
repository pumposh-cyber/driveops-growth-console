# DriveOps Growth Console

A polished Engineering Manager portfolio demo — a deployable control plane for specialized delivery operations (healthcare, catering, compliance-sensitive workflows). Built with Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui.

> **Portfolio note:** This is a fictional case study. All data is mock. No proprietary or confidential information is used. No company logos or trademarked assets are included.

---

## Project Overview

The DriveOps Growth Console demonstrates:

- **Product sense** — A full PRD with problem statement, JTBD, MVP scope, metrics, risks, and rollout plan
- **Platform thinking** — A reusable workflow harness with 8 composable primitives
- **Full-stack execution** — Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Recharts
- **Operational empathy** — At-risk order detection, severity triage, partner SLA tracking, Dasher readiness gates
- **Engineering leadership** — Architecture view, explicit non-goals, compliance-aware design

### Pages

| Route | Description |
|---|---|
| `/` | Landing page — problem statement, product pillars, EM lens |
| `/dashboard` | Operations Dashboard — at-risk orders, partner SLA, Dasher assignment |
| `/dasher-readiness` | Specialized Dasher Readiness — training, compliance, certification |
| `/workflow` | Workflow Harness — 8 reusable platform primitives |
| `/metrics` | Metrics Dashboard — on-time, defect, intervention, growth signal |
| `/architecture` | Architecture View — system map from console to audit trail |
| `/spec` | Product Spec — full in-app PRD |

---

## Local Setup

### Prerequisites

- Node.js 18+ (Node 20 recommended)
- npm 9+

### Install and run

```bash
# Clone or download this repo
git clone <your-repo-url>
cd doordash

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

```bash
npm run dev        # Start development server (port 3000)
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
```

---

## Environment Variables

**None required.** All data is local mock data defined in `lib/mock-data.ts`. No backend, database, or API keys needed.

---

## How to Deploy to Vercel

### Option A — Vercel Dashboard (recommended)

1. Push this repo to GitHub (or GitLab/Bitbucket)
2. Go to [vercel.com](https://vercel.com) and click **Add New → Project**
3. Import your GitHub repository
4. Framework preset: **Next.js** (auto-detected)
5. Build command: `npm run build` (default)
6. Output directory: default (`.next`)
7. Click **Deploy**

Vercel will automatically deploy on every push to your main branch.

### Option B — Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to your Vercel account
vercel login

# Deploy (preview)
vercel

# Deploy to production
vercel --prod
```

---

## Project Structure

```
.
├── app/
│   ├── layout.tsx              # Root layout with Nav
│   ├── page.tsx                # Landing / Case Study Overview
│   ├── dashboard/page.tsx      # Operations Dashboard
│   ├── dasher-readiness/       # Specialized Dasher Readiness
│   ├── workflow/               # Workflow Harness
│   ├── metrics/                # Metrics Dashboard
│   ├── architecture/           # Architecture View
│   └── spec/                   # Product Spec (in-app PRD)
├── components/
│   ├── nav.tsx                 # Top navigation
│   └── ui/                     # shadcn/ui components
├── lib/
│   ├── mock-data.ts            # All mock data (typed)
│   └── utils.ts                # shadcn utility
├── SPEC.md                     # Full product spec (Markdown)
└── README.md                   # This file
```

---

## Tech Stack

- **Next.js 15** — App Router, React Server Components
- **TypeScript** — Full type safety across all mock data and components
- **Tailwind CSS v4** — Utility-first styling
- **shadcn/ui** — Card, Badge, Table, Tabs, Progress, Separator
- **Lucide React** — Icons
- **Recharts** — Charts on the Metrics page

---

## Portfolio Positioning

This project demonstrates the profile of an Engineering Manager focused on:

- **High-reliability delivery operations** — severity-tiered at-risk detection, SLA accountability
- **Healthcare / compliance-sensitive workflows** — eligibility gates, audit trails, manual review
- **Catering and large-order delivery** — partner SLA health, equipment readiness
- **Specialized Dasher onboarding** — structured readiness checklist with human-in-the-loop gates
- **Platform thinking** — composable workflow harness, reusable primitives, typed contracts
- **0→1 product development** — problem statement → MVP → phased rollout plan
- **Cross-functional empathy** — separate UX for ops agents, PMs, compliance, engineering, leadership

The product spec (SPEC.md and `/spec` in-app) shows the full PRD — JTBD, data model, API surface, workflow model, metrics, risks, rollout, and open questions — written as a working engineering document, not a slide deck.

---

*All content is fictional. No proprietary data, company logos, or confidential information is used.*
