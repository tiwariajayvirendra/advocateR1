import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquarePlus, X } from 'lucide-react';
import { Testimonial } from '../types';
import { api } from '../services/api';

interface ClientTestimonialsProps {
  testimonials: Testimonial[];
  onRefresh: () => void;
  onBookConsultation: () => void;
}

export const ClientTestimonials: React.FC<ClientTestimonialsProps> = ({
  testimonials,
  onRefresh,
  onBookConsultation
}) => {
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientRole, setClientRole] = useState('');
  const [caseType, setCaseType] = useState('Commercial Dispute / M&A');
  const [rating, setRating] = useState(5);
  const [outcome, setOutcome] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !feedback || !outcome) return;
    setIsSubmitting(true);
    try {
      await api.submitTestimonial({
        clientName,
        clientRole,
        caseType,
        rating,
        outcome,
        feedback
      });
      setIsSubmitOpen(false);
      setClientName('');
      setClientRole('');
      setOutcome('');
      setFeedback('');
      setRating(5);
      onRefresh();
    } catch (err) {
      console.error('Testimonial submission failed:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-[#0a0b0e] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-[12px] uppercase tracking-[0.14em] text-[#d4a656] font-medium">
              Client Accounts
            </p>
            <h2
              className="font-serif font-medium text-stone-50 tracking-[-0.015em] leading-[1.15]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Trusted by corporate leaders and litigants
            </h2>
            <p className="text-stone-400 text-[15px] leading-relaxed font-light">
              Documented accounts of courtroom advocacy, crisis defense, and commercial dispute settlements.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => setIsSubmitOpen(true)}
              className="px-4 py-2.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-stone-200 text-[13px] font-medium flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <MessageSquarePlus className="w-4 h-4 text-[#d4a656]" />
              <span>Submit Review</span>
            </button>

            <button
              onClick={onBookConsultation}
              className="btn-brass px-5 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer whitespace-nowrap"
            >
              Consult Counsel
            </button>
          </div>
        </div>

        {/* Clean Editorial Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((test, idx) => (
            <motion.figure
              key={test.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="p-7 rounded-2xl bg-[#0e1015] border border-white/[0.08] flex flex-col justify-between gap-6 hover:border-[#d4a656]/30 transition-colors"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2 text-[12px]">
                  <div className="flex items-center gap-0.5 text-[#d4a656]">
                    {[...Array(test.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#d4a656] text-[#d4a656]" />
                    ))}
                  </div>
                  {test.verified && (
                    <span className="text-[11px] text-stone-400">
                      Verified outcome
                    </span>
                  )}
                </div>

                <blockquote className="font-serif italic text-[15px] text-stone-200 leading-[1.7]">
                  “{test.feedback}”
                </blockquote>

                <div className="pt-4 border-t border-white/[0.07] text-[12px] text-stone-400">
                  <span className="text-[#d4a656] font-medium">Outcome: </span>
                  <span className="text-stone-300">{test.outcome}</span>
                </div>
              </div>

              <figcaption className="flex items-end justify-between gap-3 pt-2">
                <div>
                  <div className="font-serif font-medium text-[15px] text-stone-50">
                    {test.clientName}
                  </div>
                  <div className="text-[12px] text-stone-400 mt-0.5">
                    {test.clientRole}
                  </div>
                </div>
                <span className="text-[11px] font-mono text-stone-500 tabular-nums whitespace-nowrap">
                  {test.date}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Submission Modal */}
      <AnimatePresence>
        {isSubmitOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#07080a]/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setIsSubmitOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.985 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0e1015] border border-white/[0.12] rounded-2xl max-w-lg w-full p-6 sm:p-7 space-y-5 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                <h4 className="font-serif text-xl font-medium text-stone-50">
                  Submit client review
                </h4>
                <button
                  onClick={() => setIsSubmitOpen(false)}
                  className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-white/[0.08] cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-[13px]">
                <div>
                  <label className="text-stone-400 text-[12px] block mb-1.5">Your Name or Organization</label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Vikramaditya Sengupta"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#07080a] border border-white/[0.1] text-stone-100 focus:outline-none focus:border-[#d4a656]"
                    required
                  />
                </div>

                <div>
                  <label className="text-stone-400 text-[12px] block mb-1.5">Designation & Company</label>
                  <input
                    type="text"
                    value={clientRole}
                    onChange={(e) => setClientRole(e.target.value)}
                    placeholder="e.g. Chief Risk Officer, Solaris Energy"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#07080a] border border-white/[0.1] text-stone-100 focus:outline-none focus:border-[#d4a656]"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-stone-400 text-[12px] block mb-1.5">Practice Area</label>
                    <input
                      type="text"
                      value={caseType}
                      onChange={(e) => setCaseType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#07080a] border border-white/[0.1] text-stone-100 focus:outline-none focus:border-[#d4a656]"
                    />
                  </div>
                  <div>
                    <label className="text-stone-400 text-[12px] block mb-1.5">Rating</label>
                    <div className="flex items-center gap-1.5 py-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="cursor-pointer"
                          aria-label={`Rate ${star} stars`}
                        >
                          <Star
                            className={`w-5 h-5 ${
                              star <= rating ? 'fill-[#d4a656] text-[#d4a656]' : 'text-stone-600'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-stone-400 text-[12px] block mb-1.5">Judicial or Settlement Outcome</label>
                  <input
                    type="text"
                    value={outcome}
                    onChange={(e) => setOutcome(e.target.value)}
                    placeholder="e.g. Ex-parte restraining order granted"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#07080a] border border-white/[0.1] text-stone-100 focus:outline-none focus:border-[#d4a656]"
                    required
                  />
                </div>

                <div>
                  <label className="text-stone-400 text-[12px] block mb-1.5">Commentary</label>
                  <textarea
                    rows={4}
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Describe Adv. Utkarsh Pandey's courtroom strategy, responsiveness, and outcome..."
                    className="w-full p-3.5 rounded-lg bg-[#07080a] border border-white/[0.1] text-stone-100 focus:outline-none focus:border-[#d4a656] resize-none"
                    required
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsSubmitOpen(false)}
                    className="px-4 py-2 rounded-lg text-stone-300 hover:bg-white/[0.06] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-brass px-5 py-2 rounded-lg font-semibold disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? 'Posting...' : 'Publish Review'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
