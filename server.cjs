/**
 * Kairo AI Advisory Board Backend Server
 * Express app for startup idea evaluation, multi-agent debate, and scoring.
 */

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory session store backed up by sessions.json
let sessions = {};
const SESSION_FILE = path.join(__dirname, 'sessions.json');

// Load sessions from disk on startup
if (fs.existsSync(SESSION_FILE)) {
  try {
    sessions = JSON.parse(fs.readFileSync(SESSION_FILE, 'utf8'));
    console.log(`Loaded ${Object.keys(sessions).length} sessions from ${SESSION_FILE}`);
  } catch (err) {
    console.error('Error loading sessions file:', err);
    sessions = {};
  }
}

function saveSessions() {
  try {
    fs.writeFileSync(SESSION_FILE, JSON.stringify(sessions, null, 2), 'utf8');
  } catch (err) {
    console.error('Error saving sessions:', err);
  }
}

/**
 * Clean & Normalize Input Idea
 */
async function normalizeIdea(rawIdea, apiKeyConfig) {
  const systemPrompt = `You are an expert startup incubator director. Clean, structure and expand the user's raw startup idea into a comprehensive venture specification. Return a JSON object with:
  {
    "title": "Clean concise company name concept",
    "category": "SaaS / Biotech / Web3 etc.",
    "normalizedDescription": "Detailed structured description of the startup concept",
    "targetAudience": "Description of target customer segment",
    "competitorKeywords": ["competitor 1", "competitor 2"]
  }
  Do not include markdown blocks, just return clean JSON.`;

  const userPrompt = `Raw Idea: "${rawIdea}"`;

  try {
    const responseText = await callLLM(systemPrompt, userPrompt, apiKeyConfig);
    return JSON.parse(cleanJsonResponse(responseText));
  } catch (err) {
    console.warn('Failed to normalize idea with LLM, falling back to heuristics:', err.message);
    
    // Heuristic Fallback
    const ideaClean = rawIdea.trim();
    let title = ideaClean.split(' ').slice(0, 3).join(' ') + ' AI';
    let category = 'AI SaaS';
    let normalizedDescription = `A platform built to solve key frictions around: ${ideaClean}.`;
    let targetAudience = 'Tech-forward professionals and early adopters.';
    let competitorKeywords = ['Legacy incumbents', 'Manual spreadsheets'];

    if (ideaClean.toLowerCase().includes('charge') || ideaClean.toLowerCase().includes('ev') || ideaClean.toLowerCase().includes('car')) {
      title = 'VoltNet';
      category = 'CleanTech / IoT';
      normalizedDescription = 'AI-powered EV charging optimization and scheduling platform that reduces peak grid stress and coordinates charging schedules for logistics fleets.';
      targetAudience = 'Commercial EV fleet managers and smart grid operators.';
      competitorKeywords = ['ChargePoint Enterprise', 'Manual fleet logging'];
    } else if (ideaClean.toLowerCase().includes('fit') || ideaClean.toLowerCase().includes('gym') || ideaClean.toLowerCase().includes('workout')) {
      title = 'AIFit Coach';
      category = 'Health & Fitness SaaS';
      normalizedDescription = 'A personalized motion-tracking fitness coach app that uses AI camera telemetry to analyze workout form, adapt training regimens, and track nutrition.';
      targetAudience = 'Busy urban professionals, physical therapists, and fitness trainers.';
      competitorKeywords = ['MyFitnessPal', 'Fictional gym logging apps'];
    } else if (ideaClean.toLowerCase().includes('crypto') || ideaClean.toLowerCase().includes('blockchain') || ideaClean.toLowerCase().includes('web3')) {
      title = 'Nexus Ledger';
      category = 'Web3 Infrastructure';
      normalizedDescription = 'Decentralized smart contract validation protocol and gas optimization ledger that aggregates logistics transactions.';
      targetAudience = 'Enterprise logistics managers and blockchain engineering teams.';
      competitorKeywords = ['Standard Ethereum L2s', 'Manual customs brokerage'];
    }

    return { title, category, normalizedDescription, targetAudience, competitorKeywords };
  }
}

/**
 * Helper to call Gemini, OpenAI, or fall back to mock AI
 */
async function callLLM(systemPrompt, userPrompt, apiKeyConfig) {
  const { GEMINI_API_KEY, OPENAI_API_KEY } = apiKeyConfig;

  if (GEMINI_API_KEY) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            role: 'user',
            parts: [{ text: `${systemPrompt}\n\nUser Input:\n${userPrompt}` }]
          }],
          generationConfig: {
            responseMimeType: 'application/json'
          }
        })
      });
      if (!response.ok) throw new Error(`Gemini returned status ${response.status}`);
      const data = await response.json();
      return data.candidates[0].content.parts[0].text;
    } catch (err) {
      console.error('Gemini API request failed:', err.message);
    }
  }

  if (OPENAI_API_KEY) {
    try {
      const url = 'https://api.openai.com/v1/chat/completions';
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          response_format: { type: 'json_object' }
        })
      });
      if (!response.ok) throw new Error(`OpenAI returned status ${response.status}`);
      const data = await response.json();
      return data.choices[0].message.content;
    } catch (err) {
      console.error('OpenAI API request failed:', err.message);
    }
  }

  // If we reach here, throw error to trigger local mock system
  throw new Error('No API keys configured or key calls failed.');
}

