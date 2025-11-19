
import React, { useState, useEffect } from 'react';
import { Check, Plus, Zap, Clock, ArrowRight, Box, User, Rocket, Building2 } from 'lucide-react';
import { ServiceItem, BusinessScale } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

const initialServices: ServiceItem[] = [
  // Strategy
  { id: 'strat-1', name: 'Brand Identity Core', category: 'STRATEGY', basePrice: 5000, baseTimeWeeks: 2, description: 'Logo, typography, color systems.', active: false },
  { id: 'strat-2', name: 'Market Positioning', category: 'STRATEGY', basePrice: 3000, baseTimeWeeks: 1, description: 'Competitor analysis & voice.', active: false },
  
  // Design
  { id: 'des-1', name: 'UI/UX Systems', category: 'DESIGN', basePrice: 8000, baseTimeWeeks: 4, description: 'High-fidelity screens & prototypes.', active: false, hasModifiers: true, modifierName: 'Complexity', modifierOptions: [{ label: 'Standard', priceMultiplier: 1, timeMultiplier: 1 }, { label: 'Advanced', priceMultiplier: 1.5, timeMultiplier: 1.2 }], selectedModifierIndex: 0 },
  { id: 'des-2', name: '3D Motion Assets', category: 'DESIGN', basePrice: 6000, baseTimeWeeks: 3, description: 'WebGL ready models & animations.', active: false, hasModifiers: true, modifierName: 'Quantity', modifierOptions: [{ label: '1-3 Assets', priceMultiplier: 1, timeMultiplier: 1 }, { label: '4-8 Assets', priceMultiplier: 1.8, timeMultiplier: 1.5 }], selectedModifierIndex: 0 },
  
  // Dev
  { id: 'dev-1', name: 'Frontend Engineering', category: 'DEV', basePrice: 10000, baseTimeWeeks: 6, description: 'React/Next.js implementation.', active: false },
  { id: 'dev-2', name: 'CMS Integration', category: 'DEV', basePrice: 4000, baseTimeWeeks: 2, description: 'Headless CMS setup.', active: false },
  
  // Growth
  { id: 'gro-1', name: 'SEO & Analytics', category: 'GROWTH', basePrice: 2500, baseTimeWeeks: 1, description: 'Technical audit & tracking.', active: false },
];

const scaleMultipliers = {
  [BusinessScale.INDIVIDUAL]: 0.75,
  [BusinessScale.STARTUP]: 1.0,
  [BusinessScale.ORGANIZATION]: 1.75
};

const scaleLabels = {
  [BusinessScale.INDIVIDUAL]: { 
    label: 'INDIVIDUAL', 
    icon: User, 
    desc: 'Solo Founder / Creator', 
    badge: '0.75x',
    activeClass: 'bg-nexus-neonBlue text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]',
    textClass: 'text-nexus-neonBlue'
  },
  [BusinessScale.STARTUP]: { 
    label: 'STARTUP', 
    icon: Rocket, 
    desc: 'Small Business / Series A', 
    badge: '1.0x',
    activeClass: 'bg-nexus-neonGreen text-black shadow-[0_0_15px_rgba(204,255,0,0.4)]',
    textClass: 'text-nexus-neonGreen'
  },
  [BusinessScale.ORGANIZATION]: { 
    label: 'ORGANIZATION', 
    icon: Building2, 
    desc: 'Enterprise / Corp', 
    badge: '1.75x',
    activeClass: 'bg-nexus-neonMagenta text-black shadow-[0_0_15px_rgba(255,0,255,0.4)]',
    textClass: 'text-nexus-neonMagenta'
  }
};

const scaleOrder = [BusinessScale.INDIVIDUAL, BusinessScale.STARTUP, BusinessScale.ORGANIZATION];

