import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Footer from './components/Footer';
import ParticlesBackground from './components/ParticlesBackground';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-teal-500/30 selection:text-teal-200 relative overflow-hidden">
      {/* Floating Code Particles Background */}
      <ParticlesBackground />

      {/* Content wrapper to render above particles */}
      <div className="relative z-10">
        {/* Navigation */}
        <Navbar />

        {/* Main Content Sections */}
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
        </main>

        {/* Footer / Contact */}
        <Footer />
      </div>
    </div>
  );
}

export default App;
