import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Shield, CheckCircle2 } from 'lucide-react';
import { profileData } from '../data/profile';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative w-full bg-white text-black py-24 sm:py-32 px-6 sm:px-12 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* Subtle Light Grid Texture */}
      <div className="absolute inset-0 grid-lines-light pointer-events-none opacity-60" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-black/15">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-neutral-600 uppercase mb-3">
              <span className="w-2 h-2 bg-black rounded-full" />
              <span>Section 01 // Profile</span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
              className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter text-black uppercase"
            >
              WHO AM I?
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-mono text-xs text-neutral-700 max-w-xs"
          >
            <p className="border-l-2 border-black pl-3 py-1 uppercase">
              DISCIPLINE: OFFENSIVE CYBERSECURITY &amp; SECURITY TOOLING
            </p>
          </motion.div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-14 items-start">
          {/* Left Column: Narrative (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-black leading-snug">
                {profileData.aboutParagraphs[0]}
              </h3>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-5 text-neutral-700 text-base sm:text-lg leading-relaxed font-normal"
            >
              {profileData.aboutParagraphs.slice(1).map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Primary Career Focus */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="pt-6 border-t border-black/15"
            >
              <p className="font-mono text-xs uppercase tracking-widest text-neutral-600 mb-4">
                Primary Career Focus
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {profileData.primaryFocus.map((focus, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-sm font-medium text-neutral-900">
                    <CheckCircle2 className="w-4 h-4 text-black shrink-0" />
                    <span>{focus}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Academic & Security Identity Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="bg-neutral-50 border border-black/15 p-7 sm:p-8 rounded-2xl hover:border-black/40 transition-colors duration-300"
            >
              <div className="flex items-center justify-between pb-5 border-b border-black/10">
                <span className="font-mono text-xs tracking-widest uppercase text-neutral-600">
                  CANDIDATE DOSSIER
                </span>
                <Terminal className="w-4 h-4 text-black" />
              </div>

              <div className="mt-6 space-y-4 font-mono text-xs">
                <div>
                  <span className="text-neutral-500 block mb-1">NAME</span>
                  <span className="font-sans font-bold text-base text-black block">
                    {profileData.name}
                  </span>
                </div>
                <div>
                  <span className="text-neutral-500 block mb-1">EDUCATION</span>
                  <span className="font-sans font-semibold text-neutral-900 block">
                    {profileData.education.degree}
                  </span>
                  <span className="font-sans text-neutral-600 text-xs block mt-0.5">
                    {profileData.education.period}
                  </span>
                </div>
                <div>
                  <span className="text-neutral-500 block mb-1">INSTITUTION</span>
                  <span className="font-sans font-medium text-neutral-900 block">
                    {profileData.education.institution}
                  </span>
                  <span className="text-neutral-600 block text-[11px] mt-0.5">
                    {profileData.education.affiliation}
                  </span>
                </div>
                <div>
                  <span className="text-neutral-500 block mb-1">LOCATION</span>
                  <span className="font-sans font-medium text-neutral-900 block">
                    {profileData.contact.location}
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="bg-black text-white p-7 sm:p-8 rounded-2xl flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-neutral-400 uppercase">
                  TRAINING &amp; PRACTICE
                </span>
                <Shield className="w-4 h-4 text-neutral-400" />
              </div>
              <p className="mt-5 font-mono text-sm leading-relaxed text-neutral-200">
                Active Cybersecurity Trainee at CyberDojo: The School of Cyberdefense and Top 15% Adept CTF Player on TryHackMe.
              </p>
              <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between font-mono text-xs text-neutral-400">
                <span>OFFENSIVE SECURITY</span>
                <span className="text-white">40+ LAB ROOMS</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
