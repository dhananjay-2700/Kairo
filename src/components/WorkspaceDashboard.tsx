import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Sparkles, TrendingUp, Cpu, ShieldCheck, Search, 
  Lightbulb, Settings, Users, Banknote, HelpCircle, X, Check,
  AlertCircle, ChevronRight, ChevronLeft, Play, Terminal
} from 'lucide-react';
import { Venture, Agent } from '../types';
import { playTechClick, playHumSuccess, playAlarm } from '../utils/sound';

interface WorkspaceDashboardProps {
  ventures: Venture[];
  agents: Agent[];
  onSelectVenture: (ventureId: string) => void;
  onAddVenture: (newVenture: Omit<Venture, 'marketViability' | 'infrastructureHealth' | 'executiveSummary'>) => void;
  onApplyRecommendation: (ventureId: string) => void;
  onSwitchView: (view: 'home' | 'workspace' | 'agents' | 'blueprint' | 'resources') => void;
}

const BG_IMAGES = [
  "/bg/mountain.jpg",
  "/bg/lake.jpg",
  "/bg/aurora.jpg",
  "/bg/sakura.jpg",
  "/bg/ocean.jpg",
  "/bg/forest.jpg",
];

export default function WorkspaceDashboard({
  ventures,
  agents,
  onSelectVenture,
  onAddVenture,
  onApplyRecommendation,
  onSwitchView
}: WorkspaceDashboardProps) {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => {
        let nextIndex = Math.floor(Math.random() * BG_IMAGES.length);
        while (nextIndex === prev) {
          nextIndex = Math.floor(Math.random() * BG_IMAGES.length);
        }
        return nextIndex;
      });
    }, 8000); // 8 seconds per image
    return () => clearInterval(interval);
  }, []);
  
  // Form fields for new venture
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [phase, setPhase] = useState<Venture['phase']>('Ideation');
  const [level, setLevel] = useState<Venture['level']>('IDEATION');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) {
      playAlarm();
      return;
    }
    
    onAddVenture({
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name,
      description,
      phase,
      level,
      progress: phase === 'Ideation' ? 10 : (phase === 'Validation' ? 40 : 60),
    });

    // Reset
    setName('');
    setDescription('');
    setPhase('Ideation');
    setLevel('IDEATION');
    setShowCreateModal(false);
    
    playHumSuccess();
    setStatusMessage(`Venture "${name}" has been successfully queued for multi-agent synthesis!`);
    setTimeout(() => {
      setStatusMessage(null);
    }, 5000);
  };

  const handleApplyInsight = (ventureId: string) => {
    onApplyRecommendation(ventureId);
    playHumSuccess();
    setStatusMessage("Applied agent recommendation! 'Project Alpha' market viability score is optimized (+4%) and infrastructure health updated.");
    setTimeout(() => {
      setStatusMessage(null);
    }, 5000);
  };

  return (
    <div className="space-y-8 pb-12 font-body text-foreground">
      
      {/* Alert Banner */}
      <AnimatePresence>
        {statusMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-brand-muted border border-border p-4 rounded-xl flex items-center gap-3 text-sm text-foreground shadow-sm mb-6"
          >
            <Sparkles className="w-5 h-5 text-brand shrink-0" />
            <p className="flex-1 font-medium">{statusMessage}</p>
            <button 
              onClick={() => setStatusMessage(null)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Welcome Hero - Large Soothing Image Banner */}
      <div className="relative w-full h-[45vh] min-h-[350px] rounded-3xl overflow-hidden mb-8 group shadow-2xl border border-border">
        {/* Soothing Nature Image Carousel (Pre-rendered to prevent black screens) */}
        {BG_IMAGES.map((img, index) => (
          <motion.img 
            key={img}
            src={img}
            alt="Dashboard background"
            className="absolute inset-0 w-full h-full object-cover z-0"
            initial={{ opacity: 0, scale: 1 }}
            animate={{ 
              opacity: currentBgIndex === index ? 1 : 0,
              scale: currentBgIndex === index ? 1.05 : 1
            }}
            transition={{ 
              opacity: { duration: 1.2, ease: "easeInOut" },
              scale: { duration: currentBgIndex === index ? 20 : 0, ease: "linear" }
            }}
          />
        ))}
        {/* Gradient overlays for text readability and blending into the background */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-0" />
        <div className="absolute inset-0 bg-black/20 z-0" />
        
        {/* Content pinned to bottom */}
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="relative z-10 space-y-4 flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 border border-white/10 text-xs font-bold tracking-wider text-white/90 uppercase backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
              Workspace Active
            </div>
            <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white drop-shadow-lg">
              Welcome back, Founder.
            </h1>
            <p className="font-body text-lg text-white/90 max-w-2xl drop-shadow-md">
              Your AI agents have synthesized 14 new market signals for "Project Alpha" while you were away. Take a deep breath, and let's get building.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <button 
              onClick={() => { playTechClick(); onSwitchView('blueprint'); }}
              className="bg-black/30 hover:bg-black/50 text-white border border-white/20 px-6 py-3.5 rounded-xl font-bold transition-all backdrop-blur-md flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>Explore Templates</span>
            </button>
            <button 
              onClick={() => { playTechClick(); setShowCreateModal(true); }}
              className="bg-brand hover:bg-brand/90 text-brand-foreground px-6 py-3.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <Plus className="w-5 h-5" />
              <span>New Startup</span>
            </button>
          </div>
        </div>

        {/* Carousel Manual Controls */}
        <div className="absolute bottom-3 right-6 z-20 hidden md:flex items-center gap-2">
          <button 
            onClick={() => setCurrentBgIndex((prev) => (prev === 0 ? BG_IMAGES.length - 1 : prev - 1))}
            className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-colors"
            title="Previous background image"
          >
            <ChevronLeft className="w-4 h-4 mr-0.5" />
          </button>
          <button 
            onClick={() => setCurrentBgIndex((prev) => (prev + 1) % BG_IMAGES.length)}
            className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-colors"
            title="Next background image"
          >
            <ChevronRight className="w-4 h-4 ml-0.5" />
          </button>
        </div>
      </div>

      {/* Bento Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Side: Agent Activity */}
        <section className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="font-headline text-lg font-bold text-foreground">Agent Activity</h2>
            <button 
              onClick={() => { playTechClick(); onSwitchView('agents'); }}
              className="text-sm text-muted-foreground hover:text-foreground font-medium transition-colors"
            >
              View Council
            </button>
          </div>

          <div className="glass-card overflow-hidden divide-y divide-border-subtle">
            
            {/* Agent Row 1 */}
            <div className="p-4 flex gap-3.5 items-start bg-surface-hover/30 hover:bg-surface-hover transition-colors">
              <div className="w-10 h-10 shrink-0 bg-brand-muted rounded-lg flex items-center justify-center border border-border text-brand">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-foreground font-medium text-sm">Vera (Validator)</p>
                <p className="text-muted-foreground text-xs leading-snug mt-0.5">Analyzing competitor pricing for Nebula AI...</p>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-2 flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live Scoring
                </span>
              </div>
            </div>

            {/* Agent Row 2 */}
            <div className="p-4 flex gap-3.5 items-start bg-surface-hover/30 hover:bg-surface-hover transition-colors">
              <div className="w-10 h-10 shrink-0 bg-brand-muted rounded-lg flex items-center justify-center border border-border text-brand">
                <Cpu className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-foreground font-medium text-sm">Cyrus (CTO)</p>
                <p className="text-muted-foreground text-xs leading-snug mt-0.5">Synthesizing tech stack for Project Alpha.</p>
                <span className="text-[10px] text-muted-foreground mt-2 block font-medium">4 mins ago</span>
              </div>
            </div>

            {/* Agent Row 3 */}
            <div className="p-4 flex gap-3.5 items-start bg-surface-hover/30 hover:bg-surface-hover transition-colors">
              <div className="w-10 h-10 shrink-0 bg-brand-muted rounded-lg flex items-center justify-center border border-border text-brand">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-foreground font-medium text-sm">Iris (Investor)</p>
                <p className="text-muted-foreground text-xs leading-snug mt-0.5">Refining pitch deck based on recent traction.</p>
                <span className="text-[10px] text-muted-foreground mt-2 block font-medium">1 hour ago</span>
              </div>
            </div>

            <button 
              onClick={() => { playTechClick(); onSwitchView('agents'); }}
              className="w-full py-3.5 text-center text-xs font-medium text-brand hover:bg-surface-hover transition-colors flex items-center justify-center gap-2"
            >
              <Terminal className="w-4 h-4" />
              <span>Open Advisory Room</span>
            </button>
          </div>
        </section>

          {/* Right Side: Insights */}
          <section className="space-y-6">
            <h2 className="font-headline text-lg font-bold text-foreground">Active Insights</h2>
            
            <div className="glass-card p-5 bg-brand text-brand-foreground relative overflow-hidden group shadow-lg">
              <div className="relative z-10 space-y-3">
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 opacity-90" />
                  <span className="text-[10px] tracking-wide uppercase font-semibold opacity-80">
                    Blueprint Insight
                  </span>
                </div>
                
                <h4 className="font-headline text-base font-bold leading-snug">
                  Optimization Vector Identified
                </h4>
                <p className="text-xs opacity-90 leading-relaxed">
                  We've identified a 22% efficiency gap in Project Alpha's supply chain tracking model. Suggesting a pivot to peer-to-peer decentralized nodes.
                </p>
                
                <button 
                  onClick={() => handleApplyInsight('project-alpha')}
                  className="bg-background text-foreground hover:opacity-90 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 w-full justify-center shadow-sm mt-2"
                >
                  <Check className="w-4 h-4" />
                  <span>Apply Recommendation</span>
                </button>
              </div>
            </div>
          </section>
      </div>

      {/* Additional Dashboard Rows */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Ventures */}
        <section className="lg:col-span-2 space-y-6">
          <h2 className="font-headline text-lg font-bold text-foreground">Recent Ventures</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ventures.length > 0 ? ventures.slice(0, 4).map(v => (
              <div key={v.id} onClick={() => onSelectVenture(v.id)} className="glass-card p-5 hover:border-brand/30 cursor-pointer transition-colors group relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                   <ChevronRight className="w-5 h-5 text-brand" />
                </div>
                <div className="flex justify-between items-start mb-4 pr-6">
                  <h3 className="font-bold text-base text-foreground group-hover:text-brand transition-colors line-clamp-1">{v.name}</h3>
                  <span className="text-[10px] font-bold tracking-wider px-2 py-1 bg-brand-muted text-brand rounded-md uppercase shrink-0">{v.phase}</span>
                </div>
                <div className="w-full bg-surface-hover h-1.5 rounded-full overflow-hidden">
                  <div className="bg-brand h-full rounded-full transition-all duration-1000" style={{ width: `${v.progress}%` }} />
                </div>
              </div>
            )) : (
               <div className="col-span-2 p-8 text-center text-muted-foreground border border-dashed border-border rounded-xl">
                 No ventures found. Click "New Startup" to begin.
               </div>
            )}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="space-y-6">
          <h2 className="font-headline text-lg font-bold text-foreground">Quick Actions</h2>
          <div className="glass-card p-2 flex flex-col gap-1">
             <button onClick={() => { playTechClick(); setShowCreateModal(true); }} className="w-full text-left px-4 py-3.5 rounded-lg hover:bg-surface-hover transition-colors text-sm font-medium flex items-center gap-3">
               <div className="w-8 h-8 rounded-md bg-brand/10 text-brand flex items-center justify-center shrink-0"><Plus className="w-4 h-4" /></div>
               Deploy New Startup
             </button>
             <button onClick={() => { playTechClick(); onSwitchView('blueprint'); }} className="w-full text-left px-4 py-3.5 rounded-lg hover:bg-surface-hover transition-colors text-sm font-medium flex items-center gap-3">
               <div className="w-8 h-8 rounded-md bg-surface border border-border flex items-center justify-center shrink-0"><Lightbulb className="w-4 h-4 text-muted-foreground" /></div>
               View Blueprints
             </button>
             <button onClick={() => { playTechClick(); onSwitchView('agents'); }} className="w-full text-left px-4 py-3.5 rounded-lg hover:bg-surface-hover transition-colors text-sm font-medium flex items-center gap-3">
               <div className="w-8 h-8 rounded-md bg-surface border border-border flex items-center justify-center shrink-0"><Settings className="w-4 h-4 text-muted-foreground" /></div>
               System Settings
             </button>
          </div>
        </section>
      </div>

      {/* Floating Modal for startup creation */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { playTechClick(); setShowCreateModal(false); }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
            />
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              className="bg-surface w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl relative z-10 border border-border"
            >
              <div className="p-5 border-b border-border-subtle flex justify-between items-center bg-surface">
                <div className="flex items-center gap-2">
                  <div className="bg-brand-muted p-1.5 rounded-md">
                    <Sparkles className="w-4 h-4 text-brand" />
                  </div>
                  <h3 className="font-headline text-base font-bold text-foreground">Initialize New Venture</h3>
                </div>
                <button 
                  onClick={() => { playTechClick(); setShowCreateModal(false); }}
                  className="text-muted-foreground hover:text-foreground transition-colors p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">
                    Venture Name
                  </label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Project Titan"
                    className="w-full bg-background rounded-lg border border-border px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">
                    Core Mission
                  </label>
                  <textarea 
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Summarize the core startup mission..."
                    className="w-full bg-background rounded-lg border border-border px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Operational Phase
                    </label>
                    <select 
                      value={phase}
                      onChange={(e) => setPhase(e.target.value as Venture['phase'])}
                      className="w-full bg-background rounded-lg border border-border px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                    >
                      <option value="Ideation">Ideation</option>
                      <option value="Validation">Validation</option>
                      <option value="Blueprint">Blueprint</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Funding Target Tier
                    </label>
                    <select 
                      value={level}
                      onChange={(e) => setLevel(e.target.value as Venture['level'])}
                      className="w-full bg-background rounded-lg border border-border px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                    >
                      <option value="IDEATION">Pre-Idea (N/A)</option>
                      <option value="PRE-SEED">Pre-Seed</option>
                      <option value="SEED">Seed Stage</option>
                      <option value="SERIES_A">Series A</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button 
                    type="button"
                    onClick={() => { playTechClick(); setShowCreateModal(false); }}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="btn-primary"
                  >
                    Deploy Venture
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
