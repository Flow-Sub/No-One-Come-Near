
import React from 'react';

export const Footer: React.FC = () => (
  <footer className="bg-black text-white pt-20 px-8 md:px-16 overflow-hidden">
    <div className="max-w-screen-2xl mx-auto">
      <div className="flex justify-between items-center py-12 border-t border-white/5">
        <p className="text-white/30 text-[9px] font-bold uppercase tracking-widest">© 2024 Cubixn Systems. AI Driven IT Architecture.</p>
        <div className="flex gap-8 text-white/30 text-[9px] font-bold uppercase tracking-widest">
          <a href="#" className="hover:text-purple-400 transition-colors">Documentation</a>
          <a href="#" className="hover:text-purple-400 transition-colors">Privacy</a>
        </div>
      </div>
      <div className="flex justify-center items-center w-full overflow-hidden">
        <h2 className="cubixn-logo-large text-white flex items-center justify-center pb-4 select-none whitespace-nowrap">
          <span className="logo-pill !bg-purple-600 block shrink-0" style={{ transform: 'translateY(-0.05em)' }}></span>
          <span className="leading-none">UBIXN</span>
        </h2>
      </div>
    </div>
  </footer>
);
