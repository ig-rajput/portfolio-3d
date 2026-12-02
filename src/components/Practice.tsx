import React from 'react';
import { motion } from 'framer-motion';
import { Flag, Terminal, ShieldCheck, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { profileData } from '../data/profile';

export const Practice: React.FC = () => {
  const { ctf } = profileData;

  return (
    <section
      id="practice"
      className="relative w-full bg-black text-white py-24 sm:py-32 px-6 sm:px-12 md:px-16 lg:px-24 overflow-hidden border-t border-white/10"
    >
      <div className="absolute inset-0 grid-lines-dark pointer-events-none opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/15">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-neutral-400 uppercase mb-3">
              <span className="w-2 h-2 bg-white rounded-full" />
              <span>Section 04 // Labs &amp; CTF</span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-4xl sm:text-6xl lg:text-8xl font-bold tracking-tighter uppercase"
            >
              {ctf.heading}
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-mono text-xs text-neutral-400 max-w-xs uppercase"
          >
            {ctf.platform} // INTERACTIVE SECURITY LABS &amp; CTF COMPETITIONS.
          </motion.p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-14 items-start">
          {/* Left Narrative & Platform Links (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-8"
          >
            <p className="text-xl sm:text-2xl font-medium text-neutral-100 leading-relaxed">
              {ctf.description}
            </p>

            <div className="space-y-3 pt-2">
              {ctf.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-sm text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>

            {/* TryHackMe Profile Link / Editable Placeholder */}
            <div className="p-6 rounded-2xl bg-neutral-950 border border-white/15 space-y-4">
              <div className="flex items-center justify-between font-mono text-xs text-neutral-400">
                <span className="flex items-center gap-2 text-white">
                  <Flag className="w-4 h-4" />
                  <span>TRYHACKME PROFILE</span>
                </span>
                <span>VERIFIED CV STATS</span>
              </div>

              {ctf.tryHackMeUrl ? (
                <a
                  href={ctf.tryHackMeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-neutral-200 transition-colors"
                >
                  <span>View TryHackMe Profile</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-xl border border-dashed border-white/25 bg-black font-mono text-xs text-neutral-400">
                  <span>Profile URL placeholder — editable in profile.ts</span>
                  <span className="text-white">[PENDING URL]</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right 2x2 Monochrome Stats Grid (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {ctf.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group p-8 rounded-2xl bg-neutral-950 border border-white/15 hover:border-white/50 transition-colors duration-300 flex flex-col justify-between min-h-[190px]"
              >
                <div className="flex items-center justify-between font-mono text-xs text-neutral-500">
                  <span className="uppercase tracking-widest">{stat.label}</span>
                  {idx % 2 === 0 ? (
                    <Terminal className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
                  ) : (
                    <ShieldCheck className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
                  )}
                </div>

                <div className="mt-6">
                  <div className="text-4xl sm:text-5xl font-bold tracking-tighter text-white">
                    {stat.value}
                  </div>
                  <p className="mt-2 font-mono text-xs text-neutral-400">{stat.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
