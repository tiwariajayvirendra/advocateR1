import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, Lock, Sparkles, MapPin } from 'lucide-react';
import { AdvocateProfile, CaseMetrics } from '../types';
import heroChambersImg from '../assets/images/hero_supreme_court_chambers_1797742914681.jpg';
import advocatePortraitImg from '../assets/images/advocate_portrait_1797742916061.jpg';

interface HeroAdvocateProps {
  profile: AdvocateProfile | null;
  metrics: CaseMetrics | null;
  onBookConsultation: () => void;
  onOpenAiLab: () => void;
  onOpenPortal: () => void;
}

const ADMITTED_FORUMS = [
  { forum: 'Supreme Court of India', scope: 'Special Writs & SLP' },
  { forum: 'High Courts of Delhi & Allahabad', scope: 'Original & Appellate' },
  { forum: 'NCLAT & Debt Recovery Tribunals', scope: 'IBC & Corporate Lead' },
  { forum: 'Arbitral Tribunals & ADR', scope: 'Lead Counsel' }
];

export const HeroAdvocate: React.FC<HeroAdvocateProps> = ({
  profile,
  metrics,
  onBookConsultation,
  onOpenAiLab,
  onOpenPortal
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [showForums, setShowForums] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start']
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.9], [0.42, 0.14]);

  const advocateName = profile?.name || 'Adv. Utkarsh Pandey';
  const chambersLine = profile?.contact?.phone || '+91 98108 54321';

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#07080a] border-b border-white/[0.08]"
    >
      {/* Full-bleed twilight architectural backdrop with parallax */}
      <motion.div
        style={{ y: bgY, opacity: bgOpacity }}
        className="absolute inset-0 pointer-events-none"
      >
        <img
          src={heroChambersImg}
          alt="Supreme Court neoclassical colonnade illuminated at twilight"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105"
        />
      </motion.div>

      {/* Measured atmospheric scrim for crisp editorial legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#07080a]/78 via-[#07080a]/68 to-[#07080a] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#07080a]/92 via-[#07080a]/55 to-[#07080a]/75 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-12 lg:pt-20 lg:pb-16">
        {/* Balanced 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Commanding Typographic Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between gap-10 py-2"
          >
            <div className="space-y-6">
              {/* Quiet unboxed editorial kicker */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] tracking-[0.12em] uppercase text-[#d4a656] font-medium">
                <span>Supreme Court of India</span>
                <span aria-hidden="true" className="text-stone-600">·</span>
                <span className="text-stone-400 font-mono tracking-wider">
                  {profile?.barRegistration || 'D/2481/2012'}
                </span>
                <span aria-hidden="true" className="text-stone-600">·</span>
                <span className="text-stone-400 font-mono tracking-wider">SCBA #2184</span>
              </div>

              {/* Commanding Display Headline */}
              <h1
                className="font-serif font-medium tracking-[-0.02em] text-stone-50 leading-[1.06]"
                style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.5rem)' }}
              >
                Advocacy built on{' '}
                <span className="italic font-normal text-[#e9c881]">
                  uncompromising
                </span>{' '}
                courtroom precision.
              </h1>

              {/* Measure-constrained body prose */}
              <p className="text-[15px] sm:text-[17px] text-stone-300/95 font-light leading-[1.7] max-w-[58ch]">
                <span className="text-stone-100 font-medium">{advocateName}</span> represents corporations, founders, and litigants in constitutional writs, high-stakes commercial disputes, and domestic and international arbitrations—backed by encrypted client vault security and statutory AI analysis.
              </p>

              {/* Single Dominant Primary CTA + Quiet Secondary Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={onBookConsultation}
                  className="btn-brass px-6 py-3.5 rounded-lg text-[14px] font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>Schedule Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onOpenAiLab}
                  className="px-5 py-3.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.14] text-stone-100 text-[14px] font-medium flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4 text-[#d4a656]" />
                  <span>Open AI Legal Lab</span>
                </button>

                <button
                  onClick={onOpenPortal}
                  className="px-3 py-3 text-[13px] font-medium text-stone-300 hover:text-[#f0d08a] flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Lock className="w-3.5 h-3.5 text-stone-400" />
                  <span>Client Vault</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Bottom Quiet Trust & Chamber Metadata Line */}
            <div className="space-y-4 pt-6 border-t border-white/[0.1]">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-stone-400">
                <span className="text-stone-300">Attorney-Client Privileged</span>
                <span aria-hidden="true" className="text-stone-600">·</span>
                <span className="text-stone-300">Encrypted Document Vault</span>
                <span aria-hidden="true" className="text-stone-600">·</span>
                <span className="text-stone-300">Chamber No. 318, Supreme Court Complex</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[12px] text-stone-400 font-mono tabular-nums">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#d4a656]" />
                  New Delhi · 110001
                </span>
                <span aria-hidden="true" className="text-stone-700">|</span>
                <span>Chambers Line: {chambersLine}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Full-Height Editorial Advocate Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div
              className="relative w-full min-h-[440px] lg:min-h-full rounded-2xl overflow-hidden border border-white/[0.12] bg-[#0e1015] shadow-[0_32px_80px_rgba(0,0,0,0.65)] group"
              onMouseEnter={() => setShowForums(true)}
              onMouseLeave={() => setShowForums(false)}
            >
              <img
                src={advocatePortraitImg}
                alt={`${advocateName}, Supreme Court Advocate portrait`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />

              {/* Subtle golden rim inner highlight */}
              <div className="absolute inset-0 ring-1 ring-inset ring-amber-300/15 rounded-2xl pointer-events-none" />

              {/* Bottom editorial caption scrim */}
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#07080a] via-[#07080a]/70 to-transparent pointer-events-none" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 space-y-4">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#d4a656] font-medium">
                      Lead Litigation Counsel
                    </p>
                    <h2 className="font-serif text-2xl sm:text-[1.7rem] font-semibold text-white mt-0.5 leading-tight">
                      {advocateName}
                    </h2>
                    <p className="text-[12px] text-stone-300 mt-1">
                      Supreme Court of India & High Courts of Judicature
                    </p>
                  </div>

                  <button
                    onClick={() => setShowForums((prev) => !prev)}
                    className="px-3 py-1.5 rounded-md bg-white/[0.08] hover:bg-white/[0.16] border border-white/[0.15] text-[11px] text-stone-100 font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  >
                    {showForums ? 'Hide Courts' : 'Admitted Courts'}
                  </button>
                </div>

                {/* Smooth interactive admitted forums drawer */}
                <motion.div
                  initial={false}
                  animate={{
                    height: showForums ? 'auto' : 0,
                    opacity: showForums ? 1 : 0
                  }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-3 border-t border-white/[0.14] space-y-2">
                    {ADMITTED_FORUMS.map((item) => (
                      <div
                        key={item.forum}
                        className="flex items-center justify-between text-[12px] gap-2"
                      >
                        <span className="text-stone-100 font-medium truncate">{item.forum}</span>
                        <span className="text-[#e9c881] text-[11px] whitespace-nowrap shrink-0">
                          {item.scope}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Architectural KPI Strip below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 lg:mt-16 pt-8 border-t border-white/[0.1] grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/[0.1]"
        >
          <div className="lg:pr-8">
            <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#f0d08a] tabular-nums tracking-tight">
              {metrics?.overallSuccessRate || 98.2}%
            </div>
            <div className="text-[13px] text-stone-300 mt-1.5 font-medium">
              Favorable Resolution
            </div>
            <div className="text-[11px] text-stone-500 mt-0.5">
              Appellate decrees & arbitral awards
            </div>
          </div>

          <div className="lg:px-8">
            <div className="font-serif text-3xl sm:text-4xl font-semibold text-stone-50 tabular-nums tracking-tight">
              {metrics?.totalCasesResolved || 650}+
            </div>
            <div className="text-[13px] text-stone-300 mt-1.5 font-medium">
              Matters Concluded
            </div>
            <div className="text-[11px] text-stone-500 mt-0.5">
              Writs, commercial suits & SLPs
            </div>
          </div>

          <div className="lg:px-8">
            <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#f0d08a] tabular-nums tracking-tight">
              {metrics?.damagesRecoveredProtected || '₹1,490+ Cr'}
            </div>
            <div className="text-[13px] text-stone-300 mt-1.5 font-medium">
              Protected & Recovered
            </div>
            <div className="text-[11px] text-stone-500 mt-0.5">
              Cumulative corporate & civil value
            </div>
          </div>

          <div className="lg:pl-8">
            <div className="font-serif text-3xl sm:text-4xl font-semibold text-stone-50 tabular-nums tracking-tight">
              {metrics?.yearsOfPractice || 14} Years
            </div>
            <div className="text-[13px] text-stone-300 mt-1.5 font-medium">
              Courtroom Practice
            </div>
            <div className="text-[11px] text-stone-500 mt-0.5">
              Supreme Court & High Court benches
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
