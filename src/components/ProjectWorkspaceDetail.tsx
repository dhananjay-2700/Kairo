import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Share2, MoreHorizontal, ShieldCheck, Search, Cpu, TrendingUp, Settings, 
  Send, Brain, Check, Shield, ArrowUp, RefreshCw, Layers, Layout, 
  Briefcase, Code, BarChart, FileText, ChevronRight, X, Plus, Zap
} from 'lucide-react';
import { Venture, Agent, ChatMessage } from '../types';
import { playTechClick, playHumSuccess, playProcessingTick, playAlarm } from '../utils/sound';
import { SAMPLE_CHAT_REPLIES } from '../data';

interface ProjectWorkspaceDetailProps {
  venture: Venture;
  agents: Agent[];
  onBack: () => void;
  onUpdateViability: (ventureId: string, diff: number) => void;
}

export default function ProjectWorkspaceDetail({
  venture,
  agents,
  onBack,
  onUpdateViability
}: ProjectWorkspaceDetailProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'validation' | 'market' | 'competitors' | 'cto' | 'analytics'>('overview');
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [typingAgent, setTypingAgent] = useState<string>('');
  
  // Local state for chat logs
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Initialize messages based on active venture
  useEffect(() => {
    setMessages([
      {
        id: '1',
        sender: 'system',
        text: `Secure advisory channel established for "${venture.name}". Your AI founding partners are ready.`,
        timestamp: '10:04 AM'
      },
      {
        id: '2',
        sender: 'agent',
        agentId: 'vera',
        text: `Vera here. I have stress tested the initial unit hypothesis for ${venture.name}. Operational risk score: 18% (Low). Principal threat vector remains slow distribution-partner onboarding.`,
        timestamp: '10:05 AM'
      },
      {
        id: '3',
        sender: 'agent',
        agentId: 'marcus',
        text: `I noticed a new series of seed rounds in the logistics sector. Should I pull the financial metrics to evaluate and update our valuation model?`,
        timestamp: '10:11 AM'
      }
    ]);
  }, [venture]);

  // Scroll to bottom when messages update
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend?: string) => {
    const rawText = textToSend || chatInput;
    if (!rawText.trim()) return;

    playTechClick();

    // User Message
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: rawText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setChatInput('');

    // Simulate Agent reply
    setIsTyping(true);
    
    // Choose which agent speaks based on query keywords or randomly
    const txtLower = rawText.toLowerCase();
    let respondingAgent = 'marcus'; // default
    if (txtLower.includes('tech') || txtLower.includes('code') || txtLower.includes('stack') || txtLower.includes('database')) {
      respondingAgent = 'cyrus';
    } else if (txtLower.includes('risk') || txtLower.includes('fail') || txtLower.includes('legal') || txtLower.includes('compete')) {
      respondingAgent = 'vera';
    } else if (txtLower.includes('pitch') || txtLower.includes('deck') || txtLower.includes('invest') || txtLower.includes('money')) {
      respondingAgent = 'iris';
    } else if (txtLower.includes('ops') || txtLower.includes('hire') || txtLower.includes('hiring') || txtLower.includes('step')) {
      respondingAgent = 'otto';
    } else {
      // Pick randomly
      const list = ['vera', 'marcus', 'cyrus', 'iris', 'otto'];
      respondingAgent = list[Math.floor(Math.random() * list.length)];
    }

    const agentObj = agents.find(a => a.id === respondingAgent) || agents[0];
    setTypingAgent(agentObj.name);

    setTimeout(() => {
      setIsTyping(false);
      playHumSuccess();
      
      const replies = SAMPLE_CHAT_REPLIES[respondingAgent] || [
        "I am processing your query. That proposal aligns well with our current roadmap metrics.",
        "That is an excellent perspective. Let me run a specialized simulation to confirm."
      ];
      const selectedReply = replies[Math.floor(Math.random() * replies.length)];

      const agentMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'agent',
        agentId: respondingAgent,
        text: selectedReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, agentMsg]);

      // If user accepted Marcus' recommendation to update valuation charts, boost viability!
      if (rawText.toLowerCase().includes('update') || rawText.toLowerCase().includes('yes')) {
        onUpdateViability(venture.id, 4);
      }

    }, 1800);
  };

  const handleQuickAction = (actionText: string) => {
    handleSendMessage(actionText);
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden font-body text-foreground -mx-6 -my-8 md:mx-0 md:my-0 md:border md:border-border md:rounded-2xl shadow-xl">
      
      {/* Side Navigation Rail */}
      <aside className="w-[260px] bg-surface border-r border-border flex flex-col justify-between py-6 shrink-0 hidden md:flex z-10">
        <div className="space-y-6">
          
          {/* Back Trigger */}
          <div className="px-6">
            <button 
              onClick={() => { playTechClick(); onBack(); }}
              className="text-muted-foreground text-xs font-medium tracking-wide uppercase flex items-center gap-1.5 hover:text-foreground transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 rotate-180" /> 
              <span>Back to Projects</span>
            </button>
          </div>

          {/* Active Venture Badge */}
          <div className="px-4">
            <div className="flex items-center gap-3 p-3 bg-background rounded-xl border border-border shadow-sm">
              <div className="w-10 h-10 bg-brand rounded-lg flex items-center justify-center text-brand-foreground font-bold text-lg shadow-sm">
                {venture.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-headline font-bold text-foreground truncate">{venture.name}</p>
                <p className="text-[10px] text-muted-foreground uppercase font-medium tracking-wider">{venture.level.replace('_', ' ')}</p>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1 px-3">
            {[
              { id: 'overview', label: 'Executive Overview', icon: Layout },
              { id: 'analytics', label: 'Analytics & Growth', icon: BarChart },
              { id: 'validation', label: 'Hypothesis Validation', icon: ShieldCheck },
              { id: 'market', label: 'Target Market Metrics', icon: Search },
              { id: 'competitors', label: 'Competitor Radars', icon: Layers },
              { id: 'cto', label: 'Technical Infrastructure', icon: Cpu },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => { playTechClick(); setActiveTab(item.id as any); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                    isActive 
                      ? 'bg-brand-muted text-brand font-semibold' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-surface-hover'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-brand' : 'opacity-70'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Action Button at bottom */}
        <div className="px-4">
          <button 
            onClick={() => { playTechClick(); handleSendMessage("Analyze our secondary market entry timing!"); }}
            className="w-full btn-primary py-2.5 text-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Assemble Module</span>
          </button>
        </div>
      </aside>

      {/* Main Panel Area (middle) - Renders dynamically based on activeTab */}
      <main className="flex-1 bg-background overflow-y-auto p-6 md:p-8 relative">
        <div className="max-w-4xl mx-auto space-y-8 pb-12">
          
          {/* Header Actions */}
          <div className="flex justify-between items-end border-b border-border pb-5">
            <div>
              <span className="text-muted-foreground text-[10px] font-medium uppercase tracking-wider block mb-1">
                Workspace / {activeTab}
              </span>
              <h2 className="font-headline text-2xl md:text-3xl font-bold text-foreground">
                {activeTab === 'overview' && 'Executive Overview'}
                {activeTab === 'analytics' && 'Analytics & Growth'}
                {activeTab === 'validation' && 'Hypothesis Validation'}
                {activeTab === 'market' && 'Target Market Metrics'}
                {activeTab === 'competitors' && 'Competitive Positioning Radar'}
                {activeTab === 'cto' && 'Technical Architecture specs'}
              </h2>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={() => { playTechClick(); }}
                className="btn-secondary p-2 min-w-0"
                title="Share Venture"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button 
                onClick={() => { playTechClick(); }}
                className="btn-secondary p-2 min-w-0 md:hidden"
                title="Menu"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Data Visuals Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Viability Circular Gauge */}
                    <div className="glass-card p-6 flex flex-col justify-between">
                      <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-6 flex items-center gap-2">
                        Market Viability Score
                      </h4>
                      
                      <div className="flex items-center gap-6">
                        <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                          
                          {/* SVG Gauge Circle */}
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
                              strokeDashoffset={263.89 - (263.89 * venture.marketViability) / 100}
                              strokeLinecap="round" 
                            />
                          </svg>
                          <span className="absolute font-headline text-2xl font-bold text-foreground">
                            {venture.marketViability}
                          </span>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center gap-1.5 text-xs text-brand font-medium">
                            <ArrowUp className="w-3.5 h-3.5" />
                            <span>+12% Optimize target</span>
                          </div>
                          <p className="text-muted-foreground text-xs leading-relaxed">
                            High viability. Sentiment indicators detect lack of dynamic alternatives in targeted logistics markets.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Infrastructure Health Bars */}
                    <div className="glass-card p-6 flex flex-col justify-between">
                      <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-6">
                        Infrastructure Health
                      </h4>

                      <div className="space-y-5">
                        <div>
                          <div className="flex justify-between text-xs mb-2">
                            <span className="font-semibold text-foreground">Core Synthesis Engine</span>
                            <span className="text-brand font-medium">
                              {venture.infrastructureHealth.coreEngine}% Stable
                            </span>
                          </div>
                          <div className="h-2 bg-border rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-brand rounded-full transition-all duration-500" 
                              style={{ width: `${venture.infrastructureHealth.coreEngine}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs mb-2">
                            <span className="font-semibold text-foreground">AI Processing Pipelines</span>
                            <span className="text-muted-foreground font-medium">
                              {venture.infrastructureHealth.aiPipelines}% Optimizing
                            </span>
                          </div>
                          <div className="h-2 bg-border rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-muted-foreground/30 rounded-full transition-all duration-500" 
                              style={{ width: `${venture.infrastructureHealth.aiPipelines}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Strategic Summary Bento Box */}
                  <div className="glass-card p-6 md:p-8 space-y-5 relative overflow-hidden bg-brand-muted border-brand/20">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-headline text-lg font-bold text-foreground">Founder Roadmap Summary</h3>
                    </div>
                    <div className="text-muted-foreground text-sm leading-relaxed space-y-4">
                      <p>{venture.executiveSummary}</p>
                      
                      <div className="p-4 bg-background border-l-2 border-brand rounded-r-lg space-y-1.5 shadow-sm">
                        <p className="font-medium text-foreground text-xs flex items-center gap-1.5">
                          <Settings className="w-3.5 h-3.5" />
                          Vera Directive Prompt:
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Proceed to Section 4.2 (Technical Infrastructure) to review the recommended secondary microservices stack.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'validation' && (
                <div className="glass-card p-6 md:p-8 space-y-6">
                  <h3 className="font-headline text-lg font-bold text-foreground flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-brand" />
                    <span>Validation Risk Simulator</span>
                  </h3>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Vera continuously evaluates current venture hypotheses against historical failures to isolate high-risk points in operations and client onboarding timelines.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div className="p-5 rounded-xl bg-surface border border-border shadow-sm space-y-3">
                      <span className="text-[10px] bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded-full font-bold">
                        PASSED SIMULATION
                      </span>
                      <h4 className="text-sm font-bold text-foreground">Unit Cash Viability</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Gross margin forecasts withstand price compressed scenarios up to 28% while sustaining minor positive cash index.
                      </p>
                    </div>

                    <div className="p-5 rounded-xl bg-surface border border-rose-200 dark:border-rose-500/20 shadow-sm space-y-3">
                      <span className="text-[10px] bg-rose-100 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 px-2 py-0.5 rounded-full font-bold">
                        WARNING VECTOR
                      </span>
                      <h4 className="text-sm font-bold text-foreground">Onboarding Latency</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Corporate onboarding bottlenecks identified. Recommended mitigation: automated compliance pre-screening.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'market' && (
                <div className="glass-card p-6 md:p-8 space-y-6">
                  <h3 className="font-headline text-lg font-bold text-foreground flex items-center gap-2">
                    <Search className="w-5 h-5 text-brand" />
                    <span>Market Size & Cohort Insights</span>
                  </h3>
                  
                  <div className="aspect-video bg-surface border border-border rounded-xl relative overflow-hidden flex flex-col justify-between p-6">
                    {/* Simulated Chart Rendering */}
                    <div className="flex justify-between items-end h-32 w-full px-4 border-b border-border-subtle relative z-10 pb-0">
                      <div className="w-10 md:w-16 bg-muted-foreground/30 rounded-t-md h-[40%] hover:bg-brand transition-all cursor-pointer" title="TAM: $1.2B" />
                      <div className="w-10 md:w-16 bg-muted-foreground/50 rounded-t-md h-[60%] hover:bg-brand transition-all cursor-pointer" title="SAM: $2.4B" />
                      <div className="w-10 md:w-16 bg-brand/70 rounded-t-md h-[85%] hover:bg-brand transition-all cursor-pointer" title="SOM: $4.2B" />
                      <div className="w-10 md:w-16 bg-brand rounded-t-md h-[95%] hover:opacity-90 transition-all cursor-pointer" title="TAM Target: $5.1B" />
                    </div>

                    <div className="flex justify-between text-[10px] font-medium text-muted-foreground mt-3">
                      <span>Q3 2025</span>
                      <span>Q4 2025</span>
                      <span>Q1 2026</span>
                      <span className="font-semibold text-foreground">Q2 2026</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Marcus indicates addressable TAM of <strong>$4.2B</strong> with high cluster concentration in APAC regional freight shipping lanes.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'competitors' && (
                <div className="glass-card p-6 md:p-8 space-y-6">
                  <h3 className="font-headline text-lg font-bold text-foreground flex items-center gap-2">
                    <Layers className="w-5 h-5 text-brand" />
                    <span>Competitor Defensive Matrix</span>
                  </h3>
                  
                  <div className="p-5 bg-surface rounded-xl border border-border text-sm text-muted-foreground leading-relaxed space-y-4">
                    <p>
                      No direct competitors are deploying immutable telemetry ledgers natively combined with autonomous geofencing smart contracts in emerging corridors.
                    </p>
                    <p className="font-semibold text-foreground">Isolated Key Adversary Profiles:</p>
                    <ul className="list-disc list-inside space-y-2.5 ml-2">
                      <li><strong>Legacy LogiCo:</strong> High pricing buffers, manual invoice settlement times up to 12 days.</li>
                      <li><strong>RouteAI Inc:</strong> Excellent web dispatch layout, deficient geolocation verification mechanisms.</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'cto' && (
                <div className="glass-card p-6 md:p-8 space-y-6">
                  <h3 className="font-headline text-lg font-bold text-foreground flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-brand" />
                    <span>Cyrus Blueprint Spec Sheet</span>
                  </h3>
                  
                  <div className="bg-surface p-6 rounded-xl border border-border text-sm space-y-5 shadow-sm">
                    <p className="text-brand font-bold font-mono text-xs">SYSTEM_SPECIFICATION // PROJECT_ALPHA_V3</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <h5 className="text-foreground font-semibold flex items-center gap-1.5"><Code className="w-3.5 h-3.5" /> Back-End Core Node</h5>
                        <p className="text-muted-foreground text-xs leading-relaxed">Rust 1.78, Axum web platform, Tokio async runtimes for maximum throughput.</p>
                      </div>
                      <div className="space-y-1">
                        <h5 className="text-foreground font-semibold flex items-center gap-1.5"><FileText className="w-3.5 h-3.5" /> Data Persistence Layer</h5>
                        <p className="text-muted-foreground text-xs leading-relaxed">PostgreSQL partition-by-month telemetry journals with Redis caching.</p>
                      </div>
                      <div className="space-y-1">
                        <h5 className="text-foreground font-semibold flex items-center gap-1.5"><Shield className="w-3.5 h-3.5" /> Dispatch Consensus</h5>
                        <p className="text-muted-foreground text-xs leading-relaxed">Optimistic Rollup gas-contained L2 contract stack on Ethereum.</p>
                      </div>
                      <div className="space-y-1">
                        <h5 className="text-foreground font-semibold flex items-center gap-1.5"><RefreshCw className="w-3.5 h-3.5" /> Real-time Protocols</h5>
                        <p className="text-muted-foreground text-xs leading-relaxed">gRPC streaming brokers, dynamic GeoJSON schemas via WebSockets.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'analytics' && (
                <div className="space-y-6">
                  {/* KPI Row */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="glass-card p-5 bg-surface border-border shadow-sm">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Projected MRR</p>
                      <div className="flex items-end gap-3">
                        <span className="font-headline text-3xl font-bold text-foreground">$14.2K</span>
                        <span className="text-emerald-500 text-xs font-medium flex items-center mb-1"><ArrowUp className="w-3 h-3 mr-0.5" /> 8.4%</span>
                      </div>
                    </div>
                    <div className="glass-card p-5 bg-surface border-border shadow-sm">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Waitlist Conversion</p>
                      <div className="flex items-end gap-3">
                        <span className="font-headline text-3xl font-bold text-foreground">12.4%</span>
                        <span className="text-emerald-500 text-xs font-medium flex items-center mb-1"><ArrowUp className="w-3 h-3 mr-0.5" /> 2.1%</span>
                      </div>
                    </div>
                    <div className="glass-card p-5 bg-surface border-border shadow-sm">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Simulated Churn</p>
                      <div className="flex items-end gap-3">
                        <span className="font-headline text-3xl font-bold text-foreground">3.8%</span>
                        <span className="text-rose-500 text-xs font-medium flex items-center mb-1"><ArrowUp className="w-3 h-3 mr-0.5" /> 0.4%</span>
                      </div>
                    </div>
                  </div>

                  {/* Growth Chart Mock */}
                  <div className="glass-card p-6 space-y-6">
                    <h3 className="font-headline text-lg font-bold text-foreground flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-brand" />
                      <span>User Acquisition Projections</span>
                    </h3>
                    
                    <div className="h-48 w-full bg-surface border border-border-subtle rounded-xl relative overflow-hidden p-6 flex flex-col justify-end">
                      {/* Fake Chart Bars */}
                      <div className="flex justify-between items-end h-full w-full border-b border-border-subtle">
                        <div className="w-[8%] bg-brand/30 hover:bg-brand/50 rounded-t transition-colors h-[20%]" title="Month 1"></div>
                        <div className="w-[8%] bg-brand/40 hover:bg-brand/60 rounded-t transition-colors h-[30%]" title="Month 2"></div>
                        <div className="w-[8%] bg-brand/50 hover:bg-brand/70 rounded-t transition-colors h-[45%]" title="Month 3"></div>
                        <div className="w-[8%] bg-brand/70 hover:bg-brand/90 rounded-t transition-colors h-[60%]" title="Month 4"></div>
                        <div className="w-[8%] bg-brand hover:opacity-80 rounded-t transition-colors h-[85%]" title="Month 5"></div>
                        <div className="w-[8%] bg-brand hover:opacity-80 rounded-t transition-colors h-[100%]" title="Month 6"></div>
                      </div>
                    </div>
                  </div>

                  {/* Integrations Module */}
                  <div className="glass-card p-6 space-y-6">
                    <h3 className="font-headline text-lg font-bold text-foreground flex items-center gap-2">
                      <Zap className="w-5 h-5 text-brand" />
                      <span>Active Integrations</span>
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed -mt-3">
                      Data sources and deployment targets currently feeding this venture's metrics.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 border border-border rounded-xl bg-surface flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-500/10 text-blue-500 rounded-lg flex items-center justify-center">
                            <span className="font-bold font-headline text-xl">S</span>
                          </div>
                          <div>
                            <p className="font-semibold text-sm text-foreground">Stripe</p>
                            <p className="text-xs text-muted-foreground">Payments & Billing</p>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                          Active
                        </span>
                      </div>
                      
                      <div className="p-4 border border-border rounded-xl bg-surface flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#f6851b]/10 text-[#f6851b] rounded-lg flex items-center justify-center">
                            <BarChart className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm text-foreground">PostHog</p>
                            <p className="text-xs text-muted-foreground">Product Analytics</p>
                          </div>
                        </div>
                        <button className="text-xs font-semibold text-brand hover:text-brand/80">
                          Connect
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Right Collaboration Panel (Chat Sidebar) */}
      <aside className="w-[330px] bg-surface border-l border-border flex flex-col justify-between shrink-0 hidden lg:flex z-10">
        
        {/* Chat Title */}
        <div className="p-4 border-b border-border bg-surface flex items-center justify-between">
          <div className="flex items-center gap-2 text-foreground font-headline text-sm font-bold tracking-wide">
            <Brain className="w-4 h-4 text-brand" />
            <span>Advisory Council</span>
          </div>
          <span className="text-[9px] bg-brand-muted text-brand px-2 py-1 rounded-full font-semibold uppercase tracking-wider">
            War Room
          </span>
        </div>

        {/* Chat Feed Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5 bg-background/30">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            const isSystem = msg.sender === 'system';
            const agentObj = agents.find(a => a.id === msg.agentId);

            if (isSystem) {
              return (
                <div key={msg.id} className="text-center my-4">
                  <span className="inline-block text-[10px] font-medium text-muted-foreground bg-surface px-3 py-1.5 rounded-full border border-border shadow-sm max-w-[90%]">
                    {msg.text}
                  </span>
                </div>
              );
            }

            return (
              <div 
                key={msg.id} 
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1.5`}
              >
                {/* Sender Name */}
                {!isUser && (
                  <span className="text-[10px] text-brand font-semibold flex items-center gap-1.5 px-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                    {agentObj?.name} // {agentObj?.role}
                  </span>
                )}
                
                {/* Bubble Container */}
                <div className={`p-3.5 text-sm leading-relaxed max-w-[90%] shadow-sm ${
                  isUser 
                    ? 'bg-brand text-brand-foreground rounded-2xl rounded-tr-sm' 
                    : 'bg-surface text-foreground rounded-2xl rounded-tl-sm border border-border'
                  }`}
                >
                  <p>{msg.text}</p>
                </div>

                <span className="text-[9px] text-muted-foreground font-medium px-1">
                  {msg.timestamp}
                </span>

                {/* Offer inline replies for Marcus suggestion */}
                {!isUser && msg.text.includes('Should I pull the financial metrics') && (
                  <div className="flex gap-2 pt-1 select-none">
                    <button
                      onClick={() => handleQuickAction("Yes, update the charts")}
                      className="px-3 py-1.5 bg-brand-muted hover:bg-brand text-brand hover:text-brand-foreground font-medium text-[10px] rounded-md transition-colors border border-brand/20 cursor-pointer"
                    >
                      Yes, update
                    </button>
                    <button
                      onClick={() => handleQuickAction("No, dismissed")}
                      className="px-3 py-1.5 bg-surface hover:bg-surface-hover text-muted-foreground font-medium text-[10px] rounded-md transition-colors border border-border cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="flex flex-col items-start space-y-1.5">
              <span className="text-[10px] text-muted-foreground font-medium px-1">
                {typingAgent} is typing...
              </span>
              <div className="p-3 bg-surface border border-border rounded-2xl rounded-tl-sm flex items-center gap-1.5 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input area */}
        <div className="p-4 border-t border-border bg-surface select-none">
          <div className="relative flex items-center">
            <input 
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSendMessage();
              }}
              placeholder="Message your team..."
              className="w-full bg-background rounded-xl border border-border text-sm text-foreground placeholder:text-muted-foreground pl-4 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all shadow-sm"
            />
            <button 
              onClick={() => handleSendMessage()}
              className="absolute right-2 p-1.5 rounded-lg bg-brand text-brand-foreground hover:opacity-90 transition-opacity cursor-pointer shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-[10px] text-muted-foreground mt-2 text-center font-medium">
            Try querying: "TAM", "tech stack", "risk"
          </p>
        </div>

      </aside>

    </div>
  );
}
