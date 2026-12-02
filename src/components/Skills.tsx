import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldAlert,
  Network,
  Wrench,
  Code2,
  Terminal,
  Monitor,
} from 'lucide-react';
import { skillsData } from '../data/skills';

const CategoryIconMap: Record<string, React.FC<{ className?: string }>> = {
  'offensive-security': ShieldAlert,
  'network-systems': Network,
  'security-tools': Wrench,
  programming: Code2,
  platforms: Terminal,
  'operating-systems': Monitor,
};

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredCategories =
    activeTab === 'all'
      ? skillsData
      : skillsData.filter((cat) => cat.categoryKey === activeTab);

  return (
    <section
      id="skills"
      className="relative w-full bg-white text-black py-24 sm:py-32 px-6 sm:px-12 md:px-16 lg:px-24 overflow-hidden"
    >
      <div className="absolute inset-0 grid-lines-light pointer-events-none opacity-45" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-black/15">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-neutral-600 uppercase mb-3">
              <span className="w-2 h-2 bg-black rounded-full" />
              <span>Section 05 // Arsenal</span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter uppercase"
            >
              TECHNICAL SKILLS
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-mono text-xs text-neutral-700 max-w-xs uppercase"
          >
            OFFENSIVE SECURITY, NETWORKING, TOOLS, PROGRAMMING LANGUAGES &amp; PLATFORMS.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-10 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`font-mono text-xs px-4 py-2 rounded-full transition-colors duration-200 uppercase tracking-wider ${
              activeTab === 'all'
                ? 'bg-black text-white font-semibold'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 border border-black/10'
            }`}
          >
            All Categories
          </button>
          {skillsData.map((category) => (
            <button
              type="button"
              key={category.categoryKey}
              onClick={() => setActiveTab(category.categoryKey)}
              className={`font-mono text-xs px-4 py-2 rounded-full transition-colors duration-200 uppercase tracking-wider ${
                activeTab === category.categoryKey
                  ? 'bg-black text-white font-semibold'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 border border-black/10'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Monochrome Skill Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
          {filteredCategories.map((cat, catIdx) => {
            const IconComp = CategoryIconMap[cat.categoryKey] || Terminal;
            return (
              <motion.div
                key={cat.categoryKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIdx * 0.06 }}
                className="group p-7 rounded-2xl bg-neutral-50 border border-black/15 hover:border-black transition-colors duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-5 border-b border-black/10">
                    <div className="w-11 h-11 rounded-xl bg-black text-white flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-neutral-500">0{catIdx + 1}</span>
                  </div>

                  <h3 className="mt-5 font-sans text-xl font-bold tracking-tight text-black uppercase">
                    {cat.title}
                  </h3>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono text-xs px-3 py-1.5 rounded-lg bg-white text-neutral-900 border border-black/15 group-hover:border-black/30 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-black/10 font-mono text-[11px] text-neutral-500 flex items-center justify-between">
                  <span>DISCIPLINE</span>
                  <span>{cat.skills.length} ITEMS</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
