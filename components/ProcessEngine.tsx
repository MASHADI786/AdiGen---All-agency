
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Cpu, Zap } from 'lucide-react';

const steps = [
    { id: 1, title: 'DISCOVERY', desc: 'System Audit & Data Ingestion', icon: Target },
    { id: 2, title: 'STRATEGY', desc: 'Architecture & Roadmap Design', icon: Users },
    { id: 3, title: 'EXECUTION', desc: 'Agile Development & Deployment', icon: Cpu },
    { id: 4, title: 'OPTIMIZE', desc: 'Continuous Loop Improvement', icon: Zap }
];

export const ProcessEngine: React.FC = () => {
    const [hovered, setHovered] = useState<number | null>(null);

    return (
        <section id="agency" className="min-h-screen flex items-center relative z-10 bg-black/30 backdrop-blur-[2px]">
            <div className="max-w-7xl mx-auto px-4 text-center w-full">
                <div className="mb-20">
                    <div className="inline-block border border-nexus-neonGreen text-nexus-neonGreen px-4 py-1 text-xs font-mono mb-4">
                        THE_ENGINE v2.0
                    </div>
                    <h2 className="text-5xl font-bold">OPERATING PROTOCOLS</h2>
                </div>
                
                <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Connecting Line */}
                    <div className="hidden md:block absolute top-12 left-0 w-full h-px bg-gradient-to-r from-transparent via-nexus-neonGreen/50 to-transparent -z-10" />

                    {steps.map((step) => {
                        const Icon = step.icon;
                        return (
                            <div 
                                key={step.id}
                                onMouseEnter={() => setHovered(step.id)}
                                onMouseLeave={() => setHovered(null)}
                                className="relative group cursor-default flex flex-col items-center"
                            >
                                <motion.div 
                                    className={`w-24 h-24 mb-8 border border-gray-700 bg-nexus-black flex items-center justify-center transition-all duration-500 relative z-10 group-hover:border-nexus-neonGreen`}
                                    animate={{ rotate: hovered === step.id ? 45 : 0 }}
                                >
                                    <Icon size={32} className={`transition-colors ${hovered === step.id ? 'text-nexus-neonGreen' : 'text-gray-500'}`} />
                                </motion.div>

                                <h3 className={`text-xl font-bold tracking-widest mb-2 transition-colors duration-300 ${hovered === step.id ? 'text-white' : 'text-gray-500'}`}>
                                    {step.title}
                                </h3>
                                
                                <div className={`text-sm font-mono text-nexus-neonGreen transition-all duration-300 ${hovered === step.id ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
                                    {step.desc}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-4 opacity-50 hover:opacity-100 transition-opacity">
                    <div className="text-left border-l border-white/20 pl-4">
                        <div className="text-3xl font-bold">12+</div>
                        <div className="text-xs font-mono text-gray-400">YEARS_ACTIVE</div>
                    </div>
                    <div className="text-left border-l border-white/20 pl-4">
                        <div className="text-3xl font-bold">850+</div>
                        <div className="text-xs font-mono text-gray-400">PROJECTS_DEPLOYED</div>
                    </div>
                    <div className="text-left border-l border-white/20 pl-4">
                        <div className="text-3xl font-bold">24h</div>
                        <div className="text-xs font-mono text-gray-400">AVG_RESPONSE_TIME</div>
                    </div>
                    <div className="text-left border-l border-white/20 pl-4">
                        <div className="text-3xl font-bold">100%</div>
                        <div className="text-xs font-mono text-gray-400">SYSTEM_UPTIME</div>
                    </div>
                </div>
            </div>
        </section>
    );
};