export const ServiceConfigurator: React.FC = () => {
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalWeeks, setTotalWeeks] = useState(0);
  const [scale, setScale] = useState<BusinessScale>(BusinessScale.INDIVIDUAL);

  useEffect(() => {
    let price = 0;
    let weeks = 0;
    const scaleMult = scaleMultipliers[scale];

    services.forEach(s => {
      if (s.active) {
        let multiplierPrice = 1;
        let multiplierTime = 1;
        if (s.hasModifiers && s.modifierOptions && s.selectedModifierIndex !== undefined) {
          multiplierPrice = s.modifierOptions[s.selectedModifierIndex].priceMultiplier;
          multiplierTime = s.modifierOptions[s.selectedModifierIndex].timeMultiplier;
        }
        // Scale time slightly for organizations due to complexity/meetings
        const timeScale = scale === BusinessScale.ORGANIZATION ? 1.2 : 1;
        
        price += (s.basePrice * multiplierPrice) * scaleMult;
        weeks += (s.baseTimeWeeks * multiplierTime) * timeScale;
      }
    });
    setTotalPrice(price);
    setTotalWeeks(Math.ceil(weeks * 0.8)); // 20% efficiency discount for parallel work
  }, [services, scale]);

  const toggleService = (id: string) => {
    setServices(services.map(s => s.id === id ? { ...s, active: !s.active } : s));
  };

  const updateModifier = (id: string, index: number) => {
    setServices(services.map(s => s.id === id ? { ...s, selectedModifierIndex: index } : s));
  };

  const categories = ['STRATEGY', 'DESIGN', 'DEV', 'GROWTH'];

  const getScaledPrice = (service: ServiceItem) => {
    const modMult = service.hasModifiers && service.modifierOptions 
      ? service.modifierOptions[service.selectedModifierIndex || 0].priceMultiplier 
      : 1;
    return service.basePrice * modMult * scaleMultipliers[scale];
  };

  const currentThemeColor = scale === BusinessScale.INDIVIDUAL 
    ? 'text-nexus-neonBlue' 
    : scale === BusinessScale.STARTUP 
      ? 'text-nexus-neonGreen' 
      : 'text-nexus-neonMagenta';

  const currentBorderColor = scale === BusinessScale.INDIVIDUAL 
    ? 'border-nexus-neonBlue' 
    : scale === BusinessScale.STARTUP 
      ? 'border-nexus-neonGreen' 
      : 'border-nexus-neonMagenta';

  return (
    <section id="configurator" className="py-24 relative z-10 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 w-full">
        
        <div className="mb-12">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 mix-blend-difference">BUILD YOUR SYSTEM</h2>
          <p className={`font-mono ${currentThemeColor} transition-colors duration-500`}>Configure modules. Initialize protocol.</p>
        </div>

        {/* SCALE SELECTOR */}
        <div className="mb-12 bg-nexus-black/40 border border-white/10 p-2 rounded-lg inline-flex flex-col md:flex-row gap-2 backdrop-blur-md">
          {scaleOrder.map((key) => {
            const Item = scaleLabels[key];
            const Icon = Item.icon;
            const isActive = scale === key;
            return (
              <button
                key={key}
                onClick={() => setScale(key)}
                className={`flex items-center gap-3 px-6 py-3 rounded-md transition-all duration-300 relative overflow-hidden group ${
                  isActive 
                    ? Item.activeClass
                    : 'hover:bg-white/5 text-gray-400 hover:text-white'
                }`}
              >
                <Icon size={18} className={`relative z-10 transition-colors duration-300 ${isActive ? 'text-black' : Item.textClass}`} />
                <div className="text-left relative z-10">
                  <div className={`text-xs font-bold tracking-wider transition-colors duration-300 ${isActive ? 'text-black' : 'text-white'}`}>
                    {Item.label}
                  </div>
                  <div className={`text-[10px] font-mono transition-colors duration-300 ${isActive ? 'text-black/70' : 'text-gray-500'}`}>
                    {Item.desc}
                  </div>
                </div>
                
                {/* Badge */}
                <div className={`absolute top-1 right-1 text-[9px] font-mono px-1 rounded transition-colors duration-300 ${
                    isActive ? 'bg-black/20 text-black' : 'bg-white/10 text-gray-400'
                }`}>
                    {Item.badge}
                </div>

                {/* Shine effect on hover if not active */}
                {!isActive && <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform" />}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COL: Service List */}
          <div className="lg:col-span-7 space-y-8 pr-0 lg:pr-8">
            {categories.map(cat => (
              <div key={cat} className="mb-8">
                <h3 className={`font-mono text-sm tracking-widest mb-4 border-b pb-2 transition-colors duration-500 ${currentThemeColor} border-white/10`}>{cat}_MODULES</h3>
                <div className="space-y-3">
                  {services.filter(s => s.category === cat).map(service => {
                    const currentPrice = getScaledPrice(service);
                    return (
                      <div 
                        key={service.id} 
                        className={`group relative p-4 border transition-all duration-300 ${
                          service.active 
                            ? `bg-white/5 ${currentBorderColor}` 
                            : 'bg-black/40 border-gray-800 hover:border-gray-600'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-1">
                              <span className={`font-bold text-lg ${service.active ? 'text-white' : 'text-gray-400'}`}>
                                {service.name}
                              </span>
                              {service.active && <Check size={16} className={currentThemeColor} />}
                            </div>
                            <p className="text-xs font-mono text-gray-500 mb-3">{service.description}</p>
                            
                            {/* Modifiers */}
                            <AnimatePresence>
                              {service.active && service.hasModifiers && (
                                <motion.div 
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="flex gap-2 mt-2 bg-black/50 p-1 rounded inline-flex border border-gray-800">
                                    {service.modifierOptions?.map((opt, idx) => (
                                      <button
                                        key={idx}
                                        onClick={(e) => { e.stopPropagation(); updateModifier(service.id, idx); }}
                                        className={`px-3 py-1 text-xs font-mono transition-colors ${
                                          service.selectedModifierIndex === idx 
                                            ? `${currentThemeColor} font-bold bg-white/10` 
                                            : 'text-gray-400 hover:text-white'
                                        }`}
                                      >
                                        {opt.label}
                                      </button>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          <div className="text-right">
                            <motion.div 
                                key={`${scale}-${currentPrice}`} // Trigger animation on change
                                initial={{ opacity: 0, y: -5 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`font-mono mb-2 ${currentThemeColor}`}
                            >
                              ${currentPrice.toLocaleString()}
                            </motion.div>
                            <button 
                              onClick={() => toggleService(service.id)}
                              className={`p-2 rounded-full border transition-all ${
                                service.active 
                                  ? `${currentThemeColor} ${currentBorderColor} bg-white/10 rotate-45` 
                                  : 'border-gray-600 text-gray-600 hover:border-white hover:text-white'
                              }`}
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT COL: Sticky Blueprint */}
          <div className="lg:col-span-5">
             <div className="sticky top-32">
                <div className={`glass-panel p-8 relative overflow-hidden border-l-4 transition-colors duration-500 ${currentBorderColor}`}>
                  {/* Decorative */}
                  <div className={`absolute top-0 right-0 p-2 font-mono text-[10px] opacity-50 ${currentThemeColor}`}>
                    SYS_ID: #8X-29
                  </div>

                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Box className={currentThemeColor} /> PROJECT BLUEPRINT
                  </h3>
                  
                  <div className={`mb-4 px-3 py-1 border rounded text-xs font-mono inline-block uppercase bg-white/5 ${currentThemeColor} ${currentBorderColor}`}>
                    TARGET: {scaleLabels[scale].label} ({scaleLabels[scale].badge})
                  </div>

                  {/* Selected List */}
                  <div className="mb-8 min-h-[200px] max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                     {services.filter(s => s.active).length === 0 ? (
                       <div className="h-full flex items-center justify-center text-gray-600 font-mono text-sm italic border border-dashed border-gray-800 rounded p-8">
                         Select modules to initialize blueprint...
                       </div>
                     ) : (
                       <div className="space-y-2">
                         {services.filter(s => s.active).map(s => (
                           <motion.div 
                             initial={{ x: 20, opacity: 0 }}
                             animate={{ x: 0, opacity: 1 }}
                             key={s.id} 
                             className="flex justify-between items-center text-sm border-b border-white/10 pb-2"
                           >
                             <span className="text-gray-300">{s.name}</span>
                             <span className={`font-mono ${currentThemeColor}`}>
                               ${getScaledPrice(s).toLocaleString()}
                             </span>
                           </motion.div>
                         ))}
                       </div>
                     )}
                  </div>

                  {/* Totals */}
                  <div className="border-t border-white/20 pt-6 space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 text-gray-400">
                         <Clock size={16} /> <span>Est. Timeline</span>
                      </div>
                      <div className="font-mono text-xl font-bold text-white">{totalWeeks} Weeks</div>
                    </div>
                    <div className="flex justify-between items-center">
                       <div className="flex items-center gap-2 text-gray-400">
                         <Zap size={16} /> <span>Est. Investment</span>
                       </div>
                       <motion.div 
                            key={totalPrice}
                            initial={{ scale: 1.1, color: '#fff' }}
                            animate={{ scale: 1, color: '#00f0ff' }}
                            className={`font-mono text-3xl font-bold text-glow ${currentThemeColor}`}
                       >
                         ${totalPrice.toLocaleString()}
                       </motion.div>
                    </div>
                  </div>

                  {/* CTA */}
                  <a 
                    href="#contact" 
                    className={`mt-8 w-full bg-white text-black font-bold py-4 px-6 flex items-center justify-between group transition-all hover:bg-gray-200`}
                  >
                    <span>GENERATE PROPOSAL</span>
                    <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                  </a>
                  
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};
