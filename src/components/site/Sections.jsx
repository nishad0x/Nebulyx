import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  Pause,
  Play,
  Sparkles,
  Check,
  X,
  Users,
  Rocket,
  ShieldCheck,
  Star,
  Quote,
} from 'lucide-react';
import { SERVICES_DATA } from '../../data/services';
import { SERVICE_PAGES, PROCESS_STEPS } from '../../data/servicePages';
import { CONTACT } from '../../data/contact';
import { SocialIconRow } from './SocialLinks';
import MinimalAvatar from './MinimalAvatar';
import ServiceVisual from './ServiceVisual';
import AntigravityBackdrop from './AntigravityBackdrop';
import NebulyxParticleLogo from './NebulyxParticleLogo';

const FLOW_EASE = [0.22, 1, 0.36, 1];
const serviceHref = (s) => `/services/${SERVICE_PAGES[s.id].slug}/`;

const REVEAL_PROPS = {
  initial: { y: 12 },
  whileInView: { y: 0 },
  viewport: { once: true, amount: 'some' },
  transition: { duration: 0.5, ease: FLOW_EASE },
};

const SHIPPED_WORK = [
  {
    id: 'databahn',
    name: 'DataBahn',
    category: 'Cybersecurity · Enterprise Data',
    summary: 'An enterprise website for a security data platform',
    url: 'databahn.ai',
    image: '/screenshots/databahn.jpg',
    serviceTitle: 'Website Building',
    details:
      'Designed and built an enterprise marketing architecture showcasing DataBahn’s agentic telemetry control plane, SIEM routing visualization, and enterprise demo booking pipeline.',
    deliverables: [
      'Interactive telemetry node visualization',
      'Enterprise security architecture & product positioning',
      'Fast responsive build with conversion-focused demo flow',
    ],
  },
  {
    id: 'vibe3d',
    name: 'Vibe3D',
    category: 'AI Software · Architecture and Interiors',
    summary: 'A product-led website for an AI rendering tool',
    url: 'vibe3d.ai',
    image: '/screenshots/vibe3d.jpg',
    serviceTitle: 'Website Building',
    details:
      'Built a clean, editorial SaaS launch experience highlighting AI-powered interior rendering workflows, rapid architectural output previews, and direct onboarding.',
    deliverables: [
      'Product-led landing page & workflow showcase',
      'Crisp visual gallery framing AI architectural renders',
      'Self-serve sign-up entry & performance tuning',
    ],
  },
  {
    id: 'ecavo',
    name: 'Ecavo (Nandi)',
    category: 'Packaged Food · FMCG',
    summary: 'A bilingual brand website for a flour and spice maker',
    url: 'ecavo.in',
    image: '/screenshots/ecavo.jpg',
    serviceTitle: 'Online Stores & Dropshipping',
    details:
      'Created a culturally rooted bilingual consumer brand site and storefront experience showcasing heritage packaged foods alongside quick-commerce marketplace links and direct ordering.',
    deliverables: [
      'Bilingual English and Hindi brand storefront',
      'Product catalog, recipes and regional story pages',
      'Quick-commerce marketplace & direct order links',
    ],
  },
];

const CAPABILITY_VISUAL_SPECS = [
  {
    key: 'Scope',
    accent: '#4285f4',
    badge: 'Day 1 lock',
    command: 'Scoping sprint · Written deliverables locked',
    prompt: 'Clear sprint deliverables and locked delivery dates before code starts.',
    lines: ['Thirty-minute scoping conversation', 'Written specification and fixed timeline', 'No hidden retainers or handoffs'],
  },
  {
    key: 'Build',
    accent: '#989aff',
    badge: 'Weekly ship',
    command: 'Friday staging build · Live preview updated',
    prompt: 'Working websites, AI automations and assets shipped every Friday.',
    lines: ['Interactive staging link live week one', 'Direct weekly feedback cycles', 'Production codebase from day one'],
  },
  {
    key: 'Test',
    accent: '#ba8bfc',
    badge: 'Checks passed',
    command: 'Pre-launch verification · Speed and AI search passed',
    prompt: 'Mobile speed, edge cases and AI crawlability verified before launch.',
    lines: ['Checked across real phones and browsers', 'Core Web Vitals and Schema verified', 'Human fallback paths on every AI flow'],
  },
  {
    key: 'Handover',
    accent: '#6fd19a',
    badge: '100% yours',
    command: 'Ownership transfer · Code and DNS handed over',
    prompt: 'Code repositories, domains and accounts transferred into your name.',
    lines: ['Full repository and DNS ownership', 'Recorded team walkthrough included', 'Self-editable pages and runbooks'],
  },
];

