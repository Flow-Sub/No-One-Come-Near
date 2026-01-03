
import React, { useState } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VisionSection } from './components/VisionSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { AutomationShowcase } from './components/AutomationShowcase';
import { ShowcaseSection } from './components/ShowcaseSection';
import { FAQSection } from './components/FAQSection';
import { EchoCore } from './components/EchoCore';
import { GetStarted } from './components/GetStarted';
import { Footer } from './components/Footer';
import { CubixnCore } from './components/CubixnCore';

const App: React.FC = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <main className="min-h-screen bg-black">
      <Preloader onComplete={() => setLoaded(true)} />
      
      {loaded && <CubixnCore />}
      
      <Navbar active={loaded} />
      <Hero active={loaded} />
      
      <div className={`transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        <VisionSection />
        <ServicesSection />
        <PortfolioSection />
        <AutomationShowcase />
        <ShowcaseSection />
        <EchoCore />
        <FAQSection />
        <GetStarted />
        <Footer />
      </div>

      <style>{`
        .preserve-3d {
          transform-style: preserve-3d;
        }
      `}</style>
    </main>
  );
};

export default App;
