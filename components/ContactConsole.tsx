import React from 'react';
import { Send } from 'lucide-react';

export const ContactConsole: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-nexus-black border-t border-gray-900">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-nexus-gray/30 border border-white/10 backdrop-blur-xl p-1 rounded-xl">
          <div className="bg-black/80 rounded-lg p-8 md:p-12 shadow-2xl border border-white/5 relative overflow-hidden">
            
            {/* Scanline Effect */}
            <div className="absolute inset-0 pointer-events-none bg-scanline opacity-5"></div>

            <div className="mb-10">
              <div className="text-4xl font-bold tracking-tighter text-white mb-6">
                ADIGEN<span className="text-nexus-neonBlue">.</span>
              </div>
              <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
                <span className="w-3 h-3 bg-nexus-glitchRed rounded-full animate-ping"></span>
                INITIATE_CONTACT
              </h2>
              <p className="font-mono text-gray-500 text-sm">Secure channel open. Encrypted.</p>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-mono text-xs text-nexus-neonBlue uppercase">Identity</label>
                  <input type="text" className="w-full bg-gray-900/50 border border-gray-700 p-3 focus:border-nexus-neonBlue focus:bg-gray-900 outline-none text-white transition-all" placeholder="Name or Org" />
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-xs text-nexus-neonBlue uppercase">Frequency</label>
                  <input type="email" className="w-full bg-gray-900/50 border border-gray-700 p-3 focus:border-nexus-neonBlue focus:bg-gray-900 outline-none text-white transition-all" placeholder="Email Address" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-mono text-xs text-nexus-neonBlue uppercase">Parameters</label>
                <select className="w-full bg-gray-900/50 border border-gray-700 p-3 focus:border-nexus-neonBlue focus:bg-gray-900 outline-none text-white transition-all">
                  <option>Select Directive...</option>
                  <option>New Project Strategy</option>
                  <option>Technical Audit</option>
                  <option>General Inquiry</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="font-mono text-xs text-nexus-neonBlue uppercase">Transmission</label>
                <textarea rows={4} className="w-full bg-gray-900/50 border border-gray-700 p-3 focus:border-nexus-neonBlue focus:bg-gray-900 outline-none text-white transition-all" placeholder="Describe your objective..."></textarea>
              </div>

              <button type="button" className="w-full bg-white hover:bg-nexus-neonBlue hover:text-black text-black font-bold py-4 transition-colors flex items-center justify-center gap-2 group">
                TRANSMIT DATA <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

          </div>
        </div>
      </div>
    </section>
  );
};