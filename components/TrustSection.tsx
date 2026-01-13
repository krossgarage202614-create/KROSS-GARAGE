import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Scale, Landmark, Calculator } from 'lucide-react';

export const TrustSection: React.FC = () => {
  return (
    <section className="bg-neutral-950 py-32 px-4 md:px-12 border-t border-white/10 relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-950/20 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border-l-2 border-purple-600 pl-6 md:pl-12"
        >
            <h2 className="text-3xl md:text-5xl text-white font-bold uppercase mb-8 leading-tight">
                Integrity & <br />
                <span className="text-purple-500">Structural Trust</span>
            </h2>

            <div className="prose prose-invert max-w-none">
                <p className="text-neutral-400 text-lg md:text-xl leading-relaxed font-light mb-12">
                    KROSS GARAGE operates under strict compliance and ethical standards. 
                    We bridge the gap between street culture and professional business execution.
                </p>
                
                <div className="bg-neutral-900/50 border border-white/10 p-8 md:p-10 backdrop-blur-sm relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-purple-600 group-hover:h-full transition-all duration-500" />
                    
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        <div className="flex-1">
                            <h3 className="text-white text-xl font-bold uppercase tracking-widest mb-4 flex items-center gap-3">
                                <Scale className="w-5 h-5 text-purple-500" />
                                Legal & Financial Backing
                            </h3>
                            <p className="text-white/90 text-lg font-medium leading-relaxed mb-4">
                                「親権者による法務サポート、および顧問税理士による厳正な財務管理体制」
                            </p>
                            <p className="text-neutral-400 text-sm leading-relaxed mb-4">
                                KROSS GARAGEは、健全な事業運営のため、親権者による契約面でのバックアップに加え、専門の税理士による会計・財務監査を受けています。これにより、クラウドファンディングの資金やECサイトでの取引における透明性と安全性を完全に保証します。
                            </p>
                            <p className="text-neutral-500 text-xs italic">
                                We ensure sound business operations through parental legal support and strict financial auditing by certified tax accountants. This guarantees complete transparency and safety in all transactions.
                            </p>
                        </div>
                        
                        {/* Visual Icons Grid */}
                        <div className="grid grid-cols-3 gap-4 opacity-50">
                            <div className="flex flex-col items-center justify-center p-4 border border-white/10 rounded">
                                <Landmark className="w-6 h-6 text-white mb-2" />
                                <span className="text-[10px] uppercase tracking-widest">Banking</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-4 border border-white/10 rounded">
                                <ShieldCheck className="w-6 h-6 text-white mb-2" />
                                <span className="text-[10px] uppercase tracking-widest">Legal</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-4 border border-white/10 rounded">
                                <Calculator className="w-6 h-6 text-white mb-2" />
                                <span className="text-[10px] uppercase tracking-widest">Accounting</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
      </div>
    </section>
  );
};