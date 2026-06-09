import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, Search, Cpu, TrendingUp, Settings, HelpCircle, 
  Terminal, Sparkles, Send, Brain, Eye, UserCheck, X, Check, EyeOff
} from 'lucide-react';
import { Agent, ChatMessage } from '../types';
import { playTechClick, playHumSuccess, playProcessingTick, playAlarm } from '../utils/sound';

interface AgentsWarRoomProps {
  agents: Agent[];
}

export default function AgentsWarRoom({ agents }: AgentsWarRoomProps) {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [panelChat, setPanelChat] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typingAgents, setTypingAgents] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Populate with introductory collective message
    setMessages([
      {
        id: '1',
        sender: 'system',
        text: 'You have entered the KAIRO Advisory Board Boardroom. Ask a collective question to receive multi-persona synthesis.',
        timestamp: '11:00 AM'
      },
      {
        id: '1a',
        sender: 'agent',
        agentId: 'marcus',
        text: "Command center active. Marcus here. How can we optimize your market vector?",
        timestamp: '11:01 AM'
      }
    ]);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typingAgents]);

  const handleSendMessage = () => {
    if (!panelChat.trim()) return;

    playTechClick();
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: panelChat,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setPanelChat('');

    // Simulate multi-agent dialogue!
    const textLower = panelChat.toLowerCase();
    let responders: string[] = [];

    if (textLower.includes('raise') || textLower.includes('money') || textLower.includes('funding')) {
      responders = ['iris', 'vera', 'marcus'];
    } else if (textLower.includes('build') || textLower.includes('code') || textLower.includes('tech') || textLower.includes('architecture')) {
      responders = ['cyrus', 'otto', 'vera'];
    } else {
      // Pick random 2-3 agents
      responders = ['marcus', 'cyrus', 'iris'];
    }

    // Trigger sequential typing simulation
    responders.forEach((agentId, index) => {
      const agentObj = agents.find(a => a.id === agentId);
      if (!agentObj) return;

      setTimeout(() => {
        setTypingAgents(prev => [...prev, agentObj.name]);
      }, 400 + index * 1000);

      setTimeout(() => {
        setTypingAgents(prev => prev.filter(name => name !== agentObj.name));
        playHumSuccess();

        let replyText = "Understood. Let me look closer into matching constraints.";
        if (agentId === 'iris') {
          replyText = "To unlock early seed checks, compile a pristine 10-slide brief focusing heavily on early user feedback and TAM validation.";
        } else if (agentId === 'cyrus') {
          replyText = "Let us prioritize deploying an API-driven core framework using Node.js or Rust first, keeping cloud server footprints under $100/mo.";
        } else if (agentId === 'vera') {
          replyText = "Be careful. 42% of peer companies in our baseline failures database collapsed due to prematurely scaling marketing budgets without a steady referral rate.";
        } else if (agentId === 'marcus') {
          replyText = "My indicators recommend targeting small regional logistics operators rather than entering high-barrier legacy enterprise deals initially.";
        } else if (agentId === 'otto') {
          replyText = "Operational priority: File Delaware C-Corp registrations, establish Vesting cliffs on equity, and set clean monthly sprint milestones.";
        }

        const agentMsg: ChatMessage = {
          id: (Date.now() + 10 + index).toString(),
          sender: 'agent',
          agentId,
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, agentMsg]);
      }, 1800 + index * 1500);
    });
  };

  const statusColors = {
    Idle: 'bg-muted-foreground/10 text-muted-foreground border-border',
    Live: 'bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20',
    Analyzing: 'bg-amber-100 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-500/20 animate-pulse',
    Synthesizing: 'bg-cyan-100 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-200 dark:border-cyan-500/20',
    Refining: 'bg-rose-100 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-500/20'
  };

  return (
    <div className="space-y-8 font-body text-foreground select-none pb-12">
      
      {/* Overview Intro */}
      <div className="space-y-2">
        <span className="font-mono text-[10px] tracking-widest text-brand uppercase font-bold block mb-1">
          Founders Council // Meet the Team
        </span>
        <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-foreground animate-fade-in">
          Your AI Founding Advisory Council
        </h1>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Meet your specialized, cross-functional partners. Select any leader to inspect their operational bio, historical weights, or activate the advisory boardroom console below.
        </p>
      </div>

      {/* Grid of 5 Agents Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
        {agents.map((agent) => {
          // Resolve core Icon
          let IconComp = ShieldCheck;
          if (agent.id === 'marcus') IconComp = Search;
          if (agent.id === 'cyrus') IconComp = Cpu;
          if (agent.id === 'iris') IconComp = TrendingUp;
          if (agent.id === 'otto') IconComp = Settings;

          const isSelected = selectedAgent?.id === agent.id;

          return (
            <motion.div
              key={agent.id}
              whileHover={{ y: -4 }}
              onClick={() => { playTechClick(); setSelectedAgent(agent); }}
              className={`glass-card p-5 rounded-xl border flex flex-col justify-between h-[280px] transition-all cursor-pointer relative overflow-hidden group ${
                isSelected ? 'border-brand shadow-lg ring-1 ring-brand' : 'border-border hover:border-brand/50'
              }`}
            >
              {/* Subtle light pulse background */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand/5 rounded-bl-full pointer-events-none group-hover:bg-brand/10 transition-colors duration-300" />
              
              <div>
                {/* Custom shaped Hexagon icon with background */}
                <div className={`w-14 h-14 bg-surface border border-border text-foreground agent-hexagon flex items-center justify-center mb-5 shadow-sm group-hover:border-brand group-hover:text-brand transition-colors duration-300`}>
                  <IconComp className="w-6 h-6" />
                </div>

                <div className="space-y-1">
                  <h3 className="font-headline text-base font-bold text-foreground group-hover:text-brand transition-colors">
                    {agent.name}
                  </h3>
                  <p className="text-[10px] font-mono uppercase tracking-widest font-semibold text-muted-foreground">
                    {agent.role}
                  </p>
                </div>

                <p className="text-[11px] text-muted-foreground line-clamp-3 mt-3 leading-relaxed">
                  {agent.description}
                </p>
              </div>

              {/* Status indicator on bottom */}
              <div className="pt-3 border-t border-border mt-4 flex justify-between items-center bg-transparent">
                <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full border ${statusColors[agent.status]} font-medium`}>
                  {agent.status}
                </span>
                <span className="text-[10px] font-medium text-brand/70 uppercase flex items-center gap-1 group-hover:underline opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>inspect</span>
                  <span>→</span>
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Advisory board Boardroom Console Integration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
        
        {/* Collective Advisory Console (8 columns) */}
        <div className="lg:col-span-8 glass-card rounded-2xl border border-border h-[550px] flex flex-col justify-between overflow-hidden shadow-sm">
          
          {/* Console Header */}
          <div className="p-4 border-b border-border bg-surface flex justify-between items-center z-10">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-brand" />
              <span className="font-headline text-sm font-bold text-foreground tracking-wide">Collective Advisor Council Console</span>
            </div>
            <span className="text-[10px] font-semibold bg-brand-muted text-brand border border-brand/20 px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
              active BOARDROOM
            </span>
          </div>

          {/* Conversation Feed */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-background/50">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              const isSystem = msg.sender === 'system';
              const agentObj = agents.find(a => a.id === msg.agentId);

              if (isSystem) {
                return (
                  <div key={msg.id} className="text-center my-4">
                    <span className="inline-block text-[10px] font-medium text-muted-foreground bg-surface border border-border shadow-sm px-4 py-1.5 rounded-full uppercase">
                      {msg.text}
                    </span>
                  </div>
                );
              }

              return (
                <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1.5`}>
                  {!isUser && (
                    <span className="text-[10px] font-semibold text-brand uppercase tracking-wider flex items-center gap-1.5 px-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                      {agentObj?.name} // {agentObj?.role}
                    </span>
                  )}
                  
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed max-w-[85%] shadow-sm ${
                    isUser 
                      ? 'bg-brand text-brand-foreground rounded-tr-sm' 
                      : 'bg-surface text-foreground rounded-tl-sm border border-border'
                    }`}
                  >
                    <p>{msg.text}</p>
                  </div>

                  <span className="text-[10px] text-muted-foreground font-medium px-1">
                    {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {typingAgents.length > 0 && (
              <div className="space-y-2 block">
                {typingAgents.map((name, idx) => (
                  <div key={idx} className="flex flex-col items-start space-y-1 block animate-pulse">
                    <span className="text-[10px] font-medium text-muted-foreground px-1">
                      {name} is drafting technical recommendation...
                    </span>
                    <div className="p-3 bg-surface border border-border rounded-2xl rounded-tl-sm flex items-center gap-1.5 shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div ref={scrollRef} />
          </div>

          {/* Quick suggestions questions bar */}
          <div className="px-5 py-3 border-t border-border bg-surface flex flex-wrap gap-2 text-sm select-none z-10">
            <span className="text-muted-foreground font-medium text-[11px] mt-2 mr-1 uppercase tracking-wider">PRESET:</span>
            <button 
              onClick={() => { playTechClick(); setPanelChat("How do we raise seed capital soon?"); }}
              className="bg-background hover:bg-surface-hover px-3 py-1.5 rounded-lg border border-border text-xs text-foreground font-medium transition-colors shadow-sm cursor-pointer"
            >
              Raise Seed Capital?
            </button>
            <button 
              onClick={() => { playTechClick(); setPanelChat("What is our first technical build step?"); }}
              className="bg-background hover:bg-surface-hover px-3 py-1.5 rounded-lg border border-border text-xs text-foreground font-medium transition-colors shadow-sm cursor-pointer"
            >
              First Tech Build Step?
            </button>
          </div>

          {/* Input Panel */}
          <div className="p-4 border-t border-border bg-surface z-10">
            <div className="relative flex items-center">
              <input 
                type="text"
                value={panelChat}
                onChange={(e) => setPanelChat(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendMessage();
                }}
                placeholder="Submit general question to ALL Active Advisors..."
                className="w-full bg-background rounded-xl border border-border text-sm text-foreground placeholder:text-muted-foreground pl-4 pr-12 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all shadow-sm"
              />
              <button 
                onClick={handleSendMessage}
                className="absolute right-2 p-2 rounded-lg bg-brand text-brand-foreground hover:opacity-90 transition-opacity cursor-pointer shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Sidebar: Selected inspect details card (4 columns) */}
        <aside className="lg:col-span-4 space-y-6 flex flex-col h-full bg-transparent">
          
          <AnimatePresence mode="wait">
            {selectedAgent ? (
              <motion.div
                key={selectedAgent.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card rounded-2xl border border-brand/30 bg-surface p-6 md:p-8 space-y-6 flex-1 flex flex-col justify-between shadow-xl relative"
              >
                {/* Close Button */}
                <button 
                  onClick={() => { playTechClick(); setSelectedAgent(null); }}
                  className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors cursor-pointer p-1"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 bg-background border border-border text-foreground agent-hexagon flex items-center justify-center shrink-0 shadow-sm`}>
                      {selectedAgent.id === 'vera' && <ShieldCheck className="w-6 h-6" />}
                      {selectedAgent.id === 'marcus' && <Search className="w-6 h-6" />}
                      {selectedAgent.id === 'cyrus' && <Cpu className="w-6 h-6" />}
                      {selectedAgent.id === 'iris' && <TrendingUp className="w-6 h-6" />}
                      {selectedAgent.id === 'otto' && <Settings className="w-6 h-6" />}
                    </div>
                    
                    <div>
                      <h4 className="font-headline text-xl font-bold text-foreground leading-tight">
                        {selectedAgent.name}
                      </h4>
                      <p className="text-[10px] font-mono tracking-widest uppercase text-muted-foreground font-semibold mt-1">
                        {selectedAgent.role}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-3">
                    <span className="text-[10px] font-medium text-brand uppercase tracking-wider block">
                      Diagnostic Profile
                    </span>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {selectedAgent.detailedBio}
                    </p>
                  </div>

                  <div className="space-y-2 pt-4 border-t border-border">
                    <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider block">
                      Current Advisory Action
                    </span>
                    <p className="text-sm font-mono text-foreground bg-surface-hover p-4 rounded-xl border border-border leading-relaxed shadow-sm">
                      &gt; {selectedAgent.currentAction || "Idle"}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-border mt-4 text-center select-none">
                  <button 
                    onClick={() => { 
                      playTechClick(); 
                      setPanelChat(`Direct message to ${selectedAgent.name}: What is our primary priority today?`);
                    }}
                    className="w-full btn-secondary py-3 text-sm cursor-pointer"
                  >
                    <UserCheck className="w-4 h-4" />
                    <span>Ping {selectedAgent.name}</span>
                  </button>
                </div>

              </motion.div>
            ) : (
              <div className="glass-card rounded-2xl border border-border border-dashed p-8 space-y-5 text-center justify-center items-center flex-1 flex flex-col py-16 bg-surface-hover">
                <div className="w-16 h-16 rounded-full bg-surface border border-border flex items-center justify-center mb-2 shadow-sm">
                  <Brain className="w-8 h-8 text-muted-foreground opacity-50" />
                </div>
                <div className="space-y-2 max-w-[220px]">
                  <p className="font-headline text-sm font-bold text-foreground">No Advisor Selected</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Select an advisory council leader from the grid above to view their specialized diagnostic profile.
                  </p>
                </div>
              </div>
            )}
          </AnimatePresence>

        </aside>

      </div>

    </div>
  );
}
