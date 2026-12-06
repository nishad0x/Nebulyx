import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FAQS } from '../data/faqs';
import { CONTACT } from '../data/contact';

const FLOW_EASE = [0.22, 1, 0.36, 1];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="relative py-16 sm:py-24 px-5 sm:px-8 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: FLOW_EASE }}
        >
          <h2 className="font-display font-medium text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em]">
            Questions?
          </h2>
        </motion.div>

        <div className="mt-8 sm:mt-10 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={item.q}
                className={`transition-colors duration-300 ${
                  isOpen
                    ? 'rounded-[24px] bg-[#1c1d20]'
                    : 'rounded-[32px] bg-[#141517] hover:bg-[#191b1e]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="focus-ring w-full px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-6 text-left rounded-[inherit]"
                >
                  <span className="font-sans text-[18px] font-medium text-white">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 w-7 h-7 grid place-items-center text-[18px] font-normal leading-none transition-transform duration-300 ${
                      isOpen ? 'rotate-45 text-white' : 'text-white/70'
                    }`}
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="px-6 sm:px-8 pb-6 pt-1 text-[16px] leading-[1.65] text-white/75 max-w-3xl"
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-[14px] text-white/60">
          Still deciding? Request a{' '}
          <a
            href="/ai-visibility-check/"
            className="focus-ring text-white underline underline-offset-4"
          >
            free AI visibility check
          </a>{' '}
          or email{' '}
          <a
            href={`mailto:${CONTACT.email}`}
            className="focus-ring text-white underline underline-offset-4"
          >
            {CONTACT.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
