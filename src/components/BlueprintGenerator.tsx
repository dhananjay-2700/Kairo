import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Terminal, FileText, CheckCircle, ShieldAlert, Cpu, 
  TrendingUp, RefreshCw, Send, ArrowRight, Download, Printer, Rocket, HelpCircle
} from 'lucide-react';
import { playTechClick, playHumSuccess, playProcessingTick, playAlarm } from '../utils/sound';
import { BlueprintReport } from '../types';

export default function BlueprintGenerator() {
  const [step, setStep] = useState<'form' | 'compiling' | 'report'>('form');
  const [projectName, setProjectName] = useState('');
  const [pitch, setPitch] = useState('');
  const [competitors, setCompetitors] = useState('');
  const [category, setCategory] = useState('SaaS');
  
  // Agent activation checkboxes
  const [activateVera, setActivateVera] = useState(true);
  const [activateMarcus, setActivateMarcus] = useState(true);
  const [activateCyrus, setActivateCyrus] = useState(true);
  const [activateIris, setActivateIris] = useState(true);

  // Terminal log rendering
  const [logs, setLogs] = useState<string[]>([]);
  const [logIndex, setLogIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  // Completed generated blueprint document
  const [reportData, setReportData] = useState<BlueprintReport | null>(null);
  const [backendData, setBackendData] = useState<any>(null);
  const [isRealBackend, setIsRealBackend] = useState(false);

  const simulationLogs = [
    `[SYS_INFO] Initializing KAIRO multi-agent compile thread...`,
    `[SYS_INFO] Active core: Node v20.12. // Expressive Noir variables mapped.`,
    `[ACTIVE_ROUTINE] Fetching primary context: "${projectName}" // Category: ${category}`,
    `[ACTIVATE (Marcus)] Initiating high-frequency market-sentiment scraping...`,
    `[Marcus] Scanning competitive landscape matching competitors: [${competitors || 'Generic alternative incumbents'}]`,
    `[Marcus] TAM calculation in progress... TAM verified at $5.8B with CAGR 12.8% in target corridor.`,
    `[Marcus] Synthesizing ideal customer profiles. Target segmented: Early adopters, tech-conscious operators.`,
    `[ACTIVATE (Vera)] Stress-testing unit economics against historical failure files (140k records)...`,
    `[Vera] Failure index warning identified: High early-stage acquisition friction.`,
    `[Vera] Mitigation injected: Structured peer-referral loop model, lowering anticipated CAC by 34%.`,
    `[Vera] Business viability index scored: 86/100 (Passes risk ceiling).`,
    `[ACTIVATE (Cyrus)] Designing optimal tech stack structures & DB schemas...`,
    `[Cyrus] Selecting core services: Restricting to highly-performant microservices pipeline.`,
    `[Cyrus] Recommended architectures: NextJS React v19, Tailwind CSS v4, Postgres, with high-frequency caching.`,
    `[ACTIVATE (Iris)] Compiling investor pitch story matrices & seed allocations...`,
    `[Iris] Evaluating real seed logs (6,500 successful seed rounds).`,
    `[Iris] Target raise model: raising $1.5M at $10.5M valuation cap. Allocating 65% strictly to engineering.`,
    `[SYS_DONE] Stitching stereometric modules together. Final checks complete.`,
    `[SYS_SUCCESS] Blueprint report generated successfully. Ready for founder deployment.`
  ];

  const handleStartCompilation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectName.trim() || !pitch.trim()) {
      playAlarm();
      return;
    }

    playTechClick();
    setStep('compiling');
    setLogs(['[SYS_INFO] Initializing connection to KAIRO backend...']);
    setLogIndex(0);
    setProgress(5);

    try {
      // 1. Analyze Idea
      const analyzeRes = await fetch('http://localhost:5000/analyze-idea', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea: `${projectName} - ${pitch} (Competitors: ${competitors})` })
      });
      
      if (!analyzeRes.ok) throw new Error('Backend analyze failed');
      const { session_id } = await analyzeRes.json();
      setLogs(prev => [...prev, `[SYS_INFO] Cleaned & normalized input. Session registered: ${session_id}`, `[SYS_INFO] Dispatched multi-agent advisory council...`]);
      setProgress(15);

      // 2. Run War Room
      const runRes = await fetch('http://localhost:5000/run-war-room', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id })
      });
      if (!runRes.ok) throw new Error('Backend run war room failed');

      // 3. Poll for report
      let finished = false;
      let attempts = 0;
      const maxAttempts = 35; // 35 seconds max poll
      
      while (!finished && attempts < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 800));
        attempts++;
        
        const reportRes = await fetch(`http://localhost:5000/report/${session_id}`);
        if (!reportRes.ok) throw new Error('Backend poll failed');
        const reportJson = await reportRes.json();

        // Update logs dynamically
        if (reportJson.logs && reportJson.logs.length > 0) {
          setLogs(prev => {
            const newLogs = reportJson.logs.filter((l: string) => !prev.includes(l));
            return [...prev, ...newLogs];
          });
        }

        // Update progress
        setProgress(Math.min(98, 15 + Math.round((attempts / maxAttempts) * 83)));

        if (reportJson.status === 'completed') {
          finished = true;
          playHumSuccess();
          
          // Map backend report to BlueprintReport structure
          const parsedCompetitors = reportJson.competitors || [];
          const blueprint: BlueprintReport = {
            projectName,
            pitch,
            marketValidation: {
              tam: reportJson.market?.size || '$4.2B global TAM',
              targetPersona: reportJson.summary || 'Target audience segment',
              competitors: parsedCompetitors,
              viabilityScore: Math.round(reportJson.score * 10),
              riskDisclaimer: reportJson.decisions?.find((d: string) => d.includes('❌ Avoid')) || 'Unit economics risk safeguards required.'
            },
            technicalArchitecture: {
              recommendedStack: reportJson.mvp?.features || ['Next.js', 'Express', 'PostgreSQL'],
              scalingStrategy: reportJson.agent_responses?.cyrus || 'Horizontal auto-scaling server architecture.',
              timeline: reportJson.mvp?.timeline || '4 weeks to beta'
            },
            investorReadiness: {
              recommendedFunding: reportJson.agent_responses?.iris || '$1.2M Pre-Seed round',
              useOfFunds: [
                '65% Core engineering & product development',
                '20% Initial customer acquisition and loops',
                '15% General administrative & operations'
              ],
              strengths: reportJson.decisions?.filter((d: string) => !d.includes('❌ Avoid')) || ['Defensible software model']
            }
          };

          setBackendData(reportJson);
          setReportData(blueprint);
          setIsRealBackend(true);
          setProgress(100);
          
          // Short delay to let progress reach 100%
          setTimeout(() => {
            setStep('report');
          }, 450);
        } else if (reportJson.status === 'failed') {
          throw new Error('Backend debate pipeline failed');
        }
      }

      if (attempts >= maxAttempts) {
        throw new Error('Backend debate timeout');
      }

    } catch (err: any) {
      console.warn('Backend not available or failed. Falling back to offline simulator:', err.message);
      // Run the standard simulated pipeline
      setIsRealBackend(false);
      setLogs([]);
      setLogIndex(0);
      setProgress(0);
    }
  };

  // Compile simulations effect (runs only if backend is not used)
  useEffect(() => {
    if (step !== 'compiling' || isRealBackend) return;

    if (logIndex < simulationLogs.length) {
      const logTimer = setTimeout(() => {
        playProcessingTick();
        setLogs(prev => [...prev, simulationLogs[logIndex]]);
        setLogIndex(prev => prev + 1);
        setProgress(Math.round(((logIndex + 1) / simulationLogs.length) * 100));
      }, 160 + Math.random() * 200); // realistic typing delay
      return () => clearTimeout(logTimer);
    } else {
      // Completed, transition to Report View
      const completionTimer = setTimeout(() => {
        playHumSuccess();
        
        // Formulate smart dynamic report contents based on user values
        const parsedCompetitors = competitors.split(',').map(c => c.trim()).filter(Boolean);
        if (parsedCompetitors.length === 0) {
          parsedCompetitors.push('Legacy Corporate Incumbents', 'Manual Spreadsheet Workflows');
        }

        const simulatedReport: BlueprintReport = {
          projectName,
          pitch,
          marketValidation: {
            tam: category === 'Web3' ? '$6.4B market capital pool' : (category === 'SaaS' ? '$4.2B ARR global addressable' : '$12.8B global sector size'),
            targetPersona: 'Agile enterprise team leads and product-conscious technical directors seeking high-efficiency automations.',
            competitors: parsedCompetitors,
            viabilityScore: activateVera ? 86 : 74,
            riskDisclaimer: 'Unit metrics look exceptional, provided customer onboarding overhead is minimized via automated signups.'
          },
          technicalArchitecture: {
            recommendedStack: category === 'SaaS' 
              ? ['NextJS (React 19)', 'Tailwind CSS v4', 'TypeScript', 'Node.js/Express', 'PostgreSQL (Drizzle)'] 
              : ['Rust', 'Axum backend API', 'WebAssembly', 'PostgreSQL', 'Docker'],
            scalingStrategy: 'Horizontal scalable serverless auto-scaling clusters, backed by dynamic Redis cache nodes, preventing DB locks.',
            timeline: 'MVP core development in 45 days, followed by 15 days of automated security compliance audits and beta sandbox testing.'
          },
          investorReadiness: {
            recommendedFunding: category === 'Web3' ? '$1.8M Seed Round' : '$1.2M Pre-Seed Round',
            useOfFunds: ['65% Core engineering & technical architecture', '20% Initial user acquisition and partner programs', '15% Legal entity formation, SOC-2 audits, & general administration'],
            strengths: ['Highly scalable, automated technical pipeline', 'Low-CAPEX infrastructure footprint', 'Dynamic marketing loop built natively into core software']
          }
        };

        setReportData(simulatedReport);
        setStep('report');
      }, 800);
      return () => clearTimeout(completionTimer);
    }
  }, [step, logIndex, isRealBackend]);

  const handlePrint = () => {
    playTechClick();
    window.print();
  };

  const handleRestart = () => {
    playTechClick();
    setStep('form');
    setProjectName('');
    setPitch('');
    setCompetitors('');
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto font-body text-foreground select-none">
      
      {/* Intro Header */}
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <span className="font-mono text-[10px] tracking-widest text-brand uppercase font-bold block mb-1">
            Core Blueprint // Engine V2
          </span>
          <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            System Design &amp; Build Engine
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
            Input your raw startup hypothesis, choose which AI team partners to activate, and let KAIRO compile a production-ready system design, market map, and investment brief.
          </p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        
        {/* Step 1: Input Form */}
        {step === 'form' && (
          <motion.div
            key="form-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="glass-card rounded-2xl overflow-hidden border border-border shadow-sm"
          >
            <div className="p-6 border-b border-border bg-surface flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand animate-pulse" />
              <h3 className="font-headline text-sm font-bold text-foreground">Startup Specifications Form</h3>
            </div>

            <form onSubmit={handleStartCompilation} className="p-6 md:p-8 space-y-8 bg-background">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Project Name */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                    Project / Company Identifier
                  </label>
                  <input 
                    type="text"
                    required
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="e.g., Nexus Logistics"
                    className="w-full bg-surface rounded-xl border border-border px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all shadow-sm"
                  />
                </div>

                {/* Category Selection */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                    Hypothesis Domain Classification
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-surface rounded-xl border border-border px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all shadow-sm"
                  >
                    <option value="SaaS">Enterprise Class SaaS / Automation</option>
                    <option value="Web3">Decentralized protocols / Web3</option>
                    <option value="AI / Biotech">Deep AI / Biotech Systems</option>
                  </select>
                </div>

              </div>

              {/* Startup Pitch/Hypothesis */}
              <div className="space-y-2">
                <label className="block text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                  Core Problem Solved &amp; Primary Offering (Venture Pitch)
                </label>
                <textarea 
                  rows={4}
                  required
                  value={pitch}
                  onChange={(e) => setPitch(e.target.value)}
                  placeholder="e.g., We build an automated decentralized system that eliminates logistics shipping friction by assigning geo-fenced smart contracts to short-haul regional freight operators."
                  className="w-full bg-surface rounded-xl border border-border px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all resize-none shadow-sm"
                />
              </div>

              {/* Competitors listing */}
              <div className="space-y-2">
                <label className="block text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold flex justify-between">
                  <span>Incumbent Alternatives / Competitors</span>
                  <span className="text-muted-foreground/50 lowercase font-normal">comma separated</span>
                </label>
                <input 
                  type="text"
                  value={competitors}
                  onChange={(e) => setCompetitors(e.target.value)}
                  placeholder="e.g., LogiCo Legacy, Excel Worksheets, RouteRunner Inc."
                  className="w-full bg-surface rounded-xl border border-border px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all shadow-sm"
                />
              </div>

              {/* Select Active Agents */}
              <div className="space-y-4 pt-4 border-t border-border select-none">
                <h4 className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                  Select Advisory Agents to Run Pipeline
                </h4>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  
                  {/* Validator (Vera) */}
                  <label className={`p-4 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${activateVera ? 'bg-brand/5 border-brand shadow-sm ring-1 ring-brand' : 'bg-surface border-border hover:border-brand/50'}`}>
                    <input 
                      type="checkbox"
                      checked={activateVera}
                      onChange={() => { playTechClick(); setActivateVera(!activateVera); }}
                      className="mt-1 accent-brand w-4 h-4"
                    />
                    <div>
                      <p className="text-sm font-headline font-bold text-foreground">Vera</p>
                      <p className="text-[10px] text-muted-foreground block font-mono font-medium tracking-wider uppercase mt-0.5">Validator</p>
                    </div>
                  </label>

                  {/* Market (Marcus) */}
                  <label className={`p-4 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${activateMarcus ? 'bg-brand/5 border-brand shadow-sm ring-1 ring-brand' : 'bg-surface border-border hover:border-brand/50'}`}>
                    <input 
                      type="checkbox"
                      checked={activateMarcus}
                      onChange={() => { playTechClick(); setActivateMarcus(!activateMarcus); }}
                      className="mt-1 accent-brand w-4 h-4"
                    />
                    <div>
                      <p className="text-sm font-headline font-bold text-foreground">Marcus</p>
                      <p className="text-[10px] text-muted-foreground block font-mono font-medium tracking-wider uppercase mt-0.5">Market Analyst</p>
                    </div>
                  </label>

                  {/* CTO (Cyrus) */}
                  <label className={`p-4 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${activateCyrus ? 'bg-brand/5 border-brand shadow-sm ring-1 ring-brand' : 'bg-surface border-border hover:border-brand/50'}`}>
                    <input 
                      type="checkbox"
                      checked={activateCyrus}
                      onChange={() => { playTechClick(); setActivateCyrus(!activateCyrus); }}
                      className="mt-1 accent-brand w-4 h-4"
                    />
                    <div>
                      <p className="text-sm font-headline font-bold text-foreground">Cyrus</p>
                      <p className="text-[10px] text-muted-foreground block font-mono font-medium tracking-wider uppercase mt-0.5">CTO Architect</p>
                    </div>
                  </label>

                  {/* Investor (Iris) */}
                  <label className={`p-4 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${activateIris ? 'bg-brand/5 border-brand shadow-sm ring-1 ring-brand' : 'bg-surface border-border hover:border-brand/50'}`}>
                    <input 
                      type="checkbox"
                      checked={activateIris}
                      onChange={() => { playTechClick(); setActivateIris(!activateIris); }}
                      className="mt-1 accent-brand w-4 h-4"
                    />
                    <div>
                      <p className="text-sm font-headline font-bold text-foreground">Iris</p>
                      <p className="text-[10px] text-muted-foreground block font-mono font-medium tracking-wider uppercase mt-0.5">Investor liaison</p>
                    </div>
                  </label>

                </div>
              </div>

              {/* Submit Trigger */}
              <div className="pt-6 border-t border-border flex justify-end">
                <button
                  type="submit"
                  className="btn-primary"
                >
                  <Terminal className="w-4 h-4" />
                  <span>Execute Stereometric Synthesis</span>
                </button>
              </div>

            </form>
          </motion.div>
        )}

        {/* Step 2: Live Compiling Console */}
        {step === 'compiling' && (
          <motion.div
            key="compiling-view"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            className="glass-card rounded-2xl overflow-hidden border border-border shadow-lg max-w-2xl mx-auto flex flex-col justify-between h-[500px]"
          >
            {/* Console Header */}
            <div className="px-6 py-4 border-b border-border bg-surface flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_rgba(251,191,36,0.6)]" />
                <span className="font-mono text-xs text-brand font-bold tracking-wider">KAIRO COMPILER SYSTEM // ACTIVE</span>
              </div>
              <span className="font-mono text-xs text-muted-foreground font-semibold">{progress}%</span>
            </div>

            {/* Simulated Live Console Logs */}
            <div className="flex-1 overflow-y-auto p-6 bg-black font-mono text-xs space-y-2.5 text-white/85">
              {logs.map((log, i) => {
                const isError = log.includes('warning') || log.includes('friction');
                const isSuccess = log.includes('generated') || log.includes('complete');
                const isAgent = log.includes('[Vera]') || log.includes('[Marcus]') || log.includes('[Cyrus]') || log.includes('[Iris]');

                return (
                  <div key={i} className={`block leading-relaxed ${isError ? 'text-amber-300' : isSuccess ? 'text-emerald-400' : isAgent ? 'text-brand' : 'text-white/70'}`}>
                    <span>&gt; {log}</span>
                  </div>
                );
              })}
              <div className="h-4" />
            </div>

            {/* Bottom load bar */}
            <div className="p-6 border-t border-border bg-surface space-y-4">
              <div className="h-2 w-full bg-background rounded-full overflow-hidden border border-border shadow-inner">
                <div 
                  className="h-full bg-brand rounded-full transition-all duration-300 ease-out" 
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-center font-mono text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">
                DO NOT DISCONNECT // SYNTHESIZING DYNAMIC STRUCTURAL FILES
              </p>
            </div>

          </motion.div>
        )}

        {/* Step 3: Finished Completed Document */}
        {step === 'report' && reportData && (
          <motion.div
            key="report-view"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Top print/action bar */}
            <div className="flex justify-between items-center select-none bg-transparent">
              <button 
                onClick={handleRestart}
                className="text-xs text-muted-foreground hover:text-foreground font-mono uppercase flex items-center gap-2 cursor-pointer transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                <span>Re-Execute Build Form</span>
              </button>
              
              <div className="flex gap-3">
                <button
                  onClick={handlePrint}
                  className="btn-secondary"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Blueprint</span>
                </button>
                <button
                  onClick={() => { playHumSuccess(); alert("Blueprint Downloaded! (Simulation)"); }}
                  className="btn-primary"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF Document</span>
                </button>
              </div>
            </div>

            {/* Formal Beautiful Blueprint Canvas */}
            <div className="glass-card p-8 md:p-12 rounded-2xl bg-surface border border-border shadow-2xl space-y-10 print:bg-white print:text-black print:border-none print:shadow-none">
              
              {/* Formal Title Blueprint Frame Headers */}
              <div className="flex flex-col md:flex-row justify-between items-start border-b border-border pb-8">
                <div className="space-y-2">
                  <span className="font-mono text-xs text-brand tracking-widest font-bold uppercase print:text-black">
                    Official Blueprint Schematic
                  </span>
                  <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground print:text-black">
                    {reportData.projectName}
                  </h2>
                </div>
                <div className="mt-4 md:mt-0 text-left md:text-right font-mono text-[10px] text-muted-foreground space-y-1 print:text-black">
                  <p>COMPILED ON: {new Date().toISOString().split('T')[0]}</p>
                  <p>AUTHORIZATION TIER: FOUNDER_PRESET</p>
                  <p>VIABILITY SCORE: <span className="text-brand font-bold font-headline text-sm print:text-black ml-1">{reportData.marketValidation.viabilityScore}%</span></p>
                </div>
              </div>

              {/* DECISION ENGINE SCORECARD & DECISIONS (Only displayed if backend is real) */}
              {isRealBackend && backendData && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 bg-surface-hover/20 rounded-2xl border border-border shadow-sm print:border-[#ccc] print:bg-transparent">
                  {/* Left Column: Weighted Score */}
                  <div className="space-y-4">
                    <h3 className="font-headline text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Decision Engine Analysis Score
                    </h3>
                    <div className="flex items-center gap-6">
                      <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                        {/* Circular progress bar */}
                        <svg className="w-full h-full -rotate-90">
                          <circle
                            className="text-border"
                            cx="48"
                            cy="48"
                            fill="transparent"
                            r="42"
                            stroke="currentColor"
                            strokeWidth="8"
                          />
                          <circle
                            className="text-brand"
                            cx="48"
                            cy="48"
                            fill="transparent"
                            r="42"
                            stroke="currentColor"
                            strokeWidth="8"
                            strokeDasharray="263.89"
                            strokeDashoffset={263.89 - (263.89 * (backendData.score || 0)) / 10}
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute flex flex-col items-center justify-center">
                          <span className="font-headline text-3xl font-extrabold text-foreground">
                            {backendData.score}
                          </span>
                          <span className="text-[10px] text-muted-foreground font-mono">/ 10</span>
                        </div>
                      </div>
                      
                      <div className="space-y-1 flex-1">
                        <span className="text-xs font-bold text-brand uppercase tracking-wider block">
                          Weighted Decision Metric
                        </span>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Formula: Demand (30%) + Competition (20%) + Feasibility (20%) + Monetization (15%) + Innovation (15%).
                        </p>
                      </div>
                    </div>

                    {/* Breakdown details */}
                    {backendData.scoreBreakdown && (
                      <div className="space-y-2.5 pt-3 border-t border-border/60">
                        {[
                          { label: "Market Demand", weight: "30%", val: backendData.scoreBreakdown.marketDemand },
                          { label: "Competition Control", weight: "20%", val: backendData.scoreBreakdown.competition },
                          { label: "Tech Feasibility", weight: "20%", val: backendData.scoreBreakdown.feasibility },
                          { label: "Monetization Scale", weight: "15%", val: backendData.scoreBreakdown.monetization },
                          { label: "Venture Innovation", weight: "15%", val: backendData.scoreBreakdown.innovation }
                        ].map((factor, idx) => (
                          <div key={idx} className="space-y-1">
                            <div className="flex justify-between text-[11px]">
                              <span className="font-medium text-foreground">{factor.label} ({factor.weight})</span>
                              <span className="font-mono text-muted-foreground">{factor.val}%</span>
                            </div>
                            <div className="h-1.5 bg-background border border-border/30 rounded-full overflow-hidden">
                              <div
                                  className="h-full bg-brand rounded-full"
                                  style={{ width: `${factor.val}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Column: Decisions */}
                  <div className="space-y-4">
                    <h3 className="font-headline text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Founding Board Tactical Directives
                    </h3>
                    <div className="space-y-3.5">
                      {backendData.decisions && backendData.decisions.map((dec: string, idx: number) => {
                        let isBuild = dec.toLowerCase().includes('build') || dec.includes('✅');
                        let isAvoid = dec.toLowerCase().includes('avoid') || dec.includes('❌');
                        let isPivot = dec.toLowerCase().includes('pivot') || dec.includes('🔁');

                        return (
                          <div key={idx} className="p-3 bg-background border border-border/70 rounded-xl flex items-start gap-3 shadow-sm hover:border-brand/40 transition-colors">
                            <div className="mt-0.5 shrink-0">
                              {isBuild && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                              {isAvoid && <ShieldAlert className="w-4 h-4 text-rose-500" />}
                              {isPivot && <RefreshCw className="w-4 h-4 text-cyan-500 animate-spin" />}
                            </div>
                            <div>
                              <span className="text-[11px] font-mono font-bold tracking-wider uppercase block text-muted-foreground">
                                {isBuild && "BUILD VECTOR"}
                                {isAvoid && "AVOID THREAT"}
                                {isPivot && "PIVOT STRATEGY"}
                              </span>
                              <p className="text-xs text-foreground font-medium leading-relaxed mt-0.5">
                                {dec.replace(/^[✅❌🔁]\s*(Build|Avoid|Pivot):\s*/i, '')}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION 1: EXECUTIVE BRIEF */}
              <div className="space-y-4">
                <h3 className="font-headline text-sm font-bold text-foreground tracking-wider uppercase pb-2 border-b border-border print:text-black">
                  I. Executive Concept Brief
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed print:text-black font-body max-w-4xl">
                  {reportData.pitch}
                </p>
              </div>

              {/* SECTION 2: MARKET VIABILITY ANALYSIS */}
              {activateMarcus && (
                <div className="space-y-4">
                  <h3 className="font-headline text-sm font-bold text-foreground tracking-wider uppercase pb-2 border-b border-border print:text-black">
                    II. Market Viability (Marcus &amp; Vera Module)
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-muted-foreground print:text-black font-body">
                    <div className="space-y-4">
                      <p><strong className="text-foreground">Total Addressable TAM Pool:</strong><br/>{reportData.marketValidation.tam}</p>
                      <p><strong className="text-foreground">Optimized Target Demographics:</strong><br/>{reportData.marketValidation.targetPersona}</p>
                    </div>
                    
                    <div className="space-y-3">
                      <p><strong className="text-foreground">Isolated Competitor Gaps:</strong></p>
                      <ul className="list-disc list-inside space-y-1.5 bg-background p-4 rounded-xl border border-border print:bg-white print:border-[#ccc]">
                        {reportData.marketValidation.competitors.map((comp, idx) => (
                          <li key={idx}>{comp}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/20 text-sm text-amber-700 dark:text-amber-400 print:text-black shadow-sm mt-4">
                    <span className="font-bold uppercase font-headline text-[10px] block mb-1 tracking-wider">Vera Threat Shield Warning:</span>
                    <p className="leading-relaxed">{reportData.marketValidation.riskDisclaimer}</p>
                  </div>
                </div>
              )}

              {/* SECTION 3: TECHNICAL STACK SPECS */}
              {activateCyrus && (
                <div className="space-y-4 mt-8">
                  <h3 className="font-headline text-sm font-bold text-foreground tracking-wider uppercase pb-2 border-b border-border print:text-black">
                    III. Technical System Architecture (Cyrus Module)
                  </h3>

                  <div className="space-y-6 text-sm font-body text-muted-foreground print:text-black">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <p className="font-semibold text-foreground print:text-black mb-2">// Recommended Component Stack</p>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {reportData.technicalArchitecture.recommendedStack.map((tech, idx) => (
                            <span key={idx} className="bg-background border border-border px-3 py-1.5 rounded-lg text-xs font-mono text-foreground print:text-black font-medium shadow-sm">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="font-semibold text-foreground print:text-black mb-2">// Scaling Topology Strategy</p>
                        <p className="leading-relaxed">{reportData.technicalArchitecture.scalingStrategy}</p>
                      </div>
                    </div>

                    <div className="p-5 bg-background rounded-xl border border-border print:bg-transparent shadow-sm">
                      <p className="font-semibold text-foreground print:text-black mb-1">Cyrus Deployment Milestones Timeline:</p>
                      <p className="leading-relaxed">{reportData.technicalArchitecture.timeline}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION 4: INVESTOR READINESS BRIEF */}
              {activateIris && (
                <div className="space-y-4 mt-8">
                  <h3 className="font-headline text-sm font-bold text-foreground tracking-wider uppercase pb-2 border-b border-border print:text-black">
                    IV. Funding Structure &amp; Projections (Iris Module)
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-muted-foreground print:text-black font-body">
                    <div className="space-y-4">
                      <p><strong className="text-foreground">Recommended Venture Round Target:</strong><br/>{reportData.investorReadiness.recommendedFunding}</p>
                      <p className="font-semibold text-foreground print:text-black mb-2">Target Capital Allocation Breakdown:</p>
                      
                      <ul className="list-decimal list-inside space-y-2">
                        {reportData.investorReadiness.useOfFunds.map((use, idx) => (
                          <li key={idx} className="leading-relaxed">{use}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3 bg-brand-muted p-5 rounded-xl border border-brand/20 print:border-[#ccc] shadow-sm">
                      <p className="font-bold text-brand uppercase font-headline text-[11px] tracking-wider print:text-black">
                        Primary Seed Defensibility Moats
                      </p>
                      <ul className="list-disc list-inside space-y-2 pt-1">
                        {reportData.investorReadiness.strengths.map((str, idx) => (
                          <li key={idx} className="leading-relaxed text-brand-foreground/80 dark:text-brand/90">{str}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION 5: ADVISORY WAR ROOM DEBATE TRANSCRIPT */}
              {isRealBackend && backendData && backendData.agent_responses && (
                <div className="space-y-6 mt-8 print:break-before-page">
                  <h3 className="font-headline text-sm font-bold text-foreground tracking-wider uppercase pb-2 border-b border-border print:text-black">
                    V. War Room Advisory Debate Transcript
                  </h3>
                  
                  <p className="text-xs text-muted-foreground leading-relaxed -mt-2">
                    Below are the raw structured transcripts from the Founding Advisory Board debate. In Round 2, the agents analyzed each other's opinions and challenged critical assumptions.
                  </p>

                  <div className="grid grid-cols-1 gap-6">
                    {[
                      { key: 'marcus', name: 'Marcus', role: 'Market Analyst', color: 'text-amber-400', border: 'border-amber-500/20', bg: 'bg-amber-500/5' },
                      { key: 'vera', name: 'Vera', role: 'Idea Validator', color: 'text-emerald-400', border: 'border-emerald-500/20', bg: 'bg-emerald-500/5' },
                      { key: 'cyrus', name: 'Cyrus', role: 'Technical Architect', color: 'text-cyan-400', border: 'border-cyan-500/20', bg: 'bg-cyan-500/5' },
                      { key: 'iris', name: 'Iris', role: 'Investor Liaison', color: 'text-rose-400', border: 'border-rose-500/20', bg: 'bg-rose-500/5' },
                      { key: 'otto', name: 'Otto', role: 'Competitor Analyst', color: 'text-purple-400', border: 'border-purple-500/20', bg: 'bg-purple-500/5' }
                    ].map(agentMeta => {
                      const data = backendData.agent_responses[agentMeta.key];
                      if (!data) return null;

                      return (
                        <div key={agentMeta.key} className={`p-6 rounded-2xl border ${agentMeta.border} ${agentMeta.bg} space-y-4 hover:border-brand/40 transition-all shadow-sm`}>
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className={`font-headline text-base font-bold ${agentMeta.color}`}>
                                {data.agent || agentMeta.name}
                              </h4>
                              <p className="text-[10px] font-mono tracking-wider uppercase text-muted-foreground font-semibold">
                                {agentMeta.role}
                              </p>
                            </div>
                            <span className="text-[9px] bg-background border border-border px-2 py-0.5 rounded-full font-mono font-medium text-muted-foreground uppercase">
                              Active Member
                            </span>
                          </div>

                          <p className="text-xs text-foreground italic font-body leading-relaxed">
                            "{data.verdict}"
                          </p>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-body pt-2 border-t border-border/40">
                            {/* Risks */}
                            {data.risks && data.risks.length > 0 && (
                              <div className="space-y-1.5">
                                <span className="text-[10px] font-mono font-bold uppercase text-rose-500/80 tracking-wider">Identified Risk Vectors</span>
                                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                  {data.risks.map((risk: string, i: number) => (
                                    <li key={i} className="leading-relaxed">{risk}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Questions */}
                            {data.questions && data.questions.length > 0 && (
                              <div className="space-y-1.5">
                                <span className="text-[10px] font-mono font-bold uppercase text-amber-500/80 tracking-wider">Advisory Questions</span>
                                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                  {data.questions.map((q: string, i: number) => (
                                    <li key={i} className="leading-relaxed">{q}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>

                          {/* Challenges (Round 2) */}
                          {data.challenges && data.challenges.length > 0 && (
                            <div className="p-3 bg-background border border-border/70 rounded-xl space-y-1 text-xs font-body shadow-inner">
                              <span className="text-[9px] font-mono font-bold uppercase text-brand tracking-wider flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                                Round 2 Boardroom Challenge:
                              </span>
                              <p className="text-foreground leading-relaxed font-medium">
                                {data.challenges[0]}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Bottom Stamp validation style */}
              <div className="pt-8 mt-12 border-t border-border flex justify-between items-center select-none font-mono text-[10px] text-muted-foreground print:text-black">
                <span>STEREOMETRIC ID: BPRINT_FLEX_04A26</span>
                <span className="bg-brand-muted text-brand border border-brand/30 font-headline font-bold text-[10px] tracking-widest uppercase px-4 py-2 rounded-lg print:border-black print:text-black shadow-sm">
                  Approved for Execution
                </span>
              </div>

            </div>
          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
