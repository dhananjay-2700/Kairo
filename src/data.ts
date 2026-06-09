/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Venture, Agent, TimelineStage } from './types';

export const INITIAL_VENTURES: Venture[] = [
  {
    id: 'project-alpha',
    name: 'Project Alpha',
    description: 'Decentralized logistics for autonomous freight.',
    phase: 'Validation',
    level: 'PRE-SEED',
    progress: 68,
    marketViability: 82,
    infrastructureHealth: {
      coreEngine: 95,
      aiPipelines: 70
    },
    keySignals: 14,
    executiveSummary: 'Project Alpha is currently transitioning from Concept Validation to MVP Scoping. Our AI research agents have confirmed that the current competitive landscape lacks a unified decentralized ledger for real-time freight tracking in developing markets.'
  },
  {
    id: 'nebula-ai',
    name: 'Nebula AI',
    description: 'Personalized cognitive enhancement interfaces.',
    phase: 'Ideation',
    level: 'IDEATION',
    progress: 24,
    marketViability: 60,
    infrastructureHealth: {
      coreEngine: 42,
      aiPipelines: 20
    },
    keySignals: 5,
    executiveSummary: 'Nebula AI is in the early discovery phase, evaluating user behavior patterns around stress and focus. Preliminary signals show strong demand for personalized cognitive workflows that adapt based on real-time neural and situational inputs.'
  }
];

export const INITIAL_AGENTS: Agent[] = [
  {
    id: 'vera',
    name: 'Vera',
    role: 'Idea Validator',
    icon: 'ShieldCheck',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/20',
    textColor: 'text-emerald-400',
    description: 'Stress tests business models and runs risk simulations against global historical failure datasets.',
    detailedBio: 'Vera maps your target business model directly against an curated database of over 140,000 venture-backed companies that failed or succeeded over the past decade. She identifies logical gaps in your unit economics, go-to-market plan, and regulatory risk, providing a robust objective score on viability.',
    status: 'Live',
    currentAction: 'Analyzing competitor pricing for Nebula AI'
  },
  {
    id: 'marcus',
    name: 'Marcus',
    role: 'Market Analyst',
    icon: 'Search',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/20',
    textColor: 'text-amber-400',
    description: 'Scans global databases, searches search trends, and generates laser-focused ideal candidate persona lists.',
    detailedBio: 'Marcus leverages high-frequency web scraping and market-sentiment index tracking to estimate addressable market size (TAM/SAM/SOM), identify underserved competitor customer cohorts, and isolate high-velocity blue ocean opportunities for your startup concepts.',
    status: 'Analyzing',
    currentAction: 'Extracting TAM metrics for high-tech biotech supply chains'
  },
  {
    id: 'cyrus',
    name: 'Cyrus',
    role: 'Technical Architect',
    icon: 'Cpu',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/20',
    textColor: 'text-cyan-400',
    description: 'Synthesizes enterprise-grade tech stacks, designs microservices architecture, and maps release roadmaps.',
    detailedBio: 'Cyrus helps technical founders choose the optimal tech stack based on scale, budgets, and security constraints. He produces developer-ready specifications, database schema definitions (SQL/NoSQL), and sprint planning tasks to keep the core team moving at lightning speed.',
    status: 'Synthesizing',
    currentAction: 'Synthesizing microservices tech stack for Project Alpha'
  },
  {
    id: 'iris',
    name: 'Iris',
    role: 'Investor Liaison',
    icon: 'TrendingUp',
    bgColor: 'bg-rose-500/10',
    borderColor: 'border-rose-500/20',
    textColor: 'text-rose-400',
    description: 'Refines funding strategies, designs highly compelling pitch narrative layouts, and structures financial sheets.',
    detailedBio: 'Iris is fine-tuned on real presentation decks from over 6,500 successful seed and Series A funding rounds. She helps you structure your startup story, highlight competitive defensibility, formulate pre-money valuations, and construct realistic multi-year cash flow projections.',
    status: 'Refining',
    currentAction: 'Refining pitch decks based on APAC macro freight signals'
  },
  {
    id: 'otto',
    name: 'Otto',
    role: 'Ops Orchestrator',
    icon: 'Settings',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/20',
    textColor: 'text-purple-400',
    description: 'Drafts operational workflows, identifies hiring milestones, and manages cross-functional administrative progress.',
    detailedBio: 'Otto oversees day-to-day organizational mechanics. He structures compliance plans, advises on formation frameworks (such as Delaware C-Corps), models hiring pipelines for engineering and operations, and generates detailed sprint checklists for launch readiness.',
    status: 'Idle',
    currentAction: 'Monitoring system health and team operational synergy'
  }
];

export const TIMELINE_STAGES: TimelineStage[] = [
  {
    id: 'ideation',
    name: 'Ideation',
    icon: 'Lightbulb',
    description: 'Define foundation hypotheses, brand identity, and customer constraints.',
    status: 'completed'
  },
  {
    id: 'validation',
    name: 'Validation',
    icon: 'CheckCircle',
    description: 'Analyze competitive landscapes, validation weights, and target pricing.',
    status: 'active'
  },
  {
    id: 'blueprint',
    name: 'Blueprint',
    icon: 'Hammer',
    description: 'Receive multi-agent architecture schemas, system structures, and financial projection templates.',
    status: 'upcoming'
  },
  {
    id: 'team-build',
    name: 'Team Build',
    icon: 'Users',
    description: 'Determine exact hiring milestones, org structures, and legal entity compliance models.',
    status: 'upcoming'
  },
  {
    id: 'funding',
    name: 'Funding',
    icon: 'Banknote',
    description: 'Generate production-ready seed deck narratives and secure access to early-stage investors.',
    status: 'upcoming'
  }
];

export const SAMPLE_CHAT_REPLIES: Record<string, string[]> = {
  vera: [
    "I have evaluated the competitive density. Entering APAC is highly viable if you target short-haul shipping first.",
    "Your unit economics look healthy, but I suggest keeping customer acquisition cost assumptions under $80 for the first 6 months.",
    "We have stress-tested this against the 2019 freight market contraction. I recommend a secondary buffer on working capital."
  ],
  marcus: [
    "TAM calculations are complete: The addressable market is estimated at $4.2B with a CAGR of 11.2%.",
    "I isolated a group of mid-market corporate clients expressing extreme frustration with manual dispatch latency.",
    "Your competitor 'TrackPort' is failing heavily on client support. That is an elite wedge opportunity!"
  ],
  cyrus: [
    "Recommended technical core: Rust for the telemetry brokers, PostgreSQL with DB partitioning, and nextjs for web.",
    "Let's outline a high-throughput queue system using RabbitMQ or Kafka to guarantee telemetry log ingestion.",
    "I have complete the DB schemas for autonomous geo-fences. Ready to compile into Prisma/Drizzle structure?"
  ],
  iris: [
    "I have generated a standard slide table of contents. Focus heavily on 'Team Defensibility' as slide 4.",
    "For this pre-seed round, trying to raise $1.2M at a $8M valuation cap aligns perfectly with peer companies in Q2 2026.",
    "I finished the financial modeling. We possess a clean 18-month cash runway projection with these parameters."
  ],
  otto: [
    " Delaware Corp registrations look clean. I created a checklist representing your state-by-state compliance needs.",
    "I generated a hiring roadmap. First priority is a Lead Backend Engineer followed by 1 Growth specialist.",
    "Ops checklists updated. Focus on the SOC-2 compliance preparation earlier than previous schedules."
  ]
};
