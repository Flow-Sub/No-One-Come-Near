
import React, { useRef } from 'react';
import { MoveRight } from 'lucide-react';
import { useScrollProgress } from '../hooks/useScrollProgress';

export const VisionSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useScrollProgress(sectionRef);

  const getStyle = (threshold: number) => ({
    color: scrollProgress > threshold ? '#000' : '#d1d5db',
    opacity: scrollProgress > threshold ? 1 : 0.2,
    transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
    display: 'inline-block'
  });

  return (
    <section id="vision" ref={sectionRef} className="relative w-full bg-white py-24 md:py-40 px-8 md:px-16 min-h-screen flex flex-col justify-center overflow-hidden">
      <div className="max-w-screen-2xl mx-auto w-full">
        <h2 className="text-5xl md:text-[5.5rem] font-semibold leading-[1.1] tracking-tight">
          <span style={getStyle(0.1)}>At Cubixn — we believe</span> <br />
          <span style={getStyle(0.2)}>that intelligence</span> <br />
          <span style={getStyle(0.3)}>should be</span> <span className="text-purple-600" style={{opacity: scrollProgress > 0.35 ? 1 : 0.1, transition: '0.8s'}}>smart, simple and</span> <br />
          <span style={getStyle(0.4)}>ready to scale</span> <span className="text-black/20">—</span> <br />
          <span style={getStyle(0.5)}>for every business</span> <span className="text-black/20">—</span> <br />
          <span style={getStyle(0.6)}>around the globe.</span>
        </h2>

        <div className={`flex flex-col md:flex-row justify-between items-end mt-24 gap-10 transition-opacity duration-1000 ${scrollProgress > 0.7 ? 'opacity-100' : 'opacity-0'}`}>
          <div className="w-full md:w-1/4">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-black">Core Mission</span>
          </div>
          <div className="w-full md:w-1/3 flex flex-col space-y-6">
            <p className="text-gray-400 text-sm md:text-base leading-relaxed font-medium">
              We translate complex neural networks into simple, actionable tools for modern teams.
            </p>
            <button className="flex items-center space-x-3 text-black text-xs font-bold uppercase tracking-[0.2em] group">
              <span>View Services</span>
              <MoveRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
