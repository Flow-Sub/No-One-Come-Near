
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useSound } from '../hooks/useSound';

export const Navbar: React.FC<{ active: boolean }> = ({ active }) => {
  const { playTick, playClick } = useSound();

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-8 md:px-16 transition-all duration-1000 delay-1000 ${active ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
      <a 
        href="#hero" 
        className="text-white text-2xl font-bold tracking-tight mix-blend-difference cursor-pointer"
        onMouseEnter={playTick}
        onClick={playClick}
      >
        Cubixn
      </a>
      <div className="flex items-center space-x-12">
        <div className="hidden md:flex space-x-8 text-white/80 text-sm font-medium mix-blend-difference">
          {['vision', 'services', 'portfolio', 'logic', 'systems', 'faq'].map((item) => (
            <React.Fragment key={item}>
              <a 
                href={`#${item}`} 
                className="hover:text-white transition-colors capitalize"
                onMouseEnter={playTick}
                onClick={playClick}
              >
                {item}
              </a>
              {item !== 'faq' && <span className="text-white/20">/</span>}
            </React.Fragment>
          ))}
        </div>
        <a 
          href="#get-started" 
          onMouseEnter={playTick}
          onClick={playClick}
          className="flex items-center space-x-2 text-white text-xs font-bold uppercase tracking-widest hover:opacity-70 transition-opacity mix-blend-difference border border-white/20 px-4 py-2 rounded-full cursor-pointer"
        >
          <span>Get Started</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </nav>
  );
};
