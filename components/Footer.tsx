import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-12 px-4 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold uppercase tracking-tighter">Kross Garage</h2>
          <p className="text-xs text-neutral-500 mt-2 tracking-widest font-bold text-purple-500">NAGANO / JAPAN</p>
        </div>
        
        <div className="mt-8 md:mt-0 flex gap-8">
            <a href="https://www.instagram.com/kross.garage" target="_blank" rel="noopener noreferrer" className="text-xs text-neutral-600 uppercase tracking-widest cursor-pointer hover:text-white transition-colors">Instagram</a>
            <a href="https://www.youtube.com/@kross.garage14" target="_blank" rel="noopener noreferrer" className="text-xs text-neutral-600 uppercase tracking-widest cursor-pointer hover:text-white transition-colors">YouTube</a>
            <a href="https://www.tiktok.com/@kross.garage14" target="_blank" rel="noopener noreferrer" className="text-xs text-neutral-600 uppercase tracking-widest cursor-pointer hover:text-white transition-colors">TikTok</a>
            <a href="mailto:krossgarage.202614@gmail.com" className="text-xs text-neutral-600 uppercase tracking-widest cursor-pointer hover:text-white transition-colors">Contact</a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <p className="text-[10px] text-neutral-700 uppercase tracking-widest">
          © 2026 Kross Garage. All rights reserved.
        </p>
        <p className="text-[10px] text-neutral-800 tracking-wider">
            親権者による法務・会計管理体制に基づき、安全な取引を保証します
        </p>
      </div>
    </footer>
  );
};