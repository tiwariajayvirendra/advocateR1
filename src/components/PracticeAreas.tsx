import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, Scale, ShieldAlert, Gavel, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { PracticeArea } from '../types';
import lawLibraryImg from '../assets/images/chambers_law_library_1797742916966.jpg';

interface PracticeAreasProps {
  specializations?: PracticeArea[];
  practiceAreas?: PracticeArea[];
  onSelectPractice?: (practice: PracticeArea) => void;
  onSelectAreaForBooking?: (areaTitle: string) => void;
  onRunAiCaseScan?: (areaTitle: string) => void;
  onBookConsultation?: () => void;
}

const iconMap: Record<string, any> = {
  Briefcase,
  Scale,
  ShieldAlert,
  Gavel,
  ShieldCheck
};

export const PracticeAreas: React.FC<PracticeAreasProps> = ({
  specializations,
  practiceAreas,
  onSelectPractice,
  onSelectAreaForBooking,
  onRunAiCaseScan,
  onBookConsultation
}) => {
  const items = specializations || practiceAreas || [];
  const [activeAreaId, setActiveAreaId] = useState<string>(items[0]?.id || 'commercial-disputes');

  const selectedArea = items.find(a => a.id === activeAreaId) || items[0] || null;

  const handleBooking = (title: string) => {
    if (onSelectAreaForBooking) {
      onSelectAreaForBooking(title);
    } else if (onBookConsultation) {
      onBookConsultation();
    }
  };

  const handleAiScan = (area: PracticeArea) => {
    if (onSelectPractice) {
      onSelectPractice(area);
    } else if (onRunAiCaseScan) {
      onRunAiCaseScan(area.title);
    }
  };

  const handleSpotlightMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="py-20 bg-[#07080a] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-[12px] uppercase tracking-[0.14em] text-[#d4a656] font-medium">
              Practice Disciplines
            </p>
            <h2
              className="font-serif font-medium text-stone-50 tracking-[-0.015em] leading-[1.15]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Specialized counsel & courtroom representation
            </h2>
            <p className="text-stone-400 text-[15px] leading-relaxed font-light">
              High-stakes advocacy across constitutional appellate courts, complex commercial arbitrations, and regulatory defense tribunals.
            </p>
          </div>
          <span className="text-[12px] font-mono text-stone-400 tabular-nums whitespace-nowrap">
            {items.length} Core Disciplines
          </span>
        </div>

        {/* Asymmetric Editorial Bento Grid with Spotlight Hover */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((area, idx) => {
            const IconComponent = iconMap[area.icon] || Scale;
            const isSelected = area.id === activeAreaId;
            const isFeatureSpan = idx === 0 && items.length >= 5;

            return (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                onMouseMove={handleSpotlightMove}
                onClick={() => setActiveAreaId(area.id)}
                className={`spotlight-card rounded-2xl p-6 sm:p-7 border cursor-pointer flex flex-col justify-between gap-8 ${
                  isFeatureSpan ? 'md:col-span-2' : ''
                } ${
                  isSelected
                    ? 'border-[#d4a656]/55 bg-[#101217]'
                    : 'border-white/[0.08] hover:border-white/[0.18]'
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[12px] text-[#d4a656] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <IconComponent className="w-4 h-4 text-stone-300" />
                    </div>
                    <div className="text-right font-mono tabular-nums text-[12px]">
                      <span className="text-[#f0d08a] font-medium">{area.winRate}% win rate</span>
                      <span className="text-stone-600 mx-1.5">·</span>
                      <span className="text-stone-400">{area.casesHandled} cases</span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-stone-50 leading-snug">
                      {area.title}
                    </h3>
                    <p className="text-[14px] text-stone-400 leading-[1.65] font-light max-w-2xl">
                      {area.description}
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] text-stone-500 block">Value Protected</span>
                    <span className="font-serif text-base font-medium text-[#f0d08a] tabular-nums">
                      {area.settlementRecovered}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAiScan(area);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.1] text-stone-200 text-[12px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#d4a656]" />
                      <span>AI Scan</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBooking(area.title);
                      }}
                      className="text-[12px] font-medium text-[#f0d08a] hover:text-white flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Consult</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dramatic Atmospheric Library Banner for Selected Discipline */}
        {selectedArea && (
          <div className="relative rounded-2xl overflow-hidden border border-white/[0.1] min-h-[220px] flex items-center">
            <img
              src={lawLibraryImg}
              alt="Private law chambers library with leather-bound reporters"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#07080a] via-[#07080a]/88 to-[#07080a]/65" />

            <div className="relative z-10 w-full p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#d4a656] font-medium">
                  Selected Focus · {selectedArea.title}
                </p>
                <h4 className="font-serif text-xl sm:text-2xl font-medium text-stone-50 leading-snug">
                  Expedited motion drafting & emergency injunctive relief
                </h4>
                <p className="text-[14px] text-stone-300 font-light leading-relaxed">
                  Chambers provide rapid statutory audits and urgent appearances before Supreme Court and High Court vacation and regular benches.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  onClick={() => handleAiScan(selectedArea)}
                  className="px-4 py-2.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.15] text-stone-100 text-[13px] font-medium flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4 text-[#d4a656]" />
                  <span>Run Viability Scan</span>
                </button>
                <button
                  onClick={() => handleBooking(selectedArea.title)}
                  className="btn-brass px-5 py-2.5 rounded-lg text-[13px] font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>Consult Counsel</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
