import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Box } from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: '01',
    title: 'FinTech Data Core',
    client: 'OmniBank',
    problem: 'Legacy infrastructure bottleneck',
    solution: 'Distributed ledger visualization',
    metric: '+400% Speed',
    tags: ['WebGL', 'React', 'Fintech']
  },
  {
    id: '02',
    title: 'Neo-Fashion Retail',
    client: 'VOGUE_X',
    problem: 'Low mobile retention',
    solution: '3D Virtual Fitting Room',
    metric: '68% Lift',
    tags: ['Three.js', 'eCommerce', 'UX']
  },
  {
    id: '03',
    title: 'Smart City Dashboard',
    client: 'MetroSystems',
    problem: 'Opaque civic data',
    solution: 'Real-time digital twin',
    metric: '1.2M Users',
    tags: ['Data Viz', 'IOT', 'Dashboards']
  }
];

export const ProjectShowcase: React.FC = () => {
  return (
    <section id="work" className="py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end gap-4 mb-20">
          <h2 className="text-6xl font-bold tracking-tighter text-white mix-blend-difference">WORK_LOG</h2>
          <span className="font-mono text-nexus-neonCyan text-sm mb-2 animate-pulse">/// DECRYPTING SUCCESS_METRICS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-nexus-black/40 backdrop-blur-sm border border-white/10 hover:border-nexus-neonCyan transition-all duration-500 h-[400px] flex flex-col justify-between p-6 overflow-hidden"
            >
              {/* Abstract Grid BG */}
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
              
              {/* Floating 3D Cube Placeholder Effect */}
              <div className="absolute -right-12 -top-12 w-40 h-40 border border-white/5 rotate-45 group-hover:rotate-90 transition-transform duration-700 group-hover:border-nexus-neonCyan/30" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-8">
                   <div className="w-8 h-8 bg-white/5 flex items-center justify-center font-mono text-xs text-nexus-neonCyan border border-white/10">
                     {project.id}
                   </div>
                   <ArrowUpRight className="text-gray-500 group-hover:text-nexus-neonCyan transition-colors" />
                </div>

                <h3 className="text-3xl font-bold mb-2 leading-none">{project.title}</h3>
                <p className="font-mono text-xs text-gray-400 mb-6">CLIENT // {project.client}</p>

                <div className="space-y-4">
                   <div className="border-l-2 border-nexus-glitchRed pl-3">
                      <p className="text-[10px] uppercase tracking-widest text-gray-500">Challenge</p>
                      <p className="text-sm text-gray-300 line-clamp-2">{project.problem}</p>
                   </div>
                   <div className="border-l-2 border-nexus-neonGreen pl-3">
                      <p className="text-[10px] uppercase tracking-widest text-gray-500">Outcome</p>
                      <p className="text-xl font-bold text-white">{project.metric}</p>
                   </div>
                </div>
              </div>
              
              {/* Hover Reveal */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-nexus-neonCyan transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};