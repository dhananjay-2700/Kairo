import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface IntroSequenceProps {
  onComplete: () => void;
}

export default function IntroSequence({ onComplete }: IntroSequenceProps) {
  const [scene, setScene] = useState(1);

  useEffect(() => {
    // 0s to 1.5s: Ambient floating particles (scene 1)
    const t1 = setTimeout(() => setScene(2), 1500); // 1.5s: Particles converge & Logo forms
    const t2 = setTimeout(() => setScene(3), 3800); // 3.8s: "KAIRO" text fades in
    const t3 = setTimeout(() => setScene(4), 4800); // 4.8s: Settle pulse + subtext fades in
    const t4 = setTimeout(() => onComplete(), 6000); // 6.0s: Smooth crossfade to Hero section

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  // Generate particles only once
  const [particles] = useState(() => {
    const numParticles = 80; // Higher density
    return Array.from({ length: numParticles }).map((_, i) => {
      const angle = (i / numParticles) * Math.PI * 2;
      const distance = 80 + Math.random() * 300;
      return {
        id: i,
        startX: Math.cos(angle) * distance,
        startY: Math.sin(angle) * distance,
        size: Math.random() * 2 + 1.5,
        colorClass: Math.random() > 0.3 ? 'bg-brand' : 'bg-foreground',
      };
    });
  });

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] w-screen h-screen bg-background flex items-center justify-center overflow-hidden"
    >
      {/* Subtle ambient light */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.03, 0.08, 0.03],
          }}
          transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
          className="w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full blur-[120px] bg-brand absolute"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full w-full">
        
        {/* Floating Particles Converging */}
        <AnimatePresence>
          {scene < 2 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {particles.map((p) => (
                <motion.div
                  key={p.id}
                  initial={{ x: p.startX, y: p.startY, opacity: 0 }}
                  animate={{ 
                    x: p.startX + (Math.random() * 40 - 20), 
                    y: p.startY + (Math.random() * 40 - 20), 
                    opacity: [0, Math.random() * 0.4 + 0.2, 0] 
                  }}
                  exit={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                  transition={{ 
                    duration: 4 + Math.random() * 3, 
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                  className={`absolute rounded-full shadow-[0_0_10px_rgba(125,211,252,0.5)] backdrop-blur-sm ${p.colorClass}`}
                  style={{ width: p.size, height: p.size }}
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Central Logo & Text Group */}
        <AnimatePresence>
          {scene >= 2 && (
            <motion.div
              key="logo-group"
              initial={{ scale: 0.8, opacity: 0, filter: "blur(10px)" }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                filter: "blur(0px)"
              }}
              transition={{ 
                duration: 1.8, 
                ease: [0.16, 1, 0.3, 1] // Snappy but extremely smooth entrance
              }}
              className="flex flex-col items-center justify-center relative"
            >
              {/* Soft Logo Glow Build-up */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 0.8, scale: 1 }}
                transition={{ duration: 1.8, delay: 0.2 }}
                className="absolute top-[20%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 bg-brand/15 rounded-full blur-[50px] pointer-events-none"
              />

              {/* Minimal 5-node Geometric Logo */}
              <div className="relative w-28 h-28 flex items-center justify-center text-foreground drop-shadow-[0_0_20px_rgba(125,211,252,0.3)]">
                <svg viewBox="0 0 100 100" className="w-full h-full text-foreground" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <motion.g
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.8, ease: "easeInOut" }}
                  >
                    {/* Connections */}
                    <path d="M50 20 L80 50 L50 80 L20 50 Z" />
                    <path d="M50 20 L65 50 L50 80" />
                    <path d="M20 50 L65 50" />
                    
                    {/* Nodes */}
                    <circle cx="50" cy="20" r="3" fill="currentColor" stroke="none" />
                    <circle cx="80" cy="50" r="3" fill="currentColor" stroke="none" />
                    <circle cx="50" cy="80" r="3" fill="currentColor" stroke="none" />
                    <circle cx="20" cy="50" r="3" fill="currentColor" stroke="none" />
                    <circle cx="65" cy="50" r="3" fill="currentColor" stroke="none" />
                  </motion.g>
                </svg>
              </div>

              {/* Text Group Container */}
              <div className="flex flex-col items-center justify-center mt-6 h-[80px] relative">
                {/* KAIRO Headline */}
                <AnimatePresence>
                  {scene >= 3 && (
                    <motion.h1
                      initial={{ opacity: 0, y: 15, scale: 0.95, filter: "blur(5px)" }}
                      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                      className="text-5xl md:text-6xl font-bold tracking-[0.08em] font-headline text-foreground"
                    >
                      KAIRO
                    </motion.h1>
                  )}
                </AnimatePresence>

                {/* Sub-tagline */}
                <AnimatePresence>
                  {scene >= 4 && (
                    <motion.p 
                      initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute top-full mt-3 text-xs md:text-sm tracking-[0.25em] text-brand font-bold uppercase whitespace-nowrap"
                    >
                      Your AI Founding Team
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Final settle subtle pulse/glow */}
        <AnimatePresence>
          {scene === 4 && (
             <motion.div
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 1.2, ease: "easeOut" }}
               className="absolute top-[20%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand/10 rounded-full blur-[60px] pointer-events-none"
             />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

