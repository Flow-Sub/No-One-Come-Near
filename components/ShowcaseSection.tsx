
import React, { useEffect, useRef, useState } from 'react';
import { Workflow, Bot, Database, Server, Zap, Terminal } from 'lucide-react';

export const ShowcaseSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const logContainerRef = useRef<HTMLDivElement>(null);

  const data = [
    {
      id: "01",
      name: "Neural Orchestrator",
      icon: <Workflow className="text-purple-500" />,
      tagline: "High-performance LLM Routing",
      desc: "Dynamic load balancing across GPT-4, Claude 3, and Gemini 2.5 with 1.2ms latency optimization.",
      metrics: [
        { label: "TOKENS/SEC", value: "4.2k" },
        { label: "PRECISION", value: "99.2%" },
        { label: "ROUTING", value: "NEURAL" }
      ],
      logPatterns: [
        "> Initializing model router...",
        "> Handshake with Claude-3.5-Sonnet successful.",
        "> Detecting request complexity...",
        "> Routing to GPT-4o for complex reasoning.",
        "> Cache hit 85% - latency optimized."
      ]
    },
    {
      id: "02",
      name: "Agentic Loop",
      icon: <Bot className="text-blue-500" />,
      tagline: "Autonomous Workflow Agents",
      desc: "Self-correcting AI loops that manage emails, CRM updates, and code deployments without human intervention.",
      metrics: [
        { label: "AUTONOMY", value: "LEVEL 4" },
        { label: "TASKS/HR", value: "140+" },
        { label: "UPTIME", value: "100%" }
      ],
      logPatterns: [
        "> Agent Pulse: ACTIVE",
        "> Scanning workspace for pending tasks...",
        "> Found: 12 unread enterprise emails.",
        "> Executing auto-reply with draft...",
        "> Task verification complete."
      ]
    },
    {
      id: "03",
      name: "Extraction Hub",
      icon: <Database className="text-green-500" />,
      tagline: "Industrial Scale Scraping",
      desc: "Intelligent proxy rotation and DOM mapping that extracts millions of data points across global markets.",
      metrics: [
        { label: "THROUGHPUT", value: "2.4 GB/S" },
        { label: "ROTATION", value: "AUTO" },
        { label: "SUCCESS", value: "98.9%" }
      ],
      logPatterns: [
        "> Rotating proxy cluster: Frankfurt...",
        "> Requesting Amazon Marketplace node...",
        "> DOM structure changed - recalibrating...",
        "> Extraction successful. Parsing JSON...",
        "> Pipeline stabilized."
      ]
    },
    {
      id: "04",
      name: "Cloud Architect",
      icon: <Server className="text-indigo-500" />,
      tagline: "Global SaaS Infrastructure",
      desc: "Edge-computed infrastructure designed for high-availability apps and enterprise-grade data security.",
      metrics: [
        { label: "REGION", value: "GLOBAL" },
        { label: "DOWNTIME", value: "0.00s" },
        { label: "SECURITY", value: "WAF+" }
      ],
      logPatterns: [
        "> Provisioning Docker container...",
        "> Scaling Kubernetes cluster (n=12)...",
        "> SSL Certificate active.",
        "> Health check: ALL NODES GREEN.",
        "> Deployment finished in 4.2s."
      ]
    }
  ];

  useEffect(() => {
    setLogs([]);
    let currentLogIndex = 0;
    const currentPatterns = data[activeTab].logPatterns;
    
    const interval = setInterval(() => {
      if (currentLogIndex < currentPatterns.length) {
        setLogs(prev => [...prev, currentPatterns[currentLogIndex]]);
        currentLogIndex++;
        if (logContainerRef.current) {
          logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
        }
      } else {
        clearInterval(interval);
      }
    }, 800);

    return () => clearInterval(interval);
  }, [activeTab]);

  return (
    <section id="systems" className="relative bg-[#020205] py-24 md:py-40 px-8 md:px-16 overflow-hidden">
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-purple-900/10 blur-[150px] rounded-full"></div>
      
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start mb-20 gap-10">
          <div className="max-w-2xl">
            <span className="text-purple-600 text-[10px] font-bold uppercase tracking-[0.5em] mb-4 block">System Intelligence</span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9] text-white">The ecosystem of <br /><span className="text-white/30">autonomous growth</span></h2>
          </div>
          <p className="text-white/40 text-sm max-w-xs lg:text-right leading-relaxed font-medium">
            Explore our modular architecture designed for the highest level of enterprise performance.
          </p>
        </div>

        <div className="bg-[#05050a] border border-white/5 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[650px]">
          <div className="w-full md:w-1/3 border-r border-white/5 p-8 flex flex-col">
            <div className="mb-12 flex items-center justify-between">
              <span className="text-white/20 text-[9px] font-bold uppercase tracking-[0.3em]">Module Selector</span>
              <div className="flex space-x-1">
                 <div className="w-2 h-2 rounded-full bg-red-500/40"></div>
                 <div className="w-2 h-2 rounded-full bg-yellow-500/40"></div>
                 <div className="w-2 h-2 rounded-full bg-green-500/40"></div>
              </div>
            </div>
            <div className="flex flex-col space-y-2">
              {data.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`group flex items-center justify-between p-6 rounded-2xl transition-all duration-500 ${activeTab === idx ? 'bg-white/5 border border-white/10' : 'hover:bg-white/[0.02] border border-transparent'}`}
                >
                  <div className="flex items-center space-x-4">
                    <span className={`text-[10px] font-bold transition-colors ${activeTab === idx ? 'text-purple-500' : 'text-white/20'}`}>{item.id}</span>
                    <span className={`text-lg font-bold tracking-tight transition-all ${activeTab === idx ? 'text-white' : 'text-white/40'}`}>{item.name}</span>
                  </div>
                  <div className={`w-2 h-2 rounded-full transition-all duration-500 ${activeTab === idx ? 'bg-purple-500 shadow-[0_0_10px_rgba(139,92,246,1)] scale-125' : 'bg-white/10 group-hover:bg-white/30'}`}></div>
                </button>
              ))}
            </div>
            
            <div className="mt-auto pt-10">
               <div className="bg-purple-600/5 border border-purple-500/10 rounded-2xl p-5">
                  <div className="flex items-center space-x-3 mb-2">
                    <Zap size={14} className="text-purple-500" />
                    <span className="text-[10px] font-bold text-white tracking-widest uppercase">System Readiness</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 animate-[progress_2s_ease-out_infinite]" style={{width: '92%'}}></div>
                  </div>
               </div>
            </div>
          </div>

          <div className="flex-1 p-8 md:p-16 flex flex-col relative overflow-hidden">
             <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-purple-600/5 blur-[100px] rounded-full pointer-events-none"></div>
             
             <div className={`transition-all duration-700 ${logs.length > 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                    {data[activeTab].icon}
                  </div>
                  <div>
                    <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tighter">{data[activeTab].name}</h3>
                    <span className="text-purple-500 text-[10px] font-bold uppercase tracking-[0.3em]">{data[activeTab].tagline}</span>
                  </div>
                </div>

                <p className="text-white/40 text-lg leading-relaxed max-w-xl mb-12">
                  {data[activeTab].desc}
                </p>

                <div className="grid grid-cols-3 gap-6 mb-16">
                  {data[activeTab].metrics.map((m, i) => (
                    <div key={i} className="flex flex-col border-l border-white/10 pl-6">
                      <span className="text-white/20 text-[9px] font-bold uppercase tracking-widest mb-1">{m.label}</span>
                      <span className="text-white text-xl font-bold font-mono tracking-tight">{m.value}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-black/40 rounded-3xl border border-white/5 p-8 relative">
                   <div className="flex items-center space-x-2 mb-6">
                      <Terminal size={14} className="text-white/40" />
                      <span className="text-[9px] font-bold text-white/40 uppercase tracking-widest">Live Execution Log</span>
                   </div>
                   <div ref={logContainerRef} className="font-mono text-[11px] space-y-2 h-32 overflow-y-auto custom-scrollbar">
                      {logs.map((log, i) => (
                        <div key={i} className="text-white/80 animate-[fadeInLog_0.5s_ease-out_forwards]">
                           <span className="text-purple-600 mr-3">Cubixn_SYS:</span> {log}
                        </div>
                      ))}
                      <div className="w-1.5 h-4 bg-purple-500 inline-block animate-pulse ml-1"></div>
                   </div>
                   <div className="absolute top-8 right-8 flex space-x-1">
                      <div className="w-1 h-1 rounded-full bg-purple-500/40"></div>
                      <div className="w-1 h-1 rounded-full bg-purple-500/40"></div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes fadeInLog {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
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
