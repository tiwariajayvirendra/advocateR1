import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RecordForumItem, RecordPillarItem } from '../../types/profile';
import { CurtainReveal, HairlineRule, EDITORIAL_EASE } from '../ui/MotionPrimitives';

interface RecordSectionProps {
  forums: RecordForumItem[];
  pillars: RecordPillarItem[];
}

export const RecordSection: React.FC<RecordSectionProps> = ({
  forums,
  pillars
}) => {
  const [hoveredForum, setHoveredForum] = useState<string | null>(null);

  return (
    <section
      id="record"
      className="bg-[#0F1B2D] text-[#FAF9F6] py-20 lg:py-24 border-b border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-14">
        {/* Heading */}
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-[12px] uppercase tracking-[0.14em] text-[#D48A45] font-medium">
              07 · Record
            </p>
            <CurtainReveal>
              <h2
                className="font-serif font-semibold text-[#FAF9F6] tracking-[-0.015em]"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
              >
                Advocacy & Professional Record
              </h2>
            </CurtainReveal>
          </div>
          <HairlineRule className="h-[1px] bg-white/[0.12]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Interactive Forums Ledger */}
          <div className="lg:col-span-5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {forums.map((item, idx) => {
              const active = hoveredForum === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.48, delay: idx * 0.06, ease: EDITORIAL_EASE }}
                  onMouseEnter={() => setHoveredForum(item.id)}
                  onMouseLeave={() => setHoveredForum(null)}
                  className="py-5 space-y-1.5 cursor-default group"
                >
                  <div className="flex items-center gap-2.5">
                    <motion.span
                      animate={{ width: active ? 14 : idx === 0 ? 8 : 0, opacity: active || idx === 0 ? 1 : 0 }}
                      transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                      className="h-[1.5px] bg-[#D48A45] inline-block shrink-0"
                      aria-hidden="true"
                    />
                    <motion.h3
                      animate={{ x: active ? 2 : 0 }}
                      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                      className={`text-[14px] uppercase tracking-[0.06em] font-semibold transition-colors ${
                        active || idx === 0 ? 'text-[#E09F63]' : 'text-[#FAF9F6]'
                      }`}
                    >
                      {item.title}
                    </motion.h3>
                  </div>
                  <p className="text-[14px] text-slate-300 leading-relaxed font-light pl-0.5">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Approach Pillars with staggered hairline reveals */}
          <div className="lg:col-span-7 border-b border-white/[0.08]">
            {pillars.map((pillar, idx) => (
              <div key={pillar.id}>
                <HairlineRule
                  delay={idx * 0.08}
                  className="h-[1px] bg-white/[0.12]"
                />
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.08 + idx * 0.08,
                    ease: EDITORIAL_EASE
                  }}
                  className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline hover:bg-white/[0.02] transition-colors px-2 -mx-2 rounded-md"
                >
                  <div className="sm:col-span-4 text-[12px] uppercase tracking-[0.12em] font-semibold text-[#D48A45]">
                    {pillar.title}
                  </div>
                  <p className="sm:col-span-8 text-[15px] text-slate-200 leading-[1.7] font-light">
                    {pillar.description}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
