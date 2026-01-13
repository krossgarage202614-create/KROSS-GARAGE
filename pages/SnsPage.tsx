import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Youtube, ArrowUpRight } from 'lucide-react';

// Custom TikTok Icon (Music Note style)
const TikTok = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const socialLinks = [
    { name: 'Instagram', icon: Instagram, id: '@kross.garage', url: 'https://www.instagram.com/kross.garage' },
    { name: 'YouTube', icon: Youtube, id: '@kross.garage14', url: 'https://www.youtube.com/@kross.garage14' },
    { name: 'TikTok', icon: TikTok, id: '@kross.garage14', url: 'https://www.tiktok.com/@kross.garage14' },
];

export const SnsPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 bg-black bg-grid flex flex-col items-center">
      <div className="w-full max-w-2xl">
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
        >
            <h1 className="text-4xl md:text-6xl font-bold uppercase text-white tracking-tighter mb-4">
              Connect <span className="text-purple-600">With Us</span>
            </h1>
            <p className="text-neutral-500 tracking-widest text-sm uppercase">Follow our latest builds and drops</p>
        </motion.div>

        <div className="space-y-4">
            {socialLinks.map((social, index) => (
                <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex items-center justify-between bg-neutral-900/30 border border-white/10 p-6 hover:bg-neutral-800/50 hover:border-purple-600/50 transition-all duration-300 group"
                >
                    <div className="flex items-center gap-6">
                        <div className="p-3 bg-black border border-white/5 rounded-full group-hover:text-purple-500 transition-colors">
                            <social.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-white font-bold uppercase tracking-wider">{social.name}</h3>
                            <p className="text-neutral-500 text-xs font-mono">{social.id}</p>
                        </div>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-neutral-600 group-hover:text-white transition-colors" />
                </motion.a>
            ))}
        </div>
      </div>
    </div>
  );
};