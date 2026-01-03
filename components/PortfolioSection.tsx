
import React, { useState, useEffect } from 'react';
import { ArrowUpRight, MessageSquare, Ticket, Zap, BarChart3, Share2, Bot, Layers, Database, Sparkles } from 'lucide-react';

interface AutomationProject {
  id: string;
  title: string;
  category: string;
  stats: string;
  description: string;
  color: string;
  icon: React.ReactNode;
  tags: string[];
}

export const PortfolioSection: React.FC = () => {
  const [activeMetric, setActiveMetric] = useState(0);

  const projects: AutomationProject[] = [
    {
      id: "01",
      title: "Omni-Bot Pro",
      category: "ManyChat Ecosystem",
      stats: "12k+ Conversations/Day",
      description: "Advanced multi-channel automation for high-scale e-commerce, integrating Instagram, WhatsApp, and FB Messenger with dynamic CRM syncing.",
      color: "from-blue-500/20",
      icon: <MessageSquare className="text-blue-400" />,
      tags: ["MANYCHAT", "AI ROUTING", "CRM"]
    },
    {
      id: "02",
      title: "Zenith Triage",
      category: "Ticket Intelligence",
      stats: "89% Auto-Resolution",
      description: "AI-driven support system that analyzes sentiment, prioritizes urgent tickets, and auto-responds to 1st-tier queries across Zendesk and Intercom.",
      color: "from-purple-500/20",
      icon: <Ticket className="text-purple-400" />,
      tags: ["NLP", "ZENDESK", "AUTOMATION"]
    },
    {
      id: "03",
      title: "Ghost Growth",
      category: "Social Auto-Pilot",
      stats: "1.4M Weekly Impressions",
      description: "Autonomous content engine that generates, schedules, and engages with target audiences on LinkedIn and Twitter using brand-tuned LLMs.",
      color: "from-green-500/20",
      icon: <Share2 className="text-green-400" />,
      tags: ["LLM", "GROWTH", "API"]
    },
    {
      id: "04",
      title: "Lead Magnet OS",
      category: "Funnel Automation",
      stats: "310% ROI Increase",
      description: "Comprehensive funnel automation that tracks user behavior, triggers personalized email sequences, and qualifies leads for GoHighLevel.",
      color: "from-orange-500/20",
      icon: <Zap className="text-orange-400" />,
      tags: ["FUNNELS", "GHL", "PIPELINES"]
    },
    {
      id: "05",
      title: "Sentinel CRM",
      category: "Predictive Analytics",
      stats: "94% Accuracy Rate",
      description: "Predictive lead scoring system that identifies 'ready-to-buy' prospects by analyzing historical touchpoints and real-time intent signals.",
      color: "from-pink-500/20",
      icon: <BarChart3 className="text-pink-400" />,
      tags: ["ML", "HUBSPOT", "BIG DATA"]
    },
    {
      id: "06",
      title: "VoiceFlow 3.0",
      category: "IVR Intelligence",
      stats: "0.4s Response Latency",
      description: "Interactive voice response agents for customer support phone lines, capable of handling complex bookings and technical troubleshooting.",
      color: "from-indigo-500/20",
      icon: <Bot className="text-indigo-400" />,
      tags: ["STT/TTS", "VOICE AI", "TELNYX"]
    }
  ];

  const marqueeItems = [
    "MANYCHAT CERTIFIED", "AI TICKETING EXPERTS", "85% COST REDUCTION", "24/7 AUTONOMOUS OPS", 
    "MANYCHAT CERTIFIED", "AI TICKETING EXPERTS", "85% COST REDUCTION", "24/7 AUTONOMOUS OPS"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveMetric((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="portfolio" className="relative bg-[#020205] py-32 md:py-52 px-8 md:px-16 overflow-hidden">
      {/* Dynamic Background Noise/Glow */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/carbon-fibre.png")' }}></div>
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-600/10 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/10 blur-[150px] rounded-full"></div>

      <div className="max-w-screen-2xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start mb-24 gap-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-purple-600 animate-pulse"></div>
              <span className="text-purple-600 text-[10px] font-bold uppercase tracking-[0.5em]">The Automation Portfolio</span>
            </div>
            <h2 className="text-6xl md:text-[8rem] font-bold tracking-tighter leading-[0.85] text-white mb-8">
              Engineered <br />
              <span className="text-white/20">to Outperform</span>
            </h2>
            <p className="text-white/40 text-lg md:text-xl leading-relaxed max-w-xl font-medium">
              We don't just build apps; we architect autonomous ecosystems that replace manual labor with high-precision AI logic.
            </p>
          </div>
          
          {/* Live System Counter */}
          <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-10 min-w-[320px] backdrop-blur-xl">
            <div className="flex flex-col space-y-8">
              <div>
                <span className="text-white/20 text-[10px] font-bold uppercase tracking-widest block mb-1">Global Automations</span>
                <div className="text-4xl font-mono font-bold text-white tracking-tighter">482,901<span className="text-purple-600 animate-pulse">+</span></div>
              </div>
              <div className="h-px bg-white/10 w-full"></div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-white/20 text-[10px] font-bold uppercase tracking-widest block mb-1">Success Rate</span>
                  <div className="text-2xl font-bold text-white">99.8%</div>
                </div>
                <div className="w-12 h-12 rounded-full border border-purple-500/20 flex items-center justify-center">
                  <BarChart3 className="text-purple-500" size={20} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
          {projects.map((p, idx) => (
            <div 
              key={idx} 
              className="group relative h-[600px] bg-[#08080c] border border-white/5 rounded-[3rem] overflow-hidden transition-all duration-700 hover:border-purple-500/40 flex flex-col"
            >
              {/* Animated Card Header - Dashboard Look */}
              <div className="p-8 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/40"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/40"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/40"></div>
                </div>
                <div className="text-[9px] font-mono text-white/20 uppercase tracking-[0.2em]">Instance: live_0{idx + 1}</div>
              </div>

              {/* Card Body */}
              <div className="p-10 flex-1 flex flex-col">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${p.color} border border-white/10 flex items-center justify-center mb-8 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-6`}>
                  {p.icon}
                </div>

                <div className="mb-auto">
                  <span className="text-purple-500 text-[10px] font-bold uppercase tracking-[0.3em] mb-2 block">{p.category}</span>
                  <h3 className="text-4xl font-bold text-white tracking-tighter mb-4 group-hover:text-purple-400 transition-colors">{p.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed font-medium mb-6">
                    {p.description}
                  </p>
                  
                  {/* Live Stats Simulation */}
                  <div className="bg-black/40 rounded-2xl border border-white/5 p-4 flex items-center justify-between group-hover:bg-purple-600/10 transition-colors">
                    <div className="flex flex-col">
                      <span className="text-white/20 text-[8px] font-bold uppercase tracking-widest">Performance Metric</span>
                      <span className="text-white font-mono text-sm font-bold">{p.stats}</span>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                  </div>
                </div>

                {/* Tags and CTA */}
                <div className="mt-10 pt-8 border-t border-white/5 flex items-end justify-between">
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map(tag => (
                      <span key={tag} className="text-[8px] font-bold text-white/30 border border-white/5 px-2 py-1 rounded bg-white/[0.02] uppercase tracking-tighter">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-purple-600 transition-all group-hover:translate-x-1 group-hover:-translate-y-1">
                    <ArrowUpRight size={20} />
                  </button>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className={`absolute -bottom-20 -right-20 w-64 h-64 bg-gradient-to-br ${p.color} blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none`}></div>
            </div>
          ))}
        </div>

        {/* Auto-running Ticker (Infinite Scroll) */}
        <div className="relative py-12 border-y border-white/5 overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#020205] to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#020205] to-transparent z-10"></div>
          
          <div className="flex whitespace-nowrap animate-marquee">
            {marqueeItems.map((item, i) => (
              <div key={i} className="flex items-center mx-12">
                <Sparkles size={14} className="text-purple-600 mr-4" />
                <span className="text-white/20 text-3xl font-black uppercase tracking-[0.2em]">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA for Section */}
        <div className="mt-32 text-center">
           <div className="inline-block relative">
              <button className="relative z-10 px-12 py-5 rounded-full bg-purple-600 text-white font-bold text-sm uppercase tracking-[0.2em] hover:scale-105 transition-transform flex items-center gap-4">
                <span>Start Your Automation Journey</span>
                <ArrowUpRight size={18} />
              </button>
              <div className="absolute inset-0 bg-purple-600 blur-[30px] opacity-20 animate-pulse"></div>
           </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: fit-content;
          animation: marquee 20s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};
