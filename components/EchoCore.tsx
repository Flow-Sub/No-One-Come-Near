
import React, { useState, useEffect, useRef } from 'react';
import { Mic, Zap, Terminal, Shield, Volume2, ChevronRight, User, Cpu } from 'lucide-react';
import { useSound } from '../hooks/useSound';

interface DialogueStep {
  sender: 'ai' | 'user';
  text: string;
  autoNext?: number;
}

export const EchoCore: React.FC = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [transcript, setTranscript] = useState<DialogueStep[]>([]);
  const [currentDisplay, setCurrentDisplay] = useState('');
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [hasGreeted, setHasGreeted] = useState(false);
  
  const sectionRef = useRef<HTMLElement>(null);
  const { playTick, playClick } = useSound();
  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    synthRef.current = window.speechSynthesis;
    
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !hasGreeted) {
        startGreeting();
      }
    }, { threshold: 0.5 });

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [hasGreeted]);

  const startGreeting = () => {
    setHasGreeted(true);
    triggerAIResponse("Uplink established. Welcome to the Cubixn Intelligence Hub. I am monitoring your systems. How shall we proceed with your scaling strategy?");
  };

  // Add explicit typing to scenarios to fix 'sender' type mismatch errors
  const scenarios: { id: string; label: string; steps: DialogueStep[] }[] = [
    {
      id: 'AUDIT',
      label: 'System Audit',
      steps: [
        { sender: 'user', text: "Run a full system efficiency audit." },
        { sender: 'ai', text: "Analysis complete. I've identified a 32% bottleneck in your legacy CRM logic. I've drafted an automated patch." },
        { sender: 'ai', text: "I can deploy this now or send the technical manifest to systems@cubixn.ai. Which do you prefer?" }
      ]
    },
    {
      id: 'SECURITY',
      label: 'Shield Check',
      steps: [
        { sender: 'user', text: "Initialize global security scan." },
        { sender: 'ai', text: "Scanning 402 global nodes... All nodes are green. Your neural firewall is operating at 100% capacity." },
        { sender: 'ai', text: "I've generated a unique session key for your executive team. Uplink is secured." }
      ]
    },
    {
      id: 'EXPANSION',
      label: 'Market Expansion',
      steps: [
        { sender: 'user', text: "What's our potential for 10x scale?" },
        { sender: 'ai', text: "Infrastructure can support 10 million concurrent requests. Your current cloud spend is optimized for this growth." },
        { sender: 'ai', text: "Shall I prepare the 24-month roadmap for your board meeting tomorrow?" }
      ]
    }
  ];

  const triggerAIResponse = (text: string) => {
    setIsSpeaking(true);
    setIsThinking(false);
    
    // Typewriter effect for transcript
    let i = 0;
    setCurrentDisplay('');
    const interval = setInterval(() => {
      if (i < text.length) {
        setCurrentDisplay(prev => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(interval);
        // Explicitly type the new step to match DialogueStep interface
        const newStep: DialogueStep = { sender: 'ai', text };
        setTranscript(prev => [...prev, newStep]);
        setIsSpeaking(false);
      }
    }, 25);

    // Actual Voice
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.pitch = 0.5;
    utterance.rate = 0.95;
    utterance.volume = 0.6;
    synthRef.current?.speak(utterance);
  };

  const runScenario = async (scenarioId: string) => {
    if (isSpeaking || isThinking) return;
    playClick();
    setActiveScenario(scenarioId);
    setTranscript([]); // Clear for fresh feel
    
    const scenario = scenarios.find(s => s.id === scenarioId);
    if (!scenario) return;

    for (const step of scenario.steps) {
      if (step.sender === 'user') {
        setTranscript(prev => [...prev, step]);
        await new Promise(r => setTimeout(r, 800));
        setIsThinking(true);
        await new Promise(r => setTimeout(r, 1200));
      } else {
        triggerAIResponse(step.text);
        // Wait for AI to finish speaking before next step
        await new Promise(r => {
          const check = setInterval(() => {
            if (!window.speechSynthesis.speaking) {
              clearInterval(check);
              r(null);
            }
          }, 100);
        });
        await new Promise(r => setTimeout(r, 500));
      }
    }
  };

  return (
    <section id="echo-core" ref={sectionRef} className="relative bg-[#020205] py-32 md:py-48 px-8 md:px-16 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-purple-600/5 blur-[150px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-screen-2xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          
          {/* Left Side: The Orb (Interactive Visual) */}
          <div className="w-full lg:w-1/2 flex flex-col items-center">
            <div className="relative group">
              <div className={`absolute inset-0 bg-purple-600/20 blur-[80px] rounded-full transition-all duration-1000 ${isSpeaking ? 'scale-150 opacity-100' : isThinking ? 'scale-110 opacity-60' : 'scale-100 opacity-30'}`}></div>
              
              <div 
                className={`relative w-72 h-72 md:w-[450px] md:h-[450px] transition-all duration-1000 ease-in-out flex items-center justify-center`}
                style={{
                  background: isThinking ? 'radial-gradient(circle at 30% 30%, #4c1d95 0%, #1e1b4b 100%)' : 'radial-gradient(circle at 30% 30%, #a855f7 0%, #6d28d9 40%, #1e1b4b 100%)',
                  borderRadius: isSpeaking ? '40% 60% 70% 30% / 40% 50% 60% 50%' : '50%',
                  animation: isSpeaking ? 'morph 3s ease-in-out infinite' : isThinking ? 'think 1s infinite linear' : 'pulse 4s ease-in-out infinite',
                  boxShadow: isSpeaking ? '0 0 100px rgba(168, 85, 247, 0.4)' : '0 0 50px rgba(168, 85, 247, 0.2)'
                }}
              >
                {/* Visualizer bars when speaking */}
                {isSpeaking && (
                  <div className="flex gap-2 items-end h-32">
                    {[1,2,3,4,5,6,7].map(i => (
                      <div key={i} className="w-2 bg-white rounded-full animate-bounce" style={{ height: `${Math.random() * 100}%`, animationDelay: `${i * 0.1}s` }}></div>
                    ))}
                  </div>
                )}
                
                {/* Center Icon */}
                {!isSpeaking && !isThinking && (
                  <div className="text-white/20 animate-pulse">
                    <Cpu size={64} />
                  </div>
                )}

                {isThinking && (
                  <div className="text-purple-400">
                    <Terminal size={48} className="animate-spin" />
                  </div>
                )}
              </div>
            </div>

            <div className="mt-16 text-center">
              <span className="text-purple-500 text-[10px] font-black uppercase tracking-[0.5em] mb-4 block">Interactive Protocol V.04</span>
              <h3 className="text-white text-4xl font-bold tracking-tighter mb-4">Live Logic Dialogue</h3>
              <p className="text-white/30 text-xs font-medium uppercase tracking-[0.2em] max-w-sm">Experience the cognitive speed of Cubixn's autonomous core.</p>
            </div>
          </div>

          {/* Right Side: Conversation Interface */}
          <div className="w-full lg:w-1/2">
            <div className="bg-[#08080a] border border-white/10 rounded-[4rem] p-8 md:p-12 shadow-[0_50px_100px_rgba(0,0,0,0.5)] h-[700px] flex flex-col">
              
              {/* Header Info */}
              <div className="flex items-center justify-between mb-10 border-b border-white/5 pb-6">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]"></div>
                  <span className="text-white text-[11px] font-black uppercase tracking-widest">Core Status: Active</span>
                </div>
                <div className="text-white/20 text-[9px] font-mono">UPLINK_001_SCENARIO</div>
              </div>

              {/* Chat Scroll Area */}
              <div className="flex-1 overflow-y-auto pr-4 space-y-6 custom-scrollbar">
                {transcript.map((msg, i) => (
                  <div key={i} className={`flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${msg.sender === 'ai' ? 'bg-purple-600 border-purple-400' : 'bg-white/5 border-white/10'}`}>
                      {msg.sender === 'ai' ? <Cpu size={14} className="text-white" /> : <User size={14} className="text-white/40" />}
                    </div>
                    <div className={`max-w-[85%] p-5 rounded-3xl ${msg.sender === 'ai' ? 'bg-white/5 border border-white/5 text-white' : 'bg-purple-600 text-white font-bold'}`}>
                      <p className="text-[13px] leading-relaxed">{msg.sender === 'ai' && i === transcript.length - 1 && isSpeaking ? currentDisplay : msg.text}</p>
                    </div>
                  </div>
                ))}
                
                {isThinking && (
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center border border-purple-400">
                      <Cpu size={14} className="text-white" />
                    </div>
                    <div className="bg-white/5 border border-white/5 p-4 rounded-3xl flex gap-1 items-center">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce delay-75"></div>
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce delay-150"></div>
                    </div>
                  </div>
                )}
                
                {transcript.length === 0 && !isThinking && !isSpeaking && (
                  <div className="h-full flex flex-col items-center justify-center opacity-20 text-center px-10">
                    <Volume2 size={40} className="mb-4" />
                    <p className="text-xs uppercase tracking-widest font-bold">Select a command to begin the neural exchange</p>
                  </div>
                )}
              </div>

              {/* Action Buttons (The Interaction) */}
              <div className="mt-10 pt-8 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-3">
                {scenarios.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => runScenario(s.id)}
                    disabled={isSpeaking || isThinking}
                    className={`group flex items-center justify-center gap-2 py-4 px-2 rounded-2xl transition-all border ${
                      activeScenario === s.id && (isSpeaking || isThinking)
                      ? 'bg-purple-600 border-purple-400 text-white shadow-lg'
                      : 'bg-white/5 border-white/5 text-white/40 hover:border-purple-500/50 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed'
                    }`}
                  >
                    <span className="text-[10px] font-black uppercase tracking-widest">{s.label}</span>
                    <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes morph {
          0% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; transform: scale(1.05); }
          50% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; transform: scale(1.1); }
          100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; transform: scale(1.05); }
        }
        @keyframes think {
          0% { border-radius: 50%; transform: scale(1) rotate(0deg); border: 2px dashed rgba(168, 85, 247, 0.5); }
          100% { border-radius: 50%; transform: scale(1) rotate(360deg); border: 2px dashed rgba(168, 85, 247, 0.5); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.03); }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
      `}</style>
    </section>
  );
};
