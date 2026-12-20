import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CaseMetrics } from '../types';

interface CaseMetricsVisualizerProps {
  metrics: CaseMetrics | null;
  onBookConsultation: () => void;
}

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'Corporate', label: 'Corporate' },
  { id: 'Writs', label: 'Writs & Civil' },
  { id: 'Arbitration', label: 'Arbitration' }
];

export const CaseMetricsVisualizer: React.FC<CaseMetricsVisualizerProps> = ({
  metrics,
  onBookConsultation
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const breakdownData = metrics?.breakdown || [
    { area: 'Corporate & M&A', resolved: 142, winRate: 98.6, avgDays: 72 },
    { area: 'Civil & Writs', resolved: 186, winRate: 97.4, avgDays: 58 },
    { area: 'IP & Cyber Law', resolved: 89, winRate: 99.1, avgDays: 45 },
    { area: 'Arbitration & ADR', resolved: 110, winRate: 98.2, avgDays: 90 },
    { area: 'White-Collar Defense', resolved: 74, winRate: 96.8, avgDays: 85 }
  ];

  const filteredData =
    selectedFilter === 'all'
      ? breakdownData
      : breakdownData.filter(item =>
          item.area.toLowerCase().includes(selectedFilter.toLowerCase())
        );

  return (
    <section className="py-20 bg-[#0a0b0e] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Section Header + Segmented Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-[12px] uppercase tracking-[0.14em] text-[#d4a656] font-medium">
              Verified Track Record
            </p>
            <h2
              className="font-serif font-medium text-stone-50 tracking-[-0.015em] leading-[1.15]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              A decisive record across courts and tribunals
            </h2>
            <p className="text-stone-400 text-[15px] leading-relaxed font-light">
              Transparent outcome data spanning appellate decrees, emergency injunctions, and enforceable arbitral awards.
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#111318] border border-white/[0.08] self-start lg:self-auto">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSelectedFilter(opt.id)}
                className={`px-3.5 py-1.5 text-[12px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedFilter === opt.id
                    ? 'bg-[#d4a656] text-[#090a0c] font-semibold'
                    : 'text-stone-400 hover:text-stone-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Hairline 4-Column Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-8 border-y border-white/[0.08] lg:gap-0 lg:divide-x lg:divide-white/[0.08]">
          <div className="lg:pr-8 space-y-2">
            <span className="text-[11px] uppercase tracking-[0.12em] text-stone-400 block">
              Overall Win Rate
            </span>
            <div className="font-serif text-4xl font-semibold text-[#f0d08a] tabular-nums">
              {metrics?.overallSuccessRate || 98.4}%
            </div>
            <p className="text-[12px] text-stone-400 font-light">
              Favorable judgments, decrees, and consent awards
            </p>
          </div>

          <div className="lg:px-8 space-y-2">
            <span className="text-[11px] uppercase tracking-[0.12em] text-stone-400 block">
              Concluded Matters
            </span>
            <div className="font-serif text-4xl font-semibold text-stone-50 tabular-nums">
              {metrics?.totalCasesResolved || 601}
            </div>
            <p className="text-[12px] text-stone-400 font-light">
              28 active matters currently in chambers
            </p>
          </div>

          <div className="lg:px-8 space-y-2">
            <span className="text-[11px] uppercase tracking-[0.12em] text-stone-400 block">
              Value Protected
            </span>
            <div className="font-serif text-4xl font-semibold text-[#f0d08a] tabular-nums">
              {metrics?.damagesRecoveredProtected || '₹1,490+ Cr'}
            </div>
            <p className="text-[12px] text-stone-400 font-light">
              Claims defended and settlements enforced
            </p>
          </div>

          <div className="lg:pl-8 space-y-2">
            <span className="text-[11px] uppercase tracking-[0.12em] text-stone-400 block">
              Avg Turnaround
            </span>
            <div className="font-serif text-4xl font-semibold text-stone-50 tabular-nums">
              {metrics?.averageResolutionDays || 64} Days
            </div>
            <p className="text-[12px] text-stone-400 font-light">
              Interim relief often secured within 72 hours
            </p>
          </div>
        </div>

        {/* Animated Discipline Breakdown */}
        <div className="space-y-2">
          <div className="flex items-center justify-between pb-4">
            <h3 className="font-serif text-xl font-medium text-stone-100">
              Resolution rate by judicial discipline
            </h3>
            <span className="hidden sm:inline text-[12px] text-stone-500 font-mono">
              Success % · Concluded · Avg days
            </span>
          </div>

          <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {filteredData.map((item, idx) => (
              <div
                key={item.area}
                className="py-5 hover:bg-white/[0.02] transition-colors px-2 -mx-2 rounded-lg space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[12px] text-stone-500 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span className="font-serif text-lg font-medium text-stone-100">
                      {item.area}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] font-mono tabular-nums">
                    <span className="text-stone-400">
                      <strong className="text-stone-200 font-medium">{item.resolved}</strong> resolved
                    </span>
                    <span className="text-stone-400">
                      <strong className="text-stone-200 font-medium">{item.avgDays}d</strong> avg
                    </span>
                    <span className="text-[#f0d08a] font-medium">
                      {item.winRate}%
                    </span>
                  </div>
                </div>

                {/* Compositor-friendly animated brass bar */}
                <div className="w-full h-[3px] bg-white/[0.07] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: item.winRate / 100 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.9, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full origin-left bg-gradient-to-r from-[#b5832f] via-[#d4a656] to-[#f0d08a]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Milestone Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
          <div className="space-y-2">
            <p className="text-[12px] font-mono text-[#d4a656]">M&A Defense · NCLAT</p>
            <h4 className="font-serif text-lg text-stone-100">Minority Shareholder Protection</h4>
            <p className="text-[13px] text-stone-400 leading-relaxed font-light">
              Defended a landmark minority freeze-out dispute establishing equitable appraisal rights across corporate boards.
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-[12px] font-mono text-[#d4a656]">Writ · Supreme Court</p>
            <h4 className="font-serif text-lg text-stone-100">Article 19(1)(g) Regulatory Stay</h4>
            <p className="text-[13px] text-stone-400 leading-relaxed font-light">
              Secured unanimous stay on arbitrary regulatory seizure, protecting operational continuity for 120+ digital enterprises.
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-[12px] font-mono text-[#d4a656]">Arbitration · SIAC</p>
            <h4 className="font-serif text-lg text-stone-100">Cross-Border Award Enforcement</h4>
            <p className="text-[13px] text-stone-400 leading-relaxed font-light">
              Enforced a foreign arbitral award against an international EPC contractor in four hearings with full asset attachment.
            </p>
          </div>
        </div>

        <div className="pt-2">
          <button
            onClick={onBookConsultation}
            className="text-[13px] font-medium text-[#f0d08a] hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer group"
          >
            <span>Request a confidential matter assessment</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
};
