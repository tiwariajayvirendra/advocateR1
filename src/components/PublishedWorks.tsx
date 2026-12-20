import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Search,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  X,
  ArrowRight,
  Loader2,
  Plus
} from 'lucide-react';
import { AdvocateWork } from '../types';

interface PublishedWorksProps {
  works: AdvocateWork[];
  isChambersAdmin?: boolean;
  onOpenAdminPortal?: () => void;
}

const ITEMS_PER_PAGE = 3;

export const PublishedWorks: React.FC<PublishedWorksProps> = ({
  works,
  isChambersAdmin = false,
  onOpenAdminPortal
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedWorkForModal, setSelectedWorkForModal] = useState<AdvocateWork | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  const [displayedCount, setDisplayedCount] = useState<number>(ITEMS_PER_PAGE);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    works.forEach(w => set.add(w.category));
    return ['All', ...Array.from(set)];
  }, [works]);

  const filteredWorks = useMemo(() => {
    return works.filter(w => {
      const matchCat = selectedCategory === 'All' || w.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchQuery =
        w.title.toLowerCase().includes(q) ||
        w.keyRuling.toLowerCase().includes(q) ||
        w.citationOrMatter.toLowerCase().includes(q) ||
        w.tags.some(t => t.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [works, selectedCategory, searchQuery]);

  const visibleWorks = useMemo(
    () => filteredWorks.slice(0, displayedCount),
    [filteredWorks, displayedCount]
  );

  const hasMore = displayedCount < filteredWorks.length;

  useEffect(() => {
    if (!hasMore || isLoadingMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setIsLoadingMore(true);
          setTimeout(() => {
            setDisplayedCount((prev) => Math.min(prev + ITEMS_PER_PAGE, filteredWorks.length));
            setIsLoadingMore(false);
          }, 350);
        }
      },
      { root: null, rootMargin: '120px', threshold: 0.1 }
    );

    const currentSentinel = sentinelRef.current;
    if (currentSentinel) observer.observe(currentSentinel);
    return () => {
      if (currentSentinel) observer.unobserve(currentSentinel);
      observer.disconnect();
    };
  }, [hasMore, isLoadingMore, filteredWorks.length]);

  useEffect(() => {
    setDisplayedCount(ITEMS_PER_PAGE);
  }, [searchQuery, selectedCategory]);

  const handleSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="py-20 bg-[#07080a] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/[0.08]">
          <div className="space-y-3 max-w-2xl">
            <p className="text-[12px] uppercase tracking-[0.14em] text-[#d4a656] font-medium">
              Advocacy Record & Jurisprudence
            </p>
            <h2
              className="font-serif font-medium text-stone-50 tracking-[-0.015em] leading-[1.15]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Published Opinions & Landmark Rulings
            </h2>
            <p className="text-stone-400 text-[15px] leading-relaxed font-light">
              Selected judicial arguments, constitutional interpretations, and reported precedents defended and authored before appellate benches.
            </p>
          </div>

          {isChambersAdmin && onOpenAdminPortal && (
            <button
              onClick={onOpenAdminPortal}
              className="btn-brass px-4 py-2.5 rounded-lg text-[13px] font-semibold flex items-center gap-2 self-start lg:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Manage Publications</span>
            </button>
          )}
        </div>

        {/* Clean Underline Filter Tabs & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative pb-3 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'text-[#f0d08a]' : 'text-stone-400 hover:text-stone-100'
                  }`}
                >
                  {cat}
                  {active && (
                    <motion.span
                      layoutId="works-filter-underline"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#d4a656]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search rulings, citations, topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg bg-[#0d0f13] border border-white/[0.1] text-[13px] text-stone-100 placeholder-stone-500 focus:outline-none focus:border-[#d4a656]/70 transition-colors"
            />
          </div>
        </div>

        {/* Published Works Editorial Feed */}
        {visibleWorks.length === 0 ? (
          <div className="py-16 text-center rounded-2xl bg-[#0d0f13] border border-white/[0.08]">
            <BookOpen className="w-9 h-9 text-stone-600 mx-auto mb-3" />
            <h4 className="font-serif text-lg text-stone-200">No published works match your search</h4>
            <p className="text-[13px] text-stone-500 mt-1">Try clearing the filter or searching another discipline.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {visibleWorks.map((work, index) => (
              <motion.article
                key={work.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                onMouseMove={handleSpotlightMove}
                className="spotlight-card rounded-2xl border border-white/[0.08] hover:border-[#d4a656]/35 p-6 sm:p-8 space-y-6 group"
              >
                {/* Unboxed typographic metadata header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.07]">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-stone-400">
                    <span className="text-[#d4a656] font-medium">{work.category}</span>
                    <span aria-hidden="true" className="text-stone-600">·</span>
                    <span className="text-stone-300">{work.court}</span>
                    <span aria-hidden="true" className="text-stone-600">·</span>
                    <span className="font-mono text-stone-400 tabular-nums">{work.citationOrMatter}</span>
                  </div>
                  <span className="text-[12px] text-stone-500 font-mono tabular-nums whitespace-nowrap">
                    {work.date}
                  </span>
                </div>

                {/* Title & Ratio Decidendi */}
                <div className="space-y-4">
                  <div className="flex items-baseline gap-4">
                    <span className="hidden sm:inline font-mono text-[12px] text-stone-500 tabular-nums shrink-0">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <h3
                      onClick={() => setSelectedWorkForModal(work)}
                      className="font-serif text-2xl sm:text-[1.75rem] font-medium text-stone-50 group-hover:text-[#f0d08a] transition-colors cursor-pointer leading-[1.22]"
                    >
                      {work.title}
                    </h3>
                  </div>

                  {/* Pull-quote style ratio decidendi (hairline top/bottom, zero thick left bar) */}
                  <div className="sm:pl-9">
                    <div className="py-4 border-y border-white/[0.07] space-y-1.5">
                      <span className="text-[11px] uppercase tracking-[0.12em] text-stone-500 font-medium block">
                        Ratio Decidendi
                      </span>
                      <p className="font-serif italic text-[15px] sm:text-[16px] text-stone-200 leading-relaxed">
                        “{work.keyRuling}”
                      </p>
                    </div>

                    <p className="text-[14px] text-stone-400 leading-[1.7] mt-4 max-w-3xl line-clamp-3 font-light">
                      {work.synopsis}
                    </p>
                  </div>
                </div>

                {/* Attached Multi-Image Evidence Strip */}
                {work.images && work.images.length > 0 && (
                  <div className="sm:pl-9 space-y-2.5">
                    <div className="flex items-center justify-between text-[12px] text-stone-400">
                      <span className="flex items-center gap-1.5">
                        <ImageIcon className="w-3.5 h-3.5 text-[#d4a656]" />
                        <span>Case Records & Exhibits ({work.images.length})</span>
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {work.images.slice(0, 4).map((img, idx) => (
                        <div
                          key={idx}
                          onClick={() => {
                            setSelectedWorkForModal(work);
                            setActiveImageIndex(idx);
                          }}
                          className="relative rounded-lg overflow-hidden border border-white/[0.08] aspect-video bg-[#12151c] cursor-pointer group/img hover:border-[#d4a656]/50 transition-colors"
                        >
                          <img
                            src={img}
                            alt={`${work.title} exhibit ${idx + 1}`}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                          />
                          {idx === 3 && work.images.length > 4 && (
                            <div className="absolute inset-0 bg-[#07080a]/75 backdrop-blur-sm flex items-center justify-center text-stone-100 font-medium text-[12px]">
                              +{work.images.length - 4} more
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quiet Footer Metadata & Read Action */}
                <div className="sm:pl-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-stone-500">
                    {work.tags.map((tag, tIdx) => (
                      <React.Fragment key={tIdx}>
                        {tIdx > 0 && <span aria-hidden="true" className="text-stone-700">/</span>}
                        <span>{tag}</span>
                      </React.Fragment>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedWorkForModal(work)}
                    className="text-[13px] font-medium text-[#f0d08a] hover:text-white flex items-center gap-1.5 transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap group/btn"
                  >
                    <span>Read Full Opinion</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Infinite Scroll Sentinel */}
        <div ref={sentinelRef} className="pt-4 flex items-center justify-center">
          {isLoadingMore ? (
            <div className="flex items-center gap-2 text-[13px] text-[#d4a656]">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Loading additional judicial records...</span>
            </div>
          ) : hasMore ? (
            <button
              onClick={() => setDisplayedCount(prev => Math.min(prev + ITEMS_PER_PAGE, filteredWorks.length))}
              className="px-5 py-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] text-[13px] text-stone-300 hover:text-white transition-colors cursor-pointer"
            >
              Load more opinions ({filteredWorks.length - displayedCount} remaining)
            </button>
          ) : (
            visibleWorks.length > 0 && (
              <p className="text-[12px] text-stone-500 tracking-wide">
                End of published judicial archive
              </p>
            )
          )}
        </div>
      </div>

      {/* Full Opinion & Gallery Modal */}
      <AnimatePresence>
        {selectedWorkForModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#07080a]/88 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => {
              setSelectedWorkForModal(null);
              setActiveImageIndex(0);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.985 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0d0f13] border border-white/[0.12] rounded-2xl max-w-4xl w-full p-6 sm:p-10 shadow-[0_32px_96px_rgba(0,0,0,0.75)] space-y-7 my-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-stone-400">
                    <span className="text-[#d4a656] font-medium">{selectedWorkForModal.category}</span>
                    <span aria-hidden="true" className="text-stone-600">·</span>
                    <span>{selectedWorkForModal.court}</span>
                    <span aria-hidden="true" className="text-stone-600">·</span>
                    <span className="font-mono tabular-nums">{selectedWorkForModal.citationOrMatter}</span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-50 leading-tight">
                    {selectedWorkForModal.title}
                  </h2>
                  <p className="text-[12px] text-stone-400">
                    Pronounced {selectedWorkForModal.date} · Counsel: {selectedWorkForModal.publishedBy || 'Adv. Utkarsh Pandey'}
                  </p>
                </div>

                <button
                  onClick={() => {
                    setSelectedWorkForModal(null);
                    setActiveImageIndex(0);
                  }}
                  className="p-2 rounded-lg text-stone-400 hover:text-white hover:bg-white/[0.08] transition-colors shrink-0 cursor-pointer"
                  aria-label="Close opinion viewer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-4 border-y border-white/[0.08] space-y-1.5">
                <span className="text-[11px] uppercase tracking-[0.12em] text-[#d4a656] font-medium block">
                  Held Ratio
                </span>
                <p className="font-serif italic text-[16px] text-stone-100 leading-relaxed">
                  “{selectedWorkForModal.keyRuling}”
                </p>
              </div>

              {selectedWorkForModal.images && selectedWorkForModal.images.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[12px] text-stone-400">
                    <span>Case Exhibits & Orders</span>
                    <span className="font-mono tabular-nums">
                      {activeImageIndex + 1} / {selectedWorkForModal.images.length}
                    </span>
                  </div>

                  <div className="relative rounded-xl overflow-hidden aspect-video bg-[#07080a] border border-white/[0.08]">
                    <img
                      src={selectedWorkForModal.images[activeImageIndex]}
                      alt={`Exhibit ${activeImageIndex + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                    {selectedWorkForModal.images.length > 1 && (
                      <>
                        <button
                          onClick={() =>
                            setActiveImageIndex((prev) =>
                              prev === 0 ? selectedWorkForModal.images!.length - 1 : prev - 1
                            )
                          }
                          className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#07080a]/80 text-white hover:bg-[#d4a656] hover:text-[#07080a] transition-colors cursor-pointer"
                          aria-label="Previous exhibit"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() =>
                            setActiveImageIndex((prev) =>
                              prev === selectedWorkForModal.images!.length - 1 ? 0 : prev + 1
                            )
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#07080a]/80 text-white hover:bg-[#d4a656] hover:text-[#07080a] transition-colors cursor-pointer"
                          aria-label="Next exhibit"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>

                  {selectedWorkForModal.images.length > 1 && (
                    <div className="flex items-center gap-2 overflow-x-auto py-1 no-scrollbar">
                      {selectedWorkForModal.images.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveImageIndex(idx)}
                          className={`relative rounded-md overflow-hidden border w-16 h-11 shrink-0 transition-opacity cursor-pointer ${
                            activeImageIndex === idx
                              ? 'border-[#d4a656] opacity-100'
                              : 'border-white/[0.1] opacity-50 hover:opacity-90'
                          }`}
                        >
                          <img src={img} alt={`Thumbnail ${idx + 1}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="max-w-prose space-y-3">
                <h4 className="text-[11px] uppercase tracking-[0.12em] text-stone-400 font-medium">
                  Full Argument & Commentary
                </h4>
                <div className="text-[15px] text-stone-300 leading-[1.8] whitespace-pre-line font-light first-letter:text-5xl first-letter:font-serif first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#f0d08a]">
                  {selectedWorkForModal.fullContent || selectedWorkForModal.synopsis}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/[0.08] pt-5 text-[12px]">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-stone-500">
                  {selectedWorkForModal.tags.map((t, idx) => (
                    <React.Fragment key={idx}>
                      {idx > 0 && <span aria-hidden="true">/</span>}
                      <span>{t}</span>
                    </React.Fragment>
                  ))}
                </div>
                <div className="sm:text-right">
                  <span className="text-stone-500 block text-[11px]">Authored by</span>
                  <span className="font-serif font-medium text-[#f0d08a]">
                    {selectedWorkForModal.publishedBy || 'Adv. Utkarsh Pandey'}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
