import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { ScrollProgressRail } from '../ui/MotionPrimitives';

interface HeaderProps {
  advocateName: string;
  isOwner: boolean;
  onOpenOwner: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#practice', label: 'Practice' },
  { href: '#record', label: 'Record' },
  { href: '#matters', label: 'Matters' },
  { href: '#process', label: 'Process' }
];

export const Header: React.FC<HeaderProps> = ({
  advocateName,
  isOwner,
  onOpenOwner
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0F1B2D]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-[#0F1B2D] border-b border-white/[0.06]'
      }`}
    >
      <ScrollProgressRail />
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-serif text-[1.15rem] font-semibold tracking-tight text-[#FAF9F6] whitespace-nowrap shrink-0"
          >
            {advocateName}
          </a>

          {/* Zone 2: Clean typographic single-line navigation links */}
          <nav
            className="hidden md:flex items-center gap-7 text-[13px] font-medium text-slate-300"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#FAF9F6] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex px-4 py-2 rounded-md bg-[#B86A28] hover:bg-[#a65e21] text-white text-[13px] font-medium transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>

            <button
              onClick={onOpenOwner}
              className="px-3 py-2 rounded-md border border-white/15 hover:border-[#D48A45]/60 text-[12px] font-medium text-slate-200 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isOwner ? 'Edit Profile' : 'Owner'}
            </button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-md text-slate-200 hover:bg-white/10 cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0C1625] border-t border-white/10 px-5 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-md text-sm text-slate-200 hover:bg-white/[0.06]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-md text-sm font-medium text-[#E09F63] hover:bg-white/[0.06]"
          >
            Contact Chambers
          </a>
        </div>
      )}
    </header>
  );
};
