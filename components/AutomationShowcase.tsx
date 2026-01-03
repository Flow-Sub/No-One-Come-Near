
import React, { useState, useEffect } from 'react';
import { Bot, MessageSquare, Send, Zap, Database, Globe, Layers, Cpu, ArrowRight, Filter, Search, Slack, CreditCard, Activity } from 'lucide-react';

export const AutomationShowcase: React.FC = () => {
  const [chatStep, setChatStep] = useState(0);
  const [activeNodes, setActiveNodes] = useState<string[]>([]);

  // Simulation loop for the chat and workflow
  useEffect(() => {
    const timer = setInterval(() => {
      setChatStep((prev) => (prev + 1) % 4);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // Sync workflow nodes with chat steps
  useEffect(() => {
    if (chatStep === 0) setActiveNodes(['trigger']);
    else if (chatStep === 1) setActiveNodes(['trigger', 'filter', 'llm']);
    else if (chatStep === 2) setActiveNodes(['trigger', 'filter', 'llm', 'search', 'db', 'crm']);
    else if (chatStep === 3) setActiveNodes(['response', 'slack']);
  }, [chatStep]);

  const nodes = [
    { id: 'trigger', label: 'Inbound Webhook', icon: <Zap size={14} />, x: '10%', y: '25%', type: 'trigger' },
    { id: 'filter', label: 'Lead Scorer', icon: <Filter size={14} />, x: '30%', y: '25%', type: 'logic' },
    { id: 'llm', label: 'Neural Brain', icon: <Bot size={14} />, x: '50%', y: '45%', type: 'ai' },
    { id: 'search', label: 'Web Research', icon: <Search size={14} />, x: '35%', y: '70%', type: 'tool' },
    { id: 'db', label: 'Vector Storage', icon: <Database size={14} />, x: '65%', y: '75%', type: 'storage' },
    { id: 'crm', label: 'Hubspot Push', icon: <Globe size={14} />, x: '80%', y: '25%', type: 'action' },
    { id: 'response', label: 'AI Message', icon: <Send size={14} />, x: '92%', y: '50%', type: 'action' },
    { id: 'slack', label: 'Team Notify', icon: <Slack size={14} />, x: '85%', y: '80%', type: 'action' },
  ];

  return (
    <section id="logic" className="relative bg-white py-32 md:py-48 px-8 md:px-16 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-col gap-16">
          
          {/* Top Header */}
          <div className="max-w-3xl">
            <span className="text-purple-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">Engineered Logic</span>
            <h2 className="text-5xl md:text-8xl font-bold tracking-tighter leading-none text-black mb-8">
              Visualizing <br /><span className="text-gray-300">Infinite Loops</span>
            </h2>
          </div>

          <div className="flex flex-col xl:flex-row gap-8 items-stretch h-auto xl:min-h-[750px]">
            
            {/* Expanded Visual Canvas (Automation Platform UI) */}
            <div className="flex-grow bg-[#0c0c0e] rounded-[3rem] border border-white/10 relative overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.4)] group min-h-[600px] cursor-crosshair">
              {/* Blueprint Grid */}
              <div className="absolute inset-0 opacity-[0.15]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
              <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '8px 8px' }}></div>
              
              {/* Top Bar UI */}
              <div className="absolute top-8 left-10 right-10 flex items-center justify-between z-30">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 px-4 py-1.5 bg-white/5 backdrop-blur-md rounded-lg border border-white/10 shadow-xl">
                    <Activity className="text-green-500 animate-pulse" size={14} />
                    <span className="text-[10px] font-mono font-bold text-white/60 uppercase tracking-widest">System Online</span>
                  </div>
                  <div className="text-[10px] font-mono text-white/20 uppercase tracking-widest bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                    Flow: enterprise_omni_sync
                  </div>
                </div>
                <div className="flex gap-2">
                   <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all cursor-pointer"><Layers size={16}/></div>
                   <div className="w-10 h-10 rounded-xl bg-purple-600 border border-purple-400 flex items-center justify-center text-white shadow-lg shadow-purple-600/20 cursor-pointer hover:scale-105 transition-transform"><Activity size={16}/></div>
                </div>
              </div>

              {/* Enhanced Connecting Lines SVG */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
                <defs>
                  <filter id="lineGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  <linearGradient id="activeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#9333ea" />
                    <stop offset="100%" stopColor="#c084fc" />
                  </linearGradient>
                </defs>
                
                {/* Connection Paths (Refined "Strings") */}
                {[
                  { from: 'trigger', to: 'filter', d: "M 10% 25% L 30% 25%" },
                  { from: 'filter', to: 'llm', d: "M 30% 25% Q 40% 25% 50% 45%" },
                  { from: 'llm', to: 'search', d: "M 50% 45% Q 42% 55% 35% 70%" },
                  { from: 'llm', to: 'db', d: "M 50% 45% Q 58% 60% 65% 75%" },
                  { from: 'llm', to: 'crm', d: "M 50% 45% Q 65% 35% 80% 25%" },
                  { from: 'llm', to: 'response', d: "M 50% 45% Q 75% 45% 92% 50%" },
                  { from: 'response', to: 'slack', d: "M 92% 50% Q 90% 70% 85% 80%" }
                ].map((path, i) => {
                  const isActive = activeNodes.includes(path.from) && activeNodes.includes(path.to);
                  return (
                    <g key={i}>
                      <path 
                        d={path.d} 
                        stroke={isActive ? "url(#activeGrad)" : "rgba(255, 255, 255, 0.08)"} 
                        strokeWidth={isActive ? "3" : "2"} 
                        fill="none" 
                        strokeLinecap="round" 
                        filter={isActive ? "url(#lineGlow)" : ""}
                        className="transition-all duration-700"
                      />
                      {isActive && (
                        <circle r="4" fill="#fff" filter="url(#lineGlow)">
                          <animateMotion dur="2s" repeatCount="indefinite" path={path.d} />
                        </circle>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Rendered Automation Nodes */}
              {nodes.map((node) => (
                <div
                  key={node.id}
                  className={`absolute p-4 md:p-5 rounded-2xl border transition-all duration-700 flex items-center gap-4 backdrop-blur-xl z-20 group/node ${
                    activeNodes.includes(node.id) 
                    ? 'bg-purple-600 border-purple-400 text-white scale-110 shadow-[0_20px_50px_rgba(147,51,234,0.4)]' 
                    : 'bg-[#18181b] border-white/10 text-white/40 scale-100 hover:border-white/30'
                  }`}
                  style={{ left: node.x, top: node.y, transform: 'translate(-50%, -50%)' }}
                >
                  {/* Port Connectors */}
                  <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#222] border border-white/20 z-30 group-hover/node:scale-125 transition-transform"></div>
                  <div className={`absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full border border-black z-30 group-hover/node:scale-125 transition-transform ${activeNodes.includes(node.id) ? 'bg-white' : 'bg-purple-400/30'}`}></div>

                  <div className={`p-3 rounded-xl transition-colors duration-500 ${activeNodes.includes(node.id) ? 'bg-white/20' : 'bg-white/5'}`}>
                    {node.icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black whitespace-nowrap uppercase tracking-widest">{node.label}</span>
                    <div className="flex items-center gap-1">
                      <div className={`w-1.5 h-1.5 rounded-full ${activeNodes.includes(node.id) ? 'bg-green-400 animate-pulse' : 'bg-white/10'}`}></div>
                      <span className={`text-[8px] font-bold ${activeNodes.includes(node.id) ? 'text-white/60' : 'text-white/10'}`}>{activeNodes.includes(node.id) ? 'ACTIVE' : 'IDLE'}</span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Zoom/Pan Controls Mockup */}
              <div className="absolute bottom-10 left-10 flex gap-2 z-30">
                <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white/40 text-[10px] font-mono">100%</div>
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all">+</div>
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all">-</div>
              </div>
            </div>

            {/* Ultra-Narrow Agent Mobile UI */}
            <div className="w-full xl:w-[320px] shrink-0 bg-[#000] rounded-[3.5rem] p-4 relative shadow-[0_50px_100px_rgba(0,0,0,0.8)] overflow-hidden border-[10px] border-gray-900 flex flex-col h-[750px]">
              {/* Dynamic Island Area */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-b-2xl z-50 flex items-center justify-center border-x border-b border-white/5">
                 <div className="w-8 h-1 bg-white/10 rounded-full"></div>
              </div>

              {/* Status Bar */}
              <div className="h-8 w-full flex justify-between px-6 items-center pt-4 mb-8 z-20">
                <span className="text-[10px] text-white font-bold">9:41</span>
                <div className="flex gap-2 items-center">
                   <div className="w-4 h-3 rounded-sm border border-white/20 relative">
                      <div className="h-full bg-white rounded-sm" style={{width: '60%'}}></div>
                   </div>
                </div>
              </div>

              {/* Chat Experience */}
              <div className="flex-1 flex flex-col z-10 overflow-hidden">
                <div className="px-4 flex flex-col items-center mb-10 text-center">
                  <div className="relative mb-3">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white border border-white/20 shadow-2xl">
                      <Bot size={32} />
                    </div>
                    <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-4 border-black"></div>
                  </div>
                  <h4 className="text-white text-base font-bold tracking-tight">Cubixn AI</h4>
                  <span className="text-[8px] text-white/40 font-bold uppercase tracking-[0.3em]">Agent v3.1</span>
                </div>

                {/* Messages Container */}
                <div className="px-4 space-y-6 flex flex-col">
                  {/* User Request */}
                  <div className={`transition-all duration-1000 delay-300 transform ${chatStep >= 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <div className="bg-[#1c1c1e] rounded-2xl p-4 ml-auto max-w-[95%] border border-white/5">
                      <p className="text-white/90 text-[11px] leading-relaxed font-medium">
                        "Deploy omni-sync protocol for high-tier leads and notify Slack."
                      </p>
                    </div>
                  </div>

                  {/* Flow Progress UI */}
                  {(chatStep === 1 || chatStep === 2) && (
                    <div className="flex flex-col gap-2 animate-pulse">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-purple-600/20 rounded-lg border border-purple-500/30 w-fit">
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce"></div>
                        <span className="text-[8px] text-purple-300 font-bold uppercase tracking-widest">Running Nodes...</span>
                      </div>
                    </div>
                  )}

                  {/* Agent Completion */}
                  <div className={`transition-all duration-1000 transform ${chatStep >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <div className="bg-purple-600 rounded-2xl p-4 max-w-[95%] shadow-[0_20px_40px_rgba(147,51,234,0.3)] border border-white/20">
                      <p className="text-white text-[11px] leading-relaxed font-bold">
                        "Sync complete. 45 leads qualified via Neural Brain and pushed to Hubspot & Slack."
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Home Indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-white/20 rounded-full"></div>
              
              {/* Message Input */}
              <div className="mt-auto p-4">
                <div className="h-12 bg-white/5 rounded-2xl border border-white/10 flex items-center px-4 justify-between backdrop-blur-md">
                  <span className="text-white/20 text-[10px]">Execute protocol...</span>
                  <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center text-white">
                    <Send size={12} />
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Module Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
             {[
               { icon: <Cpu size={18}/>, label: 'Compute', value: 'Edge Cluster' },
               { icon: <Database size={18}/>, label: 'Storage', value: 'Pinecone v2' },
               { icon: <Layers size={18}/>, label: 'Latency', value: '2.4ms avg' },
               { icon: <Bot size={18}/>, label: 'Model', value: 'LLama-3.1-405B' },
             ].map((item, i) => (
               <div key={i} className="bg-black border border-white/10 rounded-[2rem] p-6 flex items-center gap-4 hover:border-purple-600/50 transition-all duration-500">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-purple-500 shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-white/20 uppercase tracking-widest block">{item.label}</span>
                    <span className="text-sm font-bold text-white">{item.value}</span>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};
