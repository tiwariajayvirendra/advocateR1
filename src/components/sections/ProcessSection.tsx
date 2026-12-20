import React from 'react';
import { ProcessStep } from '../../types/profile';

interface ProcessSectionProps {
  steps: ProcessStep[];
  retainershipSummary: string[];
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({
  steps,
  retainershipSummary
}) => {
  return (
    <section
      id="process"
      className="bg-[#0F1B2D] text-[#FAF9F6] py-20 lg:py-24 border-b border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-14">
        <div className="space-y-3 pb-6 border-b border-white/[0.1]">
          <p className="text-[12px] uppercase tracking-[0.14em] text-[#D48A45] font-medium">
            09 · Engagement
          </p>
          <h2
            className="font-serif font-semibold text-[#FAF9F6] tracking-[-0.015em]"
            style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
          >
            From Legal Advice to Courtroom Advocacy
          </h2>
          <p className="text-[15px] text-slate-300 font-light">
            A clear process from the first consultation to courtroom advocacy.
          </p>
        </div>

        {/* 6-step clean timeline grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {steps.map((step) => (
            <div
              key={step.id}
              className="space-y-3 pt-5 border-t border-white/[0.12]"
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
            </div>
          ))}
        </div>

        {/* Corporate Retainership Strip */}
        {retainershipSummary.length > 0 && (
          <div className="p-6 sm:p-7 rounded-xl border border-white/[0.12] bg-[#132238] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <span className="text-[12px] uppercase tracking-[0.14em] font-semibold text-[#D48A45] shrink-0">
              Corporate Retainership
            </span>
            <p className="text-[14px] text-slate-200 leading-relaxed">
              {retainershipSummary.join(' · ')}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
