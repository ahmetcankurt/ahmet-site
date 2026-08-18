import React, { useState, useEffect } from 'react';
import { Menu, X, Code } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Track scroll position for backdrop blur styling and active section highlighting
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active section detection
      const sections = ['hero', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ana Sayfa', href: '#hero', id: 'hero' },
    { name: 'Hakkımda', href: '#about', id: 'about' },
    { name: 'Yetenekler', href: '#skills', id: 'skills' },
    { name: 'Projeler', href: '#projects', id: 'projects' },
    { name: 'İletişim', href: '#contact', id: 'contact' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled
      ? 'backdrop-blur-lg bg-slate-950/70 border-b border-slate-900/80 shadow-lg'
      : 'bg-transparent border-b border-transparent'
      }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo / Name */}
          <div className="flex items-center space-x-2">
            <a
              href="#hero"
              onClick={(e) => handleLinkClick(e, '#hero')}
              className="flex items-center space-x-2 text-slate-100 font-display font-bold text-xl tracking-tight group"
            >
              <div className="p-2 bg-gradient-to-tr from-teal-500 to-violet-600 rounded-lg group-hover:rotate-6 transition-transform duration-300">
                <Code className="w-5 h-5 text-white" />
              </div>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-300">
                {profileData.name}
              </span>
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeSection === link.id
                  ? 'text-teal-400 bg-teal-950/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
                  }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="ml-4 px-5 py-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 font-semibold text-sm rounded-full shadow-lg hover:shadow-teal-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              Bana Ulaşın
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-900 focus:outline-none transition-colors duration-200"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Menüyü aç</span>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-16 left-0 w-full transition-all duration-300 ease-in-out border-b border-slate-900/80 shadow-xl ${isOpen
          ? 'opacity-100 translate-y-0 pointer-events-auto bg-slate-950/95 backdrop-blur-xl'
          : 'opacity-0 -translate-y-4 pointer-events-none'
          }`}
        id="mobile-menu"
      >
        <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${activeSection === link.id
                ? 'text-teal-400 bg-teal-950/20'
                : 'text-slate-300 hover:text-white hover:bg-slate-900/70'
                }`}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 px-4">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="block w-full py-3 text-center bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 font-semibold rounded-lg shadow-lg hover:shadow-teal-500/20 transition-all duration-200"
            >
              Bana Ulaşın
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
