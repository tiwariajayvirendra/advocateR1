import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download } from 'lucide-react';
import { AdvocateIdentity } from '../../types/profile';

interface HeroSectionProps {
  identity: AdvocateIdentity;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ identity }) => {
  return (
    <section
      id="top"
      className="bg-[#0F1B2D] text-[#FAF9F6] border-b border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        {/* Top subtle copper hairline */}
        <div className="h-[1px] w-full bg-gradient-to-r from-[#B86A28]/70 via-[#B86A28]/30 to-transparent mb-12 lg:mb-16" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Clean authoritative typography matching Page 1 of PDF */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="space-y-2.5">
              <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#D48A45]">
                {identity.designation}
              </p>
              <h1
                className="font-serif font-semibold tracking-[-0.015em] text-[#FAF9F6] leading-[1.08]"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
              >
                {identity.name}
              </h1>
              <div className="pt-2 space-y-1">
                <p className="text-[18px] sm:text-[21px] font-medium text-slate-100 leading-snug">
                  {identity.court}
                </p>
                <p className="text-[14px] text-slate-400">
                  {identity.benches}
                  {identity.barEnrollmentNo ? ` · ${identity.barEnrollmentNo}` : ''}
                </p>
              </div>
            </div>

            {/* Clean unboxed list of key practice focus areas */}
            <ul className="space-y-2.5 pt-2 border-t border-white/[0.1] max-w-md">
              {identity.heroHighlights.map((item) => (
                <li
                  key={item}
                  className="text-[14px] sm:text-[15px] font-medium tracking-[0.02em] text-slate-100 flex items-center gap-3"
                >
                  <span className="w-1.5 h-[1.5px] bg-[#D48A45] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-[14px] text-slate-400 leading-relaxed max-w-lg">
              {identity.tagline}
            </p>

            {/* Primary CTA + Quiet brochure download */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#B86A28] hover:bg-[#a65e21] text-white text-[14px] font-medium transition-colors whitespace-nowrap"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {identity.pdfBrochureUrl && (
                <a
                  href={identity.pdfBrochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-md border border-white/15 hover:border-white/30 text-slate-200 hover:text-white text-[13px] font-medium transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4 text-[#D48A45]" />
                  <span>Profile PDF</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Right: Real extracted portrait of Utkarsh Pandey in dignified dark circular mat */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end gap-7"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[23rem] lg:h-[23rem] rounded-full overflow-hidden border border-[#B86A28]/35 bg-[#080C12] shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
              <img
                src={identity.portraitUrl}
                alt={`${identity.name}, ${identity.designation}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Quiet Chamber & Contact block beneath portrait (matching PDF p.1) */}
            <div className="w-full max-w-sm pt-4 border-t border-white/[0.1] grid grid-cols-1 gap-2.5 text-[13px]">
              <div className="flex items-start justify-between gap-4">
                <span className="text-[11px] uppercase tracking-[0.12em] text-[#D48A45] pt-0.5 shrink-0">
                  Chamber
                </span>
                <span className="text-slate-200 text-right leading-snug">
                  {identity.chamberAddress}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[11px] uppercase tracking-[0.12em] text-[#D48A45] shrink-0">
                  Contact
                </span>
                <span className="font-mono text-[12px] text-slate-200 tabular-nums text-right">
                  {identity.phone}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[11px] uppercase tracking-[0.12em] text-[#D48A45] shrink-0">
                  Email
                </span>
                <a
                  href={`mailto:${identity.email}`}
                  className="font-mono text-[12px] text-slate-200 hover:text-[#FAF9F6] text-right truncate"
                >
                  {identity.email}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
