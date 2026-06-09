import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles, Building2, Rocket, Briefcase, ChevronRight, Eye } from 'lucide-react';

interface AuthFlowProps {
  onComplete: () => void;
  initialMode?: 'login' | 'signup';
}

type AuthMode = 'login' | 'signup';
type SignupStep = 'basic' | 'security' | 'idea' | 'stage' | 'workspace' | 'welcome';

export default function AuthFlow({ onComplete, initialMode = 'login' }: AuthFlowProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [signupStep, setSignupStep] = useState<SignupStep>('basic');

  const nextStep = (step: SignupStep) => setSignupStep(step);

  return (
    <div className="min-h-screen bg-background text-foreground flex overflow-hidden">
      
      {/* Left side: Branding / Storytelling (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-surface border-r border-border relative flex-col justify-between p-12 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />
        
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-8 h-8">
            <svg viewBox="0 0 100 100" className="w-full h-full text-foreground">
              <path d="M50 10 L90 85 L10 85 Z" fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round"/>
              <path d="M50 40 L70 75 L30 75 Z" fill="currentColor" />
            </svg>
          </div>
          <span className="font-headline font-bold text-xl tracking-tight">KAIRO</span>
        </div>

        <div className="relative z-10 max-w-lg">
          <motion.h2 
            key={mode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold font-headline mb-6"
          >
            {mode === 'login' 
              ? "Welcome back to your workspace." 
              : "Let's build something extraordinary."}
          </motion.h2>
          <motion.p 
            key={`${mode}-desc`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            {mode === 'login'
              ? "Your AI Founding Team has been analyzing market data while you were away. Log in to see the latest insights."
              : "Set up your workspace and let KAIRO deploy your dedicated AI agents. From raw idea to investor-ready blueprint."}
          </motion.p>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            System Operational
          </div>
        </div>
      </div>

      {/* Right side: Forms */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md relative">
          
          <AnimatePresence mode="wait">
            
            {/* LOGIN FORM */}
            {mode === 'login' && (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="mb-10 text-center lg:text-left">
                  <h1 className="text-3xl font-bold font-headline mb-2">Log in</h1>
                  <p className="text-muted-foreground">Enter your details to access KAIRO.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-foreground/80">Email</label>
                    <input type="email" placeholder="founder@startup.com" className="w-full px-4 py-3 rounded-lg border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-foreground/10 transition-all" />
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-sm font-medium text-foreground/80">Password</label>
                      <a href="#" className="text-xs text-muted-foreground hover:text-foreground">Forgot password?</a>
                    </div>
                    <input type="password" placeholder="••••••••" className="w-full px-4 py-3 rounded-lg border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-foreground/10 transition-all" />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input type="checkbox" id="remember" className="rounded border-border text-foreground focus:ring-foreground/10" />
                  <label htmlFor="remember" className="text-sm text-muted-foreground">Remember me for 30 days</label>
                </div>

                <div className="space-y-3 pt-2">
                  <button onClick={onComplete} className="btn-primary w-full py-3">
                    Log in
                  </button>
                  <button onClick={onComplete} className="btn-secondary w-full py-3 flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Continue with Google
                  </button>
                </div>

                <div className="text-center text-sm text-muted-foreground pt-6 border-t border-border-subtle">
                  Don't have an account?{' '}
                  <button onClick={() => setMode('signup')} className="font-medium text-foreground hover:underline">
                    Create Account
                  </button>
                </div>
              </motion.div>
            )}

            {/* SIGNUP FORM */}
            {mode === 'signup' && (
              <motion.div
                key="signup"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Steps Header */}
                <div className="flex items-center gap-2 mb-8 text-sm">
                  {['basic', 'security', 'idea', 'stage', 'workspace', 'welcome'].map((s, i) => {
                    const steps = ['basic', 'security', 'idea', 'stage', 'workspace', 'welcome'];
                    const currentIndex = steps.indexOf(signupStep);
                    const isActive = i <= currentIndex;
                    return (
                      <React.Fragment key={s}>
                        <div className={`h-1.5 flex-1 rounded-full ${isActive ? 'bg-foreground' : 'bg-border'}`} />
                      </React.Fragment>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  {signupStep === 'basic' && (
                    <motion.div key="basic" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
                      <div>
                        <h2 className="text-2xl font-bold font-headline mb-2">Create Account</h2>
                        <p className="text-muted-foreground">Register to access your AI Founding Team.</p>
                      </div>

                      <div className="space-y-8">
                        {/* PERSONAL INFO */}
                        <div className="space-y-4">
                          <h3 className="text-xs font-bold text-brand uppercase tracking-wider">Personal Info</h3>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium mb-1.5 text-foreground/80">First Name *</label>
                              <input type="text" placeholder="First" className="w-full px-4 py-3 rounded-lg border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all" />
                            </div>
                            <div>
                              <label className="block text-sm font-medium mb-1.5 text-foreground/80">Last Name</label>
                              <input type="text" placeholder="Last" className="w-full px-4 py-3 rounded-lg border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all" />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium mb-1.5 text-foreground/80">Date of Birth</label>
                              <input type="text" placeholder="DD/MM/YYYY" className="w-full px-4 py-3 rounded-lg border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all" />
                            </div>
                            <div>
                              <label className="block text-sm font-medium mb-1.5 text-foreground/80">Gender</label>
                              <select defaultValue="" className="w-full px-4 py-3 rounded-lg border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all text-foreground appearance-none">
                                <option value="" disabled hidden>Select</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="non-binary">Non-binary</option>
                                <option value="prefer-not-to-say">Prefer not to say</option>
                              </select>
                            </div>
                          </div>
                        </div>

                        {/* CONTACT DETAILS */}
                        <div className="space-y-4">
                          <h3 className="text-xs font-bold text-brand uppercase tracking-wider">Contact Details</h3>
                          <div>
                            <label className="block text-sm font-medium mb-1.5 text-foreground/80">Email Address *</label>
                            <input type="email" placeholder="you@company.com" className="w-full px-4 py-3 rounded-lg border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-1.5 text-foreground/80">Phone Number</label>
                            <div className="flex gap-2">
                              <div className="flex items-center gap-2 px-3 py-3 rounded-lg border border-border bg-surface w-24 shrink-0 justify-center">
                                <span>🇮🇳</span>
                                <span className="text-sm">+91</span>
                              </div>
                              <input type="tel" placeholder="98765 43210" className="w-full px-4 py-3 rounded-lg border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all" />
                            </div>
                          </div>
                        </div>
                      </div>

                      <button onClick={() => nextStep('security')} className="btn-primary w-full py-4 text-sm font-bold tracking-wider">
                        Continue <ChevronRight className="w-4 h-4 ml-1 inline-block" />
                      </button>
                    </motion.div>
                  )}

                  {signupStep === 'security' && (
                    <motion.div key="security" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
                      <div>
                        <h2 className="text-2xl font-bold font-headline mb-2">Secure Account</h2>
                        <p className="text-muted-foreground">Set up a strong password for your workspace.</p>
                      </div>

                      <div className="space-y-8">
                        {/* SECURITY */}
                        <div className="space-y-4">
                          <h3 className="text-xs font-bold text-brand uppercase tracking-wider">Security</h3>
                          <div className="grid grid-cols-1 gap-4">
                            <div className="relative">
                              <label className="block text-sm font-medium mb-1.5 text-foreground/80">Password *</label>
                              <input type="password" placeholder="Min. 8 characters" className="w-full px-4 py-3 rounded-lg border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all" />
                              <button className="absolute right-3 top-[38px] text-muted-foreground hover:text-foreground">
                                <Eye className="w-5 h-5" />
                              </button>
                            </div>
                            <div className="relative">
                              <label className="block text-sm font-medium mb-1.5 text-foreground/80">Confirm Password *</label>
                              <input type="password" placeholder="Re-enter password" className="w-full px-4 py-3 rounded-lg border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all" />
                              <button className="absolute right-3 top-[38px] text-muted-foreground hover:text-foreground">
                                <Eye className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* TERMS */}
                        <div className="flex items-start gap-3 pt-2">
                          <input type="checkbox" id="terms" className="mt-1 rounded border-border text-brand focus:ring-brand/50 bg-surface shrink-0" />
                          <label htmlFor="terms" className="text-sm text-muted-foreground leading-snug">
                            I accept the <a href="#" className="text-brand hover:underline">Terms of Service</a> and <a href="#" className="text-brand hover:underline">Privacy Policy</a>
                          </label>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button onClick={() => nextStep('basic')} className="btn-secondary px-4 py-4">Back</button>
                        <button onClick={() => nextStep('idea')} className="btn-primary flex-1 py-4 text-sm font-bold tracking-wider">
                          REGISTER ACCOUNT
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {signupStep === 'idea' && (
                    <motion.div key="idea" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                      <div>
                        <h2 className="text-2xl font-bold font-headline mb-2">Your Startup Idea</h2>
                        <p className="text-muted-foreground">What are you building? Don't worry, you can change this later.</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Project Name</label>
                        <input type="text" placeholder="e.g. Kairo AI" className="w-full px-4 py-3 rounded-lg border border-border bg-surface mb-4" />
                        
                        <label className="block text-sm font-medium mb-1.5">Elevator Pitch (Optional)</label>
                        <textarea placeholder="Describe your idea in a sentence..." className="w-full px-4 py-3 rounded-lg border border-border bg-surface h-24 resize-none" />
                      </div>
                      <div className="flex gap-3">
                        <button onClick={() => nextStep('basic')} className="btn-secondary px-4 py-3">Back</button>
                        <button onClick={() => nextStep('stage')} className="btn-primary flex-1 py-3">
                          Continue <ChevronRight className="w-4 h-4 ml-1" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {signupStep === 'stage' && (
                    <motion.div key="stage" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                      <div>
                        <h2 className="text-2xl font-bold font-headline mb-2">Current Stage</h2>
                        <p className="text-muted-foreground">Where are you in your journey?</p>
                      </div>
                      <div className="space-y-3">
                        {[
                          { icon: Sparkles, title: "Just an Idea", desc: "I haven't built anything yet." },
                          { icon: Building2, title: "Validation Phase", desc: "Talking to users, gathering feedback." },
                          { icon: Rocket, title: "Building MVP", desc: "Currently developing the first version." },
                          { icon: Briefcase, title: "Early Revenue", desc: "Launched and getting initial traction." }
                        ].map((s, i) => (
                          <div key={i} onClick={() => nextStep('workspace')} className="p-4 rounded-xl border border-border bg-surface hover:border-foreground/30 hover:bg-surface-hover cursor-pointer transition-all flex items-center gap-4">
                            <div className="p-2 bg-foreground/5 rounded-lg"><s.icon className="w-5 h-5 text-foreground" /></div>
                            <div>
                              <h4 className="font-bold text-sm">{s.title}</h4>
                              <p className="text-xs text-muted-foreground">{s.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <button onClick={() => nextStep('idea')} className="btn-secondary w-full py-3 mt-4">Back</button>
                    </motion.div>
                  )}

                  {signupStep === 'workspace' && (
                    <motion.div key="workspace" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6 text-center py-8">
                      <div className="w-16 h-16 rounded-2xl bg-brand text-brand-foreground flex items-center justify-center mx-auto mb-6">
                        <svg className="w-8 h-8 animate-spin" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ animationDuration: '3s' }}>
                          <path d="M12 2V6M12 18V22M6 12H2M22 12H18M19.0711 4.92893L16.2426 7.75736M7.75736 16.2426L4.92893 19.0711M19.0711 19.0711L16.2426 16.2426M7.75736 7.75736L4.92893 4.92893" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                      </div>
                      <h2 className="text-2xl font-bold font-headline mb-2">Creating Workspace</h2>
                      <p className="text-muted-foreground max-w-xs mx-auto">Allocating dedicated servers and spinning up your AI Founding Team...</p>
                      
                      {/* Auto-advance logic for demo */}
                      {setTimeout(() => nextStep('welcome'), 2500) && null}
                    </motion.div>
                  )}

                  {signupStep === 'welcome' && (
                    <motion.div key="welcome" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="space-y-6 text-center py-8">
                      <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto mb-6">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <h2 className="text-3xl font-bold font-headline mb-2">Welcome to KAIRO</h2>
                      <p className="text-muted-foreground max-w-xs mx-auto mb-8">Your workspace is ready. Your AI agents are online and waiting for instructions.</p>
                      <button onClick={onComplete} className="btn-primary w-full py-3 text-lg">
                        Enter Workspace <ArrowRight className="w-5 h-5 ml-2" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {(signupStep === 'basic' || signupStep === 'security') && (
                  <div className="text-center text-sm text-muted-foreground pt-6 border-t border-border-subtle mt-8">
                    Already registered?{' '}
                    <button onClick={() => setMode('login')} className="font-medium text-brand hover:underline inline-flex items-center gap-1">
                      &larr; Sign in
                    </button>
                  </div>
                )}
              </motion.div>
            )}

          </AnimatePresence>
          
        </div>
      </div>
    </div>
  );
}
