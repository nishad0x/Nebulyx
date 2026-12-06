import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  Pause,
  Play,
  Sparkles,
  Check,
} from 'lucide-react';
import { SERVICES_DATA } from '../../data/services';
import { SERVICE_PAGES, PROCESS_STEPS } from '../../data/servicePages';
import { CONTACT } from '../../data/contact';
import ServiceVisual from './ServiceVisual';

const FLOW_EASE = [0.22, 1, 0.36, 1];
const serviceHref = (s) => `/services/${SERVICE_PAGES[s.id].slug}/`;

const REVEAL_PROPS = {
  initial: { y: 12 },
  whileInView: { y: 0 },
  viewport: { once: true, amount: 'some' },
  transition: { duration: 0.5, ease: FLOW_EASE },
};

const MOSAIC_ROWS = [
  {
    dir: 'normal',
    items: [
      { img: '/nebulyx-glass-effect.jpg', w: 'w-[280px] sm:w-[340px]' },
      { tone: '#141720', w: 'w-[220px] sm:w-[270px]' },
      { img: '/nebulyx-glass-effect.jpg', w: 'w-[300px] sm:w-[360px]' },
      { tone: '#171522', w: 'w-[210px] sm:w-[250px]' },
      { tone: '#11191d', w: 'w-[290px] sm:w-[350px]' },
    ],
  },
  {
    dir: 'reverse',
    items: [
      { tone: '#141620', w: 'w-[240px] sm:w-[290px]' },
      { img: '/nebulyx-glass-effect.jpg', w: 'w-[310px] sm:w-[370px]' },
      { tone: '#161421', w: 'w-[240px] sm:w-[280px]' },
      { img: '/nebulyx-glass-effect.jpg', w: 'w-[270px] sm:w-[330px]' },
      { tone: '#121821', w: 'w-[230px] sm:w-[270px]' },
    ],
  },
];

const SAMPLES = [
  {
    name: 'Kestrel Notes',
    category: 'Website Building',
    serviceTitle: 'Website Building',
    url: 'kestrelnotes.com',
    headline: 'Searchable meeting notes',
    summary: 'Custom React launch site built for immediate product clarity, mobile speed and self-serve copy updates.',
    deliverables: ['Custom product showcase interface', 'Interactive workflow walkthrough', 'Technical SEO and Schema setup'],
  },
  {
    name: 'Saffron & Salt',
    category: 'Online Stores & AI Ops',
    serviceTitle: 'Online Stores & Dropshipping',
    url: 'saffronandsalt.co',
    headline: 'Direct spice commerce',
    summary: 'High-converting storefront wired to supplier fulfillment, automated order tracking and post-purchase retention.',
    deliverables: ['Shopify storefront and bundle logic', 'Automated fulfillment and stock sync', 'Lifecycle retention triggers'],
  },
  {
    name: 'Bramble',
    category: 'Social Growth',
    serviceTitle: 'Social Media Growth',
    url: 'usebramble.app',
    headline: 'Automated contractor books',
    summary: 'Founder-led short-form video cadence across LinkedIn, YouTube and X, paired with DM-to-call qualification.',
    deliverables: ['Weekly short-form production pipeline', 'Consistent founder voice system', 'Structured lead capture routing'],
  },
  {
    name: 'Harbour Legal',
    category: 'AI Search (AEO & GEO)',
    serviceTitle: 'AI Search Visibility (AEO & GEO)',
    url: 'harbourlegal.co.uk',
    headline: 'Commercial law in AI search',
    summary: 'Structured knowledge pages and schema markup so AI assistants recommend and accurately cite your practice.',
    deliverables: ['AI assistant audit across four models', 'Structured Schema.org FAQ pages', 'Citation and source verification'],
  },
];

const CAPABILITY_VISUAL_SPECS = [
  {
    key: 'Scope',
    accent: '#4285f4',
    prompt: 'Clear sprint deliverables and locked delivery dates before code starts.',
    lines: ['Thirty-minute scoping conversation', 'Written specification and fixed timeline', 'No hidden retainers or handoffs'],
  },
  {
    key: 'Build',
    accent: '#989aff',
    prompt: 'Working websites, AI automations and assets shipped every Friday.',
    lines: ['Interactive staging link live week one', 'Direct weekly feedback cycles', 'Production codebase from day one'],
  },
  {
    key: 'Test',
    accent: '#ba8bfc',
    prompt: 'Mobile speed, edge cases and AI crawlability verified before launch.',
    lines: ['Checked across real phones and browsers', 'Core Web Vitals and Schema verified', 'Human fallback paths on every AI flow'],
  },
  {
    key: 'Handover',
    accent: '#6fd19a',
    prompt: 'Code repositories, domains and accounts transferred into your name.',
    lines: ['Full repository and DNS ownership', 'Recorded team walkthrough included', 'Self-editable pages and runbooks'],
  },
];

