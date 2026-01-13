import React from 'react';
import { motion } from 'framer-motion';

export const LoginPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4 flex items-center justify-center bg-black bg-grid">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-neutral-900/30 backdrop-blur-sm border border-white/10 p-8 md:p-12 relative"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-600 to-transparent" />
        
        <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold uppercase text-white mb-2 tracking-tighter">Member Login</h2>
            <p className="text-neutral-500 text-xs uppercase tracking-[0.3em]">Access Your Garage</p>
        </div>

        <form className="space-y-8">
            <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-neutral-400 block">User ID</label>
                <input 
                    type="text" 
                    className="w-full bg-black border border-white/10 text-white p-4 focus:outline-none focus:border-purple-600 transition-colors font-mono tracking-wider"
                    placeholder="ENTER ID"
                />
            </div>
            <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-neutral-400 block">Password</label>
                <input 
                    type="password" 
                    className="w-full bg-black border border-white/10 text-white p-4 focus:outline-none focus:border-purple-600 transition-colors font-mono tracking-wider"
                    placeholder="••••••••"
                />
            </div>

            <button className="w-full bg-purple-600 text-white py-4 text-sm font-bold uppercase tracking-[0.2em] hover:bg-purple-500 transition-all duration-300">
                Login
            </button>
        </form>

        <div className="mt-8 text-center">
            <a href="#" className="text-[10px] text-neutral-600 hover:text-white uppercase tracking-widest transition-colors border-b border-transparent hover:border-white/20 pb-1">
                Forgot Credentials?
            </a>
        </div>
      </motion.div>
    </div>
  );
};