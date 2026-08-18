import React from 'react';
import { skillsData } from '../data/portfolioData';
import { Cpu, Server } from 'lucide-react';
import useMouseSpotlight from '../hooks/useMouseSpotlight';
import ScrollReveal from './ScrollReveal';

export default function Skills() {
  const frontEndSpotlight = useMouseSpotlight();
  const backEndSpotlight = useMouseSpotlight();

  return (
    <section 
      id="skills" 
      className="py-24 relative overflow-hidden bg-slate-950/30 border-t border-slate-900/50"
    >
      {/* Decorative Blur */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center md:text-left mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Yetenekler
            </h2>
            <div className="h-1.5 w-12 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full mt-3 mx-auto md:mx-0"></div>
          </div>
        </ScrollReveal>

        {/* Skills Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Front-End Skills Card */}
          <ScrollReveal delay={100}>
            <div 
              ref={frontEndSpotlight.ref}
              onMouseMove={frontEndSpotlight.handleMouseMove}
              className="group relative p-8 rounded-3xl border border-slate-900 bg-slate-900/10 backdrop-blur-sm hover:border-slate-800/80 hover:bg-slate-900/20 transition-all duration-300 overflow-hidden shadow-xl"
            >
              {/* Glow Spotlight Effect */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
                style={{
                  background: `radial-gradient(400px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(139, 92, 246, 0.08), transparent 80%)`
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-8">
                  <div className="p-2.5 bg-cyan-950/50 rounded-xl border border-cyan-500/20 text-cyan-400">
                    <Cpu className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-display">Front-End Geliştirme</h3>
                </div>
                
                {/* Badges Grid */}
                <div className="flex flex-wrap gap-3">
                  {skillsData.frontend.map((skill, index) => (
                    <div
                      key={index}
                      className="group/badge relative flex items-center space-x-2 px-4 py-2.5 rounded-2xl border border-slate-800 bg-slate-950/60 hover:bg-slate-900/80 hover:border-teal-500/30 transition-all duration-300 hover:-translate-y-0.5"
                    >
                      {/* Glowing background ring on hover */}
                      <span className={`absolute inset-0 rounded-2xl bg-gradient-to-tr ${skill.color} opacity-0 group-hover/badge:opacity-5 transition-opacity duration-300`}></span>
                      
                      {/* Dot indicator matching colors */}
                      <span className={`w-2 h-2 rounded-full bg-gradient-to-tr ${skill.color}`}></span>
                      
                      <span className="text-sm font-semibold text-slate-200 group-hover/badge:text-white transition-colors duration-300">
                        {skill.name}
                      </span>
                      
                      <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-md bg-slate-900 text-slate-400 border border-slate-800 group-hover/badge:text-teal-400 group-hover/badge:border-teal-500/20 transition-colors duration-300">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Back-End Skills Card */}
          <ScrollReveal delay={250}>
            <div 
              ref={backEndSpotlight.ref}
              onMouseMove={backEndSpotlight.handleMouseMove}
              className="group relative p-8 rounded-3xl border border-slate-900 bg-slate-900/10 backdrop-blur-sm hover:border-slate-800/80 hover:bg-slate-900/20 transition-all duration-300 overflow-hidden shadow-xl"
            >
              {/* Glow Spotlight Effect */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
                style={{
                  background: `radial-gradient(400px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(45, 212, 191, 0.08), transparent 80%)`
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-8">
                  <div className="p-2.5 bg-emerald-950/50 rounded-xl border border-emerald-500/20 text-emerald-400">
                    <Server className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-display">Back-End & Diğer</h3>
                </div>
                
                {/* Badges Grid */}
                <div className="flex flex-wrap gap-3">
                  {skillsData.backend.map((skill, index) => (
                    <div
                      key={index}
                      className="group/badge relative flex items-center space-x-2 px-4 py-2.5 rounded-2xl border border-slate-800 bg-slate-950/60 hover:bg-slate-900/80 hover:border-emerald-500/30 transition-all duration-300 hover:-translate-y-0.5"
                    >
                      {/* Glowing background ring on hover */}
                      <span className={`absolute inset-0 rounded-2xl bg-gradient-to-tr ${skill.color} opacity-0 group-hover/badge:opacity-5 transition-opacity duration-300`}></span>
                      
                      {/* Dot indicator matching colors */}
                      <span className={`w-2 h-2 rounded-full bg-gradient-to-tr ${skill.color}`}></span>
                      
                      <span className="text-sm font-semibold text-slate-200 group-hover/badge:text-white transition-colors duration-300">
                        {skill.name}
                      </span>
                      
                      <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-md bg-slate-900 text-slate-400 border border-slate-800 group-hover/badge:text-emerald-400 group-hover/badge:border-emerald-500/20 transition-colors duration-300">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

        </div>

      </div>
    </section>
  );
}
