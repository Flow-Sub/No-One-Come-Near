
import React, { useState } from 'react';
import { Send, Calendar, Clock, ShieldCheck, Globe, Cpu, ArrowRight, CheckCircle2, Terminal, MessageCircle } from 'lucide-react';

export const GetStarted: React.FC = () => {
  const [mode, setMode] = useState<'contact' | 'schedule'>('contact');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="get-started" className="relative min-h-screen bg-[#020204] py-32 px-8 md:px-16 overflow-hidden">
      {/* Background Neural Mesh Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/10 blur-[180px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[180px] rounded-full"></div>

      <div className="max-w-screen-2xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Side: System Status & Meta */}
          <div className="w-full lg:w-1/3 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]"></div>
                <span className="text-purple-500 text-[10px] font-black uppercase tracking-[0.5em]">System Initialization</span>
              </div>
              <h2 className="text-6xl md:text-[5.5rem] font-bold tracking-tighter leading-[0.85] text-white mb-8">
                Initialize <br /><span className="text-white/20">Uplink.</span>
              </h2>
              <p className="text-white/40 text-lg leading-relaxed max-w-sm font-medium mb-12">
                Bridge the gap between your enterprise vision and autonomous reality. Select your connection protocol to begin.
              </p>
            </div>

            <div className="hidden lg:flex flex-col space-y-8">
               <div className="flex items-center gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 group-hover:text-purple-400 group-hover:border-purple-500/30 transition-all">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <span className="text-white/20 text-[9px] font-bold uppercase tracking-widest block">Data Privacy</span>
                    <span className="text-white/60 text-xs font-semibold">End-to-End Encryption Active</span>
                  </div>
               </div>
               <div className="flex items-center gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 group-hover:text-purple-400 group-hover:border-purple-500/30 transition-all">
                    <Globe size={20} />
                  </div>
                  <div>
                    <span className="text-white/20 text-[9px] font-bold uppercase tracking-widest block">Deployment</span>
                    <span className="text-white/60 text-xs font-semibold">Multi-Region Global Support</span>
                  </div>
               </div>
            </div>
          </div>

          {/* Right Side: Interactive Portal */}
          <div className="w-full lg:w-2/3">
            <div className="bg-[#08080a] border border-white/5 rounded-[3.5rem] p-4 md:p-8 shadow-2xl relative overflow-hidden">
              
              {/* Tab Selector */}
              <div className="flex gap-2 mb-10 bg-black/50 p-2 rounded-[2rem] border border-white/5 w-fit">
                <button 
                  onClick={() => {setMode('contact'); setSubmitted(false);}}
                  className={`px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-3 ${mode === 'contact' ? 'bg-purple-600 text-white shadow-xl shadow-purple-600/20' : 'text-white/40 hover:text-white'}`}
                >
                  <MessageCircle size={14} />
                  Direct Transmission
                </button>
                <button 
                  onClick={() => {setMode('schedule'); setSubmitted(false);}}
                  className={`px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-3 ${mode === 'schedule' ? 'bg-purple-600 text-white shadow-xl shadow-purple-600/20' : 'text-white/40 hover:text-white'}`}
                >
                  <Calendar size={14} />
                  Temporal Sync
                </button>
              </div>

              {submitted ? (
                <div className="py-24 flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-4 duration-1000">
                  <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-500 mb-8">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-4xl font-bold text-white mb-4">Uplink Established</h3>
                  <p className="text-white/40 max-w-sm mb-12">Transmission received. Our neural engine is processing your request. Response latency: &lt; 24 hours.</p>
                  <button onClick={() => setSubmitted(false)} className="text-purple-500 text-[10px] font-bold uppercase tracking-[0.3em] hover:text-white transition-colors">Reset Terminal</button>
                </div>
              ) : mode === 'contact' ? (
                <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in duration-700">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="group">
                      <label className="text-white/20 text-[9px] font-bold uppercase tracking-widest mb-3 block">Identifer</label>
                      <input required type="text" placeholder="Full Name or Entity" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/10 focus:outline-none focus:border-purple-600/50 focus:bg-white/[0.07] transition-all" />
                    </div>
                    <div className="group">
                      <label className="text-white/20 text-[9px] font-bold uppercase tracking-widest mb-3 block">Communication Node</label>
                      <input required type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/10 focus:outline-none focus:border-purple-600/50 focus:bg-white/[0.07] transition-all" />
                    </div>
                  </div>

                  <div>
                    <label className="text-white/20 text-[9px] font-bold uppercase tracking-widest mb-3 block">Project Configuration</label>
                    <div className="flex flex-wrap gap-3">
                      {['Custom Agent', 'Automation', 'Enterprise SaaS', 'Web Scraping', 'AI Consulting'].map((tag) => (
                        <button key={tag} type="button" className="px-5 py-2.5 rounded-xl border border-white/5 bg-white/[0.02] text-white/40 text-[10px] font-bold uppercase tracking-widest hover:border-purple-500/50 hover:text-white transition-all">
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-white/20 text-[9px] font-bold uppercase tracking-widest mb-3 block">Core Transmission</label>
                    <textarea required rows={4} placeholder="Describe the logic you wish to automate..." className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-6 text-white placeholder:text-white/10 focus:outline-none focus:border-purple-600/50 focus:bg-white/[0.07] transition-all resize-none"></textarea>
                  </div>

                  <button type="submit" className="w-full group bg-white text-black py-6 rounded-3xl font-bold text-sm uppercase tracking-[0.3em] flex items-center justify-center gap-4 hover:bg-purple-600 hover:text-white transition-all active:scale-[0.98]">
                    <span>Initiate Uplink</span>
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              ) : (
                <div className="space-y-10 animate-in fade-in duration-700">
                  <div className="flex flex-col md:flex-row gap-10">
                    {/* Minimalist Calendar Mockup */}
                    <div className="flex-1 bg-black/40 border border-white/5 rounded-3xl p-6">
                      <div className="flex items-center justify-between mb-8">
                        <span className="text-white text-sm font-bold">March 2024</span>
                        <div className="flex gap-2">
                           <div className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-white/40 cursor-pointer hover:bg-white/5">&lt;</div>
                           <div className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-white/40 cursor-pointer hover:bg-white/5">&gt;</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-bold text-white/20 uppercase mb-4">
                        {['M','T','W','T','F','S','S'].map(d => <div key={d}>{d}</div>)}
                      </div>
                      <div className="grid grid-cols-7 gap-2">
                        {Array.from({length: 28}).map((_, i) => (
                          <div 
                            key={i} 
                            onClick={() => {}}
                            className={`aspect-square rounded-lg flex items-center justify-center text-xs font-bold cursor-pointer transition-all ${[12, 14, 15, 22].includes(i) ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20' : 'text-white/40 hover:bg-white/5'}`}
                          >
                            {i + 1}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Time Selector */}
                    <div className="w-full md:w-[240px] flex flex-col">
                       <label className="text-white/20 text-[9px] font-bold uppercase tracking-widest mb-6 block">Available Windows</label>
                       <div className="space-y-3">
                          {['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'].map((time) => (
                            <button key={time} className="w-full py-4 rounded-2xl border border-white/10 bg-white/5 text-white/60 text-xs font-bold hover:border-purple-600/50 hover:text-white transition-all flex items-center justify-center gap-3">
                              <Clock size={14} />
                              {time}
                            </button>
                          ))}
                       </div>
                    </div>
                  </div>

                  <div className="bg-purple-600/5 border border-purple-500/20 rounded-3xl p-6 flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-purple-600/20 flex items-center justify-center text-purple-500">
                           <Terminal size={16} />
                        </div>
                        <div>
                          <p className="text-white text-xs font-bold">Project Strategy Session</p>
                          <p className="text-white/30 text-[10px]">45 Minutes • Secure Neural Link</p>
                        </div>
                     </div>
                     <button onClick={handleSubmit} className="px-8 py-3 bg-purple-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-purple-500 transition-colors">Confirm Slot</button>
                  </div>
                </div>
              )}

              {/* Decorative Corner Element */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-600/20 blur-[60px] rounded-full pointer-events-none"></div>
            </div>
            
            {/* Terminal Footnote */}
            <div className="mt-8 flex items-center justify-between px-4">
              <div className="flex gap-4">
                 <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                    <span className="text-[9px] font-mono font-bold text-white/20 uppercase">Core Active</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/10"></div>
                    <span className="text-[9px] font-mono font-bold text-white/20 uppercase">v4.0.12-Stable</span>
                 </div>
              </div>
              <span className="text-[9px] font-mono font-bold text-white/20 uppercase">Cubixn Intelligence Systems</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
