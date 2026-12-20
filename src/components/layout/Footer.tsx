import React from 'react';
import { AdvocateIdentity } from '../../types/profile';

interface FooterProps {
  identity: AdvocateIdentity;
  isOwner: boolean;
  onOpenOwner: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  identity,
  isOwner,
  onOpenOwner
}) => {
  return (
    <footer className="bg-[#0A1320] text-slate-400 border-t border-white/[0.08] py-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-white/[0.08]">
          <div className="space-y-1.5">
            <div className="font-serif text-lg font-semibold text-[#FAF9F6]">
              {identity.name}
            </div>
            <p className="text-[13px] text-slate-400">
              {identity.designation} · {identity.court}
            </p>
            <p className="text-[12px] text-slate-500">
              {identity.chamberAddress}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px]">
            <a href="#about" className="hover:text-[#FAF9F6] transition-colors">About</a>
            <a href="#practice" className="hover:text-[#FAF9F6] transition-colors">Practice</a>
            <a href="#record" className="hover:text-[#FAF9F6] transition-colors">Record</a>
            <a href="#matters" className="hover:text-[#FAF9F6] transition-colors">Matters</a>
            <a href="#contact" className="hover:text-[#FAF9F6] transition-colors">Contact</a>
            <button
              onClick={onOpenOwner}
              className="text-[#D48A45] hover:text-[#FAF9F6] transition-colors cursor-pointer"
            >
              {isOwner ? 'Open Owner Studio' : 'Owner Sign In'}
            </button>
          </div>
        </div>

        <div className="space-y-3 text-[12px] text-slate-500 leading-relaxed">
          <p>
            <strong className="text-slate-400 font-medium">Bar Council of India Disclaimer:</strong>{' '}
            Under Rule 36 of the Bar Council of India, advocates are not permitted to solicit work or advertise. By accessing this website, the visitor acknowledges that they are seeking information regarding {identity.name}’s practice voluntarily and solely for informational purposes.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2">
            <span>© {new Date().getFullYear()} {identity.name} · {identity.designation}</span>
            <span className="font-mono text-[11px] tabular-nums">
              {identity.phone} · {identity.email}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
