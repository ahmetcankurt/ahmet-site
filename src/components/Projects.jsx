import React from 'react';
import { projectsData } from '../data/portfolioData';
import { ExternalLink, FolderGit2, Lock } from 'lucide-react';
import useMouseSpotlight from '../hooks/useMouseSpotlight';
import ScrollReveal from './ScrollReveal';

function ProjectCard({ project }) {
  const { ref, handleMouseMove } = useMouseSpotlight();

  return (
    <div 
      ref={ref}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col h-full rounded-3xl border border-slate-900 bg-slate-900/10 backdrop-blur-sm overflow-hidden hover:border-slate-800/80 hover:bg-slate-900/20 hover:-translate-y-1.5 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-teal-950/5"
    >
      {/* Glow Spotlight Effect */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
        style={{
          background: `radial-gradient(400px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(45, 212, 191, 0.08), transparent 80%)`
        }}
      />

      {/* Card Content Wrapper */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Project Image Area with Zoom Hover */}
        <div className="relative aspect-video overflow-hidden bg-slate-900 border-b border-slate-900/60">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Card Body */}
        <div className="flex flex-col flex-grow p-6 sm:p-8 space-y-4">
          
          {/* Title & Icon */}
          <div className="flex items-start justify-between space-x-2">
            <h3 className="text-lg sm:text-xl font-bold text-white font-display group-hover:text-teal-400 transition-colors duration-300">
              {project.title}
            </h3>
            <div className="p-1.5 bg-slate-950/60 rounded-lg border border-slate-800 text-slate-400">
              <FolderGit2 className="w-4 h-4" />
            </div>
          </div>

          {/* Description */}
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed flex-grow">
            {project.description}
          </p>

          {/* Technology Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag, idx) => (
              <span 
                key={idx}
                className="px-2.5 py-1 text-[11px] font-semibold tracking-wider rounded-lg bg-slate-950/80 text-slate-300 border border-slate-800/80"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Buttons/Links */}
          <div className="flex items-center gap-3 pt-4 border-t border-slate-900/60 mt-auto">
            {project.isPrivate ? (
              <button
                disabled
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-900/50 bg-slate-950/20 text-slate-500 rounded-xl text-xs sm:text-sm font-semibold cursor-not-allowed opacity-60"
                title="Bu proje özel depodur (Private Repository)"
              >
                <Lock className="w-4 h-4 text-slate-500" />
                Kodu Gör
              </button>
            ) : (
              <a
                href={project.codeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-800 hover:border-slate-700 bg-slate-950/40 hover:bg-slate-900 text-slate-300 hover:text-white rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.2 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                Kodu Gör
              </a>
            )}
            <a
              href={project.demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:scale-[1.01] active:scale-[0.99] text-slate-950 rounded-xl text-xs sm:text-sm font-bold shadow-lg hover:shadow-teal-500/10 transition-all duration-200"
            >
              <ExternalLink className="w-4 h-4" />
              Canlı Demo
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section 
      id="projects" 
      className="py-24 relative overflow-hidden bg-slate-950/20 border-t border-slate-900/50"
    >
      {/* Decorative Blob */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center md:text-left mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Projelerim
            </h2>
            <div className="h-1.5 w-12 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full mt-3 mx-auto md:mx-0"></div>
          </div>
        </ScrollReveal>

        {/* Projects Grid (Responsive) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 150}>
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
