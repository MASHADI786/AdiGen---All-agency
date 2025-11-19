
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Check, Zap, Building2, Rocket, Heart, Briefcase, Clock } from 'lucide-react';
import { ContactFormData } from '../types';

interface ContactFunnelProps {
  isOpen: boolean;
  onClose: () => void;
  onFlash: () => void;
}

const steps = ['BUDGET_TYPE', 'NEEDS_TIME', 'DETAILS'];

export const ContactFunnel: React.FC<ContactFunnelProps> = ({ isOpen, onClose, onFlash }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<ContactFormData>({
    budget: '',
    orgType: '',
    needs: [],
    deadline: '',
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep(prev => prev + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFlash(); // Trigger global flash
    setTimeout(() => setIsSubmitted(true), 200); // Show success after flash
  };

  const updateData = (field: keyof ContactFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleNeed = (need: string) => {
    const needs = formData.needs.includes(need)
      ? formData.needs.filter(n => n !== need)
      : [...formData.needs, need];
    updateData('needs', needs);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-nexus-black/90 backdrop-blur-xl"
        />

        {/* Modal Content */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-3xl bg-nexus-charcoal border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/20">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-nexus-neonBlue rounded-full animate-pulse" />
              <span className="font-mono text-sm tracking-widest text-gray-400">
                {isSubmitted ? 'TRANSMISSION_COMPLETE' : `STEP ${currentStep + 1} / 3: ${steps[currentStep]}`}
              </span>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="p-8 min-h-[400px] flex flex-col">
            {isSubmitted ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-20 h-20 rounded-full bg-nexus-neonGreen/20 flex items-center justify-center text-nexus-neonGreen mb-4">
                  <Check size={40} />
                </div>
                <h3 className="text-3xl font-bold text-white">PROPOSAL SENT</h3>
                <p className="text-gray-400 max-w-md">
                  We have received your directive. An encrypted confirmation has been sent to your inbox. We will establish contact within 1 hour.
                </p>
                <button onClick={onClose} className="mt-8 text-nexus-neonBlue hover:text-white underline underline-offset-4">
                  Return to Blueprint
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-8">
                
                {/* STEP 1: BUDGET & ORG */}
                {currentStep === 0 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                    <div className="space-y-4">
                      <label className="text-lg font-bold text-white block">What is your estimated investment?</label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {['< $10k', '$10k - $50k', '$50k - $100k', 'Not Sure'].map(opt => (
                          <button 
                            key={opt}
                            type="button"
                            onClick={() => updateData('budget', opt)}
                            className={`p-4 rounded-lg border text-sm font-mono transition-all ${formData.budget === opt ? 'bg-nexus-neonBlue text-black border-nexus-neonBlue' : 'bg-transparent border-gray-700 hover:border-white'}`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="text-lg font-bold text-white block">Organization Type</label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                          { label: 'Startup', icon: Rocket },
                          { label: 'Enterprise', icon: Building2 },
                          { label: 'Agency', icon: Briefcase },
                          { label: 'Non-Profit', icon: Heart }
                        ].map(({ label, icon: Icon }) => (
                          <button 
                            key={label}
                            type="button"
                            onClick={() => updateData('orgType', label)}
                            className={`p-4 rounded-lg border flex flex-col items-center gap-2 transition-all ${formData.orgType === label ? 'bg-nexus-neonMagenta text-black border-nexus-neonMagenta' : 'bg-transparent border-gray-700 hover:border-white'}`}
                          >
                            <Icon size={20} />
                            <span className="text-xs font-mono uppercase">{label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: NEEDS & TIME */}
                {currentStep === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                     <div className="space-y-4">
                      <label className="text-lg font-bold text-white block">What are you looking for?</label>
                      <div className="grid grid-cols-2 gap-3">
                        {['Brand Strategy', 'Web Development', '3D Motion', 'Marketing Campaign', 'Product Design', 'Ongoing Support'].map(need => (
                          <button 
                            key={need}
                            type="button"
                            onClick={() => toggleNeed(need)}
                            className={`p-4 rounded-lg border text-left text-sm font-mono transition-all flex justify-between items-center ${formData.needs.includes(need) ? 'bg-white/10 border-nexus-neonCyan text-nexus-neonCyan' : 'bg-transparent border-gray-700 hover:border-white'}`}
                          >
                            {need}
                            {formData.needs.includes(need) && <Check size={16} />}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <label className="text-lg font-bold text-white block">Ideal Timeline</label>
                      <div className="flex gap-3 overflow-x-auto pb-2">
                        {['ASAP', '1-3 Months', '3-6 Months', 'Exploring'].map(time => (
                          <button 
                            key={time}
                            type="button"
                            onClick={() => updateData('deadline', time)}
                            className={`flex-1 min-w-[100px] p-3 rounded-lg border text-sm font-mono transition-all ${formData.deadline === time ? 'bg-nexus-neonGreen text-black border-nexus-neonGreen' : 'bg-transparent border-gray-700 hover:border-white'}`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: CONTACT */}
                {currentStep === 2 && (
                   <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                      <div className="space-y-4">
                        <label className="text-lg font-bold text-white block">Final Details</label>
                        <input 
                          type="text" 
                          placeholder="Your Name" 
                          className="w-full bg-black/50 border border-gray-700 rounded-lg p-4 text-white focus:border-nexus-neonBlue outline-none"
                          value={formData.name}
                          onChange={(e) => updateData('name', e.target.value)}
                        />
                        <input 
                          type="email" 
                          placeholder="Work Email" 
                          className="w-full bg-black/50 border border-gray-700 rounded-lg p-4 text-white focus:border-nexus-neonBlue outline-none"
                          value={formData.email}
                          onChange={(e) => updateData('email', e.target.value)}
                        />
                        <textarea 
                          placeholder="Anything else we should know?" 
                          rows={3}
                          className="w-full bg-black/50 border border-gray-700 rounded-lg p-4 text-white focus:border-nexus-neonBlue outline-none"
                          value={formData.message}
                          onChange={(e) => updateData('message', e.target.value)}
                        />
                      </div>
                   </motion.div>
                )}

                {/* Navigation */}
                <div className="mt-auto pt-6 border-t border-white/10 flex justify-end gap-4">
                  {currentStep > 0 && (
                    <button 
                      type="button"
                      onClick={() => setCurrentStep(prev => prev - 1)}
                      className="px-6 py-3 text-sm font-mono text-gray-400 hover:text-white"
                    >
                      BACK
                    </button>
                  )}
                  
                  {currentStep < steps.length - 1 ? (
                    <button 
                      type="button"
                      onClick={handleNext}
                      className="px-8 py-3 bg-white text-black font-bold rounded hover:bg-gray-200 flex items-center gap-2"
                    >
                      NEXT STEP <ArrowRight size={18} />
                    </button>
                  ) : (
                    <button 
                      type="submit"
                      className="px-10 py-4 bg-nexus-glitchRed text-white font-bold rounded hover:bg-red-600 flex items-center gap-2 shadow-[0_0_20px_rgba(255,0,60,0.4)] hover:scale-105 transition-transform"
                    >
                      <Zap size={18} className="fill-current" /> INITIALIZE PROJECT
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