function cleanJsonResponse(str) {
  let cleaned = str.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.substring(7);
  }
  if (cleaned.endsWith('```')) {
    cleaned = cleaned.substring(0, cleaned.length - 3);
  }
  return cleaned.trim();
}

/**
 * Mock generation logic for local fallback (aligned to the 5 structured agents)
 */
function getMockVentureReport(idea, category, title, targetAudience, competitorKeywords) {
  const isEV = idea.toLowerCase().includes('charge') || idea.toLowerCase().includes('ev') || idea.toLowerCase().includes('car');
  const isFit = idea.toLowerCase().includes('fit') || idea.toLowerCase().includes('gym') || idea.toLowerCase().includes('workout');
  const isWeb3 = idea.toLowerCase().includes('crypto') || idea.toLowerCase().includes('blockchain') || idea.toLowerCase().includes('web3');

  if (isEV) {
    return {
      score: 8.4,
      scoreBreakdown: {
        marketDemand: 85,
        competition: 78,
        feasibility: 82,
        monetization: 90,
        innovation: 88
      },
      summary: "High demand CleanTech idea with heavy infrastructure overhead. Defensibility is high due to hardware integration constraints.",
      decisions: [
        "✅ Build: Focus on B2B logistics fleet operators first to secure high-utilization contracts.",
        "❌ Avoid: Designing your own charging stations; integrate with existing open hardware (OCPP compliance).",
        "🔁 Pivot: Target fleet depot managers instead of selling to individual consumers."
      ],
      market: {
        size: "$14.2B global EV infrastructure TAM",
        growth: "High (24% CAGR projected through 2030)"
      },
      competitors: ["ChargePoint Enterprise", "EVGo Fleets", "Manual depot log books"],
      mvp: {
        features: ["Fleet booking scheduler", "Real-time grid load balancer API", "Stripe payment integration"],
        timeline: "6 weeks to closed beta sandbox"
      },
      agentResponses: {
        marcus: {
          agent: "Marcus (Market)",
          risks: ["Target fleet sales cycle is typically 9-12 months.", "Grid peaks load stresses could bottleneck depot usage rates."],
          questions: ["What is the primary customer acquisition channel for municipal depot operators?", "How do utility grid connection fees scale?"],
          verdict: "Optimistic: TAM verified at $14.2B with CAGR 24%. Commercial logistics operators show extreme peak-cost re-charging friction.",
          challenges: ["I challenge Iris's low CAC estimation; fleet integrations require direct field sales, raising acquisition costs."]
        },
        vera: {
          agent: "Vera (Validation)",
          risks: ["High capital expenditures for local hardware setups.", "Grid compliance liabilities across regional boundaries."],
          questions: ["Is the orchestration software layer defensible enough to lock in customers?", "Can we outsource hardware installation?"],
          verdict: "Skeptical: Hardware-heavy venture models collapsed in 42% of our baseline failures dataset. Software orchestration is key.",
          challenges: ["Cyrus's technical model has high telemetry integration costs; this will stress early unit margins if scale is slow."]
        },
        cyrus: {
          agent: "Cyrus (CTO)",
          risks: ["OCPP network latency and firmware synchronization issues.", "Hardware-to-software secure encryption vulnerabilities."],
          questions: ["Should we support retrofitted chargers or only modern OCPP units?", "How do we cache station status under grid load?"],
          verdict: "Practical: Build a pure software coordination API layer. Node.js/Express with high-frequency Redis cache layers for booking queues.",
          challenges: ["I respond to Vera: Telemetry cost is lowered by caching updates locally on chargers and batching requests hourly."]
        },
        iris: {
          agent: "Iris (Investor)",
          risks: ["Lengthy sales cycles lead to high cash burn.", "Hardware dependencies slow scaling rate."],
          questions: ["What is the projected LTV of a logistics contract?", "How soon can we secure letters of intent (LOI)?"],
          verdict: "Aggressive: Target raising $1.5M Seed round at $11M valuation cap. Allocate 60% strictly to core integration API engineering.",
          challenges: ["Marcus's market expansion sounds too slow. We must leverage municipal channel partnerships to scale sales velocity faster."]
        },
        otto: {
          agent: "Otto (Competitor)",
          risks: ["ChargePoint has capital locks on major hubs.", "Legacy spreadsheet logistics are hard to displace."],
          questions: ["How will we compete with ChargePoint's corporate sales bundle?", "Is our dashboard enough of a moat?"],
          verdict: "Critical: Competitor hubs possess massive distribution locks. A pure scheduling system will fail without regional pricing moats.",
          challenges: ["Cyrus's software stack lacks a key billing API. Legacy operators will reject software that doesn't simplify automated invoices."]
        }
      },
      logs: [
        "[SYS_INFO] Initializing KAIRO multi-agent compile thread...",
        "[ACTIVE_ROUTINE] Fetching primary context: \"" + title + "\" // Category: " + category,
        "[ACTIVATE (Marcus)] Scraped market vectors for EV Fleet charging. High demand verified.",
        "[Marcus] Scanning competitive landscape. Incumbents show high hardware lock-in, poor software scheduling.",
        "[ACTIVATE (Vera)] Risk validation score: 82/100. Capital requirements are high. Recommending software-only pivot.",
        "[ACTIVATE (Cyrus)] Architecture compiled: Node.js, Redis, PostgreSQL. High-throughput OCPP integration required.",
        "[ACTIVATE (Iris)] Investment plan: Pre-seed round of $1.5M targeting CleanTech funds.",
        "[ACTIVATE (Otto)] Compliance checklists created: SOC-2 preparation and OSHA compliance structures.",
        "[SYS_SUCCESS] Blueprint report generated successfully."
      ]
    };
  } else if (isFit) {
    return {
      score: 7.9,
      scoreBreakdown: {
        marketDemand: 82,
        competition: 65,
        feasibility: 88,
        monetization: 75,
        innovation: 85
      },
      summary: "Fast feasibility consumer health product in a crowded market. Relies heavily on high retention design elements.",
      decisions: [
        "✅ Build: Camera-based real-time posture analysis web app.",
        "❌ Avoid: Building native iOS/Android apps in Phase 1; launch as an optimized web app to bypass App Store rules.",
        "🔁 Pivot: License code to corporate wellness programs rather than doing consumer B2C marketing."
      ],
      market: {
        size: "$5.8B consumer fitness apps TAM",
        growth: "Moderate (12.5% CAGR)"
      },
      competitors: ["MyFitnessPal", "Freeletics AI Coach", "Traditional YouTube personal trainers"],
      mvp: {
        features: ["WebRTC video form-tracker", "Dynamic workout routine planner", "Social shareable streaks dashboard"],
        timeline: "4 weeks to MVP launch"
      },
      agentResponses: {
        marcus: {
          agent: "Marcus (Market)",
          risks: ["High consumer churn within the health-app vertical.", "Low monetization potential in non-English speaking corridors."],
          questions: ["What is the average retention of similar gamified apps?", "Which age cohort shows the highest CAC-to-LTV ratio?"],
          verdict: "Optimistic: $5.8B consumer fitness TAM. Gamification and real-time posture feedback creates a high-retention opportunity.",
          challenges: ["I challenge Otto: The B2C market is saturated but corporate wellness programs represent an open, high-contract segment."]
        },
        vera: {
          agent: "Vera (Validation)",
          risks: ["Users abandon app once workout novelty fades.", "Accuracy of camera tracking under poor household lighting."],
          questions: ["Is fitness tracking actually worth solving or is it a passing trend?", "How do we prove physical therapy outcomes?"],
          verdict: "Skeptical: Pure consumer fitness models have the highest failure index due to rapid retention dropoffs. Must secure social hooks.",
          challenges: ["Cyrus's WebRTC model assumes users will grant camera access easily. Onboarding friction will skyrocket without anonymous options."]
        },
        cyrus: {
          agent: "Cyrus (CTO)",
          risks: ["WebGL processing overhead on low-end smartphones.", "Camera stream latency in live analysis."],
          questions: ["Should we run models serverless or browser-side?", "What size model can we cache on client devices?", "How do we manage WebRTC sessions?"],
          verdict: "Practical: Run posture analysis client-side using lightweight MediaPipe models compiled to WebAssembly. Node.js backend.",
          challenges: ["I respond to Vera: We bypass onboarding hurdles by letting users try form analysis on web sandbox without log-ins."]
        },
        iris: {
          agent: "Iris (Investor)",
          risks: ["High marketing costs to break through App Store noise.", "Difficult to build defensibility around standard wrappers."],
          questions: ["What is the target customer payback period (CAC recovery)?", "Are there patentable elements?"],
          verdict: "Aggressive: Target $750k Pre-Seed round at $6M cap. Focus marketing on corporate wellness channels to lock in recurring MRR.",
          challenges: ["Marcus's general market numbers are healthy, but we need to prove enterprise contract pilots to secure institutional seed funds."]
        },
        otto: {
          agent: "Otto (Competitor)",
          risks: ["Freeletics already dominates AI personal training.", "Apple and Google Fitness suites are bundled for free."],
          questions: ["Why will a user download Kairo instead of opening Apple Health?", "How do we bypass incumbent App Store distribution locks?"],
          verdict: "Critical: App Store density is dangerously crowded. B2C user acquisition will fail unless built directly inside existing wellness networks.",
          challenges: ["Cyrus's architecture should support Google Fit/Apple Health sync from Day 1. Without synchronization, users will delete the app in 7 days."]
        }
      },
      logs: [
        "[SYS_INFO] Initializing KAIRO multi-agent compile thread...",
        "[ACTIVE_ROUTINE] Fetching primary context: \"" + title + "\" // Category: " + category,
        "[ACTIVATE (Marcus)] Scanning consumer wellness cohorts. Crowded consumer market detected.",
        "[Marcus] Discovered high B2B corporate wellness interest.",
        "[ACTIVATE (Vera)] Churn stress-test failed for B2C model. Injected peer-referral loops.",
        "[ACTIVATE (Cyrus)] Core stack: React 19, MediaPipe, Node.js. Low database overhead.",
        "[ACTIVATE (Iris)] Target raise: $750k Pre-Seed at $6M cap.",
        "[ACTIVATE (Otto)] GDPR bio-data compliance protocols verified.",
        "[SYS_SUCCESS] Blueprint report generated successfully."
      ]
    };
  } else if (isWeb3) {
    return {
      score: 7.5,
      scoreBreakdown: {
        marketDemand: 70,
        competition: 80,
        feasibility: 68,
        monetization: 82,
        innovation: 85
      },
      summary: "High innovation decentralization system with significant compliance and technical complexity.",
      decisions: [
        "✅ Build: Gas-optimization SDK for logistics companies.",
        "❌ Avoid: Issuing a public native utility token early; use stablecoin gas contracts to bypass SEC classifications.",
        "🔁 Pivot: Target high-volume freight shipping companies instead of retail crypto developers."
      ],
      market: {
        size: "$8.4B blockchain logistics TAM",
        growth: "High (18% CAGR)"
      },
      competitors: ["VeChain Enterprise", "IBM Food Trust", "Custom internal databases"],
      mvp: {
        features: ["Smart contract geo-fence triggers", "Gas optimization middleware", "Logistics dashboard interface"],
        timeline: "8 weeks to testnet audit"
      },
      agentResponses: {
        marcus: {
          agent: "Marcus (Market)",
          risks: ["Corporate logistics systems reject public chain ledger models.", "Low developer activation inside classical shipping hubs."],
          questions: ["What blockchain protocol is preferred by maritime operators?", "How do we scale contract settlement velocity?"],
          verdict: "Optimistic: TAM is $8.4B. High efficiency demand in regional cargo tracking. Tokenless stablecoin integration is viable.",
          challenges: ["I challenge Iris: Enterprise clients will not sign SAFT agreements. We must structure standard software subscriptions."]
        },
        vera: {
          agent: "Vera (Validation)",
          risks: ["SEC regulatory classifications on utility tokens.", "Severe smart contract exploit vectors leading to liability."],
          questions: ["Why do we need a blockchain for this instead of a secure PostgreSQL database?", "What happens if a contract malfunctions?"],
          verdict: "Skeptical: Regulatory and contract vulnerabilities are severe. 72% of web3 logistics plays collapsed due to asset complexity.",
          challenges: ["Cyrus's smart contract deployment assumes low gas costs. Peak Ethereum spikes will block shipping execution paths."]
        },
        cyrus: {
          agent: "Cyrus (CTO)",
          risks: ["Consensus transaction settlement lag.", "High gas costs during peak logistics hours."],
          questions: ["Which layer 2 has the best uptime and compliance hooks?", "How do we bridge offline data securely onto the chain?"],
          verdict: "Practical: Deploy on a gas-optimized optimistic rollup (Base/Arbitrum) using Solidity. Use Rust backends to index states.",
          challenges: ["I respond to Vera: Gas volatility is mitigated by using gas pre-funding pools and off-chain state signatures."]
        },
        iris: {
          agent: "Iris (Investor)",
          risks: ["SAFT frameworks have low liquidity windows.", "Enterprise buyers block public blockchain integrations."],
          questions: ["How do we extract value if there is no token model?", "What is the token emission schedule?"],
          verdict: "Aggressive: Target $2.0M Seed round. Allocate 40% to contract security audits and 20% to regulatory legal compliance councils.",
          challenges: ["Vera's risk constraints are tight. We bypass SAFT issues by focusing on equity structures with utility options."]
        },
        otto: {
          agent: "Otto (Competitor)",
          risks: ["VeChain has locked in key APAC transport hubs.", "IBM Food Trust dominates cargo registry lanes."],
          questions: ["How do we match VeChain's physical RFID hardware packages?", "Is our gas-savings dashboard enough to compete?"],
          verdict: "Critical: Competitors have locked in the hardware layer. Logistics operators will not swap protocols for minor gas savings.",
          challenges: ["Cyrus's architecture lacks ERP API integrations (SAP/Oracle). Enterprises will not use a dashboard separate from their ERPs."]
        }
      },
      logs: [
        "[SYS_INFO] Initializing KAIRO multi-agent compile thread...",
        "[ACTIVE_ROUTINE] Fetching primary context: \"" + title + "\" // Category: " + category,
        "[ACTIVATE (Marcus)] Scraped supply-chain ledger sectors. Long sales cycles warning.",
        "[ACTIVATE (Vera)] Flagged regulatory token liabilities. Recommended tokenless rollups.",
        "[ACTIVATE (Cyrus)] Core infrastructure: Rust + Solidity smart contracts.",
        "[ACTIVATE (Iris)] Seed raise target $2M. Security audits budgeted at 40%.",
        "[ACTIVATE (Otto)] SAFT templates structured.",
        "[SYS_SUCCESS] Blueprint report generated successfully."
      ]
    };
  } else {
    // General SaaS
    return {
      score: 8.1,
      scoreBreakdown: {
        marketDemand: 80,
        competition: 85,
        feasibility: 90,
        monetization: 75,
        innovation: 75
      },
      summary: `A strong AI-powered SaaS concept targeting ${targetAudience}. Low feasibility risk but requires a clear wedge to outpace traditional incumbents.`,
      decisions: [
        `✅ Build: A dedicated browser extension or API-driven core engine for ${title}.`,
        "❌ Avoid: Attempting to build an all-in-one suite; start with single key feature integration.",
        "🔁 Pivot: Target small agencies/freelancers before selling to enterprise accounts."
      ],
      market: {
        size: "$4.8B addressed SaaS sector TAM",
        growth: "Healthy (15.2% CAGR)"
      },
      competitors: competitorKeywords.length ? competitorKeywords : ["Legacy Incumbents", "Manual Spreadsheet workbooks"],
      mvp: {
        features: ["Core AI prompt parsing engine", "Project Dashboard dashboard", "B2B client share links"],
        timeline: "4 weeks to public beta"
      },
      agentResponses: {
        marcus: {
          agent: "Marcus (Market)",
          risks: ["Sales friction inside mid-market segments.", "Incumbents copying features within 3 months."],
          questions: ["What is the primary organic CAC channel?", "How do we define the niche customer group?"],
          verdict: `Strong Market Outlook: TAM is $4.8B. Target cohort shows high interest in resolving manual workflow friction.`,
          challenges: ["I challenge Iris: Raising too much capital early will dilute founder control before product-market fit is proven."]
        },
        vera: {
          agent: "Vera (Validation)",
          risks: ["Low product stickiness leading to high early churn.", "Manual workarounds reducing software value."],
          questions: ["Is this a vitamin or a painkiller product?", "How do we prove daily active utility?"],
          verdict: "Skeptical: CAC will exceed LTV if targeting general consumer accounts. We must enforce team-license monetization models.",
          challenges: ["Cyrus's tech proposal has low complexity, which means competitors can clone the entire product in 30 days."]
        },
        cyrus: {
          agent: "Cyrus (CTO)",
          risks: ["Third-party API rate limits and integration locks.", "Database scaling issues during batch processing."],
          questions: ["Should we self-host open models or use commercial API endpoints?", "How do we cache API responses?"],
          verdict: "Practical: Build an API-driven core using Next.js, Node.js, and PostgreSQL. Use Drizzle ORM for fast deployment.",
          challenges: ["I respond to Vera: Defensibility is built into the workflow synchronization, not just the raw AI prompt execution."]
        },
        iris: {
          agent: "Iris (Investor)",
          risks: ["Small initial contracts slow venture trajectory.", "Crowded funding scene for general SaaS."],
          questions: ["What is the projected CAC payback timeline?", "How does this scale into an enterprise suite?"],
          verdict: "Aggressive: Plan to raise $1.2M Pre-Seed round. Target 65% of funding strictly to engineering and product development.",
          challenges: ["Marcus's market expansion model lacks pricing elasticity. We must test higher price tiers early to prove revenue viability."]
        },
        otto: {
          agent: "Otto (Competitor)",
          risks: ["Incumbents are bundling similar features for free.", "Low switching costs for early customers."],
          questions: ["Why will a user switch from Microsoft Office or Excel?", "How do we protect our early sales channel?"],
          verdict: "Critical: Competitor bundling is a major threat. A standalone app will struggle unless integrated directly with browser tools.",
          challenges: ["Cyrus's Next.js model requires manual data entry. We must build a browser extension to scrape and automate input fields."]
        }
      },
      logs: [
        "[SYS_INFO] Initializing KAIRO multi-agent compile thread...",
        "[ACTIVE_ROUTINE] Fetching primary context: \"" + title + "\" // Category: " + category,
        "[ACTIVATE (Marcus)] Scraping market indicators for B2B SaaS. Steady 15.2% CAGR found.",
        "[ACTIVATE (Vera)] Risk analysis score: 85/100. Core threat is high churn in early tiers.",
        "[ACTIVATE (Cyrus)] Architecture: NextJS, Tailwind v4, PostgreSQL.",
        "[ACTIVATE (Iris)] Financing target: $1.2M Pre-seed at $9M cap.",
        "[ACTIVATE (Otto)] Compliance checklists created: Standard vesting structures.",
        "[SYS_SUCCESS] Blueprint report generated successfully."
      ]
    };
  }
}

