import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Shield, Download, Mail } from 'lucide-react';
import { profileData } from '../data/profile';
import { downloadPortfolioResume } from '../utils/resume';

const Scene3D = lazy(() => import('./Scene3D').then((m) => ({ default: m.Scene3D })));

export const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex flex-col justify-between bg-black text-white overflow-hidden pt-28 pb-10 px-6 sm:px-12 md:px-16 lg:px-24"
    >
      {/* Lazy-Loaded 3D Canvas Layer */}
      <div className="absolute inset-0 z-0">
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center bg-black">
              <div className="flex flex-col items-center gap-3">
                <div className="w-9 h-9 border border-white/20 border-t-white rounded-full animate-spin" />
                <span className="font-mono text-xs tracking-widest text-neutral-400">
                  INITIALIZING 3D VIEWPORT...
                </span>
              </div>
            </div>
          }
        >
          <Scene3D />
        </Suspense>
      </div>

      {/* Subtle Monochrome Grid Backdrop */}
      <div className="absolute inset-0 grid-lines-dark pointer-events-none opacity-40 z-[1]" />

      {/* Top Monochrome Status Row */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/20 bg-black/70 backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-white" />
          <span className="font-mono text-[11px] sm:text-xs tracking-widest uppercase text-neutral-200 font-medium">
            {profileData.brandName.toUpperCase()} // OFFENSIVE SECURITY
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="hidden md:flex items-center gap-2 font-mono text-xs text-neutral-400 tracking-wider"
        >
          <Shield className="w-4 h-4 text-white/80" />
          <span>ETHICAL HACKING // SECURITY AUTOMATION</span>
        </motion.div>
      </div>

      {/* Center Hero Typography & CTAs */}
      <div className="relative z-10 max-w-7xl mx-auto w-full my-auto py-10 pointer-events-none">
        <div className="max-w-4xl">
          {/* Professional Identity Subtitle */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mb-5 space-y-1.5"
          >
            <div className="flex items-center gap-3">
              <div className="h-[1px] w-8 bg-neutral-500" />
              <p className="font-mono text-xs sm:text-sm tracking-widest text-white uppercase font-semibold">
                {profileData.heroRoleLine1}
              </p>
            </div>
            <p className="font-mono text-[11px] sm:text-xs tracking-widest text-neutral-400 uppercase pl-11">
              {profileData.heroRoleLine2}
            </p>
          </motion.div>

          {/* Hero Name Headline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.92] text-white">
              <span className="block">{profileData.firstName}</span>
              <span className="block text-neutral-400">{profileData.lastName}</span>
            </h1>
          </motion.div>

          {/* Short Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.4 }}
            className="mt-6 sm:mt-8 max-w-2xl text-base sm:text-lg md:text-xl text-neutral-200 font-normal leading-relaxed"
          >
            "{profileData.heroIntro}"
          </motion.p>

          {/* Three Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.52 }}
            className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5 sm:gap-4 pointer-events-auto"
          >
            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, 'projects')}
              className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 bg-white text-black font-semibold text-xs sm:text-sm tracking-wider uppercase rounded-full hover:bg-neutral-200 transition-colors duration-300"
            >
              <span>Explore My Work</span>
              <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={downloadPortfolioResume}
              className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 border border-white/30 bg-black/60 backdrop-blur-md text-white font-medium text-xs sm:text-sm tracking-wider uppercase rounded-full hover:border-white hover:bg-white/10 transition-colors duration-300"
            >
              <Download className="w-4 h-4 text-neutral-300 group-hover:text-white transition-colors" />
              <span>Download Resume</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 border border-white/20 bg-black/40 backdrop-blur-md text-neutral-200 font-medium text-xs sm:text-sm tracking-wider uppercase rounded-full hover:border-white hover:text-white transition-colors duration-300"
            >
              <Mail className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
              <span>Contact Me</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Row: Institutional Metadata & Scroll Indicator */}
      <div className="relative z-10 flex items-end justify-between max-w-7xl mx-auto w-full pt-6 border-t border-white/15 font-mono text-xs text-neutral-400">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
          <span className="text-neutral-300">SIET, DHENKANAL (BPUT)</span>
          <span className="hidden sm:inline text-neutral-600">//</span>
          <span className="text-neutral-300">TRYHACKME TOP 15% • ADEPT</span>
        </div>

        <a
          href="#about"
          onClick={(e) => scrollToSection(e, 'about')}
          className="group flex items-center gap-3 text-neutral-400 hover:text-white transition-colors duration-300"
          aria-label="Scroll down to About section"
        >
          <span className="tracking-widest uppercase hidden md:inline text-[11px]">SCROLL TO EXPLORE</span>
          <div className="w-7 h-11 rounded-full border border-white/30 flex items-start justify-center p-1.5 group-hover:border-white transition-colors">
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 bg-white rounded-full"
            />
          </div>
        </a>
      </div>
    </section>
  );
};