export function Welcome({ onBook }) {
  const [motionPaused, setMotionPaused] = useState(false);

  return (
    <section
      id="overview"
      className="relative min-h-[92vh] flex flex-col items-center justify-center pt-24 pb-12 px-5 sm:px-8 overflow-x-clip bg-black"
    >
      {/* Animated Antigravity.google Vector-Field Particle Swarm */}
      <AntigravityBackdrop paused={motionPaused} />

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
          <a href="#work" className="btn-ghost h-12 px-6 text-[16px]">
            Explore our work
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
        onClick={() => setMotionPaused((p) => !p)}
        aria-label={motionPaused ? 'Resume particle animation' : 'Pause particle animation'}
        title={motionPaused ? 'Resume animation' : 'Pause animation'}
        className="focus-ring hidden sm:inline-flex items-center justify-center absolute right-6 bottom-6 z-20 w-9 h-9 rounded-full bg-[#161718] text-white/70 hover:text-white hover:bg-[#232528] transition-colors"
      >
        {motionPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
      </button>
    </section>
  );
}

export function About() {
  const [reelOpen, setReelOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [reelPaused, setReelPaused] = useState(false);

  useEffect(() => {
    if (!reelOpen || reelPaused) return undefined;
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SERVICES_DATA.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [reelOpen, reelPaused]);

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
          <div className="relative aspect-[16/9] min-h-[260px] sm:min-h-[440px] rounded-[28px] bg-black overflow-hidden">
            {!reelOpen ? (
              <>
                <img
                  src="/nebulyx-glass-effect.jpg"
                  alt="Nebulyx frosted glass architecture studio visual"
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-25 mix-blend-screen"
                />
                <NebulyxParticleLogo />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setReelPaused(false);
                      setReelOpen(true);
                    }}
                    aria-label="Preview Nebulyx studio systems"
                    className="pointer-events-auto btn-primary h-12 px-6 text-[16px] gap-2.5 transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Play className="w-4 h-4 fill-black shrink-0" />
                    <span>Preview studio systems</span>
                  </button>

                  <span className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#141517]/85 text-[14px] text-white/85">
                    <Sparkles className="w-4 h-4 text-[#989aff] shrink-0" />
                    <span>Hover to scatter · Click to explore</span>
                  </span>
                </div>
              </>
            ) : (
              <div
                onMouseEnter={() => setReelPaused(true)}
                onMouseLeave={() => setReelPaused(false)}
                className="h-full w-full p-5 sm:p-10 flex flex-col justify-between bg-[#141517]"
              >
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
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setReelPaused((p) => !p)}
                      aria-label={reelPaused ? 'Auto-cycle studio showcase' : 'Pause studio showcase'}
                      className="btn-ghost h-9 w-9 p-0 text-[14px]"
                    >
                      {reelPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setReelOpen(false)}
                      className="btn-ghost h-9 px-4 text-[14px]"
                    >
                      Close showcase
                    </button>
                  </div>
                </div>

                <motion.div
                  key={SERVICES_DATA[activeSlide].id}
                  initial={{ opacity: 0.75, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: FLOW_EASE }}
                  className="my-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-6 sm:gap-10 items-center py-4"
                >
                  <div className="min-w-0">
                    <p className="inline-flex items-center gap-2 text-[14px] text-[#989aff] font-medium">
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full ag-dot-live"
                        style={{ backgroundColor: SERVICES_DATA[activeSlide].accentColor || '#989aff' }}
                      />
                      <span>{SERVICES_DATA[activeSlide].badge}</span>
                    </p>
                    <h3 className="mt-2 font-display text-white text-[24px] font-medium leading-[1.15] tracking-[-0.02em] inline-flex items-center gap-2 flex-wrap">
                      <span>{SERVICES_DATA[activeSlide].title}</span>
                      <span aria-hidden="true" className="ag-caret" />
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
                </motion.div>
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
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 24 } }}
      onMouseEnter={onHover}
      onFocus={onHover}
      className="flow-surface min-w-0 p-6 sm:p-8 flex flex-col justify-between group"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1E1F20] text-[14px] text-white/85">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full ag-dot-live shrink-0"
              style={{ backgroundColor: service.accentColor || '#4285f4' }}
            />
            <span>{service.badge}</span>
          </span>
          <span className="hidden xl:inline text-[14px] text-white/55">Fixed scope</span>
        </div>

        <div className="w-full max-w-[240px] mx-auto transition-transform duration-500 ease-out group-hover:-translate-y-1">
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
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>
      </div>
    </motion.article>
  );
}

