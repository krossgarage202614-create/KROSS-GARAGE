import React from 'react';
import { motion } from 'framer-motion';
import { ImageWithFallback } from '../components/ImageWithFallback';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 bg-black bg-grid">
      <div className="max-w-4xl mx-auto">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
        >
            <h1 className="text-5xl md:text-7xl font-bold uppercase text-white tracking-tighter mb-4">
              About <span className="text-purple-600">Us</span>
            </h1>
            <div className="w-24 h-1 bg-purple-600" />
        </motion.div>

        {/* Founder's Core Message Section */}
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-24 relative"
        >
            <div className="absolute -left-4 -top-8 text-9xl text-purple-900/20 font-serif leading-none select-none">"</div>
            <h2 className="text-2xl md:text-4xl font-bold text-white leading-relaxed tracking-wide relative z-10 mb-8">
                常識にとらわれず、<br />
                いつまでも成長し続ける<br />
                会社でありたい。
            </h2>
            
            <div className="flex flex-col md:flex-row gap-12 items-start border-l-2 border-purple-600 pl-6 md:pl-8">
                <div className="flex-1 space-y-6 text-neutral-300 font-light leading-relaxed">
                    <p>
                        2026年、14歳でKROSS GARAGEを設立。
                        年齢や既存のビジネスモデルといった『常識』の枠を超え、常に進化し、学び、成長し続けることで、誰も見たことがない新しいライフスタイルを提案し続けます。
                    </p>
                    <p className="text-sm text-neutral-400">
                        Established KROSS GARAGE in 2026 at the age of 14. 
                        Transcending the boundaries of age and conventional business models, we continue to evolve, learn, and grow to propose a lifestyle no one has ever seen before.
                    </p>
                    
                    <div className="pt-4">
                        <p className="text-white font-bold text-lg tracking-widest">RIKU HIRAIDE</p>
                        <p className="text-purple-500 text-xs uppercase tracking-widest">President & CEO / 代表取締役社長 平出利空</p>
                    </div>
                </div>
            </div>
        </motion.div>

        {/* Visual Section - Logo */}
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-24 relative w-full border border-white/10 bg-black flex items-center justify-center py-12 md:py-20 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)_inset]"
        >
             {/* Background Grid inside the container for seamless blending */}
             <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
             
             {/* Subtle Radial Gradient behind logo to lift it from black */}
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent opacity-60" />

             {/* 
                NOTE: Please ensure 'logo.png' is placed in the public folder. 
             */}
             <div className="relative z-10 w-full flex justify-center items-center px-8">
                <img 
                    src="/logo.png" 
                    alt="Kross Garage Logo" 
                    sizes="(max-width: 768px) 280px, 400px"
                    loading="lazy"
                    decoding="async"
                    className="w-full max-w-[280px] md:max-w-[400px] h-auto object-contain drop-shadow-[0_0_30px_rgba(147,51,234,0.2)]"
                    onError={(e) => {
                        e.currentTarget.onerror = null; 
                        e.currentTarget.style.opacity = '0.5'; 
                    }}
                />
             </div>
            
            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-20 pointer-events-none" />
            
            <div className="absolute bottom-4 right-4 md:bottom-6 md:right-8 text-right z-30 pointer-events-none">
                <p className="text-white text-[10px] md:text-sm uppercase tracking-[0.3em] font-bold text-purple-100 drop-shadow-md">
                    From Nagano to the World
                </p>
            </div>
        </motion.div>

        {/* Company Profile Grid */}
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="border-t border-white/10 pt-12"
        >
            <h3 className="text-xl font-bold uppercase text-white tracking-widest mb-8">Company Profile</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
                <div>
                    <h4 className="text-purple-500 font-bold uppercase tracking-widest text-xs mb-2">Company Name</h4>
                    <p className="text-white">KROSS GARAGE Inc.</p>
                </div>
                <div>
                    <h4 className="text-purple-500 font-bold uppercase tracking-widest text-xs mb-2">Representative</h4>
                    <p className="text-white">Riku Hiraide (President & CEO)</p>
                    <p className="text-neutral-500 text-sm">平出 利空</p>
                </div>
                <div>
                    <h4 className="text-purple-500 font-bold uppercase tracking-widest text-xs mb-2">Establishment</h4>
                    <p className="text-white">January 2026</p>
                    <p className="text-neutral-500 text-sm">2026年 1月</p>
                </div>
                <div>
                    <h4 className="text-purple-500 font-bold uppercase tracking-widest text-xs mb-2">Headquarters</h4>
                    <p className="text-white">Nagano, Japan</p>
                    <p className="text-neutral-500 text-sm">長野県</p>
                </div>
            </div>
        </motion.div>
      </div>
    </div>
  );
};