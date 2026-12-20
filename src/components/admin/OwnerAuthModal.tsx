import React, { useState } from 'react';
import { Lock, X } from 'lucide-react';

interface OwnerAuthModalProps {
  isOpen: boolean;
  ownerEmail: string;
  storageMode: 'local' | 'firebase';
  onClose: () => void;
  onSignIn: (email: string, pin: string) => void;
}

export const OwnerAuthModal: React.FC<OwnerAuthModalProps> = ({
  isOpen,
  ownerEmail,
  storageMode,
  onClose,
  onSignIn
}) => {
  const [email, setEmail] = useState(ownerEmail);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      onSignIn(email, pin);
      setPin('');
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Unable to sign in.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F1B2D]/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-xl border border-[#E5E0D8] shadow-2xl p-6 sm:p-7 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#EFECE6] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#B86A28] text-[12px] font-medium">
              <Lock className="w-3.5 h-3.5" />
              <span>Single-Profile Owner Access</span>
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#0F1B2D]">
              Advocate Owner Sign In
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-[#64748B] hover:bg-slate-100 cursor-pointer"
            aria-label="Close sign in dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[12px] font-medium text-[#334155] mb-1.5">
              Registered Owner Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D2C7] text-[14px] text-[#0F1B2D] focus:outline-none focus:border-[#B86A28]"
              required
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#334155] mb-1.5">
              {storageMode === 'firebase' ? 'Password' : 'Owner Passcode'}
            </label>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder={storageMode === 'firebase' ? 'Enter password' : 'Enter passcode'}
              className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D2C7] text-[14px] text-[#0F1B2D] focus:outline-none focus:border-[#B86A28]"
              required
            />
          </div>

          {error && (
            <p className="text-[13px] text-rose-600" role="alert">
              {error}
            </p>
          )}

          {storageMode === 'local' && (
            <p className="text-[12px] text-[#64748B] bg-[#FAF9F6] border border-[#E5E0D8] rounded-md p-3 leading-relaxed">
              <strong>Preview Mode (No Firebase connected yet):</strong> Only{' '}
              <span className="font-mono text-[#0F1B2D]">{ownerEmail}</span> can unlock CRUD editing. Default preview passcode:{' '}
              <span className="font-mono font-semibold text-[#0F1B2D]">2481</span> (change it anytime inside Settings).
            </p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-md bg-[#0F1B2D] hover:bg-[#192A44] text-white text-[14px] font-medium transition-colors cursor-pointer"
          >
            Unlock Profile Studio
          </button>
        </form>
      </div>
    </div>
  );
};
