import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, ChevronRight, Check, Sparkles, Cpu, Users, Banknote, X } from 'lucide-react';
import { Venture } from '../types';
import { playTechClick, playHumSuccess, playAlarm } from '../utils/sound';

interface ProjectsPageProps {
  ventures: Venture[];
  onSelectVenture: (ventureId: string) => void;
  onAddVenture: (newVenture: Omit<Venture, 'marketViability' | 'infrastructureHealth' | 'executiveSummary'>) => void;
}

export default function ProjectsPage({ ventures, onSelectVenture, onAddVenture }: ProjectsPageProps) {
  const [showCreateModal, setShowCreateModal] = useState(false);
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

    setName('');
    setDescription('');
    setPhase('Ideation');
    setLevel('IDEATION');
    setShowCreateModal(false);
    playHumSuccess();
  };

  return (
    <div className="space-y-8 pb-12 font-body text-foreground">
      <div className="flex justify-between items-center bg-transparent">
        <h2 className="font-headline text-2xl font-bold tracking-tight text-foreground">All Projects</h2>
        <button 
          onClick={() => { playTechClick(); setShowCreateModal(true); }}
          className="btn-primary"
        >
          <Plus className="w-4 h-4" />
          <span>New Startup</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ventures.map((venture) => (
          <motion.div
            key={venture.id}
            whileHover={{ y: -2, scale: 1.01 }}
            onClick={() => { playTechClick(); onSelectVenture(venture.id); }}
            className="glass-card p-6 flex flex-col justify-between h-[220px] cursor-pointer group hover:border-brand/40"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 bg-brand text-brand-foreground rounded-lg flex items-center justify-center font-headline font-bold text-lg shadow-sm">
                  {venture.name.charAt(0)}
                </div>
                <span className="bg-surface text-muted-foreground px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold border border-border">
                  {venture.level.replace('_', ' ')}
                </span>
              </div>
              
              <h3 className="font-headline text-lg font-bold text-foreground group-hover:text-brand transition-colors mb-1">
                {venture.name}
              </h3>
              <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
                {venture.description}
              </p>
            </div>

            <div className="space-y-2 mt-4 pt-4 border-t border-border-subtle">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-muted-foreground">{venture.phase}</span>
                <span className="text-foreground font-semibold">{venture.progress}%</span>
              </div>
              <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
                <div 
                  className="h-full bg-brand rounded-full transition-all duration-500" 
                  style={{ width: `${venture.progress}%` }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Startup Journey Roadmap */}
      <div className="glass-card p-6 md:p-8 relative overflow-hidden mt-8">
        <h2 className="font-headline text-lg font-bold text-foreground mb-8">The Venture Path</h2>
        <div className="relative flex justify-between items-start select-none px-2">
          {/* Progress Connector Line behind */}
          <div className="absolute top-5 left-6 right-6 h-[2px] bg-border -z-10" />
          <div className="absolute top-5 left-6 w-1/3 h-[2px] bg-brand -z-10" />

          {/* Stages */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand flex items-center justify-center text-brand-foreground shadow-sm ring-4 ring-background">
              <Check className="w-5 h-5 stroke-[3px]" />
            </div>
            <span className="text-xs font-medium text-brand text-center">Ideation</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand flex items-center justify-center text-brand-foreground shadow-sm ring-4 ring-brand-muted">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-foreground text-center">Validation</span>
          </div>
          <div className="flex flex-col items-center gap-3 opacity-50">
            <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-muted-foreground border border-border shadow-sm ring-4 ring-background">
              <Cpu className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-muted-foreground text-center">Blueprint</span>
          </div>
          <div className="flex flex-col items-center gap-3 opacity-50">
            <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-muted-foreground border border-border shadow-sm ring-4 ring-background">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-muted-foreground text-center">Team Build</span>
          </div>
          <div className="flex flex-col items-center gap-3 opacity-50">
            <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-muted-foreground border border-border shadow-sm ring-4 ring-background">
              <Banknote className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-muted-foreground text-center">Funding</span>
          </div>
        </div>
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
                  <label className="block text-xs font-semibold text-foreground mb-1.5">Venture Name</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Project Titan"
                    className="w-full bg-background rounded-lg border border-border px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">Core Mission</label>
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
                    <label className="block text-xs font-semibold text-foreground mb-1.5">Operational Phase</label>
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
                    <label className="block text-xs font-semibold text-foreground mb-1.5">Funding Target Tier</label>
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
