import React from 'react';
import { RecordForumItem, RecordPillarItem } from '../../types/profile';

interface RecordSectionProps {
  forums: RecordForumItem[];
  pillars: RecordPillarItem[];
}

export const RecordSection: React.FC<RecordSectionProps> = ({
  forums,
  pillars
}) => {
  return (
    <section
      id="record"
      className="bg-[#0F1B2D] text-[#FAF9F6] py-20 lg:py-24 border-b border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-14">
        {/* Heading */}
        <div className="pb-6 border-b border-white/[0.1]">
          <p className="text-[12px] uppercase tracking-[0.14em] text-[#D48A45] font-medium">
            07 · Record
          </p>
          <h2
            className="font-serif font-semibold text-[#FAF9F6] tracking-[-0.015em] mt-2"
            style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
          >
            Advocacy & Professional Record
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Forums List */}
          <div className="lg:col-span-5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {forums.map((item, idx) => (
              <div key={item.id} className="py-5 space-y-1.5">
                <h3
                  className={`text-[14px] uppercase tracking-[0.06em] font-semibold ${
                    idx === 0 ? 'text-[#E09F63]' : 'text-[#FAF9F6]'
                  }`}
                >
                  {item.title}
                </h3>
                <p className="text-[14px] text-slate-300 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right: Approach Pillars */}
          <div className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-4 text-[12px] uppercase tracking-[0.12em] font-semibold text-[#D48A45]">
                  {pillar.title}
                </div>
                <p className="sm:col-span-8 text-[15px] text-slate-200 leading-[1.7] font-light">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
