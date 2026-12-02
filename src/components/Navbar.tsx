import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Shield, Terminal } from 'lucide-react';
import { useActiveSection } from '../hooks/useActiveSection';
import { profileData } from '../data/profile';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection(navItems.map((n) => n.id));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-black/90 backdrop-blur-md py-4 border-b border-white/15'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-16 lg:px-24 flex items-center justify-between gap-4">
          {/* Brandmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex items-center gap-2.5 font-bold tracking-tighter text-base sm:text-lg text-white shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-white text-black flex items-center justify-center font-mono text-xs font-bold group-hover:scale-105 transition-transform duration-300">
              {profileData.brandInitials}
            </div>
            <span className="tracking-tight font-sans">
              RAJPUT <span className="text-neutral-400 font-normal">X OFFSECS</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-neutral-950/80 border border-white/15 backdrop-blur-md"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3.5 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-colors duration-200 ${
                    isActive ? 'text-black font-semibold' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-white rounded-full z-0"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop Quick Contact Action */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/25 text-white font-mono text-xs tracking-wider uppercase hover:bg-white hover:text-black transition-colors duration-300"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Connect</span>
            </a>
          </div>

          {/* Mobile / Tablet Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-white border border-white/15 bg-neutral-950/90 hover:bg-white/10 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[72px] z-30 bg-black/95 backdrop-blur-xl lg:hidden px-8 py-8 flex flex-col justify-between border-t border-white/15 overflow-y-auto"
          >
            <div className="space-y-5">
              <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 block pb-2 border-b border-white/10">
                NAVIGATION
              </span>
              <div className="space-y-2.5">
                {navItems.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className="w-full flex items-center justify-between text-left py-2 font-sans text-2xl font-bold tracking-tight text-white hover:text-neutral-300 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-neutral-500">0{idx + 1}</span>
                        <span className={isActive ? 'text-white' : 'text-neutral-400'}>{item.label}</span>
                      </div>
                      {isActive && <div className="w-2 h-2 rounded-full bg-white" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-white/15 space-y-2 font-mono text-xs text-neutral-400">
              <div className="flex items-center gap-2 text-white">
                <Shield className="w-4 h-4" />
                <span>OFFENSIVE CYBERSECURITY</span>
              </div>
              <p>{profileData.contact.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
