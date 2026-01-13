import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center bg-black overflow-hidden bg-grid">
      
      {/* Background radial gradient for subtle depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent opacity-50 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="z-10 text-center px-4"
      >
        <div className="mb-4 inline-block border-b border-purple-600 pb-1">
          <span className="text-purple-400 tracking-[0.5em] text-xs md:text-sm font-bold uppercase">
            Est. 2026 // Nagano
          </span>
        </div>
        
        <h1 className="text-6xl md:text-9xl font-bold text-white tracking-tighter uppercase leading-none mix-blend-difference">
          KROSS<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500">
            GARAGE
          </span>
        </h1>
        
        <p className="mt-6 text-neutral-400 text-sm md:text-lg tracking-widest max-w-lg mx-auto font-light">
          MINIMAL LUXURY AUTOMOTIVE DESIGN
        </p>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-[10px] md:text-xs text-purple-500 uppercase tracking-[0.3em] animate-pulse font-semibold">
          Scroll to Ignite
        </span>
        <ChevronDown className="text-white/50 animate-bounce w-5 h-5" />
      </motion.div>
      
      {/* Decorative Lines */}
      <div className="absolute left-10 top-0 bottom-0 w-[1px] bg-white/5 hidden md:block" />
      <div className="absolute right-10 top-0 bottom-0 w-[1px] bg-white/5 hidden md:block" />
    </section>
  );
};