import React from 'react';
import { Github, Twitter, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-nexus-black border-t border-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
           <span className="text-2xl font-bold tracking-tighter text-white">
             ADIGEN<span className="text-nexus-neonBlue">.</span>
           </span>
        </div>
        
        <div className="text-gray-600 text-sm font-mono text-center">
          © {new Date().getFullYear()} ADIGEN MEDIA SYSTEMS. <br className="md:hidden"/> ALL RIGHTS RESERVED.
        </div>

        <div className="flex gap-6">
          <a href="#" className="text-gray-600 hover:text-nexus-neonBlue transition-colors"><Github size={20} /></a>
          <a href="#" className="text-gray-600 hover:text-nexus-neonBlue transition-colors"><Twitter size={20} /></a>
          <a href="#" className="text-gray-600 hover:text-nexus-neonBlue transition-colors"><Linkedin size={20} /></a>
        </div>
      </div>
    </footer>
  );
};