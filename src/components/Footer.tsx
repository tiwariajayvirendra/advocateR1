import React from 'react';
import { Scale, MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  profile?: import('../types').AdvocateProfile | null;
  onSelectNav: (tab: any) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ profile, onSelectNav, onOpenBooking }) => {
  const advocateName = profile?.name || 'Adv. Utkarsh Pandey';
  const chambersAddress =
    profile?.contact?.chambersAddress ||
    "Chamber No. 318, Lawyers' Chambers Block, Supreme Court Complex, Bhagwan Das Road, New Delhi 110001";
  const secondaryAddress =
    profile?.contact?.secondaryOffice ||
    "Lawyers' Enclave, High Court of Delhi, Sher Shah Road, New Delhi 110003";
  const email = profile?.contact?.email || 'adv.utkarsh@supremecourtlaw.in';
  const phone = profile?.contact?.phone || '+91 98108 54321';

  return (
    <footer className="bg-[#050608] text-stone-400 border-t border-white/[0.08] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/[0.07]">
          {/* Col 1: Chambers Identity */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2.5">
              <Scale className="w-5 h-5 text-[#d4a656]" />
              <span className="font-serif text-xl font-semibold text-stone-50 tracking-tight">
                {advocateName}
              </span>
            </div>

            <p className="text-[13px] text-stone-400 leading-relaxed font-light max-w-sm">
              Strategic courtroom advocacy, constitutional writ representation, commercial dispute resolution, and statutory AI analysis across Supreme Court and High Court benches.
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-mono text-stone-400">
              <span>{profile?.barRegistration || 'Bar Council No: D/2481/2012'}</span>
              <span aria-hidden="true" className="text-stone-700">·</span>
              <span>SCBA #2184</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.14em] text-stone-300 font-medium">
              Chambers
            </h4>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <button onClick={() => onSelectNav('home')} className="hover:text-[#f0d08a] transition-colors cursor-pointer">
                  Overview
                </button>
              </li>
              <li>
                <button onClick={() => onSelectNav('practice')} className="hover:text-[#f0d08a] transition-colors cursor-pointer">
                  Practice Areas
                </button>
              </li>
              <li>
                <button onClick={() => onSelectNav('works')} className="hover:text-[#f0d08a] transition-colors cursor-pointer">
                  Published Rulings
                </button>
              </li>
              <li>
                <button onClick={() => onSelectNav('metrics')} className="hover:text-[#f0d08a] transition-colors cursor-pointer">
                  Resolution Metrics
                </button>
              </li>
              <li>
                <button onClick={() => onSelectNav('ai-lab')} className="hover:text-[#f0d08a] transition-colors cursor-pointer">
                  AI Legal Lab
                </button>
              </li>
              <li>
                <button onClick={() => onSelectNav('portal')} className="hover:text-[#f0d08a] transition-colors cursor-pointer">
                  Client Vault
                </button>
              </li>
              <li>
                <button onClick={() => onSelectNav('admin-portal')} className="hover:text-[#f0d08a] transition-colors cursor-pointer">
                  Admin Chambers
                </button>
              </li>
              <li>
                <button onClick={() => onSelectNav('testimonials')} className="hover:text-[#f0d08a] transition-colors cursor-pointer">
                  Testimonials
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Offices */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.14em] text-stone-300 font-medium">
              Locations
            </h4>
            <div className="space-y-4 text-[12px]">
              <div className="space-y-1">
                <div className="text-stone-200 font-medium flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#d4a656]" />
                  Supreme Court Chambers
                </div>
                <p className="text-stone-400 leading-relaxed pl-5 font-light">
                  {chambersAddress}
                </p>
              </div>
              <div className="space-y-1">
                <div className="text-stone-200 font-medium flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#d4a656]" />
                  High Court Chambers
                </div>
                <p className="text-stone-400 leading-relaxed pl-5 font-light">
                  {secondaryAddress}
                </p>
              </div>
            </div>
          </div>

          {/* Col 4: Contact */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.14em] text-stone-300 font-medium">
              Contact
            </h4>
            <div className="space-y-2.5 text-[12px]">
              <div className="flex items-center gap-2 text-stone-300">
                <Mail className="w-3.5 h-3.5 text-[#d4a656] shrink-0" />
                <span className="truncate">{email}</span>
              </div>
              <div className="flex items-center gap-2 text-stone-300 font-mono tabular-nums">
                <Phone className="w-3.5 h-3.5 text-[#d4a656] shrink-0" />
                <span>{phone}</span>
              </div>
              <div className="pt-2">
                <button
                  onClick={onOpenBooking}
                  className="text-[13px] font-medium text-[#f0d08a] hover:text-white inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Schedule Consultation</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Statutory Compliance Disclaimer & Colophon */}
        <div className="space-y-4 text-[11px] text-stone-500 leading-relaxed font-light">
          <p>
            <strong className="text-stone-400 font-medium">Bar Council of India Disclaimer:</strong> Under Rule 36 of the Bar Council of India, advocates are not permitted to solicit work or advertise. By accessing this chambers portal or utilizing its legal analysis tools, the user acknowledges that they are voluntarily seeking information regarding {advocateName}’s legal practice solely for their own informational purposes.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 text-stone-500">
            <span>© 2026 Chambers of {advocateName}. All rights reserved.</span>
            <span>New Delhi · Supreme Court & High Courts</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
