import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, CheckCircle, Copy, FileCheck, Layers, 
  Download, Check 
} from 'lucide-react';
import { playTechClick, playHumSuccess } from '../utils/sound';

export default function ResourcesHUB() {
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  
  // Checklist states
  const [cCorpItems, setCCorpItems] = useState([
    { id: '1', text: 'Select Delaware Registered Agent & secure company address', checked: true },
    { id: '2', text: 'File Certificate of Incorporation with Delaware Secretary of State (SOS)', checked: true },
    { id: '3', text: 'Obtain Federal Employer Identification Number (EIN) from IRS', checked: false },
    { id: '4', text: 'Adopt Corporate Bylaws and assign Initial Board Directors', checked: false },
    { id: '5', text: 'Issue Founder Stock with standard 4-year vesting / 1-year cliff terms', checked: false },
    { id: '6', text: 'File 83(b) election forms with IRS within 30 days of stock assignment', checked: false }
  ]);

  const handleToggleCheck = (id: string) => {
    playTechClick();
    setCCorpItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, checked: !item.checked };
      }
      return item;
    }));
  };

  const handleCopyLink = (textName: string) => {
    playHumSuccess();
    navigator.clipboard.writeText(`https://kairo.ai/framework/${textName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`);
    setSuccessMsg(`Copied template link for "${textName}" to clipboard!`);
    setTimeout(() => {
      setSuccessMsg(null);
    }, 4000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto font-body text-foreground select-none pb-12">
      
      {/* Header Info */}
      <div className="space-y-2">
        <span className="font-mono text-[10px] tracking-widest text-brand uppercase font-bold block mb-1">
          Founders Library // Resource Compilations
        </span>
        <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Startup Resources &amp; Guides Hub
        </h1>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Actionable blueprints, operational filing checklists, and formal venture presentation layouts prepared by Marcus and Cyrus to jumpstart your corporate deployment.
        </p>
      </div>

      <AnimatePresence>
        {successMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 bg-brand/10 border border-brand/30 text-sm rounded-xl flex items-center justify-between text-brand-foreground shadow-sm"
          >
            <span className="font-medium">{successMsg}</span>
            <button onClick={() => setSuccessMsg(null)} className="text-brand-foreground/60 hover:text-brand-foreground transition-colors cursor-pointer p-1">✕</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Card 1: Delaware Incorporation Filing Guide */}
        <div className="glass-card rounded-2xl border border-border overflow-hidden flex flex-col justify-between shadow-sm">
          <div className="p-6 border-b border-border bg-surface flex items-center gap-3">
            <FileCheck className="w-5 h-5 text-brand" />
            <h3 className="font-headline text-base font-bold text-foreground">Delaware C-Corp Filing Checklist</h3>
          </div>
          
          <div className="p-6 md:p-8 space-y-6 bg-background flex-1">
            <p className="text-sm text-muted-foreground leading-relaxed">
              When founding high-growth technology companies, filing a Delaware C-Corporation is the gold-standard framework required by prime venture capital investors. Follow this structured roadmap.
            </p>

            <div className="space-y-3 pt-2">
              {cCorpItems.map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => handleToggleCheck(item.id)}
                  className={`p-4 rounded-xl border flex items-start gap-3.5 cursor-pointer transition-all ${
                    item.checked 
                      ? 'bg-brand-muted border-brand/30 text-foreground shadow-sm' 
                      : 'bg-surface border-border text-muted-foreground hover:border-brand/40'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-md border mt-0.5 flex items-center justify-center shrink-0 transition-colors ${
                    item.checked 
                      ? 'bg-brand border-brand text-brand-foreground' 
                      : 'border-border bg-background'
                  }`}>
                    {item.checked && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                  </div>
                  <span className={`text-sm leading-snug font-medium ${item.checked ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Card 2: Seed Presentation Outline templates */}
        <div className="glass-card rounded-2xl border border-border overflow-hidden flex flex-col justify-between shadow-sm">
          <div className="p-6 border-b border-border bg-surface flex items-center gap-3">
            <Layers className="w-5 h-5 text-brand" />
            <h3 className="font-headline text-base font-bold text-foreground">VC Seed presentation Slide layouts</h3>
          </div>

          <div className="p-6 md:p-8 space-y-6 bg-background flex-1">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Iris has structured the perfect 10-slide brief matching seed-investment narrative standards. Access the dynamic outlining below.
            </p>

            <div className="space-y-4 pt-2">
              {[
                { slide: '1. Cover / Vision', desc: 'Slogan hook + immediate category tag.' },
                { slide: '2. The Problem Catalyst', desc: 'Isolating massive frustration vectors with TAM loss metrics.' },
                { slide: '3. Core Offering (Solution)', desc: 'How your product resolves the bottleneck instantly.' },
                { slide: '4. Competitive Deficiency', desc: 'Feature radars isolating gaps in competitors.' },
                { slide: '5. Technology Edge (Moat)', desc: 'Cyrus core system schematic and proprietary algorithms.' },
                { slide: '6. Pitch Narrative Callouts', desc: 'Recommended seed projections and use of funds.' },
              ].map((item, idx) => (
                <div key={idx} className="p-4 bg-surface border border-border rounded-xl space-y-2 hover:border-brand/40 transition-colors shadow-sm cursor-default">
                  <h4 className="text-sm font-semibold text-foreground">{item.slide}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Corporate Guides List Block */}
      <div className="glass-card p-8 rounded-2xl border border-border space-y-8 bg-background shadow-sm">
        <h3 className="font-headline text-base font-bold text-foreground uppercase tracking-wider border-b border-border pb-4">
          Venture Documents Downloads
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Standard Cayman/Delaware Bylaws', format: 'DOCX // 42KB' },
            { title: 'Stock Purchasevesting Template', format: 'PDF // 110KB' },
            { title: '83(b) Election Assignment Form', format: 'PDF // 32KB' }
          ].map((doc, idx) => (
            <div 
              key={idx}
              className="p-5 bg-surface border border-border rounded-xl flex flex-col justify-between h-[130px] hover:border-brand/40 transition-all group shadow-sm"
            >
              <div>
                <h4 className="text-sm font-bold text-foreground group-hover:text-brand transition-colors line-clamp-2">{doc.title}</h4>
                <p className="text-[10px] font-mono text-muted-foreground font-semibold mt-2 uppercase tracking-wider">{doc.format}</p>
              </div>

              <div className="flex justify-between items-center bg-transparent mt-4 select-none pt-3 border-t border-border">
                <button 
                  type="button"
                  onClick={() => handleCopyLink(doc.title)}
                  className="text-[10px] font-mono font-medium text-brand uppercase hover:underline flex items-center gap-1.5 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Link</span>
                </button>
                <button 
                  type="button"
                  onClick={() => { playHumSuccess(); alert("Download initiated! (Simulation)"); }}
                  className="text-muted-foreground hover:text-brand transition-colors p-1"
                >
                  <Download className="w-4 h-4 cursor-pointer" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
