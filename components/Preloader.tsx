
import React, { useEffect, useState } from 'react';

export const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [counter, setCounter] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCounter((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setFinished(true);
            setTimeout(onComplete, 1200);
          }, 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 1;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className={`shutter ${finished ? 'finished' : ''}`}>
      <div className="flex flex-col items-center">
        <span className="text-white/20 text-[10px] font-bold uppercase tracking-[0.5em] mb-4">Cubixn Intelligence</span>
        <div className="loader-text font-bold">
          {counter < 100 ? `${counter}%` : "INITIALIZED"}
        </div>
      </div>
    </div>
  );
};
