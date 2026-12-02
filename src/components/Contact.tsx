import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Download,
  Send,
  CheckCircle2,
  Copy,
  Check,
  ArrowUpRight,
  AlertCircle,
} from 'lucide-react';
import { profileData } from '../data/profile';
import { downloadPortfolioResume } from '../utils/resume';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [mailtoHref, setMailtoHref] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please enter a message.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const subjectLine = formData.subject.trim()
      ? `[Portfolio Inquiry] ${formData.subject.trim()}`
      : `[Portfolio Inquiry] Message from ${formData.name.trim()}`;

    const bodyText = [
      `Name: ${formData.name.trim()}`,
      `Reply-To Email: ${formData.email.trim()}`,
      '',
      formData.message.trim(),
    ].join('\n');

    const generatedMailto = `mailto:${profileData.contact.email}?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(bodyText)}`;

    setMailtoHref(generatedMailto);
    setIsSubmitted(true);
    window.location.href = generatedMailto;
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-black text-white py-24 sm:py-32 px-6 sm:px-12 md:px-16 lg:px-24 overflow-hidden border-t border-white/10"
    >
      <div className="absolute inset-0 grid-lines-dark pointer-events-none opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/15">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-neutral-400 uppercase mb-3">
              <span className="w-2 h-2 bg-white rounded-full" />
              <span>Section 08 // Connect</span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter uppercase leading-[0.95]"
            >
              LET&apos;S BUILD
              <span className="block text-neutral-400">SOMETHING SECURE.</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-mono text-xs text-neutral-400 max-w-xs uppercase"
          >
            OPEN TO OFFENSIVE CYBERSECURITY INTERNSHIPS, CTF COLLABORATIONS &amp; SECURITY RESEARCH.
          </motion.p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pt-14 items-start">
          {/* Left Column: Direct Details & Links (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            {/* Identity & Direct Contact Info Card */}
            <div className="p-7 bg-neutral-950 border border-white/15 rounded-2xl space-y-5">
              <div>
                <span className="font-mono text-[11px] text-neutral-400 uppercase tracking-widest block mb-1">
                  CANDIDATE
                </span>
                <p className="text-xl font-bold text-white">{profileData.name}</p>
              </div>

              {/* Email with functional mailto & copy */}
              <div className="pt-4 border-t border-white/10">
                <span className="font-mono text-[11px] text-neutral-400 uppercase tracking-widest block mb-2">
                  EMAIL
                </span>
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${profileData.contact.email}`}
                    className="inline-flex items-center gap-2 font-mono text-sm sm:text-base text-white hover:underline break-all"
                  >
                    <Mail className="w-4 h-4 text-neutral-400 shrink-0" />
                    <span>{profileData.contact.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white text-white hover:text-black transition-colors shrink-0"
                    aria-label="Copy email address"
                    title="Copy email address"
                  >
                    {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                {copiedEmail && (
                  <p className="font-mono text-xs text-neutral-300 mt-2 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Copied to clipboard</span>
                  </p>
                )}
              </div>

              {/* Phone */}
              <div className="pt-4 border-t border-white/10">
                <span className="font-mono text-[11px] text-neutral-400 uppercase tracking-widest block mb-2">
                  PHONE
                </span>
                <a
                  href={`tel:${profileData.contact.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 font-mono text-sm sm:text-base text-white hover:underline"
                >
                  <Phone className="w-4 h-4 text-neutral-400 shrink-0" />
                  <span>{profileData.contact.phone}</span>
                </a>
              </div>

              {/* Location */}
              <div className="pt-4 border-t border-white/10">
                <span className="font-mono text-[11px] text-neutral-400 uppercase tracking-widest block mb-2">
                  LOCATION
                </span>
                <p className="inline-flex items-center gap-2 font-sans text-sm sm:text-base text-neutral-200">
                  <MapPin className="w-4 h-4 text-neutral-400 shrink-0" />
                  <span>{profileData.contact.location}</span>
                </p>
              </div>
            </div>

            {/* Social Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={profileData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 bg-neutral-950 border border-white/15 rounded-2xl hover:border-white transition-colors duration-300 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between text-neutral-400 group-hover:text-white">
                  <Github className="w-5 h-5" />
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="mt-5">
                  <span className="font-mono text-[11px] text-neutral-400 block uppercase tracking-wider">
                    REPOSITORIES
                  </span>
                  <span className="text-lg font-bold text-white">GitHub</span>
                </div>
              </a>

              <a
                href={profileData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 bg-neutral-950 border border-white/15 rounded-2xl hover:border-white transition-colors duration-300 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between text-neutral-400 group-hover:text-white">
                  <Linkedin className="w-5 h-5" />
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="mt-5">
                  <span className="font-mono text-[11px] text-neutral-400 block uppercase tracking-wider">
                    NETWORK
                  </span>
                  <span className="text-lg font-bold text-white">LinkedIn</span>
                </div>
              </a>
            </div>

            {/* Resume Download Button */}
            <button
              type="button"
              onClick={downloadPortfolioResume}
              className="w-full group p-6 bg-neutral-950 border border-white/15 rounded-2xl hover:border-white transition-colors duration-300 flex items-center justify-between text-left"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors">
                  <Download className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] text-neutral-400 block uppercase tracking-wider">
                    CURRICULUM VITAE
                  </span>
                  <span className="text-base font-bold text-white">Download Resume</span>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Right Column: Mailto-Backed Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-neutral-950 border border-white/15 p-7 sm:p-10 rounded-3xl">
            <h3 className="text-2xl font-bold tracking-tight text-white mb-2">
              Send a Direct Message
            </h3>
            <p className="font-mono text-xs text-neutral-400 mb-8 leading-relaxed">
              Validated client-side form that launches your default mail client via{' '}
              <span className="text-white">mailto:</span> (no third-party backend required).
            </p>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center space-y-5"
              >
                <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-white">Email Draft Ready</h4>
                  <p className="text-sm text-neutral-300 max-w-md mx-auto">
                    Your email client should open with a pre-filled message to{' '}
                    <span className="text-white font-mono">{profileData.contact.email}</span>.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  {mailtoHref && (
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open Email Client</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="font-mono text-xs uppercase tracking-wider px-6 py-2.5 rounded-full border border-white/25 hover:border-white text-neutral-300 hover:text-white transition-colors"
                  >
                    Compose Another
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-neutral-300 mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-4 py-3 bg-black border border-white/20 rounded-xl text-white placeholder-neutral-500 font-sans text-sm focus:outline-none focus:border-white transition-colors"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 flex items-center gap-1 font-mono text-xs text-neutral-300">
                        <AlertCircle className="w-3.5 h-3.5 text-white shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-neutral-300 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-4 py-3 bg-black border border-white/20 rounded-xl text-white placeholder-neutral-500 font-sans text-sm focus:outline-none focus:border-white transition-colors"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 flex items-center gap-1 font-mono text-xs text-neutral-300">
                        <AlertCircle className="w-3.5 h-3.5 text-white shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs uppercase tracking-wider text-neutral-300 mb-2"
                  >
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Penetration Testing / Internship / Collaboration"
                    className="w-full px-4 py-3 bg-black border border-white/20 rounded-xl text-white placeholder-neutral-500 font-sans text-sm focus:outline-none focus:border-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider text-neutral-300 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: '' });
                    }}
                    placeholder="Describe your inquiry, opportunity, or collaboration..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-4 py-3 bg-black border border-white/20 rounded-xl text-white placeholder-neutral-500 font-sans text-sm focus:outline-none focus:border-white transition-colors resize-none"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1 font-mono text-xs text-neutral-300">
                      <AlertCircle className="w-3.5 h-3.5 text-white shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-semibold text-xs tracking-widest uppercase rounded-xl hover:bg-neutral-200 transition-colors duration-300"
                >
                  <span>Compose Email Dispatch</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
