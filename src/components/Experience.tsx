import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Shield,
  GraduationCap,
  Calendar,
  MapPin,
} from 'lucide-react';
import { experienceData } from '../data/experience';

const TypeIconMap: Record<string, React.FC<{ className?: string }>> = {
  experience: Briefcase,
  training: Shield,
  education: GraduationCap,
};

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative w-full bg-black text-white py-24 sm:py-32 px-6 sm:px-12 md:px-16 lg:px-24 overflow-hidden border-t border-white/10"
    >
      <div className="absolute inset-0 grid-lines-dark pointer-events-none opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/15">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-neutral-400 uppercase mb-3">
              <span className="w-2 h-2 bg-white rounded-full" />
              <span>Section 06 // Trajectory</span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-4xl sm:text-6xl lg:text-8xl font-bold tracking-tighter uppercase"
            >
              EXPERIENCE &amp; EDUCATION
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-mono text-xs text-neutral-400 max-w-xs uppercase"
          >
            HANDS-ON TRAINING, CTF PRACTICE &amp; UNDERGRADUATE COMPUTER SCIENCE DEGREE.
          </motion.p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pt-14 max-w-4xl mx-auto">
          <div className="absolute left-4 md:left-1/2 top-16 bottom-10 w-[1px] bg-white/15 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-10">
            {experienceData.map((item, index) => {
              const isEven = index % 2 === 0;
              const IconComp = TypeIconMap[item.type] || Briefcase;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Center Dot */}
                  <div className="absolute left-4 md:left-1/2 top-7 -translate-x-1/2 w-4 h-4 rounded-full bg-black border-2 border-white z-10 hidden sm:flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                  </div>

                  {/* Card */}
                  <div
                    className={`w-full md:w-1/2 pl-0 sm:pl-10 ${
                      isEven ? 'md:pl-12' : 'md:pr-12 md:pl-0'
                    }`}
                  >
                    <div className="p-7 bg-neutral-950 rounded-2xl border border-white/15 hover:border-white/50 transition-colors duration-300">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10 font-mono text-xs">
                        <div className="flex items-center gap-2 text-neutral-300">
                          <IconComp className="w-4 h-4 text-white" />
                          <span className="uppercase tracking-widest">{item.badge}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-neutral-300 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full">
                          <Calendar className="w-3 h-3" />
                          <span>{item.period}</span>
                        </div>
                      </div>

                      <div className="mt-4">
                        <h3 className="text-xl font-bold text-white tracking-tight">
                          {item.title}
                        </h3>
                        <p className="text-sm font-medium text-neutral-300 mt-1">
                          {item.organization}
                        </p>
                        {item.subtitle && (
                          <p className="text-xs text-neutral-400 mt-1">{item.subtitle}</p>
                        )}
                        <div className="flex flex-wrap items-center gap-3 mt-2 font-mono text-[11px] text-neutral-400">
                          {item.location && (
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              <span>{item.location}</span>
                            </span>
                          )}
                          {item.mode && (
                            <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-neutral-300">
                              {item.mode}
                            </span>
                          )}
                        </div>
                      </div>

                      {item.description && (
                        <p className="mt-4 text-sm text-neutral-300 leading-relaxed">
                          {item.description}
                        </p>
                      )}

                      {item.highlights && item.highlights.length > 0 && (
                        <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                          {item.highlights.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="font-mono text-[11px] px-2.5 py-1 rounded bg-white/5 text-neutral-200 border border-white/10"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
