import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Briefcase, CreditCard, Bell, Shield, Key, Moon, Monitor, Laptop } from 'lucide-react';

interface SettingsModalProps {
  onClose: () => void;
  initialTab?: 'account' | 'workspace';
}

export default function SettingsModal({ onClose, initialTab = 'account' }: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState<'account' | 'workspace' | 'billing' | 'security'>(initialTab);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-md" 
      />
      
      {/* Modal Content */}
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 10 }}
        className="bg-surface w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl relative z-10 border border-border flex flex-col md:flex-row h-[80vh] md:h-[600px]"
      >
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-[240px] bg-surface-hover/30 border-r border-border shrink-0 p-4 space-y-1 overflow-y-auto">
          <div className="flex items-center justify-between md:hidden mb-4 px-2">
            <h3 className="font-headline font-bold text-foreground">Settings</h3>
            <button onClick={onClose} className="p-1 rounded-md hover:bg-surface-hover text-muted-foreground">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2 hidden md:block mt-2">
            Personal
          </div>
          <button
            onClick={() => setActiveTab('account')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'account' ? 'bg-brand/10 text-brand' : 'text-muted-foreground hover:bg-surface-hover hover:text-foreground'
            }`}
          >
            <User className="w-4 h-4" /> Account Profile
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'security' ? 'bg-brand/10 text-brand' : 'text-muted-foreground hover:bg-surface-hover hover:text-foreground'
            }`}
          >
            <Shield className="w-4 h-4" /> Security
          </button>
          
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2 mt-6 hidden md:block">
            Organization
          </div>
          <button
            onClick={() => setActiveTab('workspace')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'workspace' ? 'bg-brand/10 text-brand' : 'text-muted-foreground hover:bg-surface-hover hover:text-foreground'
            }`}
          >
            <Briefcase className="w-4 h-4" /> Workspace
          </button>
          <button
            onClick={() => setActiveTab('billing')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'billing' ? 'bg-brand/10 text-brand' : 'text-muted-foreground hover:bg-surface-hover hover:text-foreground'
            }`}
          >
            <CreditCard className="w-4 h-4" /> Billing & Plans
          </button>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 bg-background overflow-y-auto relative">
          <div className="absolute top-4 right-4 hidden md:block">
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-surface-hover text-muted-foreground hover:text-foreground transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 md:p-8 max-w-2xl">
            <AnimatePresence mode="wait">
              {/* Account Tab */}
              {activeTab === 'account' && (
                <motion.div
                  key="account"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-8"
                >
                  <div>
                    <h2 className="font-headline text-2xl font-bold text-foreground mb-1">Account Profile</h2>
                    <p className="text-sm text-muted-foreground">Manage your personal information and preferences.</p>
                  </div>
                  
                  <div className="space-y-5">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 bg-brand-muted text-brand rounded-full flex items-center justify-center text-2xl font-bold font-headline border-2 border-brand/20">
                        FD
                      </div>
                      <div>
                        <button className="btn-secondary text-sm px-4 py-2 mb-2">Upload Photo</button>
                        <p className="text-xs text-muted-foreground">JPG, GIF or PNG. Max size of 800K</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1.5">First Name</label>
                        <input type="text" defaultValue="Founder" className="w-full bg-surface rounded-lg border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1.5">Last Name</label>
                        <input type="text" defaultValue="Doe" className="w-full bg-surface rounded-lg border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand" />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1.5">Email Address</label>
                      <input type="email" defaultValue="founder@startup.com" className="w-full bg-surface rounded-lg border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand" />
                    </div>

                    <div className="pt-4 border-t border-border mt-4">
                      <h4 className="text-sm font-semibold text-foreground mb-3">Appearance</h4>
                      <div className="flex gap-4">
                        <button className="flex-1 p-3 border border-border rounded-xl bg-surface flex flex-col items-center gap-2 hover:border-brand/50 transition-colors">
                          <Laptop className="w-5 h-5 text-muted-foreground" />
                          <span className="text-xs font-medium">System</span>
                        </button>
                        <button className="flex-1 p-3 border border-border rounded-xl bg-surface flex flex-col items-center gap-2 hover:border-brand/50 transition-colors">
                          <Monitor className="w-5 h-5 text-muted-foreground" />
                          <span className="text-xs font-medium">Light</span>
                        </button>
                        <button className="flex-1 p-3 border border-brand/50 bg-brand/5 rounded-xl flex flex-col items-center gap-2 transition-colors">
                          <Moon className="w-5 h-5 text-brand" />
                          <span className="text-xs font-medium text-brand">Dark</span>
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 flex justify-end">
                    <button className="btn-primary px-6 py-2">Save Changes</button>
                  </div>
                </motion.div>
              )}

              {/* Workspace Tab */}
              {activeTab === 'workspace' && (
                <motion.div
                  key="workspace"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-8"
                >
                  <div>
                    <h2 className="font-headline text-2xl font-bold text-foreground mb-1">Workspace Preferences</h2>
                    <p className="text-sm text-muted-foreground">Manage your team's autonomous environment.</p>
                  </div>
                  
                  <div className="space-y-5">
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1.5">Workspace Name</label>
                      <input type="text" defaultValue="Acme Corp" className="w-full bg-surface rounded-lg border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand" />
                    </div>
                    
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1.5">Agent Autonomy Level</label>
                      <select className="w-full bg-surface rounded-lg border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand">
                        <option>Supervised (Ask before actions)</option>
                        <option>Standard (Automate research, ask for commits)</option>
                        <option>Full Autonomous (Take action directly)</option>
                      </select>
                      <p className="text-[10px] text-muted-foreground mt-1.5">Controls how much freedom your AI agents have within projects.</p>
                    </div>

                    <div className="pt-4 border-t border-border mt-4 space-y-4">
                      <h4 className="text-sm font-semibold text-foreground">API Integrations</h4>
                      
                      <div className="flex items-center justify-between p-4 border border-border rounded-xl bg-surface">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-[#f6851b]/10 rounded-lg flex items-center justify-center text-[#f6851b]">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z"/></svg>
                          </div>
                          <div>
                            <h5 className="text-sm font-semibold text-foreground">Meta Business</h5>
                            <p className="text-xs text-muted-foreground">Connected for ad metric analysis</p>
                          </div>
                        </div>
                        <button className="text-xs font-medium text-rose-500 hover:text-rose-400">Disconnect</button>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-border rounded-xl bg-surface">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-black dark:bg-white rounded-lg flex items-center justify-center text-white dark:text-black">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.699-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"/></svg>
                          </div>
                          <div>
                            <h5 className="text-sm font-semibold text-foreground">GitHub</h5>
                            <p className="text-xs text-muted-foreground">Not connected</p>
                          </div>
                        </div>
                        <button className="text-xs font-medium text-brand hover:text-brand/80">Connect</button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 flex justify-end">
                    <button className="btn-primary px-6 py-2">Save Preferences</button>
                  </div>
                </motion.div>
              )}

              {/* Security / Billing Mock Tabs */}
              {(activeTab === 'security' || activeTab === 'billing') && (
                <motion.div
                  key="other"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-4"
                >
                  <div>
                    <h2 className="font-headline text-2xl font-bold text-foreground mb-1 capitalize">{activeTab}</h2>
                    <p className="text-sm text-muted-foreground">Manage your {activeTab} settings.</p>
                  </div>
                  <div className="p-8 border border-dashed border-border rounded-xl text-center">
                    <p className="text-muted-foreground text-sm">This module is part of the KAIRO 1.0 Enterprise suite.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </motion.div>
    </div>
  );
}