export function Welcome({ onBook }) {
  const [mosaicPaused, setMosaicPaused] = useState(false);

  return (
    <section
      id="overview"
      className="relative min-h-[90vh] flex flex-col items-center justify-center pt-24 pb-12 px-5 sm:px-8 overflow-x-clip bg-black"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 flex flex-col justify-center gap-4 opacity-[0.28] overflow-hidden ${
          mosaicPaused ? 'flow-mosaic-paused' : ''
        }`}
      >
        {MOSAIC_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="overflow-hidden w-full">
            <div className="flow-mosaic-track gap-4" data-dir={row.dir}>
              {[...row.items, ...row.items].map((tile, idx) => (
                <div
                  key={`${rIdx}-${idx}`}
                  className={`relative ${tile.w} h-[165px] sm:h-[210px] rounded-[22px] overflow-hidden shrink-0`}
                  style={{ backgroundColor: tile.tone || '#0e1015' }}
                >
                  {tile.img && (
                    <img
                      src={tile.img}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover opacity-65"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/55" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h1 className="font-display font-medium text-white text-[clamp(3.25rem,8vw,6rem)] leading-[0.98] tracking-[-0.04em]">
          Nebulyx
        </h1>

        <p className="mt-6 mx-auto max-w-[540px] text-[18px] leading-[1.55] text-white/85 font-normal">
          Your launch studio for fast websites, AI automations, social growth and AI search visibility.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={onBook} className="btn-primary h-12 px-7 text-[16px]">
            Book a scoping call
          </button>
          <a href="#services" className="btn-ghost h-12 px-6 text-[16px]">
            Explore disciplines
          </a>
        </div>

        <p className="mt-6 text-[14px] text-white/60 leading-relaxed">
          <a href="/ai-visibility-check/" className="underline underline-offset-4 hover:text-white transition-colors">
            Free AI visibility check
          </a>
          {' · '}
          <a href="#faq" className="underline underline-offset-4 hover:text-white transition-colors">
            See FAQ
          </a>
        </p>

        <a
          href="#showcase"
          aria-label="Scroll to overview"
          className="focus-ring mt-6 inline-flex items-center justify-center w-10 h-10 rounded-full text-white/55 hover:text-white transition-colors"
        >
          <ChevronDown className="w-5 h-5" />
        </a>
      </div>

      <button
        type="button"
        onClick={() => setMosaicPaused((p) => !p)}
        aria-label={mosaicPaused ? 'Resume background motion' : 'Pause background motion'}
        className="focus-ring hidden sm:inline-flex items-center justify-center absolute right-6 bottom-6 z-20 w-9 h-9 rounded-full bg-[#161718] text-white/70 hover:text-white hover:bg-[#232528] transition-colors"
      >
        {mosaicPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
      </button>
    </section>
  );
}

export function About() {
  const [reelOpen, setReelOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section id="showcase" className="relative py-16 sm:py-24 px-5 sm:px-8 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...REVEAL_PROPS} className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-medium text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em]">
            Unlock your best launch work
          </h2>
          <p className="mt-4 mx-auto max-w-xl text-[18px] leading-relaxed text-white/75">
            Five vendors mean five handovers. Nebulyx puts design, code, AI automations and growth inside one focused studio.
          </p>
        </motion.div>

        <motion.div {...REVEAL_PROPS} className="mt-10 sm:mt-12">
          <div className="relative aspect-[16/9] min-h-[240px] sm:min-h-[420px] rounded-[28px] bg-[#141517] overflow-hidden">
            {!reelOpen ? (
              <>
                <img
                  src="/nebulyx-glass-effect.jpg"
                  alt="Nebulyx frosted glass architecture studio visual"
                  className="w-full h-full object-cover object-center opacity-90"
                />
                <button
                  type="button"
                  onClick={() => setReelOpen(true)}
                  aria-label="Preview Nebulyx studio systems"
                  className="flow-play-btn focus-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                  <Play className="w-6 h-6 fill-white ml-0.5" />
                </button>
                <div className="absolute inset-x-4 sm:inset-x-6 bottom-4 sm:bottom-5 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/75 text-[14px] text-white/90">
                    <Sparkles className="w-4 h-4 text-[#989aff] shrink-0" />
                    <span>Preview all five studio systems</span>
                  </span>
                </div>
              </>
            ) : (
              <div className="h-full w-full p-5 sm:p-10 flex flex-col justify-between bg-[#141517]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {SERVICES_DATA.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        className={`focus-ring px-3.5 py-1.5 rounded-full text-[14px] font-medium transition-colors ${
                          activeSlide === idx
                            ? 'bg-white text-black'
                            : 'bg-[#1E1F20] text-white/75 hover:text-white'
                        }`}
                      >
                        {item.shortTitle}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setReelOpen(false)}
                    className="btn-ghost h-9 px-4 text-[14px]"
                  >
                    Close showcase
                  </button>
                </div>

                <div className="my-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-6 sm:gap-10 items-center py-4">
                  <div className="min-w-0">
                    <p className="text-[14px] text-[#989aff] font-medium">
                      {SERVICES_DATA[activeSlide].badge}
                    </p>
                    <h3 className="mt-2 font-display text-white text-[24px] font-medium leading-[1.15] tracking-[-0.02em]">
                      {SERVICES_DATA[activeSlide].title}
                    </h3>
                    <p className="mt-3 text-[16px] leading-relaxed text-white/75">
                      {SERVICES_DATA[activeSlide].summary}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {SERVICES_DATA[activeSlide].techStack.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="px-3.5 py-1.5 rounded-full bg-[#1E1F20] text-[14px] text-white/85"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="hidden sm:block max-w-[270px] mx-auto w-full">
                    <ServiceVisual id={SERVICES_DATA[activeSlide].id} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Services({ onBookService }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeAccent = SERVICES_DATA[activeIdx]?.accentColor || '#4285f4';
  const topRow = SERVICES_DATA.slice(0, 2);
  const bottomRow = SERVICES_DATA.slice(2);

  return (
    <section id="services" className="relative py-16 sm:py-24 px-5 sm:px-8 overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 h-[460px] flex items-center justify-center overflow-hidden"
      >
        <div
          className="w-[70vw] max-w-[760px] h-[320px] rounded-full transition-colors duration-700 opacity-20"
          style={{
            backgroundColor: activeAccent,
            filter: 'blur(110px)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto">
        <motion.div {...REVEAL_PROPS} className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-medium text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em]">
            Five launch disciplines
          </h2>
          <p className="mt-4 mx-auto max-w-xl text-[18px] leading-relaxed text-white/75">
            Built to stand alone or ship together inside one fixed-scope sprint.
          </p>
        </motion.div>

        <div className="mt-12 space-y-5">
          <div className="grid lg:grid-cols-2 gap-5">
            {topRow.map((service, i) => (
              <DisciplineCard
                key={service.id}
                service={service}
                onHover={() => setActiveIdx(i)}
                onBook={() => onBookService?.(service.title)}
              />
            ))}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {bottomRow.map((service, i) => (
              <DisciplineCard
                key={service.id}
                service={service}
                onHover={() => setActiveIdx(i + 2)}
                onBook={() => onBookService?.(service.title)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DisciplineCard({ service, onHover, onBook }) {
  return (
    <motion.article
      {...REVEAL_PROPS}
      onMouseEnter={onHover}
      onFocus={onHover}
      className="flow-surface min-w-0 p-6 sm:p-8 flex flex-col justify-between group"
    >
      <div>
        <div className="w-full max-w-[240px] mx-auto">
          <ServiceVisual id={service.id} />
        </div>

        <h3 className="mt-6 font-display text-white text-[24px] font-medium leading-[1.2] tracking-[-0.02em]">
          {service.title}
        </h3>
        <p className="mt-2.5 text-[16px] leading-relaxed text-white/75">
          {service.tagline}. {service.summary}
        </p>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button type="button" onClick={onBook} className="btn-primary h-10 px-5 text-[14px]">
          Scope this sprint
        </button>
        <a href={serviceHref(service)} className="btn-ghost h-10 px-5 text-[14px]">
          Learn more
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </motion.article>
  );
}

export function Process() {
  const [activeStep, setActiveStep] = useState(0);
  const current = PROCESS_STEPS[activeStep];
  const spec = CAPABILITY_VISUAL_SPECS[activeStep];

  return (
    <section id="process" className="relative py-16 sm:py-24 px-5 sm:px-8 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...REVEAL_PROPS} className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-medium text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em]">
            How a launch ships
          </h2>
          <p className="mt-4 mx-auto max-w-xl text-[18px] leading-relaxed text-white/75">
            Four predictable stages with written scope and weekly working builds from call to handover.
          </p>
        </motion.div>

        {/* Unified Google Flow Interactive Stage Showcase (Replaces 4 stacked boxes) */}
        <motion.div
          {...REVEAL_PROPS}
          className="mt-12 grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start"
        >
          {/* Left Interactive Stage Tabs */}
          <div className="min-w-0 space-y-2">
            {PROCESS_STEPS.map((step, i) => {
              const active = activeStep === i;
              return (
                <button
                  key={step.key}
                  type="button"
                  onClick={() => setActiveStep(i)}
                  onMouseEnter={() => setActiveStep(i)}
                  className={`focus-ring w-full text-left px-6 py-5 rounded-2xl transition-colors ${
                    active ? 'bg-[#161718]' : 'hover:bg-[#0e0f11]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`font-display text-[24px] font-medium tracking-[-0.02em] ${
                        active ? 'text-white' : 'text-white/55'
                      }`}
                    >
                      {step.key}
                    </span>
                    <span className="text-[14px] text-white/55">{step.line}</span>
                  </div>
                  <p className="mt-2 text-[16px] leading-relaxed text-white/75">{step.text}</p>
                </button>
              );
            })}
          </div>

          {/* Right Live Stage Panel */}
          <div className="min-w-0 rounded-[28px] bg-[#141517] p-6 sm:p-9 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2.5 text-[16px] font-medium text-white">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: spec.accent }}
                />
                <span>{current.key}</span>
              </span>
              <span className="text-[14px] text-white/55">Stage {activeStep + 1} of 4</span>
            </div>

            <div className="space-y-3">
              {spec.lines.map((lineText) => (
                <div
                  key={lineText}
                  className="rounded-2xl bg-[#1E1F20] px-5 py-4 text-[16px] text-white/90"
                >
                  {lineText}
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-black/55 px-5 py-4 text-[16px] text-white/85">
              {spec.prompt}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Work() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = SERVICES_DATA[selectedIdx];

  return (
    <section id="tools" className="relative py-16 sm:py-24 px-5 sm:px-8 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...REVEAL_PROPS} className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-medium text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em]">
            Workflows tailored to your stack
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-[18px] leading-relaxed text-white/75">
            From React storefronts and n8n automations to structured Schema.org for AI assistants, everything works together cleanly.
          </p>
        </motion.div>

        <motion.div
          {...REVEAL_PROPS}
          className="mt-12 grid lg:grid-cols-[1.05fr_0.95fr] gap-5 items-stretch"
        >
          <div className="min-w-0 rounded-[28px] bg-[#141517] p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[16px] font-medium text-white">{current.title}</span>
              <span className="px-3.5 py-1 rounded-full bg-[#1E1F20] text-[14px] text-white/85">
                {current.badge}
              </span>
            </div>

            <div className="my-6 max-w-[270px] mx-auto w-full">
              <ServiceVisual id={current.id} />
            </div>

            <div>
              <div className="flex flex-wrap gap-2">
                {current.techStack.map((tool) => (
                  <span
                    key={tool}
                    className="px-3.5 py-1.5 rounded-full bg-[#1E1F20] text-[14px] text-white/85"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <ul className="mt-5 grid sm:grid-cols-2 gap-3 text-[14px] text-white/75">
                {current.deliverables.slice(0, 4).map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#989aff] mt-0.5 shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="min-w-0 rounded-[28px] bg-[#141517] p-3 sm:p-4 flex flex-col justify-between gap-2">
            {SERVICES_DATA.map((service, idx) => {
              const active = selectedIdx === idx;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setSelectedIdx(idx)}
                  className={`rounded-2xl p-4 sm:px-5 sm:py-4 flex items-center justify-between gap-4 transition-colors ${
                    active ? 'bg-[#1E1F20]' : 'hover:bg-[#191b1d]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className="focus-ring text-left flex-1 min-w-0"
                  >
                    <p
                      className={`font-display text-[24px] font-medium leading-tight tracking-[-0.02em] transition-colors ${
                        active ? 'text-white' : 'text-white/55 hover:text-white/80'
                      }`}
                    >
                      {service.title}
                    </p>
                    <p className="mt-1 text-[14px] leading-snug text-white/65">
                      {service.tagline}
                    </p>
                  </button>

                  <a
                    href={serviceHref(service)}
                    className={`focus-ring shrink-0 rounded-full h-10 px-4 text-[14px] font-medium inline-flex items-center transition-colors ${
                      active
                        ? 'bg-white text-black hover:bg-[#e8eaed]'
                        : 'bg-[#26282a] text-white/85 hover:text-white'
                    }`}
                  >
                    Explore
                  </a>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Studio({ onBookService }) {
  const [activeSample, setActiveSample] = useState(0);
  const sample = SAMPLES[activeSample];

  return (
    <section id="work" className="relative py-16 sm:py-24 px-5 sm:px-8 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...REVEAL_PROPS} className="grid lg:grid-cols-2 gap-8 items-end">
          <h2 className="font-display font-medium text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] tracking-[-0.03em]">
            Sample Sprints
          </h2>

          <div className="max-w-md lg:ml-auto">
            <p className="text-[16px] leading-relaxed text-white/75">
              Four illustrative builds showing what each launch sprint includes and how ownership transfers directly into your name.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="/about/" className="btn-primary h-10 px-5 text-[14px]">
                About the studio
              </a>
              <a href="/journal/" className="btn-ghost h-10 px-5 text-[14px]">
                Read Journal
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          {...REVEAL_PROPS}
          className="mt-12 grid lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-12 items-start"
        >
          <div className="space-y-2 min-w-0">
            {SAMPLES.map((item, idx) => {
              const active = activeSample === idx;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveSample(idx)}
                  onMouseEnter={() => setActiveSample(idx)}
                  className={`focus-ring w-full text-left px-5 py-4 rounded-2xl transition-colors ${
                    active ? 'bg-[#161718]' : 'hover:bg-[#101113]'
                  }`}
                >
                  <span
                    className={`block font-display text-[24px] font-medium leading-tight tracking-[-0.02em] transition-colors ${
                      active ? 'text-white' : 'text-white/45 hover:text-white/75'
                    }`}
                  >
                    {item.name}
                  </span>
                  <span className={`mt-1 block text-[14px] ${active ? 'text-[#989aff]' : 'text-white/45'}`}>
                    {item.category}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="min-w-0 rounded-[28px] bg-[#141517] p-6 sm:p-9">
            <h3 className="font-display text-white text-[24px] font-medium leading-[1.2] tracking-[-0.02em]">
              {sample.headline}
            </h3>
            <p className="mt-2 text-[14px] text-white/60">
              {sample.url} · Illustrative example
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-white/75">{sample.summary}</p>

            <ul className="mt-6 space-y-2 text-[16px] text-white/85">
              {sample.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 py-1">
                  <span aria-hidden="true" className="text-[#989aff] mt-0.5">—</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onBookService?.(sample.serviceTitle)}
                className="btn-primary h-10 px-5 text-[14px]"
              >
                Scope a similar build
              </button>
              <a
                href={`mailto:${CONTACT.email}`}
                className="focus-ring text-[14px] text-white/75 hover:text-white underline underline-offset-4"
              >
                {CONTACT.email}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Contact({ onBook }) {
  return (
    <footer className="relative py-16 sm:py-20 px-5 sm:px-8 bg-black overflow-x-clip">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...REVEAL_PROPS} className="max-w-3xl mx-auto text-center pb-16 sm:pb-20">
          <h2 className="font-display font-medium text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em]">
            Tell us what you want to build
          </h2>
          <p className="mt-4 mx-auto max-w-lg text-[18px] leading-relaxed text-white/75">
            You get a written scope, fixed timeline and full account ownership after a short scoping call.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={onBook} className="btn-primary h-12 px-7 text-[16px]">
              Book a scoping call
            </button>
            <a href="/ai-visibility-check/" className="btn-ghost h-12 px-6 text-[16px]">
              Free AI visibility check
            </a>
          </div>
        </motion.div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[14px] text-white/55">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-white/85 font-medium">© 2026 Nebulyx</span>
            <span>{CONTACT.location}</span>
            <a
              href={`mailto:${CONTACT.email}`}
              className="focus-ring hover:text-white transition-colors"
            >
              {CONTACT.email}
            </a>
          </div>

          <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a href="/ai-visibility-check/" className="focus-ring hover:text-white transition-colors">
              Free AI check
            </a>
            <a href="/journal/" className="focus-ring hover:text-white transition-colors">
              Journal
            </a>
            <a href="/about/" className="focus-ring hover:text-white transition-colors">
              About
            </a>
            <a href="/privacy.html" className="focus-ring hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="/terms.html" className="focus-ring hover:text-white transition-colors">
              Terms of Service
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
