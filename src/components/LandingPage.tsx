import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle2, TrendingUp, Target, Search, Users, Shield, Zap, Sparkles, ChevronDown, Moon, Sun, Play } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: (mode: 'login' | 'signup') => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function LandingPage({ onGetStarted, theme, toggleTheme }: LandingPageProps) {
  // We're keeping the theme prop and toggle to satisfy the request,
  // but the styling is optimized for "Deep dark mode".
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
  };

  // Particles for hero background
  const connectionParticles = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: 15 + Math.random() * 20,
    delay: Math.random() * 5
  }));

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-brand selection:text-brand-foreground font-body">
      


      {/* Hero Section */}
      <section className="relative min-h-screen px-6 flex flex-col items-center justify-center overflow-hidden border-b border-border-subtle bg-background">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 flex items-center justify-center opacity-15">
            <span className="text-[25vw] font-headline font-black blur-md select-none text-brand">OS 1.0</span>
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(125,211,252,0.05)_0%,transparent_70%)]" />
          <svg className="absolute inset-0 w-full h-full opacity-20">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-brand-muted" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
          {connectionParticles.map(p => (
            <motion.div
              key={p.id}
              className="absolute w-1 h-1 bg-brand rounded-full blur-[1px]"
              initial={{ x: `${p.x}vw`, y: `${p.y}vh`, opacity: 0 }}
              animate={{ 
                x: `${p.x + (Math.random() * 20 - 10)}vw`, 
                y: `${p.y - 30}vh`, 
                opacity: [0, 0.5, 0] 
              }}
              transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }}
            />
          ))}
        </div>

        <motion.div 
          variants={containerVariants} 
          initial="hidden" 
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-5xl relative z-10 w-full h-screen flex flex-col items-center justify-center text-center"
        >
          {/* Top Logo and KAIRO Text */}
          <motion.div variants={itemVariants} className="flex flex-col items-center justify-center relative z-10">
            <div className="absolute bottom-[100%] mb-2 w-32 h-32 sm:w-40 sm:h-40 text-foreground drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
              <svg viewBox="0 0 100 100" className="w-full h-full text-foreground" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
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
            <span className="font-headline font-black text-7xl sm:text-[10rem] tracking-tighter leading-none drop-shadow-[0_0_30px_rgba(255,255,255,0.1)] text-foreground">KAIRO</span>
          </motion.div>
          
          <div className="absolute bottom-12 left-0 right-0 w-full flex flex-col items-center px-6">
            <motion.h1 variants={itemVariants} className="text-base md:text-xl font-medium tracking-tight font-headline mb-2 leading-[1.3] text-muted-foreground/70 max-w-4xl">
              Build Your Startup With An Entire AI Founding Team
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-[11px] md:text-xs text-muted-foreground/50 max-w-2xl mx-auto mb-8 leading-relaxed">
              Validate ideas, analyze markets, simulate investors, build roadmaps, and create investor-ready startups — faster than ever.
            </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <button onClick={() => onGetStarted('signup')} className="w-full sm:w-auto text-base font-medium bg-brand text-brand-foreground px-8 py-4 rounded-xl shadow-[0_0_20px_rgba(125,211,252,0.2)] hover:shadow-[0_0_35px_rgba(125,211,252,0.4)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
              Start Building <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => onGetStarted('login')} className="w-full sm:w-auto text-base font-medium bg-surface text-foreground border border-border px-8 py-4 rounded-xl hover:bg-surface-hover hover:border-brand/30 transition-all flex items-center justify-center gap-2">
              <Play className="w-4 h-4" fill="currentColor" /> Watch Demo
            </button>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Slide 2: Ecosystem Diagram */}
      <section className="relative min-h-screen py-32 px-6 flex flex-col items-center justify-center overflow-hidden border-b border-border-subtle bg-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(125,211,252,0.05)_0%,transparent_60%)]" />

        <motion.div 
          variants={containerVariants} 
          initial="hidden" 
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-6xl relative z-10 w-full flex flex-col items-center"
        >
          {/* Headline & Supporting Text */}
          <div className="text-center mb-16 md:mb-24 relative z-20">
            <h2 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-foreground mb-4 drop-shadow-sm">Meet Your AI Founding Team</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              A dedicated team of specialized AI agents working synchronously like real co-founders.
            </p>
          </div>

          {/* Interconnected Ecosystem Visual */}
          <motion.div 
            variants={itemVariants} 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-full max-w-5xl mx-auto aspect-square md:aspect-[21/9] flex items-center justify-center scale-90 md:scale-100"
          >
            {/* Connection Lines (SVG) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible" viewBox="0 0 1000 400">
              <defs>
                <linearGradient id="lineGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="50%" stopColor="#7DD3FC" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              <motion.path 
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.6 }}
                transition={{ duration: 3, delay: 1, ease: "easeInOut" }}
                d="M500 200 L150 100 M500 200 L850 100 M500 200 L150 300 M500 200 L850 300 M500 200 L500 40" 
                stroke="url(#lineGlow)" strokeWidth="1.5" fill="none" filter="url(#glow)"
              />
              {/* Animated particles along lines */}
              <motion.circle r="3" fill="#ffffff" filter="url(#glow)">
                <animateMotion dur="3s" repeatCount="indefinite" path="M500 200 L150 100" />
              </motion.circle>
              <motion.circle r="3" fill="#ffffff" filter="url(#glow)">
                <animateMotion dur="3.5s" repeatCount="indefinite" path="M500 200 L850 100" />
              </motion.circle>
              <motion.circle r="3" fill="#ffffff" filter="url(#glow)">
                <animateMotion dur="2.8s" repeatCount="indefinite" path="M500 200 L150 300" />
              </motion.circle>
              <motion.circle r="3" fill="#ffffff" filter="url(#glow)">
                <animateMotion dur="3.2s" repeatCount="indefinite" path="M500 200 L850 300" />
              </motion.circle>
              <motion.circle r="3" fill="#ffffff" filter="url(#glow)">
                <animateMotion dur="2.5s" repeatCount="indefinite" path="M500 200 L500 40" />
              </motion.circle>
            </svg>

            {/* Center Node (KAIRO) */}
            <div className="absolute z-20 p-8 rounded-3xl bg-surface/80 backdrop-blur-xl border border-border shadow-[0_0_80px_rgba(125,211,252,0.2)] flex flex-col items-center justify-center scale-125">
              <div className="absolute inset-0 bg-[#7DD3FC]/10 rounded-3xl animate-pulse blur-xl" />
              <div className="w-20 h-20 bg-gradient-to-br from-[#7DD3FC] to-blue-500 rounded-full flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(125,211,252,0.5)] relative">
                {/* 5-connected nodes logo */}
                <svg viewBox="0 0 100 100" className="w-10 h-10 text-background" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M50 20 L80 50 L50 80 L20 50 Z" />
                  <path d="M50 20 L65 50 L50 80" />
                  <path d="M20 50 L65 50" />
                  <circle cx="50" cy="20" r="3" fill="currentColor" stroke="none" />
                  <circle cx="80" cy="50" r="3" fill="currentColor" stroke="none" />
                  <circle cx="50" cy="80" r="3" fill="currentColor" stroke="none" />
                  <circle cx="20" cy="50" r="3" fill="currentColor" stroke="none" />
                  <circle cx="65" cy="50" r="3" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <span className="font-headline font-black text-2xl tracking-tighter text-foreground relative z-10">KAIRO</span>
            </div>

            {/* 5 Agent Nodes around center */}
            {[
              { pos: "top-[10%] left-[2%]", name: "Vera", role: "Product Validator", desc: "Deep problem & solution validation" },
              { pos: "top-[10%] right-[2%]", name: "Marcus", role: "Market Analyst", desc: "Market sizing and demand research" },
              { pos: "bottom-[10%] left-[2%]", name: "Cyrus", role: "Technical CTO", desc: "MVP architecture and roadmaps" },
              { pos: "bottom-[10%] right-[2%]", name: "Iris", role: "Investor Relations", desc: "Investment readiness & pitching" },
              { pos: "-top-[5%] left-[50%] -translate-x-1/2", name: "Nova", role: "Strategy Lead", desc: "Overall alignment and execution" },
            ].map((agent, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.5 + (i * 0.1) }}
                className={`absolute ${agent.pos} z-10 p-5 rounded-2xl bg-surface/80 backdrop-blur-md border border-border flex items-center gap-4 hover:border-brand/50 hover:shadow-[0_15px_40px_-10px_rgba(125,211,252,0.15)] hover:bg-surface-hover transition-all duration-300 cursor-default hover:-translate-y-2 group w-[280px]`}
              >
                <div className="w-12 h-12 shrink-0 rounded-full bg-[#7DD3FC]/10 border border-[#7DD3FC]/30 flex items-center justify-center group-hover:bg-[#7DD3FC]/20 transition-colors">
                  <Users className="w-5 h-5 text-[#7DD3FC]" />
                </div>
                <div className="flex flex-col text-left">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-bold text-lg font-headline text-foreground tracking-tight">{agent.name}</span>
                    <span className="text-[10px] uppercase tracking-wider text-brand font-semibold">{agent.role}</span>
                  </div>
                  <span className="text-xs text-muted-foreground leading-snug">{agent.desc}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Why Startups Fail Section */}
      <section className="py-32 px-6 relative bg-background border-b border-border-subtle">
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold font-headline mb-6 tracking-tight">Why Most Startups Fail</h2>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              90% of startups fail due to poor validation, weak research, or lack of investor readiness. KAIRO fixes this.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Poor Validation", desc: "Building a product nobody wants because the problem wasn't deeply validated with real users.", icon: Target },
              { title: "Weak Market Research", desc: "Failing to understand the total addressable market and actual competitor landscape.", icon: Search },
              { title: "Investor Readiness", desc: "Approaching investors without a solid revenue model or technical roadmap.", icon: TrendingUp }
            ].map((item, i) => (
              <div key={i} className="glass-card p-10 bg-surface border-border hover:border-brand/40 hover:bg-surface-hover hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-brand/10 flex items-center justify-center mb-8 border border-brand/20">
                  <item.icon className="w-7 h-7 text-brand" />
                </div>
                <h3 className="text-2xl font-bold font-headline mb-4 text-foreground tracking-tight">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-base">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Your AI Team Section */}
      <section className="py-32 px-6 relative overflow-hidden bg-background border-b border-border-subtle">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-2/5">
              <h2 className="text-3xl md:text-5xl font-bold font-headline mb-6 tracking-tight text-foreground">Meet Your AI <br/>Founding Team</h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                You're no longer building alone. KAIRO gives you a dedicated team of specialized AI agents working together like real co-founders.
              </p>
              <ul className="space-y-4">
                {['24/7 Availability', 'Cross-agent collaboration', 'Deep domain expertise'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-medium text-foreground">
                    <CheckCircle2 className="w-5 h-5 text-brand" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="lg:w-3/5 grid sm:grid-cols-2 gap-4">
              {[
                { name: "Vera", role: "Product Validator", desc: "Validates your core hypothesis." },
                { name: "Marcus", role: "Market Analyst", desc: "Analyzes TAM and competitors." },
                { name: "Cyrus", role: "Technical CTO", desc: "Builds actionable roadmaps." },
                { name: "Iris", role: "Investor Relations", desc: "Prepares your pitch deck." },
                { name: "Nova", role: "Strategic Advisor", desc: "Orchestrates the big picture." },
              ].map((agent, i) => (
                <div key={i} className="glass-card p-6 flex flex-col gap-4 border border-border hover:border-brand/40 hover:-translate-y-1 hover:bg-brand/[0.02] transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-brand/10 border border-brand/20">
                      <Users className="w-6 h-6 text-brand" />
                    </div>
                    <div>
                      <h4 className="font-bold font-headline text-lg text-foreground">{agent.name}</h4>
                      <p className="text-xs uppercase tracking-wider text-brand font-medium">{agent.role}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{agent.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 px-6 bg-background border-b border-border-subtle">
        <div className="max-w-6xl mx-auto w-full">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold font-headline mb-4 tracking-tight">Everything You Need To Build</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Startup Validation", desc: "Rigorous testing of your core hypothesis and assumptions." },
              { title: "Competitor Analysis", desc: "Deep dive into existing solutions, market gaps, and your moats." },
              { title: "Revenue Models", desc: "Strategic pricing, financial projections, and business modeling." },
              { title: "MVP Planning", desc: "Actionable technical architecture and step-by-step roadmaps." },
              { title: "Risk Analysis", desc: "Identifying vulnerabilities and risks before they break you." },
              { title: "Blueprint Generation", desc: "A comprehensive exportable business plan ready for investors." }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl bg-surface border border-border hover:border-brand/30 hover:bg-surface-hover transition-all duration-300 group cursor-default">
                <Shield className="w-6 h-6 text-brand mb-5 opacity-80 group-hover:opacity-100 transition-opacity" />
                <h4 className="font-bold text-lg mb-3 text-foreground tracking-tight">{feature.title}</h4>
                <p className="text-base text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA & Footer Wrapper */}
      <div className="min-h-screen flex flex-col relative overflow-hidden bg-background">
        {/* Subtle Interconnected Node Pattern */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
            <defs>
              <pattern id="cta-nodes" width="120" height="120" patternUnits="userSpaceOnUse">
                <path d="M60 20 L100 60 L60 100 L20 60 Z" fill="none" stroke="currentColor" strokeWidth="1" className="text-[#7DD3FC]"/>
                <path d="M60 20 L75 60 L60 100" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-[#7DD3FC]"/>
                <path d="M20 60 L75 60" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-[#7DD3FC]"/>
                <circle cx="60" cy="20" r="2" fill="currentColor" className="text-[#7DD3FC]" />
                <circle cx="100" cy="60" r="2" fill="currentColor" className="text-[#7DD3FC]" />
                <circle cx="60" cy="100" r="2" fill="currentColor" className="text-[#7DD3FC]" />
                <circle cx="20" cy="60" r="2" fill="currentColor" className="text-[#7DD3FC]" />
                <circle cx="75" cy="60" r="2" fill="currentColor" className="text-[#7DD3FC]" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cta-nodes)" />
          </svg>
        </div>

        {/* Engaging Background Animations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <motion.div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7DD3FC]/5 rounded-full blur-[100px]"
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[120px]"
            animate={{ 
              scale: [1, 1.3, 1],
              x: [0, 40, 0],
              y: [0, -40, 0],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
          
          {/* Subtle floating particles for life */}
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[#7DD3FC] rounded-full blur-[1px]"
              initial={{ 
                x: `${Math.random() * 100}vw`, 
                y: `${Math.random() * 100}vh`, 
                opacity: 0 
              }}
              animate={{ 
                y: [null, `${Math.random() * -20}vh`],
                opacity: [0, Math.random() * 0.3 + 0.1, 0]
              }}
              transition={{ 
                duration: Math.random() * 10 + 10, 
                repeat: Infinity, 
                ease: "linear",
                delay: Math.random() * 5
              }}
            />
          ))}
        </div>
        
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(125,211,252,0.08)_0%,transparent_60%)] pointer-events-none z-0" />
        
        {/* CTA Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 relative z-10 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto w-full flex flex-col items-center text-center bg-surface/60 backdrop-blur-md border border-border rounded-3xl p-10 md:p-16 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]"
          >
            <h2 className="text-5xl md:text-7xl font-bold font-headline mb-8 tracking-tighter text-foreground drop-shadow-md leading-tight">Stop Guessing. <br/>Start Building.</h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Join founders using KAIRO to turn raw ideas into venture-backed startups.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto">
              <button onClick={() => onGetStarted('signup')} className="w-full sm:w-auto text-lg font-bold bg-brand text-brand-foreground px-10 py-5 rounded-2xl shadow-[0_0_30px_rgba(125,211,252,0.15)] hover:shadow-[0_0_50px_rgba(125,211,252,0.3)] hover:-translate-y-1 hover:brightness-110 transition-all duration-300">
                Create Free Account
              </button>
              <button onClick={() => onGetStarted('login')} className="w-full sm:w-auto text-lg font-bold bg-surface text-foreground border border-border px-10 py-5 rounded-2xl hover:bg-surface-hover hover:border-brand/50 hover:shadow-[0_10px_30px_-10px_rgba(125,211,252,0.1)] transition-all duration-300">
                Log in to Workspace
              </button>
            </div>
          </motion.div>
        </div>

        {/* Footer inside the full-screen wrapper */}
        <footer className="py-8 w-full text-center text-sm text-muted-foreground/60 relative z-10 border-t border-border bg-background/50 backdrop-blur-md">
          <p>&copy; {new Date().getFullYear()} KAIRO OS. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
