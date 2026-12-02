import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Expertise } from './components/Expertise';
import { Projects } from './components/Projects';
import { Practice } from './components/Practice';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-black text-white selection:bg-white selection:text-black">
        {/* Subtle Analog Film Grain Overlay */}
        <div className="film-grain" aria-hidden="true" />

        {/* Desktop Custom Smooth Magnetic Cursor */}
        <CustomCursor />

        {/* Persistent Fixed Minimalist Navbar */}
        <Navbar />

        {/* Alternating Black & White Editorial Sections */}
        <main id="main-content" className="w-full">
          {/* 00: 3D Immersive Hero (Dark) */}
          <Hero />

          {/* 01: Who Am I? (Light) */}
          <About />

          {/* 02: Expertise (Dark) */}
          <Expertise />

          {/* 03: Featured Projects (Light) */}
          <Projects />

          {/* 04: CTF & Hands-On Practice (Dark) */}
          <Practice />

          {/* 05: Technical Skills (Light) */}
          <Skills />

          {/* 06: Experience, Training & Education (Dark) */}
          <Experience />

          {/* 07: Certifications (Light) */}
          <Certifications />

          {/* 08: Contact (Dark) */}
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
