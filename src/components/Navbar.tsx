import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Scale, Briefcase, Lock, LogIn, LogOut, Menu, X, ChevronDown, MessageSquareQuote } from 'lucide-react';
import { UserAuth } from '../types';
import clientAvatarImg from '../assets/images/client_avatar_1797742917045.jpg';

interface NavbarProps {
  activeTab: string;
  setActiveTab?: (tab: string) => void;
  onSelectTab?: (tab: string) => void;
  profile?: import('../types').AdvocateProfile | null;
  user: UserAuth | null;
  isChambersAdmin?: boolean;
  setIsChambersAdmin?: (val: boolean) => void;
  onOpenBooking: () => void;
  onOpenAuth?: () => void;
  onLogout?: () => void;
}

const PRIMARY_NAV = [
  { id: 'overview', match: ['overview', 'home'], label: 'Overview' },
  { id: 'expertise', match: ['expertise', 'practice'], label: 'Practice' },
  { id: 'works', match: ['works'], label: 'Rulings' },
  { id: 'metrics', match: ['metrics'], label: 'Metrics' },
  { id: 'ai-lab', match: ['ai-lab'], label: 'AI Lab' },
  { id: 'portal', match: ['portal'], label: 'Vault' }
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onSelectTab,
  profile,
  user,
  isChambersAdmin = false,
  setIsChambersAdmin,
  onOpenBooking,
  onOpenAuth,
  onLogout
}) => {
  const advocateName = profile?.name || 'Adv. Utkarsh Pandey';
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleTabClick = (tab: string) => {
    setMobileOpen(false);
    setMenuOpen(false);
    if (onSelectTab) {
      onSelectTab(tab);
    } else if (setActiveTab) {
      setActiveTab(tab);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#07080a]/90 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-[#07080a]/65 backdrop-blur-md border-b border-white/[0.05]'
      }`}
    >
      {/* Ultra-thin scroll reading progress rail */}
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#b5832f] via-[#f0d08a] to-[#b5832f] origin-left pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between gap-8 h-16">
          {/* Zone 1: Single-line crisp Brand Wordmark */}
          <button
            onClick={() => handleTabClick('overview')}
            className="flex items-center gap-2.5 cursor-pointer group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-400/60 rounded-sm"
          >
            <Scale className="w-4 h-4 text-[#d4a656] transition-transform duration-300 group-hover:rotate-[-6deg]" />
            <span className="font-serif text-[1.15rem] font-semibold tracking-tight text-stone-100 whitespace-nowrap shrink-0">
              {advocateName}
            </span>
          </button>

          {/* Zone 2: Clean typographic single-line navigation links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {PRIMARY_NAV.map((item) => {
              const active = item.match.includes(activeTab);
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`relative py-2 text-[13px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'text-[#f0d08a]' : 'text-stone-400 hover:text-stone-100'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                      className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#d4a656]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary action + compact account/chambers menu */}
          <div className="flex items-center gap-3 shrink-0">
            <div ref={menuRef} className="relative hidden sm:block">
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[12px] font-medium text-stone-300 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                aria-expanded={menuOpen}
                aria-label="Account and Chambers Menu"
              >
                {user ? (
                  <>
                    <img
                      src={user.avatar || clientAvatarImg}
                      alt={user.name}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = clientAvatarImg;
                      }}
                      className="w-5 h-5 rounded-full object-cover ring-1 ring-amber-400/50"
                    />
                    <span className="max-w-[96px] truncate">{user.name.split(' ')[0]}</span>
                  </>
                ) : (
                  <span>Chambers</span>
                )}
                <ChevronDown className={`w-3.5 h-3.5 text-stone-400 transition-transform duration-200 ${menuOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 mt-2 w-60 rounded-xl bg-[#0e1015] border border-white/[0.1] shadow-[0_24px_60px_rgba(0,0,0,0.65)] p-2 space-y-0.5 z-50"
                  >
                    <button
                      onClick={() => handleTabClick('testimonials')}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] transition-colors cursor-pointer ${
                        activeTab === 'testimonials'
                          ? 'bg-amber-400/10 text-[#f0d08a]'
                          : 'text-stone-300 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <MessageSquareQuote className="w-3.5 h-3.5 text-[#d4a656]" />
                      <span>Testimonials</span>
                    </button>

                    <button
                      onClick={() => handleTabClick('admin-portal')}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] transition-colors cursor-pointer ${
                        activeTab === 'admin-portal'
                          ? 'bg-amber-400/10 text-[#f0d08a]'
                          : 'text-stone-300 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <Briefcase className="w-3.5 h-3.5 text-[#d4a656]" />
                      <span>Admin Chambers</span>
                    </button>

                    {setIsChambersAdmin && (
                      <button
                        onClick={() => {
                          setIsChambersAdmin(!isChambersAdmin);
                          setMenuOpen(false);
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-[12px] text-stone-400 hover:bg-white/[0.06] hover:text-stone-200 transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5">
                          <Lock className="w-3.5 h-3.5 text-stone-500" />
                          <span>Access Mode</span>
                        </span>
                        <span className={isChambersAdmin ? 'text-[#f0d08a] font-medium' : 'text-stone-400'}>
                          {isChambersAdmin ? 'Admin' : 'Client'}
                        </span>
                      </button>
                    )}

                    <div className="my-1.5 h-px bg-white/[0.07]" />

                    {user ? (
                      <>
                        <div className="px-3 py-1.5 text-[11px] text-stone-400 truncate">
                          {user.email}
                        </div>
                        {onLogout && (
                          <button
                            onClick={() => {
                              setMenuOpen(false);
                              onLogout();
                            }}
                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] text-rose-300 hover:bg-rose-500/10 transition-colors cursor-pointer"
                          >
                            <LogOut className="w-3.5 h-3.5" />
                            <span>Sign Out</span>
                          </button>
                        )}
                      </>
                    ) : onOpenAuth ? (
                      <button
                        onClick={() => {
                          setMenuOpen(false);
                          onOpenAuth();
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] text-[#f0d08a] hover:bg-amber-400/10 transition-colors cursor-pointer"
                      >
                        <LogIn className="w-3.5 h-3.5" />
                        <span>Client Sign In</span>
                      </button>
                    ) : null}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={onOpenBooking}
              className="btn-brass px-4 py-2 rounded-lg text-[13px] font-semibold tracking-[0.01em] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Consultation
            </button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg text-stone-300 hover:text-white hover:bg-white/[0.06] cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Sleek Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-[#0a0c10] border-t border-white/[0.08]"
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {PRIMARY_NAV.map((item) => {
                const active = item.match.includes(activeTab);
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      active ? 'bg-amber-400/10 text-[#f0d08a]' : 'text-stone-300 hover:bg-white/[0.05]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                onClick={() => handleTabClick('testimonials')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === 'testimonials' ? 'bg-amber-400/10 text-[#f0d08a]' : 'text-stone-300 hover:bg-white/[0.05]'
                }`}
              >
                Testimonials
              </button>
              <button
                onClick={() => handleTabClick('admin-portal')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === 'admin-portal' ? 'bg-amber-400/10 text-[#f0d08a]' : 'text-stone-300 hover:bg-white/[0.05]'
                }`}
              >
                Admin Chambers
              </button>
              <div className="my-2 h-px bg-white/[0.08]" />
              {user ? (
                onLogout && (
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      onLogout();
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-sm text-rose-300 hover:bg-rose-500/10 cursor-pointer"
                  >
                    Sign Out ({user.name.split(' ')[0]})
                  </button>
                )
              ) : onOpenAuth ? (
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth();
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-sm text-[#f0d08a] hover:bg-amber-400/10 cursor-pointer"
                >
                  Client Sign In
                </button>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
