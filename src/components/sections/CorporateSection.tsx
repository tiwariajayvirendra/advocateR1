import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Image as ImageIcon } from 'lucide-react';
import { CorporateClient, SelectedMatter } from '../../types/profile';
import {
  CurtainReveal,
  HairlineRule,
  BrassFocusCard,
  EDITORIAL_EASE
} from '../ui/MotionPrimitives';

interface CorporateSectionProps {
  clients: CorporateClient[];
  retainerServices: string[];
  matters: SelectedMatter[];
}

export const CorporateSection: React.FC<CorporateSectionProps> = ({
  clients,
  retainerServices,
  matters
}) => {
  const [previewMatter, setPreviewMatter] = useState<SelectedMatter | null>(null);

  return (
    <section
      id="matters"
      className="bg-[#FAF9F6] text-[#1A2332] py-20 lg:py-24 border-b border-[#E5E0D8]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-14">
        {/* Heading */}
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-[12px] uppercase tracking-[0.14em] text-[#B86A28] font-medium">
              08 · Corporate
            </p>
            <CurtainReveal>
              <h2
                className="font-serif font-semibold text-[#0F1B2D] tracking-[-0.015em]"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
              >
                Corporate Experience & Selected Matters
              </h2>
            </CurtainReveal>
          </div>
          <HairlineRule className="h-[1px] bg-[#E2DDD4]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Corporate Engagements & Retainer Services */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#B86A28] font-semibold">
                Selected Corporate Engagements
              </p>
              <div className="border-b border-[#E5E0D8]">
                {clients.map((client, idx) => (
                  <div key={client.id}>
                    <HairlineRule delay={idx * 0.08} className="h-[1px] bg-[#E5E0D8]" />
                    <motion.div
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.06 + idx * 0.08,
                        ease: EDITORIAL_EASE
                      }}
                      whileHover={{ x: 6, transition: { duration: 0.18 } }}
                      className="py-4 font-serif text-[1.2rem] font-semibold text-[#0F1B2D] flex items-baseline justify-between gap-3 cursor-default"
                    >
                      <span>{client.name}</span>
                      <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.2, ease: EDITORIAL_EASE }}
              className="space-y-3"
            >
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#B86A28] font-semibold">
                Retainer Services
              </p>
              <p className="text-[14px] text-[#475569] leading-[1.8]">
                {retainerServices.join(' · ')}
              </p>
            </motion.div>
          </div>

          {/* Right: Selected Matters & Achievements */}
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#B86A28] font-semibold">
              Selected Matters & Achievements
            </p>
            <div className="space-y-3.5">
              {matters.map((matter, idx) => (
                <BrassFocusCard
                  key={matter.id}
                  delay={idx * 0.07}
                  className="p-6 rounded-xl bg-white border border-[#E6E1D8] hover:border-[#C9BFA9] transition-colors space-y-2"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-[1.15rem] font-semibold text-[#0F1B2D] leading-snug">
                      {matter.title}
                    </h3>
                    {(matter.year || matter.category) && (
                      <span className="text-[12px] text-[#64748B] font-mono tabular-nums whitespace-nowrap shrink-0">
                        {[matter.category, matter.year].filter(Boolean).join(' · ')}
                      </span>
                    )}
                  </div>
                  <p className="text-[14px] text-[#475569] leading-relaxed">
                    {matter.description}
                  </p>
                  {matter.imageUrl && (
                    <button
                      onClick={() => setPreviewMatter(matter)}
                      className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#B86A28] hover:underline pt-1 cursor-pointer"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>View Attachment</span>
                    </button>
                  )}
                </BrassFocusCard>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Attachment Lightbox */}
      <AnimatePresence>
        {previewMatter && previewMatter.imageUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#0F1B2D]/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setPreviewMatter(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              className="bg-white rounded-xl max-w-3xl w-full p-5 space-y-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4">
                <h4 className="font-serif text-lg font-semibold text-[#0F1B2D]">
                  {previewMatter.title}
                </h4>
                <button
                  onClick={() => setPreviewMatter(null)}
                  className="p-1.5 rounded-md text-[#475569] hover:bg-slate-100 cursor-pointer"
                  aria-label="Close attachment preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <img
                src={previewMatter.imageUrl}
                alt={previewMatter.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[70vh] object-contain rounded-lg bg-[#FAF9F6]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
