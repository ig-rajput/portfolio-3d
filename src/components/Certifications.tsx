import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, FileImage } from 'lucide-react';
import { certificationsData } from '../data/certifications';

export const Certifications: React.FC = () => {
  return (
    <section
      id="certifications"
      className="relative w-full bg-white text-black py-24 sm:py-32 px-6 sm:px-12 md:px-16 lg:px-24 overflow-hidden"
    >
      <div className="absolute inset-0 grid-lines-light pointer-events-none opacity-45" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-black/15">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-neutral-600 uppercase mb-3">
              <span className="w-2 h-2 bg-black rounded-full" />
              <span>Section 07 // Credentials</span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter uppercase"
            >
              CERTIFICATIONS
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-mono text-xs text-neutral-700 max-w-xs uppercase"
          >
            COMPLETED CYBERSECURITY &amp; TECHNICAL CREDENTIALS.
          </motion.p>
        </div>

        {/* Certificate Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-14">
          {certificationsData.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group p-7 rounded-2xl bg-neutral-50 border border-black/15 hover:border-black transition-colors duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-black/10">
                  <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-neutral-500">CERT-0{idx + 1}</span>
                </div>

                {/* Certificate Image Preview or Clean Placeholder */}
                <div className="mt-5 aspect-[16/9] w-full rounded-xl border border-black/10 bg-white overflow-hidden flex items-center justify-center">
                  {cert.imageUrl ? (
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      loading="lazy"
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-2 text-neutral-400 px-4 text-center">
                      <FileImage className="w-6 h-6 text-neutral-400" />
                      <span className="font-mono text-[10px] uppercase tracking-widest">
                        Certificate Image Slot
                      </span>
                    </div>
                  )}
                </div>

                <h3 className="mt-5 text-lg font-bold text-black tracking-tight leading-snug">
                  {cert.title}
                </h3>
              </div>

              {/* Verification Action (only shown when verificationUrl is provided) */}
              <div className="mt-6 pt-4 border-t border-black/10 flex items-center justify-between font-mono text-[11px]">
                <span className="text-neutral-500 uppercase">Verified Credential</span>
                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-black font-semibold hover:underline"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-neutral-400">Add link in certifications.ts</span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
