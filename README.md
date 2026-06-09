# KAIRO — Your AI Founding Team

> From raw idea to investor-ready startup. Powered by a team of specialized AI agents.

KAIRO is a frontend-first startup OS that gives founders a dedicated AI co-founding team — validate ideas, analyze markets, architect tech stacks, prep investor pitches, and track venture progress, all in one workspace.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS v4 |
| Animations | Motion (Framer Motion) v12 |
| Icons | Lucide React |
| AI SDK | `@google/genai` (Gemini) |

---

## Project Structure

```
kairo/
├── public/
│   ├── bg/                  # Background images for dashboard carousel
│   └── images/              # Landing page assets
├── src/
│   ├── components/
│   │   ├── IntroSequence.tsx       # Animated brand splash screen
│   │   ├── LandingPage.tsx         # Marketing / hero page
│   │   ├── AuthFlow.tsx            # Login & multi-step signup
│   │   ├── WorkspaceDashboard.tsx  # Main home dashboard
│   │   ├── ProjectsPage.tsx        # All ventures list view
│   │   ├── ProjectWorkspaceDetail.tsx  # Per-venture detail + agent chat
│   │   ├── AgentsWarRoom.tsx       # Collective AI advisory console
│   │   ├── BlueprintGenerator.tsx  # Business plan compiler
│   │   ├── ResourcesHUB.tsx        # Startup guides & templates
│   │   └── SettingsModal.tsx       # Account & workspace settings
│   ├── utils/
│   │   └── sound.ts         # Sound effect stubs
│   ├── App.tsx              # Root component, routing state
│   ├── data.ts              # Static seed data (ventures, agents)
│   ├── types.ts             # TypeScript interfaces
│   ├── main.tsx             # React entry point
│   └── index.css            # Tailwind + design system tokens
├── .env.local               # Local env vars (git-ignored)
├── .env.example             # Env var reference
├── vite.config.ts
└── tsconfig.json
```

---

## The 5 AI Agents

| Agent | Role | Specialty |
|---|---|---|
| **Vera** | Idea Validator | Stress-tests business models against failure datasets |
| **Marcus** | Market Analyst | TAM/SAM/SOM sizing, competitor research |
| **Cyrus** | Technical Architect | Tech stack design, DB schemas, sprint planning |
| **Iris** | Investor Liaison | Pitch decks, seed round structuring, financials |
| **Otto** | Ops Orchestrator | Hiring, compliance, operational workflows |

---

## Getting Started

**Prerequisites:** Node.js 18+

1. Clone the repo and install dependencies:
   ```bash
   npm install
   ```

2. Copy the env example and add your Gemini API key:
   ```bash
   cp .env.example .env.local
   ```
   Get a free key at [aistudio.google.com/apikey](https://aistudio.google.com/apikey)

3. Start the dev server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173)

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | TypeScript type check |

---

## App Flow

```
Intro Splash → Landing Page → Auth (Login / Signup) → App
                                                        ├── Home Dashboard
                                                        ├── Projects
                                                        │   └── Project Detail + Agent Chat
                                                        ├── Agents War Room
                                                        ├── Blueprint Generator
                                                        └── Resources Hub
```

---

## Current Status

- [x] Full UI & component system
- [x] Dark / light theme with persistence
- [x] Multi-step auth flow (UI only)
- [x] Venture management (create, track, update)
- [x] Agent advisory chat (mocked responses)
- [x] Blueprint compiler (simulated)
- [ ] Real Gemini AI integration (SDK installed, wiring pending)
- [ ] Auth backend
- [ ] Data persistence
