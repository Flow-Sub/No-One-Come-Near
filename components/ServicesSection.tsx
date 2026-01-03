
import React from 'react';
import { ArrowUpRight, Bot, LayoutDashboard, Database, Server, Smartphone, CloudCog } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const services = [
    { 
      id: "01", 
      title: "Custom Agents", 
      icon: <Bot size={24} />,
      img: "https://images.unsplash.com/photo-1675271591211-126ad94e495d?auto=format&fit=crop&q=80&w=800", 
      desc: "Automate complex workflows with custom-trained LLM agents that handle your logic autonomously.",
      span: "md:col-span-7"
    },
    { 
      id: "02", 
      title: "Smart Dashboards", 
      icon: <LayoutDashboard size={24} />,
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800", 
      desc: "Real-time analytics and control centers designed for data-heavy operations and enterprise scaling.",
      span: "md:col-span-5",
      highlight: true
    },
    { 
      id: "03", 
      title: "Web Scraping", 
      icon: <Database size={24} />,
      img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800", 
      desc: "Industrial-scale data harvesting from any web source at high speeds with intelligent proxy rotation.",
      span: "md:col-span-5"
    },
    { 
      id: "04", 
      title: "SaaS Systems", 
      icon: <Server size={24} />,
      img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800", 
      desc: "End-to-end cloud infrastructure and CMS development for high-availability digital products.",
      span: "md:col-span-7"
    },
    { 
      id: "05", 
      title: "App Development", 
      icon: <Smartphone size={24} />,
      img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800", 
      desc: "Modern, high-performance web and mobile applications with focus on UX and rapid deployment.",
      span: "md:col-span-6"
    },
    { 
      id: "06", 
      title: "Cloud Solutions", 
      icon: <CloudCog size={24} />,
      img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800", 
      desc: "Enterprise-grade cloud architecture optimizing your computational resources and security posture.",
      span: "md:col-span-6"
    }
  ];

  return (
    <section id="services" className="bg-white py-24 md:py-32 px-8 md:px-16 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div>
            <span className="text-purple-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">Our Capabilities</span>
            <h2 className="text-5xl md:text-7xl font-semibold tracking-tighter leading-none text-black">Solutions that <br /> build futures</h2>
          </div>
          <p className="text-gray-400 text-sm max-w-xs mt-8 md:mt-0 leading-relaxed font-medium">
            We merge cutting-edge AI with traditional engineering to fill the gap between vision and reality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-1 px-1 bg-gray-100 rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-2xl">
          {services.map((s, i) => (
            <div 
              key={i} 
              className={`group relative bg-white p-10 md:p-14 transition-all duration-700 hover:bg-[#080808] flex flex-col justify-between overflow-hidden cursor-pointer ${s.span}`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(139,92,246,0.12)_0%,transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 z-0"></div>
              
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-16">
                    <div className="flex flex-col">
                      <span className="text-purple-600 text-[10px] font-black tracking-[0.5em] mb-1">{s.id}</span>
                      <div className="h-0.5 w-6 bg-purple-600 transition-all duration-700 group-hover:w-12"></div>
                    </div>
                    <div className="w-12 h-12 rounded-2xl border border-gray-100 bg-gray-50/50 group-hover:border-purple-600/30 group-hover:bg-purple-600/10 flex items-center justify-center text-gray-400 group-hover:text-purple-400 transition-all duration-700 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                      {s.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6 text-black group-hover:text-white transition-colors duration-500">
                    {s.title}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-500 text-sm md:text-base leading-relaxed max-w-sm transition-colors duration-500">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-16 flex items-center justify-between">
                  <div className="flex items-center space-x-3 text-purple-600 font-black text-[10px] uppercase tracking-[0.3em] opacity-0 translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-700">
                    <span>View Solution</span>
                    <ArrowUpRight size={16} />
                  </div>
                  <div className="w-8 h-px bg-gray-200 group-hover:bg-purple-600/30 transition-colors"></div>
                </div>
              </div>

              <div className="absolute top-[10%] right-[-12%] w-[55%] aspect-square rounded-full overflow-hidden opacity-0 scale-75 blur-md group-hover:opacity-100 group-hover:scale-110 group-hover:blur-0 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none z-0 border border-purple-500/10 shadow-3xl">
                 <img src={s.img} alt={s.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100" />
                 <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