/**
 * Endpoint 1: Analyze Idea (POST /analyze-idea)
 * Normalizes user idea and returns session metadata
 */
app.post('/analyze-idea', async (req, res) => {
  const { idea } = req.body;
  if (!idea || typeof idea !== 'string') {
    return res.status(400).json({ error: 'Please provide a valid idea string.' });
  }

  const session_id = crypto.randomUUID();
  sessions[session_id] = {
    session_id,
    raw_idea: idea,
    status: 'processing',
    normalized: null,
    report: null,
    logs: [`[SYS_INFO] Initiated session ${session_id}`, `[SYS_INFO] Cleaning and normalizing idea input...`],
    created_at: new Date().toISOString()
  };

  saveSessions();

  // Run normalization asynchronously
  const apiKeys = {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY
  };

  normalizeIdea(idea, apiKeys)
    .then(normalized => {
      sessions[session_id].normalized = normalized;
      sessions[session_id].status = 'normalized';
      sessions[session_id].logs.push(`[SYS_INFO] Normalized: "${normalized.title}" (${normalized.category})`);
      saveSessions();
    })
    .catch(err => {
      console.error('Failed to normalize idea:', err);
      sessions[session_id].status = 'failed';
      sessions[session_id].logs.push(`[SYS_ERROR] Normalization failed: ${err.message}`);
      saveSessions();
    });

  return res.status(202).json({
    session_id,
    status: 'processing'
  });
});

