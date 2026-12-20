import React from 'react';
import { Award, FileText } from 'lucide-react';
import { AboutInfo, ExperienceItem, QualificationItem } from '../../types/profile';

interface AboutSectionProps {
  about: AboutInfo;
  motto: string[];
  experiences: ExperienceItem[];
  qualifications: QualificationItem[];
  isOwner: boolean;
  onAddQualification: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  about,
  motto,
  experiences,
  qualifications,
  isOwner,
  onAddQualification
}) => {
  return (
    <section id="about" className="bg-[#FAF9F6] text-[#1A2332] py-20 lg:py-24 border-b border-[#E5E0D8]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Section Heading */}
        <div className="pb-6 border-b border-[#E2DDD4]">
          <p className="text-[12px] uppercase tracking-[0.14em] text-[#B86A28] font-medium">
            {about.eyebrow}
          </p>
          <h2
            className="font-serif font-semibold text-[#0F1B2D] tracking-[-0.015em] mt-2"
            style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
          >
            {about.sectionTitle}
          </h2>
        </div>

        {/* Two-column editorial split (Page 2 of PDF) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Bio prose */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-serif text-2xl sm:text-[1.65rem] font-medium text-[#0F1B2D] leading-[1.3]">
              {about.headline}
            </h3>

            <div className="space-y-4 text-[15px] text-[#475569] leading-[1.75] max-w-[60ch]">
              {about.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {motto.length > 0 && (
              <div className="pt-4 border-t border-[#E5E0D8] flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] uppercase tracking-[0.14em] font-semibold text-[#0F1B2D]">
                {motto.map((word, idx) => (
                  <React.Fragment key={word}>
                    {idx > 0 && <span aria-hidden="true" className="text-[#B86A28]">·</span>}
                    <span>{word}</span>
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>

          {/* Right: Professional Experience clean cards (no heavy left border) */}
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#B86A28] font-semibold">
              Professional Experience
            </p>

            <div className="space-y-3.5">
              {experiences.map((exp, idx) => (
                <div
                  key={exp.id}
                  className="p-6 rounded-xl bg-white border border-[#E6E1D8] hover:border-[#C9BFA9] transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="font-serif text-[1.125rem] font-semibold text-[#0F1B2D]">
                      {exp.role}
                    </h4>
                    <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-[14px] text-[#334155] font-medium mt-1.5">
                    {exp.organization}
                  </p>
                  {exp.detail && (
                    <p className="text-[13px] text-[#64748B] mt-1 leading-relaxed">
                      {exp.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Qualifications & Bar Admissions (shown if populated, or subtle prompt for Owner) */}
        {(qualifications.length > 0 || isOwner) && (
          <div className="pt-12 border-t border-[#E2DDD4] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#B86A28] font-semibold">
                  Credentials & Education
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#0F1B2D] mt-1">
                  Qualifications & Admissions
                </h3>
              </div>
              {isOwner && (
                <button
                  onClick={onAddQualification}
                  className="px-4 py-2 rounded-md border border-[#0F1B2D]/20 hover:border-[#B86A28] text-[13px] font-medium text-[#0F1B2D] hover:text-[#B86A28] transition-colors cursor-pointer self-start sm:self-auto"
                >
                  Manage Qualifications
                </button>
              )}
            </div>

            {qualifications.length === 0 ? (
              <div className="p-8 rounded-xl bg-white border border-dashed border-[#D6CFC2] text-center space-y-2">
                <Award className="w-6 h-6 text-[#B86A28] mx-auto" />
                <p className="text-[14px] text-[#334155] font-medium">
                  No qualifications added yet
                </p>
                <p className="text-[13px] text-[#64748B]">
                  Add LL.B., LL.M., Bar Council enrolment, or certificates in Owner Studio.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {qualifications.map((q) => (
                  <div
                    key={q.id}
                    className="p-6 rounded-xl bg-white border border-[#E6E1D8] space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h4 className="font-serif text-lg font-semibold text-[#0F1B2D]">
                          {q.degree}
                        </h4>
                        <span className="font-mono text-[12px] text-[#B86A28] tabular-nums shrink-0">
                          {q.year}
                        </span>
                      </div>
                      <p className="text-[14px] text-[#475569]">{q.institution}</p>
                      {q.note && (
                        <p className="text-[13px] text-[#64748B] pt-1">{q.note}</p>
                      )}
                    </div>

                    {q.certificateUrl && (
                      <a
                        href={q.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#B86A28] hover:underline pt-2"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>View Certificate</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
