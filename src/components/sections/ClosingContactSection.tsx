import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Phone, Mail, MapPin, Send } from 'lucide-react';
import { AdvocateIdentity, ClientInquiry } from '../../types/profile';
import { CurtainReveal, HairlineRule, EDITORIAL_EASE } from '../ui/MotionPrimitives';

interface ClosingContactSectionProps {
  identity: AdvocateIdentity;
  matterOptions: string[];
  onSubmitInquiry: (input: Omit<ClientInquiry, 'id' | 'createdAt' | 'status'>) => void;
}

export const ClosingContactSection: React.FC<ClosingContactSectionProps> = ({
  identity,
  matterOptions,
  onSubmitInquiry
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [matterType, setMatterType] = useState(
    matterOptions[0] || 'Writ & Service Litigation'
  );
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[+\d\s-]{8,16}$/.test(phone.trim())) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please share a brief summary of your matter (at least 10 characters).');
      return;
    }

    onSubmitInquiry({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      matterType,
      message: message.trim()
    });

    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="bg-[#0F1B2D] text-[#FAF9F6] py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Closing Statement with centered self-drawing copper rule */}
        <div className="text-center max-w-3xl mx-auto space-y-6 pb-14 border-b border-white/[0.1]">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#D48A45] font-medium">
            {identity.name} · {identity.designation}
          </p>
          <CurtainReveal>
            <blockquote
              className="font-serif font-medium text-[#FAF9F6] leading-[1.3]"
              style={{ fontSize: 'clamp(1.6rem, 3vw, 2.35rem)' }}
            >
              “{identity.closingQuote}”
            </blockquote>
          </CurtainReveal>
          <HairlineRule
            origin="center"
            delay={0.18}
            className="h-[1.5px] w-24 mx-auto bg-[#B86A28]"
          />
          <p className="text-[12px] uppercase tracking-[0.16em] text-slate-400">
            {identity.motto.join(' · ')}
          </p>
        </div>

        {/* Contact Details + Minimal Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-2">
              <p className="text-[12px] uppercase tracking-[0.14em] text-[#D48A45] font-medium">
                Chambers Contact
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#FAF9F6]">
                Request a consultation
              </h2>
              <p className="text-[14px] text-slate-300 leading-relaxed font-light">
                Share a brief note regarding your legal matter. All inquiries are received directly by the chambers with strict confidentiality.
              </p>
            </div>

            <div className="space-y-4 pt-2 text-[14px]">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#D48A45] mt-1 shrink-0" />
                <div>
                  <span className="text-[11px] uppercase tracking-[0.1em] text-slate-400 block">Phone</span>
                  <a href={`tel:${identity.phone.replace(/\s+/g, '')}`} className="font-mono text-slate-100 hover:text-white tabular-nums">
                    {identity.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#D48A45] mt-1 shrink-0" />
                <div>
                  <span className="text-[11px] uppercase tracking-[0.1em] text-slate-400 block">Email</span>
                  <a href={`mailto:${identity.email}`} className="font-mono text-slate-100 hover:text-white">
                    {identity.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D48A45] mt-1 shrink-0" />
                <div>
                  <span className="text-[11px] uppercase tracking-[0.1em] text-slate-400 block">Chamber</span>
                  <p className="text-slate-200 leading-snug">{identity.chamberAddress}</p>
                  <p className="text-[12px] text-slate-400 mt-0.5">{identity.court}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 rounded-xl bg-[#132238] border border-white/[0.1]">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="py-10 text-center space-y-4"
                >
                  <CheckCircle2 className="w-9 h-9 text-[#D48A45] mx-auto" />
                  <h3 className="font-serif text-2xl text-[#FAF9F6]">
                    Inquiry received
                  </h3>
                  <p className="text-[14px] text-slate-300 max-w-md mx-auto">
                    Thank you for reaching out. The chambers of {identity.name} will review your summary and respond on your provided contact details.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-4 py-2 rounded-md border border-white/20 text-[13px] text-slate-200 hover:text-white hover:border-white/40 cursor-pointer"
                  >
                    Send another inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[12px] text-slate-300 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#0F1B2D] border border-white/15 text-[14px] text-white placeholder-slate-500 focus:outline-none focus:border-[#D48A45]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] text-slate-300 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#0F1B2D] border border-white/15 text-[14px] text-white placeholder-slate-500 focus:outline-none focus:border-[#D48A45]"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[12px] text-slate-300 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#0F1B2D] border border-white/15 text-[14px] text-white placeholder-slate-500 focus:outline-none focus:border-[#D48A45]"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] text-slate-300 mb-1.5">
                        Practice Area
                      </label>
                      <select
                        value={matterType}
                        onChange={(e) => setMatterType(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#0F1B2D] border border-white/15 text-[14px] text-white focus:outline-none focus:border-[#D48A45]"
                      >
                        {matterOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                        <option value="Other Legal Matter">Other Legal Matter</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12px] text-slate-300 mb-1.5">
                      Brief Summary of Matter *
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Outline the court/forum, nature of dispute, and urgency..."
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#0F1B2D] border border-white/15 text-[14px] text-white placeholder-slate-500 focus:outline-none focus:border-[#D48A45] resize-none"
                      required
                    />
                  </div>

                  {error && (
                    <p className="text-[13px] text-rose-300" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="pt-1">
                    <motion.button
                      type="submit"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#B86A28] hover:bg-[#a65e21] text-white text-[14px] font-medium transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry</span>
                    </motion.button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
