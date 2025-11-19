
import React, { useState, useEffect } from 'react';
import { HashRouter } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero3D } from './components/Hero3D';
import { ProjectShowcase } from './components/ProjectShowcase';
import { ServiceConfigurator } from './components/PricingCalculator';
import { ProcessEngine } from './components/ProcessEngine';
import { ContactFunnel } from './components/ContactFunnel';
import { ChatWidget } from './components/ChatWidget';
import { Footer } from './components/Footer';
import { CursorFollower } from './components/CursorFollower';
import { useInView } from 'framer-motion';

// Helper to track sections
const SectionTracker: React.FC<{ 
  children: React.ReactNode, 
  onInView: () => void,
  id?: string 
}> = ({ children, onInView, id }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { amount: 0.3 });

  useEffect(() => {
    if (isInView) onInView();
  }, [isInView, onInView]);

  return <div ref={ref} id={id}>{children}</div>;
};

function App() {
  const [sectionIndex, setSectionIndex] = useState(0);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [flash, setFlash] = useState(false);

  const triggerFlash = () => {
    setFlash(true);
    setTimeout(() => setFlash(false), 150);
  };

  return (
    <HashRouter>
      <div className="min-h-screen text-white selection:bg-nexus-neonMagenta selection:text-white overflow-x-hidden">
        <CursorFollower />
        <Navbar onOpenContact={() => setIsContactOpen(true)} />
        
        {/* Camera Flash Effect */}
        <div className={`fixed inset-0 z-[100] bg-white pointer-events-none transition-opacity duration-75 ${flash ? 'opacity-100' : 'opacity-0'}`} />

        {/* Global Background 3D Scene */}
        <Hero3D sectionIndex={sectionIndex} />

        <main className="relative z-10">
          {/* SECTION 0: HERO (Side Angle) */}
          <SectionTracker onInView={() => setSectionIndex(0)}>
            <div className="h-screen flex flex-col justify-center items-center text-center px-4">
                <h1 className="text-7xl md:text-9xl font-bold tracking-tighter mb-6 mix-blend-difference">
                   <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-transparent">SYSTEM</span>
                   <span className="block text-nexus-neonMagenta">BLUEPRINT</span>
                </h1>
                <p className="font-mono text-gray-400 max-w-md mx-auto mb-12">
                   Advanced digital problem solving. <br/> Scroll to configure your solution.
                </p>
                <div className="animate-bounce text-nexus-neonCyan font-mono text-xs">
                   SCROLL_TO_BEGIN
                </div>
                
                <button 
                  onClick={() => setIsContactOpen(true)}
                  className="mt-8 md:hidden px-8 py-3 bg-white text-black font-bold uppercase"
                >
                  Start Project
                </button>
            </div>
          </SectionTracker>

          {/* SECTION 1: WORK (Frontal View) */}
          <SectionTracker onInView={() => setSectionIndex(1)} id="work">
            <ProjectShowcase />
          </SectionTracker>
          
          {/* SECTION 2: SERVICES / CONFIGURATOR (Zoom In) */}
          <SectionTracker onInView={() => setSectionIndex(2)} id="services">
            <ServiceConfigurator />
          </SectionTracker>

          {/* SECTION 3: PROCESS / ABOUT (Pull Back) */}
          <SectionTracker onInView={() => setSectionIndex(3)} id="agency">
            <ProcessEngine />
          </SectionTracker>
        </main>

        <Footer />
        
        {/* Global Overlays */}
        <ContactFunnel 
          isOpen={isContactOpen} 
          onClose={() => setIsContactOpen(false)} 
          onFlash={triggerFlash} 
        />
        <ChatWidget />
      </div>
    </HashRouter>
  );
}

export default App;
