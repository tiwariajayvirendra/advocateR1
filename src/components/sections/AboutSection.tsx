import React from 'react';
import { motion } from 'motion/react';
import { Award, FileText } from 'lucide-react';
import { AboutInfo, ExperienceItem, QualificationItem } from '../../types/profile';
import {
  CurtainReveal,
  HairlineRule,
  BrassFocusCard,
  EDITORIAL_EASE
} from '../ui/MotionPrimitives';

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
    <section
      id="about"
      className="bg-[#FAF9F6] text-[#1A2332] py-20 lg:py-24 border-b border-[#E5E0D8]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Section Heading */}
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-[12px] uppercase tracking-[0.14em] text-[#B86A28] font-medium">
              {about.eyebrow}
            </p>
            <CurtainReveal>
              <h2
                className="font-serif font-semibold text-[#0F1B2D] tracking-[-0.015em]"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
              >
                {about.sectionTitle}
              </h2>
            </CurtainReveal>
          </div>
          <HairlineRule className="h-[1px] bg-[#E2DDD4]" />
        </div>

        {/* Two-column editorial split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Bio prose */}
          <div className="lg:col-span-6 space-y-6">
            <CurtainReveal delay={0.08}>
              <h3 className="font-serif text-2xl sm:text-[1.65rem] font-medium text-[#0F1B2D] leading-[1.3]">
                {about.headline}
              </h3>
            </CurtainReveal>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EDITORIAL_EASE }}
              className="space-y-4 text-[15px] text-[#475569] leading-[1.75] max-w-[60ch]"
            >
              {about.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </motion.div>

            {motto.length > 0 && (
              <div className="space-y-4">
                <HairlineRule delay={0.18} className="h-[1px] bg-[#E5E0D8]" />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: 0.26, ease: EDITORIAL_EASE }}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] uppercase tracking-[0.14em] font-semibold text-[#0F1B2D]"
                >
                  {motto.map((word, idx) => (
                    <React.Fragment key={word}>
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-[#B86A28]">
                          ·
                        </span>
                      )}
                      <span>{word}</span>
                    </React.Fragment>
                  ))}
                </motion.div>
              </div>
            )}
          </div>

          {/* Right: Professional Experience cards with subtle copper hover sheen */}
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#B86A28] font-semibold">
              Professional Experience
            </p>

            <div className="space-y-3.5">
              {experiences.map((exp, idx) => (
                <BrassFocusCard
                  key={exp.id}
                  delay={idx * 0.08}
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
                </BrassFocusCard>
              ))}
            </div>
          </div>
        </div>

        {/* Qualifications & Bar Admissions */}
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
                {qualifications.map((q, idx) => (
                  <BrassFocusCard
                    key={q.id}
                    delay={idx * 0.06}
                    className="p-6 rounded-xl bg-white border border-[#E6E1D8] hover:border-[#C9BFA9] space-y-3 flex flex-col justify-between"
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
                  </BrassFocusCard>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