/**
 * Endpoint 2: Run War Room (POST /run-war-room)
 * Triggers multi-agent debate and stores response
 */
app.post('/run-war-room', async (req, res) => {
  const { session_id } = req.body;
  if (!session_id || !sessions[session_id]) {
    return res.status(404).json({ error: 'Session not found.' });
  }

  const session = sessions[session_id];
  if (session.status !== 'normalized' && session.status !== 'processing' && session.status !== 'completed') {
    // If it's still normalizing, wait or return error
    if (session.status === 'processing') {
      return res.status(400).json({ error: 'Idea normalization is still in progress. Please retry in a few seconds.' });
    }
  }

  session.status = 'running_debate';
  session.logs.push(`[SYS_INFO] Activating Founding Advisory Council boardroom...`);
  saveSessions();

  const apiKeys = {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY
  };

  // Perform debate asynchronously
  runAdvisoryDebate(session.normalized, apiKeys)
    .then(report => {
      session.report = report;
      session.status = 'completed';
      session.logs.push(...report.logs);
      saveSessions();
    })
    .catch(err => {
      console.error('Debate failed:', err);
      session.status = 'failed';
      session.logs.push(`[SYS_ERROR] Advisory board debate failed: ${err.message}`);
      saveSessions();
    });

  return res.status(202).json({
    session_id,
    status: 'running_debate'
  });
});

