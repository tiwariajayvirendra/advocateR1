import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CorePracticeArea, DetailedPracticeVertical } from '../../types/profile';
import {
  CurtainReveal,
  HairlineRule,
  BrassFocusCard,
  EDITORIAL_EASE
} from '../ui/MotionPrimitives';

interface PracticeSectionProps {
  corePractices: CorePracticeArea[];
  detailedVerticals: DetailedPracticeVertical[];
}

export const PracticeSection: React.FC<PracticeSectionProps> = ({
  corePractices,
  detailedVerticals
}) => {
  const [activeId, setActiveId] = useState<string>(detailedVerticals[0]?.id || '');
  const activeVertical =
    detailedVerticals.find((v) => v.id === activeId) || detailedVerticals[0];

  return (
    <section
      id="practice"
      className="bg-[#F4F2ED] text-[#1A2332] py-20 lg:py-24 border-b border-[#E5E0D8]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Core Practice Areas */}
        <div className="space-y-10">
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-[12px] uppercase tracking-[0.14em] text-[#B86A28] font-medium">
                02 · Practice
              </p>
              <CurtainReveal>
                <h2
                  className="font-serif font-semibold text-[#0F1B2D] tracking-[-0.015em]"
                  style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
                >
                  Core Practice Areas
                </h2>
              </CurtainReveal>
            </div>
            <HairlineRule className="h-[1px] bg-[#DDD8CE]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {corePractices.map((area, idx) => (
              <BrassFocusCard
                key={area.id}
                delay={idx * 0.07}
                className="group p-7 rounded-xl bg-white border border-[#E5E0D8] hover:border-[#C9BFA9] transition-colors flex flex-col justify-between gap-4"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-xl font-semibold text-[#0F1B2D] transition-colors duration-200 group-hover:text-[#B86A28]">
                    {area.title}
                  </h3>
                  <span className="font-mono text-[13px] font-medium text-[#B86A28] tabular-nums shrink-0 transition-transform duration-300 group-hover:translate-x-[-3px]">
                    {area.index}
                  </span>
                </div>
                <p className="text-[14px] text-[#475569] leading-[1.7]">
                  {area.summary}
                </p>
              </BrassFocusCard>
            ))}
          </div>
        </div>

        {/* Detailed Litigation Verticals Explorer */}
        {detailedVerticals.length > 0 && activeVertical && (
          <div className="space-y-8 pt-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-4 border-b border-[#DDD8CE]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#B86A28] font-semibold">
                  Detailed Scope
                </p>
                <h3 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#0F1B2D] mt-1">
                  Litigation & Dispute Verticals
                </h3>
              </div>

              {/* Fluid sliding underline tab selector */}
              <div className="flex items-center gap-5 overflow-x-auto no-scrollbar">
                {detailedVerticals.map((vert) => {
                  const active = vert.id === activeVertical.id;
                  return (
                    <button
                      key={vert.id}
                      onClick={() => setActiveId(vert.id)}
                      className={`relative pb-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'text-[#0F1B2D]'
                          : 'text-[#64748B] hover:text-[#0F1B2D]'
                      }`}
                    >
                      {vert.title.split(' ')[0] === 'Writ'
                        ? 'Writ & Service'
                        : vert.title.split(' ')[0] === 'Commercial'
                        ? 'Commercial & Arbitration'
                        : vert.title.split(' ')[0] === 'GST,'
                        ? 'GST, RERA & Property'
                        : vert.title.split(' ')[0] === 'MSME'
                        ? 'MSME Litigation'
                        : vert.title}
                      {active && (
                        <motion.span
                          layoutId="practice-vertical-underline"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#B86A28]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeVertical.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-4 space-y-3">
                  <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#B86A28]">
                    {activeVertical.index} · {activeVertical.categoryLabel}
                  </p>
                  <h4 className="font-serif text-2xl font-semibold text-[#0F1B2D] leading-snug">
                    {activeVertical.headline}
                  </h4>
                  <p className="text-[14px] text-[#475569] leading-[1.7]">
                    {activeVertical.description}
                  </p>
                  {activeVertical.primaryForum && (
                    <div className="pt-4 border-t border-[#DDD8CE]">
                      <span className="text-[11px] uppercase tracking-[0.1em] text-[#B86A28] font-medium block">
                        Primary Forum
                      </span>
                      <p className="text-[13px] text-[#0F1B2D] font-medium mt-1">
                        {activeVertical.primaryForum}
                      </p>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {activeVertical.groups.map((grp, gIdx) => (
                    <motion.div
                      key={grp.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.36,
                        delay: gIdx * 0.07,
                        ease: EDITORIAL_EASE
                      }}
                      className="p-6 rounded-xl bg-white border border-[#E5E0D8] hover:border-[#C9BFA9] transition-colors space-y-3"
                    >
                      <h5 className="text-[13px] uppercase tracking-[0.06em] font-semibold text-[#0F1B2D]">
                        {grp.title}
                      </h5>
                      {grp.description && (
                        <p className="text-[13px] text-[#64748B] leading-relaxed">
                          {grp.description}
                        </p>
                      )}
                      <ul className="space-y-1.5 text-[13px] text-[#475569] leading-relaxed">
                        {grp.items.map((item, iIdx) => (
                          <motion.li
                            key={iIdx}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.25,
                              delay: gIdx * 0.06 + iIdx * 0.03,
                              ease: EDITORIAL_EASE
                            }}
                            className="flex items-start gap-2"
                          >
                            <span
                              className="w-1 h-1 rounded-full bg-[#B86A28] mt-2 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
};
