import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  ExternalLink,
  ArrowUpRight,
  Terminal,
  Radar,
  KeyRound,
  ShieldAlert,
  FileText,
  AlertCircle,
} from 'lucide-react';
import { projectsData, ProjectItem } from '../data/projects';

const PreviewSchematic: React.FC<{ project: ProjectItem }> = ({ project }) => {
  switch (project.previewType) {
    case 'port-scanner':
      return (
        <div className="p-4 rounded-xl bg-black border border-white/15 font-mono text-xs space-y-3">
          <div className="flex items-center justify-between text-[11px] text-neutral-400 pb-2 border-b border-white/10">
            <span className="flex items-center gap-1.5 text-white">
              <Terminal className="w-3.5 h-3.5" />
              <span>TCP SOCKET MODULE</span>
            </span>
            <span>CONCURRENT</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-neutral-300">
            <div className="p-2 rounded bg-neutral-900 border border-white/10">TARGET RANGE</div>
            <div className="p-2 rounded bg-neutral-900 border border-white/10">THREAD POOL</div>
            <div className="p-2 rounded bg-neutral-900 border border-white/10">PORT PROBE</div>
          </div>
          <div className="text-[11px] text-neutral-400 flex items-center justify-between pt-1">
            <span>PROTOCOL: TCP/IP</span>
            <span className="text-white">SOCKET + THREADING</span>
          </div>
        </div>
      );

    case 'nmap-recon':
      return (
        <div className="p-4 rounded-xl bg-black border border-white/15 font-mono text-xs space-y-3">
          <div className="flex items-center justify-between text-[11px] text-neutral-400 pb-2 border-b border-white/10">
            <span className="flex items-center gap-1.5 text-white">
              <Radar className="w-3.5 h-3.5" />
              <span>NMAP AUTOMATION</span>
            </span>
            <span>TXT / JSON</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-neutral-300">
            <div className="p-2 rounded bg-neutral-900 border border-white/10">SCAN PROFILES</div>
            <div className="p-2 rounded bg-neutral-900 border border-white/10">NMAP WRAPPER</div>
            <div className="p-2 rounded bg-neutral-900 border border-white/10">REPORT EXPORT</div>
          </div>
          <div className="text-[11px] text-neutral-400 flex items-center justify-between pt-1">
            <span>OUTPUT FORMATS</span>
            <span className="text-white">TEXT &amp; JSON</span>
          </div>
        </div>
      );

    case 'password-cracker':
      return (
        <div className="p-4 rounded-xl bg-black border border-white/15 font-mono text-xs space-y-3">
          <div className="flex items-center justify-between text-[11px] text-neutral-400 pb-2 border-b border-white/10">
            <span className="flex items-center gap-1.5 text-white">
              <KeyRound className="w-3.5 h-3.5" />
              <span>DICTIONARY AUDIT</span>
            </span>
            <span>SHA256</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-neutral-300">
            <div className="p-2 rounded bg-neutral-900 border border-white/10">WORDLISTS</div>
            <div className="p-2 rounded bg-neutral-900 border border-white/10">SHA256 HASH</div>
            <div className="p-2 rounded bg-neutral-900 border border-white/10">DIGEST CHECK</div>
          </div>
          <div className="text-[11px] text-neutral-400 flex items-center justify-between pt-1">
            <span>HASH ENGINE</span>
            <span className="text-white">CUSTOM WORDLISTS</span>
          </div>
        </div>
      );

    case 'phishing-sim':
      return (
        <div className="p-4 rounded-xl bg-black border border-white/15 font-mono text-xs space-y-3">
          <div className="flex items-center justify-between text-[11px] text-neutral-400 pb-2 border-b border-white/10">
            <span className="flex items-center gap-1.5 text-white">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>AWARENESS LAB</span>
            </span>
            <span>CONTROLLED</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-neutral-300">
            <div className="p-2 rounded bg-neutral-900 border border-white/10">FLASK SERVER</div>
            <div className="p-2 rounded bg-neutral-900 border border-white/10">HTML TEMPLATE</div>
            <div className="p-2 rounded bg-neutral-900 border border-white/10">AUDIT FLOW</div>
          </div>
          <div className="text-[11px] text-neutral-400 flex items-center justify-between pt-1">
            <span>PURPOSE</span>
            <span className="text-white">SECURITY AWARENESS</span>
          </div>
        </div>
      );

    case 'swasthya-triage':
      return (
        <div className="p-4 rounded-xl bg-black border border-white/15 font-mono text-xs space-y-3">
          <div className="flex items-center justify-between text-[11px] text-neutral-400 pb-2 border-b border-white/10">
            <span className="flex items-center gap-1.5 text-white">
              <FileText className="w-3.5 h-3.5" />
              <span>INTAKE WORKFLOW</span>
            </span>
            <span>HUMAN-IN-THE-LOOP</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-neutral-300">
            <div className="p-2 rounded bg-neutral-900 border border-white/10">TEXT &amp; VOICE</div>
            <div className="p-2 rounded bg-neutral-900 border border-white/10">REPORT OCR</div>
            <div className="p-2 rounded bg-neutral-900 border border-white/10">TIMELINE</div>
          </div>
          <div className="text-[11px] text-neutral-400 flex items-center justify-between pt-1">
            <span>BOUNDARY</span>
            <span className="text-white">NON-DIAGNOSTIC</span>
          </div>
        </div>
      );
  }
};

