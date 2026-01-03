
import React, { useState } from 'react';
import { Send, Plus, Minus } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const faqs = [
    { 
      question: "How do your custom AI agents handle multi-step reasoning?", 
      answer: "Our agents utilize high-order chain-of-thought prompting and vector memory systems to maintain context across complex workflows, ensuring accurate task execution even in dynamic environments.",
      id: 1 
    },
    { 
      question: "Can your dashboards integrate with legacy ERP systems?", 
      answer: "Yes, we build custom bridge APIs and middleware that securely sync data between your existing legacy infrastructure and our modern real-time visual centers.",
      id: 2 
    },
    { 
      question: "What is your protocol for industrial web scraping security?", 
      answer: "We employ advanced fingerprinting, residential proxy networks, and headless browser clusters to ensure data harvesting is efficient, ethical, and resilient against bot detection.",
      id: 3 
    },
    { 
      question: "How do you ensure post-deployment maintenance of AI models?", 
      answer: "We provide recurring model fine-tuning and oversight services, monitoring for data drift and performance decay to keep your intelligence ecosystem at peak efficiency.",
      id: 4 
    },
  ];

  return (
    <section id="faq" className="bg-black py-24 md:py-40 px-8 md:px-16 text-white overflow-hidden">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-5">
          <span className="text-purple-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">Support Center</span>
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-8">
            Common <br /><span className="text-white/40">Inquiries</span>
          </h2>
          <p className="text-white/30 text-sm max-w-xs leading-relaxed font-medium mb-12">
            Technical clarity is our priority. Explore how we solve complex problems with refined engineering.
          </p>
          <div className="flex items-center space-x-4">
             <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-purple-600 hover:text-black transition-all cursor-pointer">
               <Send size={18} />
             </div>
             <span className="text-white/50 text-[10px] font-bold uppercase tracking-widest">Talk to an Engineer</span>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7 flex flex-col space-y-2">
          {faqs.map((f) => (
            <div 
              key={f.id} 
              className={`faq-item w-full transition-all duration-700 rounded-[2rem] overflow-hidden ${openId === f.id ? 'bg-white/5 py-8 px-8' : 'hover:bg-white/5 py-4 px-8'}`}
              onClick={() => setOpenId(openId === f.id ? null : f.id)}
            >
              <div className="flex items-center justify-between cursor-pointer group">
                <span className={`text-lg md:text-xl font-medium transition-colors duration-500 ${openId === f.id ? 'text-purple-400' : 'text-white/70 group-hover:text-white'}`}>
                  {f.question}
                </span>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-700 ${openId === f.id ? 'bg-purple-600 text-black rotate-180' : 'bg-white/5 text-white/40 group-hover:text-purple-400'}`}>
                  {openId === f.id ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </div>
              
              <div className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${openId === f.id ? 'max-h-60 mt-6 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="text-white/40 text-sm md:text-base leading-relaxed max-w-lg">
                  {f.answer}
                </p>
                <div className="mt-8 pt-6 border-t border-white/5 flex space-x-4">
                   <span className="text-[10px] font-bold uppercase tracking-widest text-purple-600">Case Study</span>
                   <span className="text-[10px] font-bold uppercase tracking-widest text-white/20">Technical Spec</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
