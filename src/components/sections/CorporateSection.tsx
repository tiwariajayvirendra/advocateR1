import React, { useState } from 'react';
import { X, Image as ImageIcon } from 'lucide-react';
import { CorporateClient, SelectedMatter } from '../../types/profile';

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
        <div className="pb-6 border-b border-[#E2DDD4]">
          <p className="text-[12px] uppercase tracking-[0.14em] text-[#B86A28] font-medium">
            08 · Corporate
          </p>
          <h2
            className="font-serif font-semibold text-[#0F1B2D] tracking-[-0.015em] mt-2"
            style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
          >
            Corporate Experience & Selected Matters
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Corporate Engagements & Retainer Services */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#B86A28] font-semibold">
                Selected Corporate Engagements
              </p>
              <ul className="divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
                {clients.map((client) => (
                  <li
                    key={client.id}
                    className="py-4 font-serif text-[1.2rem] font-semibold text-[#0F1B2D]"
                  >
                    {client.name}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#B86A28] font-semibold">
                Retainer Services
              </p>
              <p className="text-[14px] text-[#475569] leading-[1.8]">
                {retainerServices.join(' · ')}
              </p>
            </div>
          </div>

          {/* Right: Selected Matters & Achievements */}
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#B86A28] font-semibold">
              Selected Matters & Achievements
            </p>
            <div className="space-y-3.5">
              {matters.map((matter) => (
                <div
                  key={matter.id}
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
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Attachment Lightbox */}
      {previewMatter && previewMatter.imageUrl && (
        <div
          className="fixed inset-0 z-50 bg-[#0F1B2D]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewMatter(null)}
        >
          <div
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
          </div>
        </div>
      )}
    </section>
  );
};