const ProjectCard: React.FC<{
  project: ProjectItem;
  index: number;
  enableTilt: boolean;
}> = ({ project, index, enableTilt }) => {
  const cardRef = useRef<HTMLElement>(null);
  const [transformStyle, setTransformStyle] = useState<string>('perspective(1000px) rotateX(0deg) rotateY(0deg)');

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!enableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -6;
    const rotateY = ((x / rect.width) - 0.5) * 6;
    setTransformStyle(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`);
  };

  const handleMouseLeave = () => {
    if (!enableTilt) return;
    setTransformStyle('perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="h-full"
    >
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: enableTilt ? transformStyle : undefined,
          transition: 'transform 0.18s ease-out, border-color 0.25s ease',
        }}
        className={`group h-full flex flex-col justify-between rounded-3xl border p-7 sm:p-9 transition-colors duration-300 ${
          project.isPrimarySecurity
            ? 'bg-neutral-950 text-white border-black/20 hover:border-black'
            : 'bg-neutral-900 text-white border-black/15 hover:border-black/60'
        }`}
      >
        <div className="space-y-6">
          {/* Top Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
            <span className="font-mono text-xs tracking-widest uppercase px-3 py-1 rounded-full bg-white/10 text-neutral-200 border border-white/15">
              {project.category}
            </span>
            <span className="font-mono text-xs text-neutral-400">{project.code}</span>
          </div>

          {/* Monochrome Preview Schematic */}
          <PreviewSchematic project={project} />

          {/* Title & Description */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="font-mono text-xs text-neutral-400 mt-1 uppercase tracking-wider">
                {project.subtitle}
              </p>
            )}
            <p className="mt-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Features list if present (SwasthyaTriage) */}
          {project.features && project.features.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
              {project.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 font-mono text-xs text-neutral-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          )}

          {/* Non-diagnostic notice for SwasthyaTriage */}
          {project.disclaimerText && (
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/20 text-neutral-200 text-xs font-mono flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-white shrink-0 mt-0.5" />
              <span>{project.disclaimerText}</span>
            </div>
          )}
        </div>

        {/* Footer: Tech Tags + Actions */}
        <div className="mt-8 pt-6 border-t border-white/10 space-y-5">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, tIdx) => (
              <span
                key={tIdx}
                className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/5 text-neutral-300 border border-white/10"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-neutral-200 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 text-white font-medium text-xs tracking-wider uppercase hover:border-white hover:bg-white/10 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>View Project</span>
              </a>
            )}
          </div>
        </div>
      </article>
    </motion.div>
  );
};

export const Projects: React.FC = () => {
  const [enableTilt, setEnableTilt] = useState(false);

  useEffect(() => {
    const hasHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnableTilt(hasHover && !reducedMotion);
  }, []);

  const securityProjects = projectsData.filter((p) => p.isPrimarySecurity);
  const secondaryProjects = projectsData.filter((p) => !p.isPrimarySecurity);

  return (
    <section
      id="projects"
      className="relative w-full bg-white text-black py-24 sm:py-32 px-6 sm:px-12 md:px-16 lg:px-24 overflow-hidden"
    >
      <div className="absolute inset-0 grid-lines-light pointer-events-none opacity-45" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-black/15">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-neutral-600 uppercase mb-3">
              <span className="w-2 h-2 bg-black rounded-full" />
              <span>Section 03 // Repositories</span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter uppercase"
            >
              FEATURED PROJECTS
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-mono text-xs text-neutral-700 max-w-xs uppercase"
          >
            PYTHON SECURITY TOOLING, NETWORK RECONNAISSANCE &amp; APPLIED SYSTEMS ENGINEERING.
          </motion.p>
        </div>

        {/* Primary Offensive Security Grid (4 Prominent Cards) */}
        <div className="pt-14 space-y-6">
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-neutral-600">
            <span>Offensive Cybersecurity &amp; Python Security Tooling</span>
            <span>01 — 04</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {securityProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                enableTilt={enableTilt}
              />
            ))}
          </div>
        </div>

        {/* Secondary Applied Project (SwasthyaTriage) */}
        {secondaryProjects.length > 0 && (
          <div className="pt-12 space-y-5">
            <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-neutral-500 border-t border-black/10 pt-8">
              <span>Additional Applied Engineering Project</span>
              <span>05</span>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {secondaryProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index + securityProjects.length}
                  enableTilt={enableTilt}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
