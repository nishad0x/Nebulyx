import React, { useEffect, useRef, useState } from 'react';
import { X, Check } from 'lucide-react';
import { submitForm } from '../utils/submitForm';
import { SERVICES_DATA } from '../data/services';
import { CONTACT } from '../data/contact';

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';
const field = 'w-full px-4 py-3 bg-[#f7f8fb] dark:bg-black/60 border border-[#111318]/[0.14] dark:border-white/[0.14] rounded-2xl text-[15px] text-[#111318] dark:text-white placeholder:text-[#111318]/40 dark:placeholder:text-white/35 focus:outline-none focus:border-[#0064e0] dark:focus:border-[#4285f4] transition-colors';
const chip = (on) =>
  `focus-ring px-3.5 py-2.5 rounded-full text-[13px] font-normal border text-center transition-colors cursor-pointer ${
    on
      ? 'border-[#111318] bg-[#111318] text-white dark:border-white dark:bg-white dark:text-black'
      : 'border-[#111318]/[0.14] bg-[#ebeff5]/70 text-[#111318]/75 hover:text-[#111318] hover:border-[#111318]/30 dark:border-white/[0.14] dark:bg-white/[0.04] dark:text-white/75 dark:hover:text-white dark:hover:border-white/30'
  }`;

// App mounts this only while open, so state resets and preselectedService applies on each open.
export default function ConsultationDrawer({ onClose, preselectedService = '' }) {
  const [selectedDate, setSelectedDate] = useState('Any time');
  const [service, setService] = useState(preselectedService || SERVICES_DATA[0].title);
  const [stage, setStage] = useState('Just starting');
  const [formData, setFormData] = useState({ name: '', email: '', message: '', website: '' });
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const panelRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  const dates = ['Mornings', 'Afternoons', 'Evenings', 'Any time'];

  useEffect(() => {
    const trigger = document.activeElement;
    const panel = panelRef.current;
    panel?.querySelector('input, button')?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeRef.current();
        return;
      }
      if (e.key !== 'Tab' || !panel) return;
      const items = [...panel.querySelectorAll(FOCUSABLE)];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      if (trigger instanceof HTMLElement) trigger.focus();
    };
  }, []);

  useEffect(() => {
    if (isSuccess) panelRef.current?.querySelector('button')?.focus();
  }, [isSuccess]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError('');
    try {
      await submitForm('Scoping call request', {
        ...formData,
        service,
        stage,
        preferredTime: selectedDate,
      });
      setIsSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111318]/35 dark:bg-black/80 backdrop-blur-md"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="consult-title"
        className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-[32px] bg-white/95 dark:bg-[#141518]/95 border border-[#111318]/[0.1] dark:border-white/[0.12] p-6 sm:p-8 shadow-[0_28px_80px_rgba(17,19,24,0.18)] dark:shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="focus-ring absolute top-5 right-5 w-10 h-10 rounded-full bg-[#ebeff5] dark:bg-white/[0.06] border border-[#111318]/[0.08] dark:border-white/[0.1] grid place-items-center text-[#111318]/70 dark:text-white/70 hover:text-[#111318] dark:hover:text-white hover:border-[#111318]/25 dark:hover:border-white/25 transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {isSuccess ? (
          <div className="py-8" role="status">
            <span className="grid place-items-center rounded-full w-11 h-11 bg-[#111318] text-white dark:bg-white dark:text-black" aria-hidden="true">
              <Check className="w-5 h-5" />
            </span>
            <h2 id="consult-title" className="mt-6 font-display font-medium text-[#111318] dark:text-white text-[28px] sm:text-[30px] leading-tight tracking-[-0.015em]">Request sent</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#111318]/75 dark:text-white/70">
              Thanks, {formData.name}. We'll email you at <span className="text-[#111318] dark:text-white">{formData.email}</span> to set up a time for your call.
            </p>
            <button type="button" onClick={onClose} className="btn-primary h-11 px-6 text-[14px] mt-8">
              Done
            </button>
          </div>
        ) : (
          <>
            <h2 id="consult-title" className="pr-10 font-display font-medium text-[#111318] dark:text-white text-[26px] sm:text-[28px] leading-tight tracking-[-0.015em]">
              Book a scoping call
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#111318]/70 dark:text-white/65">
              A short call to understand what you want to build. Tell us a little about your project and we'll email you to set up a time.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="consult-name" className="block text-[13px] font-normal text-[#111318]/80 dark:text-white/80 mb-1.5">Your name</label>
                  <input
                    id="consult-name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Alex Mercer"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="consult-email" className="block text-[13px] font-normal text-[#111318]/80 dark:text-white/80 mb-1.5">Email</label>
                  <input
                    id="consult-email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={field}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="consult-service" className="block text-[13px] font-normal text-[#111318]/80 dark:text-white/80 mb-1.5">What do you need help with?</label>
                <select id="consult-service" value={service} onChange={(e) => setService(e.target.value)} className={field}>
                  {SERVICES_DATA.map((s) => (
                    <option key={s.id} value={s.title} className="bg-white text-[#111318] dark:bg-[#161718] dark:text-white">{s.shortTitle}</option>
                  ))}
                  <option value="Several services" className="bg-white text-[#111318] dark:bg-[#161718] dark:text-white">Several of these</option>
                </select>
              </div>

              <div>
                <div id="consult-stage-label" className="block text-[13px] font-normal text-[#111318]/80 dark:text-white/80 mb-1.5">Where is your business now?</div>
                <div role="group" aria-labelledby="consult-stage-label" className="grid grid-cols-3 gap-2">
                  {['Just starting', 'Growing', 'Established'].map((s) => (
                    <button key={s} type="button" aria-pressed={stage === s} onClick={() => setStage(s)} className={chip(stage === s)}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div id="consult-time-label" className="block text-[13px] font-normal text-[#111318]/80 dark:text-white/80 mb-1.5">Best time for a call</div>
                <div role="group" aria-labelledby="consult-time-label" className="grid grid-cols-2 gap-2">
                  {dates.map((d) => (
                    <button key={d} type="button" aria-pressed={selectedDate === d} onClick={() => setSelectedDate(d)} className={chip(selectedDate === d)}>
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="consult-message" className="block text-[13px] font-normal text-[#111318]/80 dark:text-white/80 mb-1.5">What do you want to build? (optional)</label>
                <textarea
                  id="consult-message"
                  rows="3"
                  placeholder="A few lines is plenty, e.g. a launch site for our app by March"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={field}
                />
              </div>

              <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                <label htmlFor="consult-website">Leave this field empty</label>
                <input
                  id="consult-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>

              {error && (
                <div role="alert" className="text-[14px] text-[#c5221f] dark:text-[#ff8a8a]">{error}</div>
              )}

              <button type="submit" disabled={isSubmitting} className="btn-buy w-full justify-center h-12 text-[15px] disabled:opacity-60 disabled:cursor-wait">
                {isSubmitting ? 'Sending…' : 'Send request'}
              </button>

              <p className="text-[13px] text-[#111318]/60 dark:text-white/55">
                No commitment. You'll get a written scope and price before anything starts. Prefer email? Write to{' '}
                <a href={`mailto:${CONTACT.email}`} className="focus-ring text-[#111318] dark:text-white underline decoration-[#111318]/30 dark:decoration-white/30 underline-offset-4">{CONTACT.email}</a>.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