export function Process() {
  const [activeStep, setActiveStep] = useState(0);
  const [autoPaused, setAutoPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const current = PROCESS_STEPS[activeStep];
  const spec = CAPABILITY_VISUAL_SPECS[activeStep];

  useEffect(() => {
    if (autoPaused || hovered) return undefined;
    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [autoPaused, hovered]);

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

        <motion.div
          {...REVEAL_PROPS}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="mt-12 grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start"
        >
          <div className="min-w-0 space-y-2">
            {PROCESS_STEPS.map((step, i) => {
              const active = activeStep === i;
              return (
                <button
                  key={step.key}
                  type="button"
                  onClick={() => setActiveStep(i)}
                  onMouseEnter={() => setActiveStep(i)}
                  className={`focus-ring w-full text-left px-6 py-5 rounded-2xl transition-all duration-300 ${
                    active ? 'bg-[#161718] translate-x-1' : 'hover:bg-[#0e0f11]'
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

          <div className="min-w-0 rounded-[28px] bg-[#141517] p-6 sm:p-9 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2.5 text-[16px] font-medium text-white">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full ag-dot-live shrink-0"
                  style={{ backgroundColor: spec.accent }}
                />
                <span>{current.key}</span>
                <span className="px-3 py-1 rounded-full bg-[#1E1F20] text-[14px] text-white/80 font-normal">
                  {spec.badge}
                </span>
              </span>

              <div className="flex items-center gap-2">
                <span className="text-[14px] text-white/55">Stage {activeStep + 1} of 4</span>
                <button
                  type="button"
                  onClick={() => setAutoPaused((p) => !p)}
                  aria-label={autoPaused ? 'Resume stage animation' : 'Pause stage animation'}
                  className="focus-ring w-8 h-8 rounded-full bg-[#1E1F20] grid place-items-center text-white/75 hover:text-white transition-colors"
                >
                  {autoPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div aria-hidden="true" className="h-1 w-full rounded-full bg-[#1E1F20] overflow-hidden">
              <motion.div
                key={`progress-${activeStep}-${autoPaused || hovered ? 'paused' : 'live'}`}
                initial={{ width: autoPaused || hovered ? '100%' : '0%' }}
                animate={{ width: '100%' }}
                transition={{
                  duration: autoPaused || hovered ? 0.3 : 4.2,
                  ease: 'linear',
                }}
                className="h-full rounded-full"
                style={{ backgroundColor: spec.accent }}
              />
            </div>

            <div className="space-y-3">
              {spec.lines.map((lineText, idx) => (
                <motion.div
                  key={`${current.key}-${lineText}`}
                  initial={{ opacity: 0.65, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.08, ease: FLOW_EASE }}
                  className="rounded-2xl bg-[#1E1F20] px-5 py-4 flex items-center gap-3 text-[16px] text-white/90"
                >
                  <Check className="w-4 h-4 shrink-0" style={{ color: spec.accent }} />
                  <span>{lineText}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              key={`prompt-${current.key}`}
              initial={{ opacity: 0.7, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: FLOW_EASE }}
              className="rounded-2xl bg-black/60 px-5 py-4 space-y-2"
            >
              <div className="flex items-center gap-2 text-[14px] text-white font-medium">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: spec.accent }}
                />
                <span>{spec.command}</span>
                <span aria-hidden="true" className="ag-caret" />
              </div>
              <p className="text-[16px] text-white/80 leading-relaxed">{spec.prompt}</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Work() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [hovered, setHovered] = useState(false);
  const current = SERVICES_DATA[selectedIdx];

  useEffect(() => {
    if (hovered) return undefined;
    const id = window.setInterval(() => {
      setSelectedIdx((prev) => (prev + 1) % SERVICES_DATA.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [hovered]);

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
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="mt-12 grid lg:grid-cols-[1.05fr_0.95fr] gap-5 items-stretch"
        >
          <div className="min-w-0 rounded-[28px] bg-[#141517] p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[16px] font-medium text-white">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full ag-dot-live shrink-0"
                  style={{ backgroundColor: current.accentColor || '#4285f4' }}
                />
                <span>{current.title}</span>
              </span>
              <span className="px-3.5 py-1 rounded-full bg-[#1E1F20] text-[14px] text-white/85">
                {current.badge}
              </span>
            </div>

            <motion.div
              key={`tool-visual-${current.id}`}
              initial={{ opacity: 0.75, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: FLOW_EASE }}
              className="my-6 max-w-[270px] mx-auto w-full"
            >
              <ServiceVisual id={current.id} />
            </motion.div>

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
                  className={`rounded-2xl p-4 sm:px-5 sm:py-4 flex items-center justify-between gap-4 transition-all duration-200 ${
                    active ? 'bg-[#1E1F20] translate-x-1' : 'hover:bg-[#191b1d]'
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

function CaseStudyModal({ project, onClose, onBook }) {
  const panelRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#161718] p-6 sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="focus-ring absolute top-5 right-5 w-10 h-10 rounded-full bg-[#1E1F20] grid place-items-center text-white/75 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-[14px] text-[#989aff] font-medium">{project.category}</p>
        <h3 id="case-study-title" className="mt-2 font-display text-white text-[24px] font-medium tracking-[-0.02em]">
          {project.name}
        </h3>
        <p className="mt-1 text-[16px] text-white/75">{project.summary}</p>

        <div className="mt-6 rounded-[20px] bg-[#0e0f12] overflow-hidden">
          <div className="px-4 py-2.5 bg-[#1E1F20] flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-white/30" />
              <span className="w-2 h-2 rounded-full bg-white/30" />
              <span className="w-2 h-2 rounded-full bg-white/30" />
            </div>
            <span className="text-[14px] text-white/60">{project.url}</span>
          </div>
          <img
            src={project.image}
            alt={`${project.name} website screenshot`}
            className="w-full aspect-[16/10] object-cover object-top"
          />
        </div>

        <p className="mt-6 text-[16px] leading-relaxed text-white/80">{project.details}</p>

        <ul className="mt-5 space-y-2 text-[16px] text-white/85">
          {project.deliverables.map((d) => (
            <li key={d} className="flex items-start gap-3">
              <span aria-hidden="true" className="text-[#989aff] mt-0.5">—</span>
              <span>{d}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onBook?.(project.serviceTitle);
            }}
            className="btn-primary h-11 px-6 text-[15px]"
          >
            Scope a similar build
          </button>
          <button type="button" onClick={onClose} className="btn-ghost h-11 px-5 text-[15px]">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

const WORK_STATS = [
  {
    target: 15,
    suffix: '+',
    label: 'Clients closed',
    detail: 'Founders & growing teams launched cleanly from day one',
    accent: '#4285f4',
    Icon: Users,
  },
  {
    target: 18,
    suffix: '+',
    label: 'Projects successfully delivered',
    detail: 'Custom websites, AI workflows, search & stores shipped',
    accent: '#989aff',
    Icon: Rocket,
  },
  {
    target: 100,
    suffix: '%',
    label: 'Direct client ownership',
    detail: 'Code repositories, domains & accounts handed over to you',
    accent: '#6fd19a',
    Icon: ShieldCheck,
  },
];

const DEMO_REVIEWS = [
  {
    id: 'aarav',
    name: 'Aarav Mehta',
    role: 'Founder, MetricFlow · Demo Review',
    service: 'Website Building',
    accent: '#4285f4',
    avatar: { variant: 'blue', hair: 'parted', glasses: true },
    quote:
      'Nebulyx replaced weeks of fragmented agency handoffs with a single fast engineering sprint. Our new site loaded twice as fast and inbound demo bookings jumped in week one.',
  },
  {
    id: 'elena',
    name: 'Elena Vance',
    role: 'Head of Ops, Northstar Supply · Demo Review',
    service: 'AI Automations',
    accent: '#989aff',
    avatar: { variant: 'iris', hair: 'swept', glasses: false },
    quote:
      'Connecting our CRM, lead qualification, and automated invoicing through custom AI workflows gave our operations team over twelve hours back every single week.',
  },
  {
    id: 'rohan',
    name: 'Rohan Kapoor',
    role: 'Co-founder, Verve Studio · Demo Review',
    service: 'Social & Growth',
    accent: '#ba8bfc',
    avatar: { variant: 'amber', hair: 'short', glasses: false },
    quote:
      'Having landing architecture, short-form reels, and outreach funnels designed together by one team removed every bottleneck between launch and distribution.',
  },
  {
    id: 'maya',
    name: 'Maya Nair',
    role: 'Product Marketing, Kinetix Cloud · Demo Review',
    service: 'AI Search (AEO & GEO)',
    accent: '#6fd19a',
    avatar: { variant: 'mint', hair: 'parted', glasses: false },
    quote:
      'Their structured Schema.org architecture and entity cleanup transformed how AI search assistants summarize our product category and pricing.',
  },
];

function AnimatedStatValue({ target, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(target);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (!inView || animatedRef.current) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(target);
      animatedRef.current = true;
      return undefined;
    }
    animatedRef.current = true;
    const duration = 620;
    const start = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(target * eased));
      if (t < 1) rafId = window.requestAnimationFrame(tick);
      else setVal(target);
    };

    setVal(0);
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}
      {suffix}
    </span>
  );
}

export function Studio({ onBookService }) {
  const [activeCase, setActiveCase] = useState(null);

  return (
    <section id="work" className="relative py-16 sm:py-24 px-5 sm:px-8 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...REVEAL_PROPS} className="grid lg:grid-cols-2 gap-8 items-end">
          <h2 className="font-display font-medium text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] tracking-[-0.03em]">
            Selected Work
          </h2>

          <div className="max-w-md lg:ml-auto">
            <p className="text-[16px] leading-relaxed text-white/75">
              Recent client launches delivered by Nebulyx across enterprise security data platforms, AI rendering software and consumer FMCG brands.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] font-medium">
              <a href="/about/" className="focus-ring inline-flex items-center gap-1.5 text-white hover:text-[#989aff] transition-colors">
                <span>About Us</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#process" className="focus-ring inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors">
                <span>How we ship</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Real Shipped Client Work Grid: DataBahn, Vibe3D, Ecavo (Nandi) */}
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SHIPPED_WORK.map((project) => (
            <motion.article
              key={project.id}
              {...REVEAL_PROPS}
              whileHover={{ y: -5, transition: { type: 'spring', stiffness: 300, damping: 24 } }}
              className="flow-surface min-w-0 p-5 sm:p-6 flex flex-col justify-between group"
            >
              <div>
                <div className="rounded-[20px] bg-[#0e0f12] overflow-hidden">
                  <div className="px-3.5 py-2.5 bg-[#1E1F20] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-white/30" />
                      <span className="w-2 h-2 rounded-full bg-white/30" />
                      <span className="w-2 h-2 rounded-full bg-white/30" />
                    </div>
                    <span className="text-[14px] text-white/55">{project.url}</span>
                  </div>
                  <div className="overflow-hidden">
                    <img
                      src={project.image}
                      alt={`${project.name} website`}
                      loading="lazy"
                      className="w-full aspect-[16/10] object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <h3 className="mt-5 font-display text-white text-[24px] font-medium leading-[1.2] tracking-[-0.02em]">
                  {project.name}
                </h3>
                <p className="mt-2 text-[16px] leading-relaxed text-white/75">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[14px] text-[#989aff]">{project.category}</span>
                <button
                  type="button"
                  onClick={() => setActiveCase(project)}
                  className="focus-ring inline-flex items-center gap-1.5 text-[14px] font-medium text-white hover:text-[#989aff] transition-colors"
                >
                  <span>Read the case study</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Animated Work Done Metrics Banner */}
        <motion.div
          {...REVEAL_PROPS}
          className="mt-6 rounded-[28px] bg-[#141517] p-6 sm:p-8 grid sm:grid-cols-3 gap-10 sm:gap-8"
        >
          {WORK_STATS.map((stat) => {
            const StatIcon = stat.Icon;
            return (
              <div key={stat.label} className="min-w-0 flex flex-col justify-between gap-2">
                <p className="font-display font-medium text-white text-[clamp(2rem,4vw,3.25rem)] leading-none tracking-[-0.03em]">
                  <AnimatedStatValue target={stat.target} suffix={stat.suffix} />
                </p>
                <div className="mt-2 flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-7 h-7 rounded-full bg-[#1E1F20] grid place-items-center shrink-0"
                    style={{ color: stat.accent }}
                  >
                    <StatIcon className="w-4 h-4" />
                  </span>
                  <span className="text-[16px] font-medium text-white">{stat.label}</span>
                </div>
                <p className="text-[14px] text-white/65 leading-snug">{stat.detail}</p>
              </div>
            );
          })}
        </motion.div>
      </div>

      <CaseStudyModal
        project={activeCase}
        onClose={() => setActiveCase(null)}
        onBook={onBookService}
      />
    </section>
  );
}

export function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const current = DEMO_REVIEWS[activeIdx];

  useEffect(() => {
    if (paused || hovered) return undefined;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % DEMO_REVIEWS.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused, hovered]);

  return (
    <section id="reviews" className="relative py-16 sm:py-24 px-5 sm:px-8 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...REVEAL_PROPS} className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-medium text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em]">
            Trusted by launching teams
          </h2>
          <p className="mt-4 mx-auto max-w-xl text-[18px] leading-relaxed text-white/75">
            Demo client feedback highlighting web performance, automated workflows, and sprint ownership.
          </p>
        </motion.div>

        <motion.div
          {...REVEAL_PROPS}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="mt-12 grid lg:grid-cols-[1.15fr_0.85fr] gap-5 items-stretch"
        >
          {/* Left Animated Spotlight Review Card */}
          <div className="min-w-0 rounded-[28px] bg-[#141517] p-6 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full ag-dot-live shrink-0"
                    style={{ backgroundColor: current.accent }}
                  />
                  <span className="px-3.5 py-1 rounded-full bg-[#1E1F20] text-[14px] text-white/85">
                    {current.service}
                  </span>
                  <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-4 h-4 fill-[#fbbc04] text-[#fbbc04]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? 'Resume reviews carousel' : 'Pause reviews carousel'}
                  className="focus-ring w-8 h-8 rounded-full bg-[#1E1F20] grid place-items-center text-white/75 hover:text-white transition-colors"
                >
                  {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div aria-hidden="true" className="h-1 w-full rounded-full bg-[#1E1F20] overflow-hidden">
                <motion.div
                  key={`review-bar-${current.id}-${paused || hovered ? 'paused' : 'live'}`}
                  initial={{ width: paused || hovered ? '100%' : '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: paused || hovered ? 0.3 : 5, ease: 'linear' }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: current.accent }}
                />
              </div>
            </div>

            <motion.blockquote
              key={`review-quote-${current.id}`}
              initial={{ opacity: 0.7, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: FLOW_EASE }}
              className="my-auto"
            >
              <Quote className="w-7 h-7 mb-4 opacity-50" style={{ color: current.accent }} aria-hidden="true" />
              <p className="font-display text-white text-[24px] font-medium leading-[1.35] tracking-[-0.02em]">
                “{current.quote}”
              </p>
            </motion.blockquote>

            <motion.div
              key={`review-author-${current.id}`}
              initial={{ opacity: 0.75, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, ease: FLOW_EASE }}
              className="flex items-center gap-4 pt-2"
            >
              <MinimalAvatar {...current.avatar} size={52} />
              <div className="min-w-0">
                <p className="text-[16px] font-medium text-white">{current.name}</p>
                <p className="text-[14px] text-white/65">{current.role}</p>
              </div>
            </motion.div>
          </div>

          {/* Right Reviewer Selector Rail */}
          <div className="min-w-0 rounded-[28px] bg-[#141517] p-3 sm:p-4 flex flex-col justify-between gap-2">
            {DEMO_REVIEWS.map((review, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`focus-ring w-full text-left rounded-2xl p-4 flex items-center justify-between gap-4 transition-all duration-200 ${
                    active ? 'bg-[#1E1F20] translate-x-1' : 'hover:bg-[#191b1d]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <MinimalAvatar {...review.avatar} size={44} />
                    <div className="min-w-0">
                      <p className={`text-[16px] font-medium truncate ${active ? 'text-white' : 'text-white/70'}`}>
                        {review.name}
                      </p>
                      <p className="text-[14px] text-white/55 truncate">{review.service}</p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                      active ? 'text-white translate-x-0.5' : 'text-white/30'
                    }`}
                  />
                </button>
              );
            })}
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
            <a href="/about/" className="btn-ghost h-12 px-6 text-[16px]">
              About Us
            </a>
          </div>
        </motion.div>

        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[14px] text-white/60">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="text-white/90 font-medium">© 2026 Nebulyx</span>
            <span>{CONTACT.location}</span>
            <a
              href={`mailto:${CONTACT.email}`}
              className="focus-ring hover:text-white transition-colors"
            >
              {CONTACT.email}
            </a>
            <a href="/about/" className="focus-ring hover:text-white transition-colors">
              About Us
            </a>
            <a href="/privacy.html" className="focus-ring hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="/terms.html" className="focus-ring hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>

          <SocialIconRow />
        </div>

        {/* Antigravity kinetic wordmark inspired by antigravity.google footer */}
        <div
          aria-hidden="true"
          className="mt-14 pt-6 flex items-center justify-center overflow-hidden select-none"
        >
          <div className="inline-flex items-baseline gap-[0.02em] font-display font-medium text-[clamp(3.25rem,8vw,6rem)] leading-[0.95] tracking-[-0.04em]">
            {['N', 'e', 'b', 'u', 'l', 'y', 'x'].map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                initial={{ y: 0 }}
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 3.6 + idx * 0.25,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: idx * 0.18,
                }}
                whileHover={{
                  y: -14,
                  rotate: idx % 2 === 0 ? -6 : 6,
                  color: '#ffffff',
                  transition: { type: 'spring', stiffness: 360, damping: 18 },
                }}
                className="inline-block text-white/20 cursor-default transition-colors duration-200"
              >
                {char}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
