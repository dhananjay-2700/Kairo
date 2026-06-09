import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, ShieldCheck, Search, Cpu, TrendingUp, Settings, 
  Lightbulb, Users, Banknote, HelpCircle, X, Check,
  Plus, ArrowRight, HeartHandshake, Eye, Star, Info, Bell, Menu,
  CheckCircle, Sun, Moon, LogOut, User
} from 'lucide-react';

import IntroSequence from './components/IntroSequence';
import LandingPage from './components/LandingPage';
import AuthFlow from './components/AuthFlow';
import WorkspaceDashboard from './components/WorkspaceDashboard';
import ProjectWorkspaceDetail from './components/ProjectWorkspaceDetail';
import BlueprintGenerator from './components/BlueprintGenerator';
import AgentsWarRoom from './components/AgentsWarRoom';
import ResourcesHUB from './components/ResourcesHUB';
import SettingsModal from './components/SettingsModal';
import ProjectsPage from './components/ProjectsPage';

import { INITIAL_VENTURES, INITIAL_AGENTS } from './data';
import { Venture } from './types';

type AppState = 'intro' | 'landing' | 'auth' | 'app';
type ViewState = 'home' | 'workspace' | 'agents' | 'blueprint' | 'resources';

export default function App() {
  const [appState, setAppState] = useState<AppState>('intro');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedVentureId, setSelectedVentureId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Dropdown states
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Settings Modal State
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [settingsTab, setSettingsTab] = useState<'account' | 'workspace'>('account');

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('kairo-theme');
    return (saved as 'dark' | 'light') || 'dark';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const [ventures, setVentures] = useState<Venture[]>(INITIAL_VENTURES);

  const handleToggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('kairo-theme', nextTheme);
  };

  const handleSelectVenture = (vId: string) => {
    setSelectedVentureId(vId);
    setCurrentView('workspace');
  };

  const handleAddVenture = (newV: Omit<Venture, 'marketViability' | 'infrastructureHealth' | 'executiveSummary'>) => {
    const fullVenture: Venture = {
      ...newV,
      marketViability: 60 + Math.floor(Math.random() * 20),
      infrastructureHealth: {
        coreEngine: 80 + Math.floor(Math.random() * 15),
        aiPipelines: 40 + Math.floor(Math.random() * 40)
      },
      executiveSummary: `This venture concept has been registered for evaluation. Active simulations are mapping initial metrics around target cohort personas, microservices spec sheets, and risk forecasts matching standard failure files.`
    };
    setVentures(prev => [fullVenture, ...prev]);
  };

  const handleApplyRecommendation = (ventureId: string) => {
    setVentures(prev => prev.map(v => {
      if (v.id === ventureId) {
        return {
          ...v,
          progress: Math.min(100, v.progress + 6),
          marketViability: Math.min(100, v.marketViability + 4),
          infrastructureHealth: {
            coreEngine: Math.min(100, v.infrastructureHealth.coreEngine + 3),
            aiPipelines: Math.min(100, v.infrastructureHealth.aiPipelines + 12)
          },
          executiveSummary: v.executiveSummary + " Suggested decentralized P2P optimization applied. API dispatch metrics and consensus latency models updated (+12%)."
        };
      }
      return v;
    }));
  };

  const handleUpdateViability = (ventureId: string, diff: number) => {
    setVentures(prev => prev.map(v => {
      if (v.id === ventureId) {
        return {
          ...v,
          marketViability: Math.min(100, v.marketViability + diff)
        };
      }
      return v;
    }));
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-body relative selection:bg-brand selection:text-brand-foreground">
      
      <AnimatePresence mode="wait">
        {appState === 'intro' && (
          <IntroSequence key="intro" onComplete={() => setAppState('landing')} />
        )}
        
        {appState === 'landing' && (
          <LandingPage 
            key="landing"
            onGetStarted={(mode) => {
              setAuthMode(mode);
              setAppState('auth');
            }} 
            theme={theme}
            toggleTheme={handleToggleTheme}
          />
        )}

        {appState === 'auth' && (
          <AuthFlow key="auth" onComplete={() => setAppState('app')} initialMode={authMode} />
        )}
      </AnimatePresence>

      {appState === 'app' && (
        <motion.div key="app" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="min-h-screen flex flex-col">
          
          {/* Polished Top Navigation */}
          <nav className="fixed top-0 w-full z-40 bg-surface/95 backdrop-blur-xl border-b border-border-subtle h-16 transition-colors">
            <div className="max-w-7xl mx-auto px-6 h-full flex justify-between items-center relative">
              
              {/* Logo (Left aligned) */}
              <div className="flex items-center select-none">
                <button 
                  onClick={() => { setCurrentView('home'); setSelectedVentureId(null); }}
                  className="font-headline font-extrabold text-2xl tracking-tight flex items-center gap-3 hover:opacity-80 transition-opacity"
                >
                  <div className="w-7 h-7 flex items-center justify-center">
                    <svg viewBox="0 0 100 100" className="w-full h-full text-foreground" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M50 15 L85 50 L50 85 L15 50 Z" />
                      <path d="M50 15 L65 50 L50 85" />
                      <path d="M15 50 L65 50" />
                      <circle cx="50" cy="15" r="4" fill="currentColor" stroke="none" />
                      <circle cx="85" cy="50" r="4" fill="currentColor" stroke="none" />
                      <circle cx="50" cy="85" r="4" fill="currentColor" stroke="none" />
                      <circle cx="15" cy="50" r="4" fill="currentColor" stroke="none" />
                      <circle cx="65" cy="50" r="4" fill="currentColor" stroke="none" />
                    </svg>
                  </div>
                  KAIRO
                </button>
              </div>

              {/* Desktop Nav Links (Perfectly Centered) */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-8 font-medium text-sm">
                {[
                  { id: 'workspace', label: 'Projects' },
                  { id: 'agents', label: 'Agents' },
                  { id: 'blueprint', label: 'Blueprints' },
                  { id: 'resources', label: 'Resources' },
                ].map((tab) => {
                  const isActive = currentView === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => { 
                        setCurrentView(tab.id as any); 
                        setSelectedVentureId(null);
                      }}
                      className={`transition-colors cursor-pointer ${
                        isActive 
                          ? 'text-brand font-semibold drop-shadow-sm' 
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Action Utilities */}
              <div className="flex items-center gap-4 select-none relative">
                
                {/* Search Toggle */}
                <button 
                  onClick={() => { setShowSearch(!showSearch); setShowNotifications(false); setShowUserMenu(false); }}
                  className="text-muted-foreground hover:text-foreground hidden sm:block transition-colors"
                >
                  <Search className="w-4.5 h-4.5" />
                </button>

                {/* Search Input Popover */}
                <AnimatePresence>
                  {showSearch && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-12 right-20 w-64 bg-surface border border-border shadow-2xl rounded-xl p-2 z-50"
                    >
                      <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-2.5 text-muted-foreground" />
                        <input 
                          type="text" 
                          autoFocus
                          placeholder="Search Kairo..." 
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full bg-background border border-border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-brand/50 text-foreground"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button 
                  onClick={handleToggleTheme}
                  className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  title="Toggle theme"
                >
                  {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
                </button>

                {/* Notifications Toggle */}
                <button 
                  onClick={() => { setShowNotifications(!showNotifications); setShowSearch(false); setShowUserMenu(false); }}
                  className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer relative"
                >
                  <Bell className="w-4.5 h-4.5" />
                  <span className="absolute top-0 right-0 w-2 h-2 bg-brand rounded-full border-2 border-background" />
                </button>

                {/* Notifications Popover */}
                <AnimatePresence>
                  {showNotifications && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-12 right-12 w-80 bg-surface border border-border shadow-2xl rounded-xl overflow-hidden z-50"
                    >
                      <div className="p-4 border-b border-border bg-background flex justify-between items-center">
                        <h4 className="font-headline font-bold text-sm text-foreground">Notifications</h4>
                        <button className="text-xs text-brand hover:underline">Mark all read</button>
                      </div>
                      <div className="max-h-64 overflow-y-auto">
                        <div className="p-4 border-b border-border hover:bg-surface-hover cursor-pointer transition-colors">
                          <p className="text-sm text-foreground"><strong>Marcus</strong> completed the market analysis for "Nexus AI".</p>
                          <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                        </div>
                        <div className="p-4 hover:bg-surface-hover cursor-pointer transition-colors">
                          <p className="text-sm text-foreground">System update: <strong>KAIRO 1.1</strong> deployed.</p>
                          <p className="text-xs text-muted-foreground mt-1">1 day ago</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* User Menu Toggle */}
                <div 
                  onClick={() => { setShowUserMenu(!showUserMenu); setShowSearch(false); setShowNotifications(false); }}
                  className="h-8 w-8 rounded-full overflow-hidden border border-border bg-surface shrink-0 ml-2 cursor-pointer hover:border-brand/50 transition-colors"
                >
                  <img 
                    alt="Profile" 
                    referrerPolicy="no-referrer"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLEnJWfKGu7MJpD2ZjWq6IiRIeHRnWL0ldOYIFtUuTB-fzIegkL2N7f6_DO5zV91G8wthkL1tzOyamNBPmA98rO3b4a3t41_uVYdoAbnF-k8puaSbnqinxIsJ-8CRzkL0vA9vgj9-Dx4nq_QTNBD7ykrnBTrKW3vLq2J2NA8GcvhaS3VFOChO5JyzbwDIc770wrCy_N6tTJ5afEgqoFdHsdn0j7t-oU5NcqDIdx21L1Q-4CyiB_VXlRCMp6zzH0PavmL0dvdZP6BH8"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* User Menu Popover */}
                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-12 right-0 w-56 bg-surface border border-border shadow-2xl rounded-xl overflow-hidden z-50"
                    >
                      <div className="p-4 border-b border-border bg-background">
                        <p className="font-headline font-bold text-sm text-foreground">Founder Profile</p>
                        <p className="text-xs text-muted-foreground">founder@kairo.ai</p>
                      </div>
                      <div className="p-2">
                        <button 
                          onClick={() => {
                            setSettingsTab('account');
                            setShowSettingsModal(true);
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-foreground hover:bg-surface-hover rounded-lg transition-colors"
                        >
                          <User className="w-4 h-4" /> Account Settings
                        </button>
                        <button 
                          onClick={() => {
                            setSettingsTab('workspace');
                            setShowSettingsModal(true);
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-foreground hover:bg-surface-hover rounded-lg transition-colors"
                        >
                          <Settings className="w-4 h-4" /> Workspace Preferences
                        </button>
                        <div className="h-px bg-border my-2" />
                        <button 
                          onClick={() => { setAppState('landing'); setShowUserMenu(false); }}
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-rose-500 hover:bg-surface-hover rounded-lg transition-colors"
                        >
                          <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button 
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden text-muted-foreground hover:text-foreground transition-colors ml-2"
                >
                  <Menu className="w-5 h-5" />
                </button>
              </div>
            </div>
          </nav>

          {/* Subviews Container */}
          <div className="pt-16 flex-1 bg-background">
            {currentView === 'home' && (
              <div className="px-6 py-8 max-w-7xl mx-auto">
                <WorkspaceDashboard 
                  ventures={ventures}
                  agents={INITIAL_AGENTS}
                  onSelectVenture={handleSelectVenture}
                  onAddVenture={handleAddVenture}
                  onApplyRecommendation={handleApplyRecommendation}
                  onSwitchView={setCurrentView}
                />
              </div>
            )}

            {currentView === 'workspace' && (
              <div className="px-6 py-8 max-w-7xl mx-auto">
                {selectedVentureId ? (
                  <ProjectWorkspaceDetail 
                    venture={ventures.find(v => v.id === selectedVentureId) || ventures[0]}
                    agents={INITIAL_AGENTS}
                    onBack={() => { setSelectedVentureId(null); }}
                    onUpdateViability={handleUpdateViability}
                  />
                ) : (
                  <ProjectsPage 
                    ventures={ventures}
                    onSelectVenture={handleSelectVenture}
                    onAddVenture={handleAddVenture}
                  />
                )}
              </div>
            )}

            {currentView === 'agents' && (
              <div className="px-6 py-8 max-w-7xl mx-auto">
                <AgentsWarRoom agents={INITIAL_AGENTS} />
              </div>
            )}

            {currentView === 'blueprint' && (
              <div className="px-6 py-8 max-w-7xl mx-auto">
                <BlueprintGenerator />
              </div>
            )}

            {currentView === 'resources' && (
              <div className="px-6 py-8 max-w-7xl mx-auto">
                <ResourcesHUB />
              </div>
            )}
          </div>

        </motion.div>
      )}

      {/* Render Settings Modal Globally */}
      <AnimatePresence>
        {showSettingsModal && (
          <SettingsModal 
            initialTab={settingsTab} 
            onClose={() => setShowSettingsModal(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
