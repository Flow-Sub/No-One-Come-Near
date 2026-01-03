
import React from 'react';
import { ArrowDown } from 'lucide-react';
import { useSound } from '../hooks/useSound';

export const Hero: React.FC<{ active: boolean }> = ({ active }) => {
  const { playTick, playClick } = useSound();

  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden hero-gradient">
      <div className="relative h-full flex flex-col justify-between px-8 py-12 md:px-16 md:py-16 pt-32 md:pt-40">
        <div className="flex flex-col md:flex-row justify-between items-start w-full">
          <div className="max-w-5xl">
            <div className="reveal-container">
              <h1 className={`reveal-text-up text-white text-7xl md:text-[9.5rem] font-semibold leading-[0.82] tracking-tighter ${active ? 'active' : ''}`} style={{ transitionDelay: '0.2s' }}>
                Scalable
              </h1>
            </div>
            <div className="reveal-container">
              <h1 className={`reveal-text-up text-white text-7xl md:text-[9.5rem] font-semibold leading-[0.82] tracking-tighter ${active ? 'active' : ''}`} style={{ transitionDelay: '0.35s' }}>
                AI Systems
              </h1>
            </div>
            <div className="reveal-container">
              <h1 className={`reveal-text-up text-white text-7xl md:text-[9.5rem] font-semibold leading-[0.82] tracking-tighter ${active ? 'active' : ''}`} style={{ transitionDelay: '0.5s' }}>
                <span className="text-white/30 italic">for</span> Enterprise
              </h1>
            </div>
          </div>
          <div className={`mt-12 md:mt-0 max-w-[220px] md:text-right self-start md:pt-8 transition-all duration-1000 delay-[1.4s] ${active ? 'opacity-100' : 'opacity-0'}`}>
            <p className="text-white/60 text-xs font-medium leading-relaxed tracking-wide uppercase">
              Building custom agents and smart dashboards that automate your growth.
            </p>
          </div>
        </div>

        <div className={`w-full grid grid-cols-1 md:grid-cols-3 items-end mt-auto pb-4 gap-8 transition-all duration-1000 delay-[1.6s] ${active ? 'opacity-100' : 'opacity-0'}`}>
          <div className="hidden md:block">
            <a 
              href="#portfolio" 
              onMouseEnter={playTick}
              onClick={playClick}
              className="text-white text-[10px] font-extrabold uppercase tracking-[0.2em] hover:opacity-60 transition-opacity"
            >
              Deploy Solutions
            </a>
          </div>
          <div className="flex justify-center items-center space-x-4">
             <div className="px-6 py-2 border border-white/10 rounded-full bg-white/5 backdrop-blur-md">
                <span className="text-white/40 text-[9px] font-bold uppercase tracking-widest">Tech Stack: React / Node / Python / OpenAI</span>
             </div>
          </div>
          <div className="flex justify-end items-center space-x-4">
            <span className="text-white/60 text-[10px] font-extrabold uppercase tracking-[0.2em]">Initialize</span>
            <div 
              className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center text-white bg-white/10 backdrop-blur-sm shadow-sm animate-bounce cursor-pointer hover:bg-white/20 transition-colors"
              onMouseEnter={playTick}
              onClick={playClick}
            >
              <ArrowDown className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
