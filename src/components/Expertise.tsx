import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldAlert,
  Crosshair,
  SearchCode,
  Network,
  TerminalSquare,
  Bug,
} from 'lucide-react';
import { expertiseData, ExpertiseItem } from '../data/expertise';

const IconMap: Record<string, React.FC<{ className?: string }>> = {
  ShieldAlert,
  Crosshair,
  SearchCode,
  Network,
  TerminalSquare,
  Bug,
};

const TiltCard: React.FC<{ item: ExpertiseItem; index: number; enableTilt: boolean }> = ({
  item,
  index,
  enableTilt,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transformStyle, setTransformStyle] = useState<string>('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  const [glareStyle, setGlareStyle] = useState<{ x: number; y: number; opacity: number }>({
    x: 50,
    y: 50,
    opacity: 0,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xPercent = (x / rect.width) * 100;
    const yPercent = (y / rect.height) * 100;

    const rotateX = ((y / rect.height) - 0.5) * -10;
    const rotateY = ((x / rect.width) - 0.5) * 10;

    setTransformStyle(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`);
    setGlareStyle({ x: xPercent, y: yPercent, opacity: 0.08 });
  };

  const handleMouseLeave = () => {
    if (!enableTilt) return;
    setTransformStyle('perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)');
    setGlareStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  const IconComponent = IconMap[item.icon] || ShieldAlert;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: enableTilt ? transformStyle : undefined,
          transition: 'transform 0.18s ease-out, border-color 0.25s ease',
        }}
        className="group relative h-full flex flex-col justify-between p-8 bg-neutral-950 border border-white/15 rounded-2xl overflow-hidden hover:border-white/50"
      >
        {/* Subtle Monochrome Glare */}
        {enableTilt && (
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle 220px at ${glareStyle.x}% ${glareStyle.y}%, rgba(255,255,255,${glareStyle.opacity}), transparent 80%)`,
            }}
          />
        )}

        <div>
          <div className="flex items-center justify-between pb-6 border-b border-white/10">
            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors duration-300">
              <IconComponent className="w-6 h-6" />
            </div>
            <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase">
              0{index + 1}
            </span>
          </div>

          <div className="mt-6">
            <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-400 block mb-2">
              {item.category}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {item.title}
            </h3>
            <p className="mt-3 text-sm text-neutral-300 font-normal leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[11px] text-neutral-500">
          <span>CORE CAPABILITY</span>
          <span className="text-neutral-300 group-hover:text-white transition-colors">ACTIVE</span>
        </div>
      </div>
    </motion.div>
  );
};

export const Expertise: React.FC = () => {
  const [enableTilt, setEnableTilt] = useState(false);

  useEffect(() => {
    const hasHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnableTilt(hasHover && !reducedMotion);
  }, []);

  return (
    <section
      id="expertise"
      className="relative w-full bg-black text-white py-24 sm:py-32 px-6 sm:px-12 md:px-16 lg:px-24 overflow-hidden border-t border-white/10"
    >
      <div className="absolute inset-0 grid-lines-dark pointer-events-none opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/15">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-neutral-400 uppercase mb-3">
              <span className="w-2 h-2 bg-white rounded-full" />
              <span>Section 02 // Domains</span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter uppercase"
            >
              EXPERTISE
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-mono text-xs text-neutral-400 max-w-xs uppercase"
          >
            OFFENSIVE METHODOLOGY, CONTROLLED EXPLOITATION, RECONNAISSANCE &amp; PYTHON TOOLING.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-14">
          {expertiseData.map((item, index) => (
            <TiltCard key={item.id} item={item} index={index} enableTilt={enableTilt} />
          ))}
        </div>
      </div>
    </section>
  );
};
