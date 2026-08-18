import React, { useState, useEffect } from 'react';
import { Mail, ArrowDown, Sparkles } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fadeState, setFadeState] = useState('fade-in');

  const specialties = [
    profileData.title, // "Full-Stack Web Developer"
    "React & Next.js Developer",
    "Node.js & Rest API Developer",
    "UI/UX & Frontend Designer",
    "Problem Solver & Code Crafter"
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Specialty text rotator
  useEffect(() => {
    const interval = setInterval(() => {
      setFadeState('fade-out');
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % specialties.length);
        setFadeState('fade-in');
      }, 500);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const handleScrollToAbout = (e) => {
    e.preventDefault();
    const target = document.querySelector('#about');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-950/30 via-slate-950/50 to-slate-950/80"
    >
      {/* Decorative Grid and Background Blobs */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40"></div>
      
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl -z-10 animate-pulse [animation-delay:2s]"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-center">
          
          {/* Hero text (Left side) */}
          <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left space-y-6">
            <ScrollReveal delay={100} duration={800}>
              {/* Tag / Sparkles */}
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-teal-500/20 bg-teal-950/30 text-teal-400 text-xs font-semibold tracking-wider uppercase backdrop-blur-sm animate-bounce mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Geliştirmeye Hazır</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-tight">
                Merhaba, ben{' '}
                <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-teal-400 via-emerald-400 to-violet-500">
                  {profileData.name}
                </span>
                <span className={`text-2xl sm:text-3xl lg:text-4xl block mt-3 font-normal text-slate-300 transition-all duration-500 transform h-[48px] ${
                  fadeState === 'fade-in' 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 -translate-y-2'
                }`}>
                  {specialties[currentIndex]}
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200} duration={800}>
              {/* Subtext */}
              <p className="text-base sm:text-lg text-slate-400 max-w-lg leading-relaxed mt-2">
                {profileData.subtitle}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300} duration={800}>
              {/* Social Buttons & Contact */}
              <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center p-3 rounded-full border border-slate-800 bg-slate-900/60 text-slate-300 hover:text-white hover:border-slate-700 hover:bg-slate-900 hover:shadow-lg hover:shadow-slate-500/5 hover:-translate-y-1 transition-all duration-300"
                  aria-label="GitHub"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.2 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </a>
                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center p-3 rounded-full border border-slate-800 bg-slate-900/60 text-slate-300 hover:text-white hover:border-slate-700 hover:bg-slate-900 hover:shadow-lg hover:shadow-slate-500/5 hover:-translate-y-1 transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" h="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                <a
                  href={profileData.socials.email}
                  className="inline-flex items-center justify-center p-3 rounded-full border border-slate-800 bg-slate-900/60 text-slate-300 hover:text-white hover:border-slate-700 hover:bg-slate-900 hover:shadow-lg hover:shadow-slate-500/5 hover:-translate-y-1 transition-all duration-300"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={400} duration={800}>
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-8 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 font-bold rounded-full shadow-xl shadow-teal-950/20 hover:shadow-teal-500/10 hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 text-center"
                >
                  Projelerimi Gör
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-8 py-3.5 border border-slate-800 bg-slate-900/40 text-slate-200 hover:text-white hover:bg-slate-900 hover:border-slate-700 rounded-full font-semibold transition-all duration-300 text-center"
                >
                  İletişime Geç
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Hero Profile Photo (Right side) */}
          <div className="md:col-span-5 flex justify-center items-center">
            <ScrollReveal delay={300} duration={800}>
              <div className="relative group">
                {/* Animated Ring Gradients behind the picture */}
                <div className="absolute -inset-1 bg-gradient-to-tr from-teal-500 to-violet-600 rounded-full blur opacity-40 group-hover:opacity-75 group-hover:scale-105 duration-1000 transition-all animate-spin-slow"></div>
                
                {/* Outer Border ring */}
                <div className="relative p-2 bg-slate-950 rounded-full border border-slate-800 shadow-2xl">
                  {/* Profile Image container */}
                  <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-2 border-slate-800 bg-slate-900 relative">
                    <img 
                      src={profileData.avatar} 
                      alt={profileData.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      loading="eager"
                    />
                  </div>
                </div>

                {/* Floating Tech Badges around the image */}
                <div className="absolute -top-4 -right-4 p-3 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl backdrop-blur-md animate-bounce [animation-duration:4s]">
                  <span className="text-2xl">💻</span>
                </div>
                <div className="absolute -bottom-2 -left-4 p-3 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl backdrop-blur-md animate-bounce [animation-duration:5s] [animation-delay:1s]">
                  <span className="text-2xl">🚀</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center space-y-2 text-slate-500 hover:text-slate-300 transition-all duration-500 z-20 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <a href="#about" onClick={handleScrollToAbout} className="flex flex-col items-center">
          <span className="text-xs tracking-widest uppercase">Kaydırın</span>
          <ArrowDown className="w-4 h-4 animate-bounce mt-1" />
        </a>
      </div>
    </section>
  );
}
