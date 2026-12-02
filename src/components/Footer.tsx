import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Phone, Shield } from 'lucide-react';
import { profileData } from '../data/profile';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-black text-neutral-400 py-12 px-6 sm:px-12 md:px-16 lg:px-24 border-t border-white/15 font-mono text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-white font-sans font-bold text-base">
            <Shield className="w-4 h-4" />
            <span>
              {profileData.name} — {profileData.brandName}
            </span>
          </div>
          <p className="text-neutral-400">
            © {new Date().getFullYear()} {profileData.name}. Offensive Cybersecurity Portfolio.
          </p>
          <p className="text-neutral-500 text-[11px]">
            {profileData.education.institution} • {profileData.contact.location}
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={profileData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={profileData.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${profileData.contact.email}`}
            className="text-neutral-400 hover:text-white transition-colors"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href={`tel:${profileData.contact.phone.replace(/\s+/g, '')}`}
            className="text-neutral-400 hover:text-white transition-colors"
            aria-label="Phone"
          >
            <Phone className="w-4 h-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-neutral-950 hover:bg-white hover:text-black hover:border-white transition-colors duration-300 text-neutral-300"
          aria-label="Scroll back to top"
        >
          <span className="uppercase tracking-widest text-[11px]">Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
};
