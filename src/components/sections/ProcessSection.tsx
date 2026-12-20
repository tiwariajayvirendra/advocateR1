import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ProcessStep } from '../../types/profile';
import { CurtainReveal, HairlineRule, EDITORIAL_EASE } from '../ui/MotionPrimitives';

interface ProcessSectionProps {
  steps: ProcessStep[];
  retainershipSummary: string[];
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({
  steps,
  retainershipSummary
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 65%']
  });
  const drawnProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001
  });

  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-[#0F1B2D] text-[#FAF9F6] py-20 lg:py-24 border-b border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-14">
        <div className="space-y-4">
          <div className="space-y-2.5">
            <p className="text-[12px] uppercase tracking-[0.14em] text-[#D48A45] font-medium">
              09 · Engagement
            </p>
            <CurtainReveal>
              <h2
                className="font-serif font-semibold text-[#FAF9F6] tracking-[-0.015em]"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
              >
                From Legal Advice to Courtroom Advocacy
              </h2>
            </CurtainReveal>
            <p className="text-[15px] text-slate-300 font-light">
              A clear process from the first consultation to courtroom advocacy.
            </p>
          </div>
          <HairlineRule className="h-[1px] bg-white/[0.12]" />
        </div>

        {/* Scroll-Drawn Continuous Copper Progress Track (Desktop & Mobile) */}
        <div className="space-y-8">
          <div className="hidden lg:block relative h-8">
            {/* Base track */}
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[1px] bg-white/[0.12]" />
            {/* Scroll-drawn copper line */}
            <motion.div
              style={{ scaleX: drawnProgress }}
              className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#B86A28] via-[#E3A86C] to-[#B86A28] origin-left"
            />
            {/* Numbered milestones aligned across 6 columns */}
            <div className="relative grid grid-cols-6 gap-4 h-full">
              {steps.map((step, idx) => (
                <motion.div
                  key={step.id}
                  initial={{ scale: 0.7, opacity: 0.4 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.08,
                    ease: EDITORIAL_EASE
                  }}
                  className="flex items-center"
                >
                  <div className="w-8 h-8 rounded-full bg-[#B86A28] text-[#0F1B2D] font-mono text-[11px] font-semibold flex items-center justify-center ring-4 ring-[#0F1B2D] tabular-nums">
                    {step.stepNumber}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 6-step clean responsive grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {steps.map((step, idx) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.07,
                  ease: EDITORIAL_EASE
                }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="space-y-3 pt-5 border-t border-white/[0.12] hover:border-[#D48A45]/50 transition-colors"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[13px] uppercase tracking-[0.1em] font-semibold text-[#E09F63]">
                    {step.title}
                  </h3>
                  <span className="font-mono text-[12px] text-slate-400 tabular-nums">
                    {step.stepNumber}
                  </span>
                </div>
                <p className="text-[14px] text-slate-300 leading-relaxed font-light">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Corporate Retainership Strip */}
        {retainershipSummary.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="p-6 sm:p-7 rounded-xl border border-white/[0.12] bg-[#132238] flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <span className="text-[12px] uppercase tracking-[0.14em] font-semibold text-[#D48A45] shrink-0">
              Corporate Retainership
            </span>
            <p className="text-[14px] text-slate-200 leading-relaxed">
              {retainershipSummary.join(' · ')}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};
