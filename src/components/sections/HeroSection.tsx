import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform
} from 'motion/react';
import { ArrowRight, Download } from 'lucide-react';
import { AdvocateIdentity } from '../../types/profile';
import { CurtainReveal, HairlineRule, EDITORIAL_EASE } from '../ui/MotionPrimitives';

interface HeroSectionProps {
  identity: AdvocateIdentity;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ identity }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  // Subtle magnetic cursor parallax on the portrait
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useSpring(mouseX, { stiffness: 90, damping: 20 });
  const parallaxY = useSpring(mouseY, { stiffness: 90, damping: 20 });

  // Scroll-linked subtle depth shift
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start']
  });
  const scrollYPortrait = useTransform(scrollYProgress, [0, 1], [0, 32]);

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * 14);
    mouseY.set(ny * 14);
  };

  const handleHeroLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleHeroMove}
      onMouseLeave={handleHeroLeave}
      className="relative bg-[#0F1B2D] text-[#FAF9F6] border-b border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        {/* Fountain-pen self-drawing copper hairline */}
        <HairlineRule
          immediate
          className="h-[1px] w-full bg-gradient-to-r from-[#B86A28]/80 via-[#D48A45]/40 to-transparent mb-12 lg:mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Clean authoritative masked typography */}
          <div className="lg:col-span-7 space-y-7">
            <div className="space-y-2.5">
              <CurtainReveal immediate delay={0.05}>
                <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#D48A45]">
                  {identity.designation}
                </p>
              </CurtainReveal>

              <CurtainReveal immediate delay={0.14}>
                <h1
                  className="font-serif font-semibold tracking-[-0.015em] text-[#FAF9F6] leading-[1.08]"
                  style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
                >
                  {identity.name}
                </h1>
              </CurtainReveal>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28, ease: EDITORIAL_EASE }}
                className="pt-2 space-y-1"
              >
                <p className="text-[18px] sm:text-[21px] font-medium text-slate-100 leading-snug">
                  {identity.court}
                </p>
                <p className="text-[14px] text-slate-400">
                  {identity.benches}
                  {identity.barEnrollmentNo ? ` · ${identity.barEnrollmentNo}` : ''}
                </p>
              </motion.div>
            </div>

            {/* Staggered core focus items with animated brass rule */}
            <div className="max-w-md space-y-3">
              <HairlineRule immediate delay={0.35} className="h-[1px] bg-white/[0.12]" />
              <ul className="space-y-2.5 pt-1">
                {identity.heroHighlights.map((item, idx) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.42 + idx * 0.09,
                      ease: EDITORIAL_EASE
                    }}
                    className="text-[14px] sm:text-[15px] font-medium tracking-[0.02em] text-slate-100 flex items-center gap-3 group"
                  >
                    <span
                      className="w-2 h-[1.5px] bg-[#D48A45] shrink-0 transition-transform duration-300 origin-left group-hover:scale-x-150"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.62, ease: EDITORIAL_EASE }}
              className="text-[14px] text-slate-400 leading-relaxed max-w-lg"
            >
              {identity.tagline}
            </motion.p>

            {/* Primary CTA + Quiet brochure download */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#B86A28] hover:bg-[#a65e21] text-white text-[14px] font-medium transition-colors whitespace-nowrap"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.a>

              {identity.pdfBrochureUrl && (
                <motion.a
                  href={identity.pdfBrochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-md border border-white/15 hover:border-[#D48A45]/60 text-slate-200 hover:text-white text-[13px] font-medium transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4 text-[#D48A45]" />
                  <span>Profile PDF</span>
                </motion.a>
              )}
            </motion.div>
          </div>

          {/* Right: Real extracted portrait framed inside slowly orbiting judicial brass seal */}
          <motion.div
            style={{ y: scrollYPortrait }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.18, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end gap-7"
          >
            <div className="relative w-76 h-76 sm:w-84 sm:h-84 lg:w-[24.5rem] lg:h-[24.5rem] flex items-center justify-center">
              {/* Outer slowly rotating fine brass compass arc */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                animate={{ rotate: 360 }}
                transition={{ duration: 72, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="194"
                  fill="none"
                  stroke="rgba(212,138,69,0.28)"
                  strokeWidth="1"
                  strokeDasharray="18 14 4 14"
                />
              </motion.svg>

              {/* Inner counter-rotating subtle accent arc */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                animate={{ rotate: -360 }}
                transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-2 w-[calc(100%-1rem)] h-[calc(100%-1rem)] pointer-events-none"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="186"
                  fill="none"
                  stroke="rgba(212,138,69,0.22)"
                  strokeWidth="1.2"
                  strokeDasharray="90 290"
                  strokeLinecap="round"
                />
              </motion.svg>

              {/* Portrait mat with subtle cursor parallax */}
              <motion.div
                style={{ x: parallaxX, y: parallaxY }}
                className="relative w-[88%] h-[88%] rounded-full overflow-hidden border border-[#B86A28]/45 bg-[#080C12] shadow-[0_24px_64px_rgba(0,0,0,0.48)]"
              >
                <img
                  src={identity.portraitUrl}
                  alt={`${identity.name}, ${identity.designation}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>
            </div>

            {/* Quiet Chamber & Contact block beneath portrait */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: EDITORIAL_EASE }}
              className="w-full max-w-sm pt-4 border-t border-white/[0.1] grid grid-cols-1 gap-2.5 text-[13px]"
            >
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
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
