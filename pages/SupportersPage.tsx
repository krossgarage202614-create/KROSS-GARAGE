import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Mail, ArrowRight } from 'lucide-react';

export const SupportersPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 bg-black bg-grid flex flex-col items-center justify-center">
      <div className="max-w-3xl mx-auto text-center w-full">
        
        {/* Main Title Area */}
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
        >
            <h1 className="text-4xl md:text-6xl font-bold uppercase text-white tracking-tighter mb-6">
              Join Our <span className="text-purple-600">Vision</span>
            </h1>
            <div className="w-24 h-1 bg-purple-600 mx-auto" />
        </motion.div>

        {/* Message Section */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-12"
        >
            <p className="text-lg md:text-2xl text-white font-light leading-relaxed mb-4">
                KROSS GARAGEのビジョンを共に実現する<br className="hidden md:block" />パートナーを募集しています。
            </p>
            <p className="text-neutral-400 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
                We are looking for partners to realize the future of automotive culture together.
            </p>
        </motion.div>

        {/* Action Button Section */}
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mb-16"
        >
            <a 
                href="#" 
                className="group relative inline-flex items-center gap-3 bg-blue-700 hover:bg-blue-600 text-white px-8 md:px-12 py-5 md:py-6 text-sm md:text-lg font-bold tracking-[0.2em] uppercase transition-all duration-300 overflow-hidden shadow-[0_0_30px_rgba(29,78,216,0.3)] hover:shadow-[0_0_50px_rgba(29,78,216,0.6)]"
            >
                <span className="relative z-10">Support on Cloudfunding</span>
                <ExternalLink className="w-4 h-4 md:w-5 md:h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                
                {/* Button Shine Effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
            </a>
            
            <p className="mt-4 text-[10px] text-neutral-500 uppercase tracking-widest">
                External Link to Crowdfunding Platform
            </p>
        </motion.div>

        {/* Contact Section */}
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="border-t border-white/10 pt-10 w-full max-w-xl mx-auto"
        >
            <div className="flex flex-col items-center gap-4">
                <span className="text-xs text-purple-500 uppercase tracking-[0.3em] font-bold mb-2">Inquiries</span>
                
                <p className="text-neutral-400 text-sm mb-4 tracking-wider text-center">
                    今後のプロジェクト進捗やリターンに関するお問い合わせはこちらまで
                </p>
                
                <a 
                    href="mailto:krossgarage.202614@gmail.com" 
                    className="flex flex-col md:flex-row items-center gap-3 text-lg md:text-xl font-mono text-white hover:text-purple-400 transition-colors border-b border-transparent hover:border-purple-400 pb-1"
                >
                    <Mail className="w-5 h-5" />
                    <span>krossgarage.202614@gmail.com</span>
                </a>
                
                <span className="text-xs text-neutral-500 font-bold tracking-widest mt-1">
                    KROSS GARAGE 代表窓口
                </span>
            </div>
        </motion.div>

      </div>
    </div>
  );
};