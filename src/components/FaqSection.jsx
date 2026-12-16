import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { FAQS } from '../data/faqs';
import { CONTACT } from '../data/contact';
import { MaskHeadline, ParallaxPlane, SparkAccent } from './site/Sections';

const FLOW_EASE = [0.22, 1, 0.36, 1];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="relative py-16 sm:py-24 px-5 sm:px-8 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto grid lg:grid-cols-[0.82fr_1.18fr] gap-10 lg:gap-12 items-start">
        <ParallaxPlane range={[-10, 10]} className="lg:sticky lg:top-24">
        <motion.div
          initial={{ y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: FLOW_EASE }}
        >
          <MaskHeadline className="font-display font-medium text-[#111318] dark:text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] tracking-[-0.03em]">
            Questions?
            <SparkAccent color="#4285f4" />
          </MaskHeadline>

          <p className="mt-4 text-[16px] leading-relaxed text-[#111318]/75 dark:text-white/75 max-w-sm">
            Clear answers on sprint timing, pricing structure, and full repository ownership before anything begins.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="/ai-visibility-check/"
              className="focus-ring inline-flex items-center gap-3 rounded-full bg-white hover:bg-[#eef2f8] dark:bg-[#141517] dark:hover:bg-[#191b1e] pl-4 pr-2 py-2 text-[14px] text-[#111318]/85 hover:text-[#111318] dark:text-white/85 dark:hover:text-white transition-colors group"
            >
              <span>Free AI visibility check</span>
              <span className="w-8 h-8 rounded-full bg-[#111318] text-white dark:bg-white dark:text-black grid place-items-center transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>

            <a
              href={`mailto:${CONTACT.email}`}
              className="focus-ring text-[14px] text-[#111318]/65 hover:text-[#111318] dark:text-white/65 dark:hover:text-white underline underline-offset-4 transition-colors px-2 py-1"
            >
              {CONTACT.email}
            </a>
          </div>
        </motion.div>
        </ParallaxPlane>

        <ParallaxPlane range={[22, -22]} className="min-w-0">
        <div className="space-y-3 min-w-0">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={item.q}
                className={`transition-colors duration-200 ${
                  isOpen
                    ? 'rounded-[24px] bg-[#eef2f8] dark:bg-[#1c1d20]'
                    : 'rounded-[28px] bg-white hover:bg-[#f1f4fa] dark:bg-[#141517] dark:hover:bg-[#191b1e]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="focus-ring w-full px-6 sm:px-7 py-5 flex items-center justify-between gap-5 text-left rounded-[inherit] group"
                >
                  <span className="font-sans text-[18px] font-medium text-[#111318] dark:text-white transition-transform duration-200 group-hover:translate-x-1">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`relative shrink-0 w-8 h-8 rounded-full bg-[#ebeff5] dark:bg-[#1E1F20] grid place-items-center transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-45 text-[#111318] bg-[#dfe5ef] dark:text-white dark:bg-[#2b2d30]'
                        : 'text-[#111318]/75 group-hover:text-[#111318] dark:text-white/75 dark:group-hover:text-white'
                    }`}
                  >
                    <span className="w-3.5 h-[2px] rounded-full bg-current" />
                    <span className="absolute w-[2px] h-3.5 rounded-full bg-current" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: FLOW_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-7 pb-6 pt-1 text-[16px] leading-[1.65] text-[#111318]/75 dark:text-white/75">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        </ParallaxPlane>
      </div>
    </section>
  );
}
