import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface NavbarProps {
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'WORK_LOG', href: '#work' },
    { label: 'SOLUTIONS', href: '#services' },
    { label: 'THE_ENGINE', href: '#agency' },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-40 text-white p-6 flex justify-between items-center pointer-events-none">
        {/* Logo */}
        <div className="pointer-events-auto flex items-center cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="text-3xl md:text-4xl font-bold tracking-tighter text-white group-hover:text-nexus-neonBlue transition-colors duration-300">
            ADIGEN<span className="text-nexus-neonBlue">.</span>
          </span>
        </div>

        {/* Desktop Nav - Hidden by default, revealed as minimal icons or text in corner */}
        <div className="pointer-events-auto flex items-center gap-6">
           {/* Contact CTA - Always visible */}
           <button 
            onClick={onOpenContact}
            className="hidden md:flex items-center gap-2 px-6 py-2 bg-white text-black font-bold uppercase tracking-wider hover:bg-nexus-neonBlue hover:text-black transition-all clip-path-slant"
          >
            <span className="w-2 h-2 bg-nexus-glitchRed rounded-full animate-pulse" />
            Start Project
          </button>

          {/* Menu Toggle */}
          <button 
            onClick={() => setIsOpen(true)}
            className="pointer-events-auto bg-black/50 backdrop-blur-md border border-white/20 p-3 hover:bg-white hover:text-black transition-colors rounded-full"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Full Screen Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-nexus-black flex flex-col items-center justify-center"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-8 text-white hover:text-nexus-neonBlue transition-colors p-4"
            >
              <X size={48} strokeWidth={1} />
            </button>

            <div className="space-y-8 text-center">
              {navItems.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * 0.1 }}
                >
                  <button 
                    onClick={() => handleNavClick(item.href)}
                    className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 hover:to-nexus-neonBlue transition-all tracking-tighter uppercase"
                  >
                    {item.label}
                  </button>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="pt-12"
              >
                <button 
                  onClick={() => { setIsOpen(false); onOpenContact(); }}
                  className="text-2xl font-mono text-nexus-neonBlue border border-nexus-neonBlue px-8 py-4 hover:bg-nexus-neonBlue hover:text-black transition-all uppercase"
                >
                  Initialize Project
                </button>
              </motion.div>
            </div>

            {/* Decorative Grid */}
            <div className="absolute inset-0 bg-blueprint opacity-10 pointer-events-none z-[-1]" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};