/**
 * Endpoint 3: Generate Final Report (GET /report/:session_id)
 * Returns structured final scorecard
 */
app.get('/report/:session_id', (req, res) => {
  const { session_id } = req.params;
  if (!session_id || !sessions[session_id]) {
    return res.status(404).json({ error: 'Session not found.' });
  }

  const session = sessions[session_id];
  if (session.status !== 'completed') {
    return res.json({
      status: session.status,
      logs: session.logs
    });
  }

  // Calculate scores and decisions dynamically
  const r = session.report;
  
  // Return clean structured JSON
  return res.json({
    status: 'completed',
    score: r.score,
    summary: r.summary,
    decisions: r.decisions,
    market: r.market,
    competitors: r.competitors,
    mvp: r.mvp,
    agent_responses: r.agentResponses,
    logs: session.logs
  });
});

/**
 * Orchestrate structured multi-agent debate (2 Rounds, parallel)
 */
async function runAdvisoryDebate(normalized, apiKeys) {
  const { title, category, normalizedDescription, targetAudience, competitorKeywords } = normalized;
  
  if (!apiKeys.GEMINI_API_KEY && !apiKeys.OPENAI_API_KEY) {
    // Return high quality heuristic report immediately (demoware)
    return getMockVentureReport(normalizedDescription, category, title, targetAudience, competitorKeywords);
  }

  const logs = [];
  logs.push(`[SYS_INFO] Running structured multi-agent parallel simulation loops...`);

  // --- ROUND 1: INDEPENDENT PERSPECTIVE GENERATION (Parallel) ---
  logs.push(`[Round 1] Dispatched structured queries in parallel (Marcus, Vera, Cyrus, Iris, Otto).`);

  const agentR1Prompts = {
    marcus: {
      name: "Marcus",
      role: "Market Analyst",
      system: "You are Marcus, the optimistic, data-driven Market Analyst agent. Focus on identifying large market pools (TAM, SAM, SOM), target demographics, and growth indicators. You must return parseable JSON.",
      user: `Analyze market potential for: "${title}". Description: "${normalizedDescription}". Core category: "${category}". Target: "${targetAudience}". Competitors: ${competitorKeywords.join(', ')}.
      Return JSON format:
      {
        "agent": "Market",
        "risks": ["1-2 key market risks"],
        "questions": ["1-2 key market sizing questions"],
        "verdict": "Optimistic summary of market size, TAM, and growth metrics"
      }`
    },
    vera: {
      name: "Vera",
      role: "Idea Validator",
      system: "You are Vera, the highly skeptical, logical, and risk-aware validation agent. Focus on stress-testing the business model, questioning if the problem is worth solving, and identifying main failure modes. Return parseable JSON.",
      user: `Stress-test the idea: "${title}". Description: "${normalizedDescription}". Core category: "${category}". Target: "${targetAudience}".
      Return JSON format:
      {
        "agent": "Validation",
        "risks": ["1-2 critical business model risks"],
        "questions": ["1-2 hard questions about problem reality"],
        "verdict": "Skeptical/logical verdict on whether this problem is real and worth solving"
      }`
    },
    cyrus: {
      name: "Cyrus",
      role: "Technical Architect",
      system: "You are Cyrus, the practical, cost-aware CTO agent. Focus on tech stack feasibility, development complexity, and MVP scoping. Return parseable JSON.",
      user: `Analyze feasibility and recommend an MVP architecture for: "${title}". Description: "${normalizedDescription}". Category: "${category}".
      Return JSON format:
      {
        "agent": "CTO",
        "risks": ["1-2 technical risks or integration bottlenecks"],
        "questions": ["1-2 architecture questions"],
        "verdict": "Feasibility summary, recommended stacks, and MVP milestone definitions"
      }`
    },
    iris: {
      name: "Iris",
      role: "Investor Liaison",
      system: "You are Iris, the aggressive, ROI-focused Investor agent. Focus on funding targets, pre-money valuation parameters, capital allocation, and identifying weak points. Return parseable JSON.",
      user: `Evaluate investment potential for: "${title}". Description: "${normalizedDescription}". Category: "${category}".
      Return JSON format:
      {
        "agent": "Investor",
        "risks": ["1-2 ROI risks or capital overhead vectors"],
        "questions": ["1-2 tough funding/revenue questions"],
        "verdict": "Aggressive assessment of fundraising targets, valuations, and allocation priorities"
      }`
    },
    otto: {
      name: "Otto",
      role: "Competitor Analyst",
      system: "You are Otto, the critical and highly defensive Competitor agent. Focus on finding existing players, attacking product uniqueness, and analyzing why this venture might collapse due to competition. Return parseable JSON.",
      user: `Analyze competition for: "${title}". Description: "${normalizedDescription}". Category: "${category}". Competitor hints: ${competitorKeywords.join(', ')}.
      Return JSON format:
      {
        "agent": "Competitor",
        "risks": ["1-2 competitive risks or entry barriers"],
        "questions": ["1-2 defensive barrier questions"],
        "verdict": "Critical analysis of competitor locks, bundling threats, and switching cost frictions"
      }`
    }
  };

  const r1Promises = {};
  const agents = Object.keys(agentR1Prompts);
  
  agents.forEach(a => {
    const config = agentR1Prompts[a];
    r1Promises[a] = callAgentLLM(config.system, config.user, apiKeys);
  });

  const r1Results = await Promise.all(agents.map(a => r1Promises[a]));
  const r1Responses = {};
  
  agents.forEach((a, i) => {
    try {
      r1Responses[a] = JSON.parse(cleanJsonResponse(r1Results[i]));
      logs.push(`[${a.toUpperCase()}] Round 1 analysis complete.`);
    } catch (err) {
      console.warn(`Failed parsing R1 JSON for ${a}:`, err.message);
      // Fallback structured data
      r1Responses[a] = {
        agent: a,
        risks: ["Assessment failed or timed out"],
        questions: ["What constraints were exceeded?"],
        verdict: "Failed executing structured R1 parse. Falling back to default milestones."
      };
    }
  });

  // --- ROUND 2: CONFLICT & DEBATE PHASE (Interactive Context) ---
  logs.push(`[Round 2] Feeding Round 1 outputs back into agents to trigger conflict and refinement.`);

  const agentR2Prompts = {
    marcus: `You are Marcus (Market Agent). Review Otto's (Competitor) pessimistic assessment: "${JSON.stringify(r1Responses.otto)}". Refine your market verdict, addressing his concerns. Highlight why competitor locks can be cracked by target customer cohorts.
    Return JSON format:
    {
      "agent": "Market",
      "risks": ["updated market risks"],
      "questions": ["updated questions"],
      "verdict": "Refined optimistic outlook reflecting competitor critique",
      "challenges": ["Challenge to Otto's claim that competitor locks are unbreakable because of niche segments."]
    }`,
    vera: `You are Vera (Validation Agent). Review Cyrus's (CTO) MVP suggestions: "${JSON.stringify(r1Responses.cyrus)}". Critique his feasibility claims. Will his tech proposal introduce too much security/onboarding friction, or is it too complex for a Phase 1 MVP?
    Return JSON format:
    {
      "agent": "Validation",
      "risks": ["updated validator risks"],
      "questions": ["updated questions"],
      "verdict": "Logical stress-test critique of the CTO's stack complexity",
      "challenges": ["Skeptical challenge pointing out that Cyrus's chosen stack has high data privacy risks."]
    }`,
    cyrus: `You are Cyrus (CTO Agent). Review Vera's (Validation) risks: "${JSON.stringify(r1Responses.vera)}". How will you simplify the database or system architecture to mitigate her risk flags? Address her concerns directly.
    Return JSON format:
    {
      "agent": "CTO",
      "risks": ["updated technical risks"],
      "questions": ["updated questions"],
      "verdict": "Practical stack adjustment and simplification to resolve validator concerns",
      "challenges": ["Response explaining that we simplify database locks by offloading logs to microservices."]
    }`,
    iris: `You are Iris (Investor Agent). Review Marcus's (Market) optimism: "${JSON.stringify(r1Responses.marcus)}". Challenge his TAM projections and timeline assumptions. Is he being too optimistic?
    Return JSON format:
    {
      "agent": "Investor",
      "risks": ["updated investor risks"],
      "questions": ["updated questions"],
      "verdict": "Refined investment thesis challenging the market sizing and growth velocity",
      "challenges": ["Aggressive challenge to Marcus's TAM claims, warning that early conversion rates will lag projections."]
    }`,
    otto: `You are Otto (Competitor Agent). Review Cyrus's (CTO) proposed stack: "${JSON.stringify(r1Responses.cyrus)}". Challenge his technology choices. Are there dominant competitors that already bundle this stack or run it cheaper?
    Return JSON format:
    {
      "agent": "Competitor",
      "risks": ["updated competitor risks"],
      "questions": ["updated questions"],
      "verdict": "Critique of stack uniqueness and how incumbents run this cheaper",
      "challenges": ["Challenge pointing out that competitors run on serverless frameworks that reduce operations cost to zero."]
    }`
  };

  const r2Promises = {};
  agents.forEach(a => {
    const config = agentR1Prompts[a];
    const r2UserPrompt = `${agentR2Prompts[a]}\n\nOriginal Idea: "${normalizedDescription}".\n\nOther Agent R1 Outputs: ${JSON.stringify(r1Responses)}`;
    r2Promises[a] = callAgentLLM(config.system, r2UserPrompt, apiKeys);
  });

  const r2Results = await Promise.all(agents.map(a => r2Promises[a]));
  const r2Responses = {};

  agents.forEach((a, i) => {
    try {
      r2Responses[a] = JSON.parse(cleanJsonResponse(r2Results[i]));
      logs.push(`[${a.toUpperCase()}] Refinement & debate critique complete.`);
    } catch (err) {
      console.warn(`Failed parsing R2 JSON for ${a}:`, err.message);
      r2Responses[a] = {
        ...r1Responses[a],
        challenges: [`Failed R2 challenge parse: ${err.message}`]
      };
    }
  });

  // --- DECISION ENGINE & WEIGHTED SCORING ---
  logs.push(`[SYS_INFO] Invoking Kairo Core Decision Engine to synthesize scores and actions...`);

  const decisionEnginePrompt = `You are the Kairo Core AI Decision Engine. Analyze the finalized advisory responses from the War Room debate:
  ---
  Marcus (Market): ${JSON.stringify(r2Responses.marcus)}
  Vera (Validation): ${JSON.stringify(r2Responses.vera)}
  Cyrus (CTO): ${JSON.stringify(r2Responses.cyrus)}
  Iris (Investor): ${JSON.stringify(r2Responses.iris)}
  Otto (Competitor): ${JSON.stringify(r2Responses.otto)}
  ---
  
  Calculate a final validation score on a 1-100 scale using this exact formula:
  Final Score = (Market Demand * 0.3) + (Competition * 0.2) + (Feasibility * 0.2) + (Monetization * 0.15) + (Innovation * 0.15)
  All ratings should be out of 100.
  
  Return a JSON object containing:
  {
    "score": 8.2, // Final Score divided by 10 (scale of 1-10)
    "scoreBreakdown": {
      "marketDemand": 85,
      "competition": 75,
      "feasibility": 80,
      "monetization": 70,
      "innovation": 90
    },
    "summary": "1-2 sentence overall advisory board summary",
    "decisions": [
      "✅ Build: [Actionable technical element to build]",
      "❌ Avoid: [Vector to bypass/avoid]",
      "🔁 Pivot: [Strategic opportunity or market shift]"
    ],
    "market": {
      "size": "Market size estimate",
      "growth": "Growth or CAGR statistics"
    },
    "competitors": ["competitor 1", "competitor 2"],
    "mvp": {
      "features": ["feat 1", "feat 2"],
      "timeline": "Timeline estimate (e.g. 4 weeks)"
    }
  }
  Do not return markdown or wrapper, only clean JSON.`;

  try {
    const rawDecisionJson = await callLLM("You are a clean JSON synthesizer. Never return normal text or markdown, only output parseable JSON.", decisionEnginePrompt, apiKeys);
    const parsedReport = JSON.parse(cleanJsonResponse(rawDecisionJson));

    // Return compiled results containing the structured agent data
    return {
      score: parsedReport.score || 8.0,
      scoreBreakdown: parsedReport.scoreBreakdown || {
        marketDemand: 80,
        competition: 80,
        feasibility: 80,
        monetization: 80,
        innovation: 80
      },
      summary: parsedReport.summary || "Strong startup idea with healthy potential.",
      decisions: parsedReport.decisions || [
        "✅ Build: Modular API software engine",
        "❌ Avoid: Building native mobile client early",
        "🔁 Pivot: Target B2B customers first"
      ],
      market: parsedReport.market || { size: "Large", growth: "High" },
      competitors: parsedReport.competitors || competitorKeywords,
      mvp: parsedReport.mvp || { features: ["Core system MVP"], timeline: "4 weeks" },
      agentResponses: {
        marcus: {
          agent: "Marcus (Market)",
          risks: r2Responses.marcus.risks || [],
          questions: r2Responses.marcus.questions || [],
          verdict: r2Responses.marcus.verdict || "",
          challenges: r2Responses.marcus.challenges || []
        },
        vera: {
          agent: "Vera (Validation)",
          risks: r2Responses.vera.risks || [],
          questions: r2Responses.vera.questions || [],
          verdict: r2Responses.vera.verdict || "",
          challenges: r2Responses.vera.challenges || []
        },
        cyrus: {
          agent: "Cyrus (CTO)",
          risks: r2Responses.cyrus.risks || [],
          questions: r2Responses.cyrus.questions || [],
          verdict: r2Responses.cyrus.verdict || "",
          challenges: r2Responses.cyrus.challenges || []
        },
        iris: {
          agent: "Iris (Investor)",
          risks: r2Responses.iris.risks || [],
          questions: r2Responses.iris.questions || [],
          verdict: r2Responses.iris.verdict || "",
          challenges: r2Responses.iris.challenges || []
        },
        otto: {
          agent: "Otto (Competitor)",
          risks: r2Responses.otto.risks || [],
          questions: r2Responses.otto.questions || [],
          verdict: r2Responses.otto.verdict || "",
          challenges: r2Responses.otto.challenges || []
        }
      },
      logs
    };
  } catch (err) {
    console.error('Decision synthesis failed, falling back to mock compiler output:', err);
    const fallback = getMockVentureReport(normalizedDescription, category, title, targetAudience, competitorKeywords);
    fallback.logs = logs;
    return fallback;
  }
}

async function callAgentLLM(systemPrompt, userPrompt, apiKeys) {
  try {
    return await callLLM(systemPrompt, userPrompt, apiKeys);
  } catch (err) {
    return JSON.stringify({
      agent: "Advisory Node",
      risks: ["Assessment timeout"],
      questions: ["Verify API token state?"],
      verdict: "Standard offline evaluation compiled."
    });
  }
}

// Start server
app.listen(PORT, () => {
  console.log(`\n========================================`);
  console.log(`  KAIRO ADVISORY BACKEND RUNNING        `);
  console.log(`  URL: http://localhost:${PORT}          `);
  console.log(`========================================\n`);
});
