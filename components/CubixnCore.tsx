
import React, { useEffect, useState } from 'react';

export const CubixnCore: React.FC = () => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [scrollPos, setScrollPos] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      setScrollPos(scrolled);
      setRotation({
        x: scrolled * 0.1,
        y: scrolled * 0.15
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const faces = [
    'rotateY(0deg) translateZ(100px)',
    'rotateY(90deg) translateZ(100px)',
    'rotateY(180deg) translateZ(100px)',
    'rotateY(-90deg) translateZ(100px)',
    'rotateX(90deg) translateZ(100px)',
    'rotateX(-90deg) translateZ(100px)',
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden">
      <div 
        className="relative transition-transform duration-700 ease-out"
        style={{ 
          perspective: '1200px',
          opacity: Math.max(0.1, 1 - scrollPos / 2000),
          transform: `translateY(${scrollPos * 0.2}px) scale(${1 + scrollPos * 0.0005})`
        }}
      >
        <div 
          className="w-48 h-48 md:w-64 md:h-64 relative preserve-3d"
          style={{ 
            transformStyle: 'preserve-3d',
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` 
          }}
        >
          {faces.map((transform, i) => (
            <div 
              key={i}
              className="absolute inset-0 border border-purple-500/20 bg-purple-500/5 backdrop-blur-[2px] flex items-center justify-center overflow-hidden"
              style={{ transform }}
            >
              {/* Circuit Pattern Overlay */}
              <div className="w-full h-full opacity-30" style={{ 
                backgroundImage: 'linear-gradient(rgba(168,85,247,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.2) 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }}></div>
              
              {/* Pulsing Center point */}
              <div className="absolute w-2 h-2 bg-purple-500 rounded-full blur-[2px] animate-pulse"></div>
            </div>
          ))}
          
          {/* Inner Core Glow */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-purple-600/20 blur-[60px] rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
