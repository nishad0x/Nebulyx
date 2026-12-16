import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  GitBranch,
  Globe,
  Pause,
  Play,
  Sparkles,
  Check,
  Volume2,
  VolumeX,
  X,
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
import { useTheme } from '../../utils/theme';
import { duckAmbientForVideo, playHoverCue, playStudioTick } from '../../utils/studioSound';

const FLOW_EASE = [0.22, 1, 0.36, 1];
const serviceHref = (s) => `/services/${SERVICE_PAGES[s.id].slug}/`;

/**
 * Scroll-linked vertical & scale parallax container for multi-plane depth across the site.
 */
export function ParallaxPlane({ children, range = [-20, 20], scaleRange = null, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : range);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reduced || !scaleRange ? [1, 1, 1] : scaleRange
  );

  return (
    <motion.div ref={ref} style={{ y, scale }} className={`will-change-transform ${className}`}>
      {children}
    </motion.div>
  );
}

/**
 * Architectural split-mask headline reveal (descender-safe padding).
 */
export function MaskHeadline({ children, className = '', delay = 0 }) {
  return (
    <h2 className={className}>
      <span className="inline-block overflow-hidden align-top pb-[0.08em] -mb-[0.08em]">
        <motion.span
          className="inline-block"
          initial={{ y: '100%', opacity: 0.15 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.62, delay, ease: FLOW_EASE }}
        >
          {children}
        </motion.span>
      </span>
    </h2>
  );
}

/**
 * Minimal 3-stroke curved spark drawing motif inspired by clip reveal accents.
 */
export function SparkAccent({ color = '#4285f4' }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      fill="none"
      className="inline-block w-6 h-6 sm:w-7 sm:h-7 ml-1.5 -mt-5 align-middle"
    >
      <motion.path
        d="M6 19C7.5 13 10.5 8 15 5"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0.25 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.55, ease: FLOW_EASE }}
      />
      <motion.path
        d="M11 21C14 16.5 18 13.5 23 11.5"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0.25 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.6, delay: 0.08, ease: FLOW_EASE }}
      />
      <motion.path
        d="M15 24C18.5 22 22 20.5 25 20"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0.25 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.6, delay: 0.14, ease: FLOW_EASE }}
      />
    </motion.svg>
  );
}

const REVEAL_PROPS = {
  initial: { y: 12 },
  whileInView: { y: 0 },
  viewport: { once: true, amount: 'some' },
  transition: { duration: 0.5, ease: FLOW_EASE },
};

const SHIPPED_WORK = [
  {
    id: 'rescueflow',
    name: 'RescueFlow AI',
    kind: 'GitHub Repo',
    category: 'Autonomous AI · Shopify NDR',
    summary: 'Plan-Act-Observe agent resolving last-mile failed deliveries via Shopify Admin REST API',
    url: 'github.com/SKrock-1',
    repoUrl: 'https://github.com/SKrock-1/RescueFlow-AI',
    image: '/screenshots/rescueflow.png',
    serviceTitle: 'AI Automations',
    stack: ['Python 3.11', 'FastAPI', 'Streamlit', 'Shopify REST'],
    details:
      'Engineered an autonomous delivery-exception decision engine backed by deterministic policy guardrails. Inspects VIP tiers, office hours and delivery preferences from Shopify Admin, evaluates fleet capacities, dispatches tailored WhatsApp updates, and commits verified rescheduling back to orders.',
    deliverables: [
      'Plan-Act-Observe tool loop with deterministic policy guardrails',
      'Live bidirectional Shopify Admin REST sync & operations console',
      'Automated WhatsApp buyer dispatch & 44-test automated suite',
    ],
  },
  {
    id: 'vibe3d',
    name: 'Vibe3D',
    kind: 'Live Client Site',
    category: 'AI Software · Architecture',
    summary: 'Product-led launch site for a photorealistic 3D architectural rendering suite',
    url: 'vibe3d.ai',
    liveUrl: 'https://vibe3d.ai/',
    image: '/screenshots/vibe3d.jpg',
    serviceTitle: 'Website Building',
    stack: ['SaaS Web', 'Visual Gallery', 'Self-Serve Flow', 'Performance UI'],
    details:
      'Built an editorial product-led SaaS site highlighting promptless AI interior rendering, photorealistic lighting previews, walkthrough video generation, and streamlined trial conversion for architects and interior designers.',
    deliverables: [
      'Editorial product-led landing page & workflow narrative',
      'High-resolution interior render showcase framing AI output',
      'Low-friction sign-up entry & Core Web Vitals optimization',
    ],
  },
  {
    id: 'databahn',
    name: 'DataBahn',
    kind: 'Live Client Site',
    category: 'Cybersecurity · Telemetry',
    summary: 'Enterprise platform site for an agentic security data and SIEM telemetry pipeline',
    url: 'databahn.ai',
    liveUrl: 'https://www.databahn.ai/',
    image: '/screenshots/databahn.jpg',
    serviceTitle: 'Website Building',
    stack: ['Enterprise Web', 'Telemetry Visuals', 'Security Positioning', 'Demo Pipeline'],
    details:
      'Designed and built an enterprise marketing architecture showcasing DataBahn’s agentic telemetry control plane, real-time Move-Detect-Search routing visualization across 700+ sources, and enterprise demo conversion flows.',
    deliverables: [
      'Interactive Move · Detect · Search telemetry control plane visual',
      'Enterprise security architecture & product capability hierarchy',
      'Responsive conversion pipeline for SIEM & AI security teams',
    ],
  },
  {
    id: 'ecavo',
    name: 'Ecavo (Nandi)',
    kind: 'Live Client Site',
    category: 'Packaged Food · FMCG',
    summary: 'Bilingual English & Hindi brand website for a heritage flour and spice maker',
    url: 'ecavo.in',
    liveUrl: 'https://ecavo.in/',
    image: '/screenshots/ecavo.jpg',
    serviceTitle: 'Online Stores & Dropshipping',
    stack: ['Bilingual EN / हिं', 'FMCG Catalog', 'Quick Commerce', 'Brand Storytelling'],
    details:
      'Created a culturally rooted bilingual consumer brand platform showcasing Nandi Chakki Fresh Atta alongside quality certifications, regional heritage, recipes, and 10-minute quick-commerce store connections.',
    deliverables: [
      'Seamless bilingual English and Hindi brand storefront',
      'Product catalog, recipes & FSSAI / FSSC quality trust pillars',
      'Quick-commerce links across Blinkit, Zepto, Instamart & BigBasket',
    ],
  },
  {
    id: 'fraudguard',
    name: 'FraudGuard',
    kind: 'Live App · GitHub',
    category: 'FinTech ML · Live Scoring',
    summary: 'Sub-second transaction fraud engine pairing Django REST, Isolation Forest & Next.js',
    url: 'fraudgaurd.vercel.app',
    liveUrl: 'https://fraudgaurd.vercel.app/',
    repoUrl: 'https://github.com/SKrock-1/fraudguard',
    image: '/screenshots/fraudguard.jpg',
    serviceTitle: 'AI Automations',
    stack: ['Django REST', 'Celery ML', 'Isolation Forest', 'Next.js'],
    details:
      'Full-stack real-time fraud scoring engine combining deterministic velocity rules with an Isolation Forest challenger/champion pipeline, Celery async workers, WebSocket alert streaming, and an explainable Next.js analyst triage console.',
    deliverables: [
      'Real-time WebSocket analyst console with per-signal score breakdown',
      'Automated challenger/champion Isolation Forest retraining workflow',
      'Audit trail governance & Dockerized Django + Celery deployment',
    ],
  },
  {
    id: 'smartbus',
    name: 'smartBus',
    kind: 'GitHub Repo',
    category: 'Transit PWA · Offline-First',
    summary: 'Low-connectivity HRTC live bus tracking & vertical ETA timeline built as an offline PWA',
    url: 'github.com/nishad0x',
    repoUrl: 'https://github.com/nishad0x/smartBus',
    image: '/screenshots/smartbus-welcome.png',
    gallery: [
      { label: 'Welcome View', src: '/screenshots/smartbus-welcome.png' },
      { label: 'Live Timeline', src: '/screenshots/smartbus-eta.png' },
    ],
    serviceTitle: 'Website Building',
    stack: ['React 19', 'Tailwind 4', 'Express 5', 'MongoDB PWA'],
    details:
      'Mobile-first public transit intelligence platform engineered for mountain highways and 2G connectivity across Himachal & North India. Features a three-column vertical route spine, live ETA progression, and offline stand directories without heavy map tiles.',
    deliverables: [
      'Zero-tile Where-is-my-Bus live route timeline & ETA engine',
      'Offline-first PWA caching with Smart From -> To trip finder',
      'Operator dispatch, admin fleet panel & multi-language UI',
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

const HERO_PILLARS = [
  { label: 'Web Architecture', color: '#4285f4' },
  { label: 'AI Automations', color: '#989aff' },
  { label: 'Social Growth', color: '#ba8bfc' },
  { label: 'AI Search (AEO)', color: '#6fd19a' },
];

export function Welcome({ onBook }) {
  const [motionPaused, setMotionPaused] = useState(false);
  const heroRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Multi-plane scroll exit parallax separating background field from foreground typography
  const backdropY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 88]);
  const backdropScale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1, 1.07]);
  const titleY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -52]);
  const titleScale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1, 0.96]);
  const ctaY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -26]);
  const stageOpacity = useTransform(scrollYProgress, [0, 0.84, 1], reduced ? [1, 1, 1] : [1, 1, 0.2]);

  // Cursor-oriented micro-depth spring tracking mouse across the hero viewport
  const rawPtrX = useMotionValue(0);
  const rawPtrY = useMotionValue(0);
  const ptrTitleX = useSpring(useTransform(rawPtrX, [-1, 1], [-6, 6]), { stiffness: 130, damping: 24 });
  const ptrTitleY = useSpring(useTransform(rawPtrY, [-1, 1], [-4, 4]), { stiffness: 130, damping: 24 });
  const ptrCtaX = useSpring(useTransform(rawPtrX, [-1, 1], [-9, 9]), { stiffness: 145, damping: 24 });
  const ptrCtaY = useSpring(useTransform(rawPtrY, [-1, 1], [-6, 6]), { stiffness: 145, damping: 24 });

  const handleHeroPointerMove = (e) => {
    if (reduced || motionPaused) return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawPtrX.set(((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2);
    rawPtrY.set(((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2);
  };

  const resetHeroPointer = () => {
    rawPtrX.set(0);
    rawPtrY.set(0);
  };

  return (
    <section
      ref={heroRef}
      id="overview"
      onMouseMove={handleHeroPointerMove}
      onMouseLeave={resetHeroPointer}
      className="relative min-h-[92vh] flex flex-col items-center justify-center pt-24 pb-12 px-5 sm:px-8 overflow-hidden bg-[#f7f8fb] dark:bg-black transition-colors duration-300"
    >
      {/* Deeper Parallax Plane: Cursor-Oriented Magnetic Orbital Swarm */}
      <motion.div
        aria-hidden="true"
        style={{ y: backdropY, scale: backdropScale }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <AntigravityBackdrop paused={motionPaused} />
      </motion.div>

      <motion.div style={{ opacity: stageOpacity }} className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div style={reduced ? undefined : { x: ptrTitleX, y: ptrTitleY }} className="will-change-transform">
          <motion.h1
            style={{ y: titleY, scale: titleScale }}
            initial={{ opacity: 1, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.58, ease: FLOW_EASE }}
            className="font-display font-medium text-[#111318] dark:text-white text-[clamp(3.25rem,8vw,6.25rem)] leading-[0.98] tracking-[-0.04em]"
          >
            Nebulyx
          </motion.h1>

          <p className="mt-6 mx-auto max-w-[540px] text-[18px] leading-[1.55] text-[#111318]/80 dark:text-white/85 font-normal">
            Your launch studio for fast websites, AI automations, social growth and AI search visibility.
          </p>
        </motion.div>

        <motion.div
          style={reduced ? { y: ctaY } : { x: ptrCtaX, y: ptrCtaY }}
          className="will-change-transform"
        >
          <motion.div style={{ y: ctaY }}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button type="button" onClick={onBook} className="btn-primary h-12 px-7 text-[16px]">
                Book a scoping call
              </button>
              <a href="#work" className="btn-ghost h-12 px-6 text-[16px]">
                Explore our work
              </a>
            </div>

            <p className="mt-6 text-[14px] text-[#111318]/65 dark:text-white/60 leading-relaxed">
              <a href="/ai-visibility-check/" className="underline underline-offset-4 hover:text-[#111318] dark:hover:text-white transition-colors">
                Free AI visibility check
              </a>
              {' · '}
              <a href="#faq" className="underline underline-offset-4 hover:text-[#111318] dark:hover:text-white transition-colors">
                See FAQ
              </a>
            </p>

            {/* Minimal Studio Capability Telemetry Strip (Zero boxed outlines) */}
            <div className="mt-7 hidden sm:flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14px] text-[#111318]/55 dark:text-white/55">
              {HERO_PILLARS.map((pillar) => (
                <span key={pillar.label} className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full ag-dot-live shrink-0"
                    style={{ backgroundColor: pillar.color }}
                  />
                  <span>{pillar.label}</span>
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.a
          href="#showcase"
          aria-label="Scroll to overview"
          animate={motionPaused ? { y: 0 } : { y: [0, 5, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="focus-ring mt-6 inline-flex items-center justify-center w-10 h-10 rounded-full text-[#111318]/55 hover:text-[#111318] dark:text-white/55 dark:hover:text-white transition-colors"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.a>
      </motion.div>

      <button
        type="button"
        onClick={() => setMotionPaused((p) => !p)}
        aria-label={motionPaused ? 'Resume particle animation' : 'Pause particle animation'}
        title={motionPaused ? 'Resume animation' : 'Pause animation'}
        className="focus-ring hidden sm:inline-flex items-center justify-center absolute right-6 bottom-6 z-20 w-9 h-9 rounded-full bg-[#ebeff5] text-[#111318]/75 hover:text-[#111318] hover:bg-[#dfe5ef] dark:bg-[#161718] dark:text-white/70 dark:hover:text-white dark:hover:bg-[#232528] transition-colors"
      >
        {motionPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
      </button>
    </section>
  );
}

const SHOWREEL_CHAPTERS = [
  { id: 'websites', label: 'Websites', seek: 2.85 },
  { id: 'automations', label: 'Automations', seek: 5.55 },
  { id: 'social', label: 'Social', seek: 8.15 },
  { id: 'ai-search', label: 'AI Search', seek: 10.85 },
  { id: 'stores', label: 'Stores', seek: 13.05 },
];

export function About() {
  const { theme } = useTheme();
  const showcaseRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ['start end', 'center center'],
  });
  const showcaseScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const showcaseY = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const [reelOpen, setReelOpen] = useState(false);
  const [reelPaused, setReelPaused] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [videoTime, setVideoTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(15);
  const videoRef = useRef(null);
  const pendingSeekRef = useRef(null);

  const videoSrc = theme === 'light' ? '/studio-preview-light.mp4' : '/studio-preview-dark.mp4';
  const posterSrc = theme === 'light' ? '/studio-poster-light.png' : '/studio-poster-dark.png';

  useEffect(() => {
    duckAmbientForVideo(reelOpen && !reelPaused && !isMuted);
    return () => duckAmbientForVideo(false);
  }, [reelOpen, reelPaused, isMuted]);

  const startReelPlayback = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = isMuted;
    const p = v.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        v.muted = true;
        setIsMuted(true);
        v.play().catch(() => {});
      });
    }
  };

  // Preserve current timestamp cleanly when switching Light/Dark theme mid-playback
  useEffect(() => {
    const v = videoRef.current;
    if (!reelOpen || !v) return;
    pendingSeekRef.current = v.currentTime || videoTime;
    setVideoReady(false);
  }, [theme]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const v = videoRef.current;
    if (!reelOpen || !v) return;
    v.muted = isMuted;
  }, [reelOpen, isMuted]);

  const togglePlayPause = () => {
    const v = videoRef.current;
    if (!v) return;
    if (!isMuted) playStudioTick(920);
    if (v.paused) {
      setReelPaused(false);
      startReelPlayback();
    } else {
      v.pause();
      setReelPaused(true);
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) videoRef.current.muted = nextMuted;
    if (!nextMuted) playStudioTick(1040);
  };

  const seekTo = (t) => {
    const v = videoRef.current;
    if (!v) return;
    if (!isMuted) playStudioTick(980);
    const clamped = Math.max(0, Math.min(videoDuration || 15, t));
    v.currentTime = clamped;
    setVideoTime(clamped);
    if (v.paused) {
      setReelPaused(false);
      startReelPlayback();
    }
  };

  const activeChapterIdx = SHOWREEL_CHAPTERS.reduce((acc, ch, idx) => {
    return videoTime >= ch.seek - 0.1 ? idx : acc;
  }, -1);

  return (
    <section ref={showcaseRef} id="showcase" className="relative py-16 sm:py-24 px-5 sm:px-8 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...REVEAL_PROPS} className="max-w-3xl mx-auto text-center">
          <MaskHeadline className="font-display font-medium text-[#111318] dark:text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] tracking-[-0.03em]">
            Unlock your best launch work
          </MaskHeadline>
          <p className="mt-4 mx-auto max-w-xl text-[18px] leading-relaxed text-[#111318]/75 dark:text-white/75">
            Five vendors mean five handovers. Nebulyx puts design, code, AI automations and growth inside one focused studio.
          </p>
        </motion.div>

        <motion.div style={{ scale: showcaseScale, y: showcaseY }} className="mt-10 sm:mt-12 will-change-transform">
          <div className="relative aspect-[16/9] min-h-[260px] sm:min-h-[440px] rounded-[28px] bg-[#eef2f8] dark:bg-[#0c0d10] overflow-hidden transition-colors duration-300">
            {!reelOpen ? (
              <>
                <NebulyxParticleLogo />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      playStudioTick(880);
                      setReelPaused(false);
                      setVideoReady(false);
                      setVideoTime(0);
                      setReelOpen(true);
                    }}
                    aria-label="Preview Nebulyx studio systems"
                    className="pointer-events-auto btn-primary h-12 px-6 text-[16px] gap-2.5 transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Play className="w-4 h-4 fill-current shrink-0" />
                    <span>Preview studio systems</span>
                  </button>

                  <span className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 text-[#111318]/85 dark:bg-[#141517]/85 dark:text-white/85 text-[14px]">
                    <Sparkles className="w-4 h-4 text-[#2b5cd9] dark:text-[#989aff] shrink-0" />
                    <span>Hover to scatter · Click for reel & sound</span>
                  </span>
                </div>
              </>
            ) : (
              <div className="relative h-full w-full bg-[#f2f5fb] dark:bg-[#090a0e]">
                {!videoReady && (
                  <img
                    src={posterSrc}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 w-full h-full object-cover"
                  />
                )}
                <video
                  ref={videoRef}
                  src={videoSrc}
                  playsInline
                  loop
                  preload="auto"
                  onClick={togglePlayPause}
                  onLoadedMetadata={(e) => {
                    const v = e.currentTarget;
                    if (Number.isFinite(v.duration) && v.duration > 0) {
                      setVideoDuration(v.duration);
                    }
                    if (pendingSeekRef.current != null) {
                      v.currentTime = pendingSeekRef.current;
                      pendingSeekRef.current = null;
                    }
                  }}
                  onCanPlay={() => setVideoReady(true)}
                  onSeeked={() => setVideoReady(true)}
                  onLoadedData={(e) => {
                    const v = e.currentTarget;
                    if (Number.isFinite(v.duration) && v.duration > 0) {
                      setVideoDuration(v.duration);
                    }
                    setVideoReady(true);
                    if (!reelPaused && v.paused) startReelPlayback();
                  }}
                  onTimeUpdate={(e) => setVideoTime(e.currentTarget.currentTime)}
                  aria-label="Nebulyx studio systems animated showreel"
                  className="relative z-0 w-full h-full object-cover cursor-pointer"
                />

                {/* Top Minimal Floating Studio Controls */}
                <div className="pointer-events-none absolute inset-x-0 top-0 z-20 p-3 sm:p-5 flex items-center justify-between gap-3">
                  <div className="pointer-events-auto hidden md:flex flex-wrap items-center gap-1 rounded-full bg-white/85 dark:bg-[#161718]/85 backdrop-blur-md p-1">
                    {SHOWREEL_CHAPTERS.map((ch, idx) => {
                      const active = activeChapterIdx === idx;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => seekTo(ch.seek)}
                          className={`focus-ring px-3 py-1 rounded-full text-[13px] font-medium transition-colors ${
                            active
                              ? 'bg-[#111318] text-white dark:bg-white dark:text-black'
                              : 'text-[#111318]/70 hover:text-[#111318] dark:text-white/75 dark:hover:text-white'
                          }`}
                        >
                          {ch.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="pointer-events-auto ml-auto flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Unmute studio audio' : 'Mute studio audio'}
                      title={isMuted ? 'Unmute sound' : 'Mute sound'}
                      className="focus-ring w-9 h-9 rounded-full bg-white/85 text-[#111318] hover:bg-white dark:bg-[#161718]/85 dark:text-white dark:hover:bg-[#232528] backdrop-blur-md grid place-items-center transition-colors"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>

                    <button
                      type="button"
                      onClick={togglePlayPause}
                      aria-label={reelPaused ? 'Play studio showreel' : 'Pause studio showreel'}
                      className="focus-ring w-9 h-9 rounded-full bg-white/85 text-[#111318] hover:bg-white dark:bg-[#161718]/85 dark:text-white dark:hover:bg-[#232528] backdrop-blur-md grid place-items-center transition-colors"
                    >
                      {reelPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        videoRef.current?.pause();
                        setReelPaused(false);
                        setReelOpen(false);
                      }}
                      className="focus-ring h-9 px-3.5 rounded-full bg-white/85 text-[#111318] hover:bg-white dark:bg-[#161718]/85 dark:text-white dark:hover:bg-[#232528] backdrop-blur-md text-[13px] font-medium inline-flex items-center gap-1.5 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Close showcase</span>
                    </button>
                  </div>
                </div>

                {/* Bottom Minimal Clickable Progress Scrubber */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-3 sm:p-5 flex items-center gap-3">
                  <div
                    role="slider"
                    tabIndex={0}
                    aria-label="Studio showreel timeline"
                    aria-valuemin={0}
                    aria-valuemax={Math.round(videoDuration)}
                    aria-valuenow={Math.round(videoTime)}
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const ratio = (e.clientX - rect.left) / Math.max(1, rect.width);
                      seekTo(ratio * (videoDuration || 15));
                    }}
                    className="pointer-events-auto flex-1 py-2 cursor-pointer group/scrub"
                  >
                    <div className="h-1 group-hover/scrub:h-1.5 transition-[height] rounded-full bg-[#111318]/15 dark:bg-white/20 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#1a73e8] dark:bg-[#4285f4]"
                        style={{
                          width: `${Math.min(100, (videoTime / Math.max(1, videoDuration)) * 100).toFixed(2)}%`,
                        }}
                      />
                    </div>
                  </div>
                  <span className="shrink-0 px-3 py-1 rounded-full bg-white/85 text-[#111318]/80 dark:bg-[#161718]/85 dark:text-white/80 backdrop-blur-md text-[12px] font-medium tabular-nums">
                    {Math.min(Math.round(videoTime), Math.round(videoDuration))}s / {Math.round(videoDuration)}s
                  </span>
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
      <ParallaxPlane
        range={[-30, 30]}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 h-[460px] flex items-center justify-center overflow-hidden"
      >
        <div
          className="w-[70vw] max-w-[760px] h-[320px] rounded-full transition-colors duration-700 opacity-[0.11] dark:opacity-20"
          style={{
            backgroundColor: activeAccent,
            filter: 'blur(110px)',
          }}
        />
      </ParallaxPlane>

      <div className="relative z-10 max-w-[1200px] mx-auto">
        <ParallaxPlane range={[-10, 10]}>
          <motion.div {...REVEAL_PROPS} className="max-w-3xl mx-auto text-center">
            <MaskHeadline className="font-display font-medium text-[#111318] dark:text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] tracking-[-0.03em]">
              Five launch disciplines
              <SparkAccent color="#4285f4" />
            </MaskHeadline>
            <p className="mt-4 mx-auto max-w-xl text-[18px] leading-relaxed text-[#111318]/75 dark:text-white/75">
              Built to stand alone or ship together inside one fixed-scope sprint.
            </p>
          </motion.div>
        </ParallaxPlane>

        <div className="mt-12 space-y-5">
          <div className="grid lg:grid-cols-2 gap-5">
            {topRow.map((service, i) => (
              <ParallaxPlane key={service.id} range={i === 0 ? [12, -12] : [26, -26]} className="h-full flex">
                <DisciplineCard
                  service={service}
                  onHover={() => setActiveIdx(i)}
                  onBook={() => onBookService?.(service.title)}
                />
              </ParallaxPlane>
            ))}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {bottomRow.map((service, i) => (
              <ParallaxPlane
                key={service.id}
                range={i === 0 ? [-14, 14] : i === 1 ? [14, -14] : [26, -26]}
                className="h-full flex"
              >
                <DisciplineCard
                  service={service}
                  onHover={() => setActiveIdx(i + 2)}
                  onBook={() => onBookService?.(service.title)}
                />
              </ParallaxPlane>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DisciplineCard({ service, onHover, onBook }) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const spotX = useMotionValue(-160);
  const spotY = useMotionValue(-160);
  const smoothX = useSpring(spotX, { stiffness: 220, damping: 28 });
  const smoothY = useSpring(spotY, { stiffness: 220, damping: 28 });

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    spotX.set(e.clientX - rect.left - 112);
    spotY.set(e.clientY - rect.top - 112);
  };

  return (
    <motion.article
      ref={cardRef}
      {...REVEAL_PROPS}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 24 } }}
      onPointerMove={handlePointerMove}
      onMouseEnter={() => {
        setHovered(true);
        onHover?.();
        playHoverCue(920);
      }}
      onMouseLeave={() => setHovered(false)}
      onFocus={onHover}
      className="flow-surface relative overflow-hidden min-w-0 p-6 sm:p-8 flex flex-col justify-between group"
    >
      {/* Interactive Mouse-Reveal Optical Spotlight (Flat solid + Gaussian blur, zero CSS gradients) */}
      <motion.div
        aria-hidden="true"
        style={{
          x: smoothX,
          y: smoothY,
          backgroundColor: service.accentColor || '#4285f4',
          filter: 'blur(52px)',
        }}
        animate={{ opacity: hovered ? 0.13 : 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="pointer-events-none absolute top-0 left-0 w-56 h-56 rounded-full z-0 will-change-transform"
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ebeff5] text-[#111318]/85 dark:bg-[#1E1F20] dark:text-white/85 text-[14px]">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full ag-dot-live shrink-0"
              style={{ backgroundColor: service.accentColor || '#4285f4' }}
            />
            <span>{service.badge}</span>
          </span>
          <span className="hidden xl:inline text-[14px] text-[#111318]/55 dark:text-white/55">Fixed scope</span>
        </div>

        <div className="w-full max-w-[240px] mx-auto transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <ServiceVisual id={service.id} />
        </div>

        <h3 className="mt-6 font-display text-[#111318] dark:text-white text-[24px] font-medium leading-[1.2] tracking-[-0.02em]">
          {service.title}
        </h3>
        <p className="mt-2.5 text-[16px] leading-relaxed text-[#111318]/75 dark:text-white/75">
          {service.tagline}. {service.summary}
        </p>
      </div>

      <div className="relative z-10 mt-7 flex flex-wrap items-center gap-3">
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
          <MaskHeadline className="font-display font-medium text-[#111318] dark:text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] tracking-[-0.03em]">
            How a launch ships
          </MaskHeadline>
          <p className="mt-4 mx-auto max-w-xl text-[18px] leading-relaxed text-[#111318]/75 dark:text-white/75">
            Four predictable stages with written scope and weekly working builds from call to handover.
          </p>
        </motion.div>

        <motion.div
          {...REVEAL_PROPS}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="mt-12 grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start"
        >
          <ParallaxPlane range={[8, -8]} className="min-w-0">
            <div className="min-w-0 space-y-2">
              {PROCESS_STEPS.map((step, i) => {
                const active = activeStep === i;
                return (
                  <button
                    key={step.key}
                    type="button"
                    onClick={() => setActiveStep(i)}
                    onMouseEnter={() => setActiveStep(i)}
                    className={`relative focus-ring w-full text-left px-6 py-5 rounded-2xl transition-[transform,background-color] duration-200 hover:translate-x-1 ${
                      active ? 'bg-white dark:bg-[#161718] translate-x-1' : 'hover:bg-white/70 dark:hover:bg-[#0e0f11]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`font-display text-[24px] font-medium tracking-[-0.02em] ${
                          active ? 'text-[#111318] dark:text-white' : 'text-[#111318]/55 dark:text-white/55'
                        }`}
                      >
                        {step.key}
                      </span>
                      <span className="text-[14px] text-[#111318]/55 dark:text-white/55">{step.line}</span>
                    </div>
                    <p className="mt-2 text-[16px] leading-relaxed text-[#111318]/75 dark:text-white/75">{step.text}</p>
                  </button>
                );
              })}
            </div>
          </ParallaxPlane>

          <ParallaxPlane range={[20, -20]} className="min-w-0">
            <div className="min-w-0 rounded-[28px] bg-white dark:bg-[#141517] p-6 sm:p-9 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2.5 text-[16px] font-medium text-[#111318] dark:text-white">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full ag-dot-live shrink-0"
                  style={{ backgroundColor: spec.accent }}
                />
                <span>{current.key}</span>
                <span className="px-3 py-1 rounded-full bg-[#ebeff5] text-[#111318]/80 dark:bg-[#1E1F20] dark:text-white/80 text-[14px] font-normal">
                  {spec.badge}
                </span>
              </span>

              <div className="flex items-center gap-2">
                <span className="text-[14px] text-[#111318]/55 dark:text-white/55">Stage {activeStep + 1} of 4</span>
                <button
                  type="button"
                  onClick={() => setAutoPaused((p) => !p)}
                  aria-label={autoPaused ? 'Resume stage animation' : 'Pause stage animation'}
                  className="focus-ring w-8 h-8 rounded-full bg-[#ebeff5] text-[#111318]/75 hover:text-[#111318] dark:bg-[#1E1F20] dark:text-white/75 dark:hover:text-white grid place-items-center transition-colors"
                >
                  {autoPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div aria-hidden="true" className="h-1 w-full rounded-full bg-[#ebeff5] dark:bg-[#1E1F20] overflow-hidden">
              <motion.div
                key={`progress-${activeStep}-${autoPaused || hovered ? 'paused' : 'live'}`}
                initial={{ scaleX: autoPaused || hovered ? 1 : 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: autoPaused || hovered ? 0.25 : 4.2,
                  ease: 'linear',
                }}
                className="h-full w-full origin-left rounded-full"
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
                  className="rounded-2xl bg-[#f4f6fa] text-[#111318]/90 dark:bg-[#1E1F20] dark:text-white/90 px-5 py-4 flex items-center gap-3 text-[16px]"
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
              className="rounded-2xl bg-[#ebeff5] dark:bg-black/60 px-5 py-4 space-y-2"
            >
              <div className="flex items-center gap-2 text-[14px] text-[#111318] dark:text-white font-medium">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: spec.accent }}
                />
                <span>{spec.command}</span>
                <span aria-hidden="true" className="ag-caret" />
              </div>
              <p className="text-[16px] text-[#111318]/80 dark:text-white/80 leading-relaxed">{spec.prompt}</p>
            </motion.div>
            </div>
          </ParallaxPlane>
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
          <MaskHeadline className="font-display font-medium text-[#111318] dark:text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] tracking-[-0.03em]">
            Workflows tailored to your stack
          </MaskHeadline>
          <p className="mt-4 mx-auto max-w-2xl text-[18px] leading-relaxed text-[#111318]/75 dark:text-white/75">
            From React storefronts and n8n automations to structured Schema.org for AI assistants, everything works together cleanly.
          </p>
        </motion.div>

        <motion.div
          {...REVEAL_PROPS}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="mt-12 grid lg:grid-cols-[1.05fr_0.95fr] gap-5 items-stretch"
        >
          <ParallaxPlane range={[20, -20]} className="min-w-0 flex">
            <div className="min-w-0 w-full rounded-[28px] bg-white dark:bg-[#141517] p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[16px] font-medium text-[#111318] dark:text-white">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full ag-dot-live shrink-0"
                  style={{ backgroundColor: current.accentColor || '#4285f4' }}
                />
                <span>{current.title}</span>
              </span>
              <span className="px-3.5 py-1 rounded-full bg-[#ebeff5] text-[#111318]/85 dark:bg-[#1E1F20] dark:text-white/85 text-[14px]">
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
              <motion.div
                key={`stack-${current.id}`}
                initial={{ opacity: 0.7, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: FLOW_EASE }}
                className="flex flex-wrap gap-2"
              >
                {current.techStack.map((tool) => (
                  <span
                    key={tool}
                    className="px-3.5 py-1.5 rounded-full bg-[#ebeff5] text-[#111318]/85 dark:bg-[#1E1F20] dark:text-white/85 text-[14px]"
                  >
                    {tool}
                  </span>
                ))}
              </motion.div>
              <ul className="mt-5 grid sm:grid-cols-2 gap-3 text-[14px] text-[#111318]/75 dark:text-white/75">
                {current.deliverables.slice(0, 4).map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#2b5cd9] dark:text-[#989aff] mt-0.5 shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          </ParallaxPlane>

          <ParallaxPlane range={[10, -10]} className="min-w-0 flex">
            <div className="min-w-0 w-full rounded-[28px] bg-white dark:bg-[#141517] p-3 sm:p-4 flex flex-col justify-between gap-2">
            {SERVICES_DATA.map((service, idx) => {
              const active = selectedIdx === idx;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setSelectedIdx(idx)}
                  className={`relative rounded-2xl p-4 sm:px-5 sm:py-4 flex items-center justify-between gap-4 transition-[transform,background-color] duration-200 ${
                    active ? 'bg-[#ebeff5] dark:bg-[#1E1F20] translate-x-1' : 'hover:bg-[#f4f6fa] dark:hover:bg-[#191b1d]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className="focus-ring text-left flex-1 min-w-0"
                  >
                    <p
                      className={`font-display text-[24px] font-medium leading-tight tracking-[-0.02em] transition-colors ${
                        active
                          ? 'text-[#111318] dark:text-white'
                          : 'text-[#111318]/55 hover:text-[#111318]/85 dark:text-white/55 dark:hover:text-white/80'
                      }`}
                    >
                      {service.title}
                    </p>
                    <p className="mt-1 text-[14px] leading-snug text-[#111318]/65 dark:text-white/65">
                      {service.tagline}
                    </p>
                  </button>

                  <a
                    href={serviceHref(service)}
                    className={`focus-ring shrink-0 rounded-full h-10 px-4 text-[14px] font-medium inline-flex items-center transition-colors ${
                      active
                        ? 'bg-[#111318] text-white hover:bg-[#252a36] dark:bg-white dark:text-black dark:hover:bg-[#e8eaed]'
                        : 'bg-[#e3e8f0] text-[#111318]/85 hover:text-[#111318] dark:bg-[#26282a] dark:text-white/85 dark:hover:text-white'
                    }`}
                  >
                    Explore
                  </a>
                </div>
              );
            })}
          </div>
          </ParallaxPlane>
        </motion.div>
      </div>
    </section>
  );
}

const SHOWCASE_PROJECTS = SHIPPED_WORK;

const CARD_THEMES = {
  rescueflow: { cardColor: '#46388a', pillAccent: '#e8f858' },
  vibe3d: { cardColor: '#b83c4c', pillAccent: '#fbbc04' },
  databahn: { cardColor: '#0a7385', pillAccent: '#e8f858' },
  ecavo: { cardColor: '#1c7c4d', pillAccent: '#e8f858' },
  fraudguard: { cardColor: '#2347b8', pillAccent: '#e8f858' },
  smartbus: { cardColor: '#1e5f74', pillAccent: '#e8f858' },
};

function CaseStudyModal({ project, onClose, onBook }) {
  const panelRef = useRef(null);
  const [galleryIdx, setGalleryIdx] = useState(0);

  useEffect(() => {
    setGalleryIdx(0);
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  const activeImage = project?.gallery?.[galleryIdx]?.src || project?.image;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: FLOW_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111318]/35 dark:bg-black/80 backdrop-blur-md"
          onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
          <motion.div
            key={`case-study-panel-${project.id}`}
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-white dark:bg-[#161718] p-6 sm:p-8 shadow-[0_28px_80px_rgba(17,19,24,0.18)] dark:shadow-none"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="focus-ring absolute top-5 right-5 w-10 h-10 rounded-full bg-[#ebeff5] text-[#111318]/75 hover:text-[#111318] dark:bg-[#1E1F20] dark:text-white/75 dark:hover:text-white grid place-items-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-12">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ebeff5] text-[#111318]/85 dark:bg-[#1E1F20] dark:text-white/85 text-[14px]">
                {project.repoUrl && !project.liveUrl ? (
                  <GitBranch className="w-3.5 h-3.5 text-[#2b5cd9] dark:text-[#989aff]" />
                ) : (
                  <Globe className="w-3.5 h-3.5 text-[#1d7a45] dark:text-[#6fd19a]" />
                )}
                <span>{project.kind}</span>
              </span>
              <span className="text-[14px] text-[#2b5cd9] dark:text-[#989aff] font-medium">{project.category}</span>
            </div>

            <h3 id="case-study-title" className="mt-3 font-display text-[#111318] dark:text-white text-[24px] font-medium tracking-[-0.02em]">
              {project.name}
            </h3>
            <p className="mt-1 text-[16px] text-[#111318]/75 dark:text-white/75">{project.summary}</p>

            {project.gallery?.length > 1 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {project.gallery.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setGalleryIdx(idx)}
                    className={`focus-ring px-3.5 py-1.5 rounded-full text-[14px] font-medium transition-colors ${
                      galleryIdx === idx
                        ? 'bg-[#111318] text-white dark:bg-white dark:text-black'
                        : 'bg-[#ebeff5] text-[#111318]/75 hover:text-[#111318] dark:bg-[#1E1F20] dark:text-white/75 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-5 rounded-[20px] bg-[#0e0f12] overflow-hidden">
              <div className="px-4 py-2.5 bg-[#1E1F20] flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-white/30" />
                  <span className="w-2 h-2 rounded-full bg-white/30" />
                  <span className="w-2 h-2 rounded-full bg-white/30" />
                </div>
                <span className="text-[14px] text-white/60">{project.url}</span>
              </div>
              <img
                src={activeImage}
                alt={`${project.name} showcase preview`}
                className="w-full aspect-[16/10] object-cover object-top"
              />
            </div>

            {project.stack?.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="px-3 py-1 rounded-full bg-[#ebeff5] text-[#111318]/85 dark:bg-[#1E1F20] dark:text-white/85 text-[14px]">
                    {tech}
                  </span>
                ))}
              </div>
            )}

            <p className="mt-5 text-[16px] leading-relaxed text-[#111318]/80 dark:text-white/80">{project.details}</p>

            <ul className="mt-4 space-y-2 text-[16px] text-[#111318]/85 dark:text-white/85">
              {project.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3">
                  <span aria-hidden="true" className="text-[#2b5cd9] dark:text-[#989aff] mt-0.5">—</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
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
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost h-11 px-4 text-[14px]"
                  >
                    <span>Visit live site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost h-11 px-4 text-[14px]"
                  >
                    <GitBranch className="w-3.5 h-3.5" />
                    <span>GitHub repo</span>
                  </a>
                )}
              </div>
              <button type="button" onClick={onClose} className="btn-ghost h-11 px-5 text-[15px]">
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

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

const DECK_SPRING = { type: 'spring', stiffness: 175, damping: 26, mass: 0.95 };

function FannedProjectCard({
  project,
  rawOffset,
  spreadMode,
  onSelect,
  onOpenCase,
}) {
  const absOff = Math.abs(rawOffset);
  const isCenter = rawOffset === 0;
  const theme = CARD_THEMES[project.id] || { cardColor: '#161718', pillAccent: '#e8f858' };

  const xStep = spreadMode === 'mobile' ? 46 : spreadMode === 'tablet' ? 200 : 206;
  const yDrop = spreadMode === 'mobile' ? absOff * 16 : absOff === 1 ? 18 : absOff === 2 ? 48 : 68;
  const rot = spreadMode === 'mobile' ? rawOffset * 5.2 : rawOffset * 5.6;
  const rotY = spreadMode === 'mobile' ? 0 : rawOffset * -6.5;
  const scale = isCenter ? 1.04 : absOff === 1 ? 0.94 : absOff === 2 ? 0.87 : 0.8;
  const hiddenDeckCard =
    absOff > 2 ||
    ((spreadMode === 'mobile' || spreadMode === 'tablet') && absOff > 1);
  const hideSideHeaderOnMobile = spreadMode === 'mobile' && !isCenter;
  const alignRight = rawOffset > 0;

  // Smooth zero-re-render 3D pointer tilt on the center active card
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 210, damping: 24 });
  const tiltY = useSpring(rawTiltY, { stiffness: 210, damping: 24 });
  const rectRef = useRef(null);

  useEffect(() => {
    if (!isCenter) {
      rawTiltX.set(0);
      rawTiltY.set(0);
    }
  }, [isCenter, rawTiltX, rawTiltY]);

  const handlePointerMove = (e) => {
    if (!isCenter || e.pointerType === 'touch') return;
    if (!rectRef.current) rectRef.current = e.currentTarget.getBoundingClientRect();
    const r = rectRef.current;
    const px = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
    const py = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
    rawTiltY.set(px * 8.5);
    rawTiltX.set(-py * 7.5);
  };

  const handlePointerLeave = () => {
    rectRef.current = null;
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  return (
    <motion.article
      initial={false}
      animate={{
        x: hiddenDeckCard ? 0 : rawOffset * xStep,
        y: yDrop,
        rotate: hiddenDeckCard ? 0 : rot,
        rotateY: hiddenDeckCard ? 0 : rotY,
        scale,
        opacity: hiddenDeckCard ? 0 : 1,
        zIndex: isCenter ? 30 : absOff === 1 ? 20 : absOff === 2 ? 10 : 0,
      }}
      whileHover={!hiddenDeckCard ? { y: yDrop - 10, scale: scale + 0.024 } : undefined}
      transition={DECK_SPRING}
      onClick={() => {
        if (isCenter) onOpenCase(project);
        else onSelect();
      }}
      onPointerEnter={(e) => {
        rectRef.current = e.currentTarget.getBoundingClientRect();
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        pointerEvents: hiddenDeckCard ? 'none' : 'auto',
        visibility: hiddenDeckCard ? 'hidden' : 'visible',
        transformOrigin: 'center 78%',
        transformPerspective: 1300,
        willChange: 'transform',
      }}
      aria-hidden={hiddenDeckCard || undefined}
      className="absolute w-[256px] sm:w-[252px] lg:w-[266px] h-[360px] sm:h-[375px] lg:h-[385px] cursor-pointer select-none"
    >
      <motion.div
        style={{
          backgroundColor: theme.cardColor,
          rotateX: isCenter ? tiltX : 0,
          rotateY: isCenter ? tiltY : 0,
          transformPerspective: 1100,
        }}
        className="w-full h-full rounded-[28px] p-4 sm:p-5 flex flex-col justify-between group/card"
      >
        {/* Top Card Title & Domain */}
        <div
          aria-hidden={hideSideHeaderOnMobile || hiddenDeckCard || undefined}
          className={`min-w-0 transition-opacity duration-200 ${alignRight ? 'text-right' : 'text-left'} ${
            hideSideHeaderOnMobile || hiddenDeckCard ? 'opacity-0 invisible' : 'opacity-100'
          }`}
        >
          <h3 className="font-display text-white text-[24px] font-medium leading-[1.15] tracking-[-0.02em]">
            {project.name}
          </h3>
          <p className="mt-1 text-[14px] text-white/85 truncate">{project.url}</p>
        </div>

        {/* Card Framed Visual / Live Screenshot Window */}
        <div className="relative rounded-[20px] bg-[#0e0f12] overflow-hidden mt-3 flex-1 flex flex-col">
          <div className="px-3 py-2 bg-[#1E1F20] flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-white/30" />
              <span className="w-2 h-2 rounded-full bg-white/30" />
              <span className="w-2 h-2 rounded-full bg-white/30" />
            </div>
            <span className="text-[14px] text-white/60 truncate">{project.category.split(' · ')[0]}</span>
          </div>

          {project.image ? (
            <div className="flex-1 overflow-hidden">
              <img
                src={project.image}
                alt={`${project.name} website screenshot`}
                loading="eager"
                decoding="sync"
                draggable={false}
                className={`w-full h-full object-cover object-top transition-transform duration-700 ease-out ${
                  isCenter ? 'group-hover/card:scale-[1.04]' : 'scale-100'
                }`}
              />
            </div>
          ) : (
            <div className="flex-1 p-2 flex items-center justify-center bg-[#0e0f12] overflow-hidden">
              <div
                className={`w-[168px] sm:w-[180px] transition-transform duration-500 ease-out ${
                  isCenter ? 'group-hover/card:scale-[1.04]' : 'scale-100'
                }`}
              >
                <ServiceVisual id={project.visualId} />
              </div>
            </div>
          )}

          {isCenter && (
            <motion.button
              type="button"
              initial={{ opacity: 0.7, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.28, ease: FLOW_EASE }}
              onClick={(e) => {
                e.stopPropagation();
                onOpenCase(project);
              }}
              aria-label={`Open ${project.name} case study`}
              className="focus-ring absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 pl-3.5 pr-1.5 py-1.5 rounded-full bg-white text-black text-[14px] font-medium hover:bg-[#f1f3f4] transition-transform active:scale-95 group/pill"
            >
              <span>Case study</span>
              <span
                aria-hidden="true"
                className="w-6 h-6 rounded-full grid place-items-center text-black transition-transform duration-200 group-hover/pill:translate-x-0.5 group-hover/pill:-translate-y-0.5"
                style={{ backgroundColor: theme.pillAccent }}
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </motion.button>
          )}
        </div>
      </motion.div>
    </motion.article>
  );
}

export function Studio({ onBookService }) {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.2 });
  const [activeIdx, setActiveIdx] = useState(2); // Default center card: DataBahn
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [activeCase, setActiveCase] = useState(null);
  const [spreadMode, setSpreadMode] = useState('desktop');
  const swipeStartX = useRef(null);

  useEffect(() => {
    const syncViewport = () => {
      const w = window.innerWidth;
      if (w < 640) setSpreadMode('mobile');
      else if (w < 1024) setSpreadMode('tablet');
      else setSpreadMode('desktop');
    };
    syncViewport();
    window.addEventListener('resize', syncViewport, { passive: true });
    return () => window.removeEventListener('resize', syncViewport);
  }, []);

  useEffect(() => {
    if (!inView || paused || hovered || activeCase) return undefined;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SHOWCASE_PROJECTS.length);
    }, 4800);
    return () => window.clearInterval(id);
  }, [inView, paused, hovered, activeCase]);

  const activeProject = SHOWCASE_PROJECTS[activeIdx];
  const stepCard = (dir) => {
    setActiveIdx((prev) => (prev + dir + SHOWCASE_PROJECTS.length) % SHOWCASE_PROJECTS.length);
  };

  const handleStageKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepCard(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepCard(1);
    }
  };

  return (
    <section ref={sectionRef} id="work" className="relative py-12 sm:py-16 px-5 sm:px-8 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Heading + Floating Cursor Collaboration Badges */}
        <motion.div {...REVEAL_PROPS} className="relative max-w-3xl mx-auto text-center">
          <MaskHeadline className="font-display font-medium text-[#111318] dark:text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em]">
            Selected Work
          </MaskHeadline>

          <p className="mt-4 mx-auto max-w-xl text-[16px] sm:text-[18px] leading-relaxed text-[#111318]/75 dark:text-white/75">
            Live client sites and open-source AI & transit platforms built by Nebulyx.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {SHOWCASE_PROJECTS.map((project, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={`chip-${project.id}`}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`focus-ring inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[14px] font-medium transition-colors ${
                    selected
                      ? 'bg-[#111318] text-white dark:bg-white dark:text-black'
                      : 'bg-white text-[#111318]/75 hover:text-[#111318] hover:bg-[#ebeff5] dark:bg-[#161718] dark:text-white/75 dark:hover:text-white dark:hover:bg-[#1E1F20]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: CARD_THEMES[project.id]?.cardColor || '#4285f4' }}
                  />
                  <span>{project.name}</span>
                </button>
              );
            })}
          </div>

          {/* Floating Cursor Badge — Left (desktop only, safely inside outer margins) */}
          <motion.div
            aria-hidden="true"
            animate={inView ? { y: [0, -7, 0], x: [0, 4, 0] } : { y: 0, x: 0 }}
            transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden lg:flex items-center gap-1.5 absolute -left-24 xl:-left-32 top-6 pointer-events-none select-none"
          >
            <span className="px-3.5 py-1.5 rounded-full bg-[#1c7c4d] text-white text-[14px] font-medium">
              Live Build
            </span>
            <svg viewBox="0 0 20 20" className="w-4 h-4 -mt-4 -ml-0.5 text-[#3ab46c]" fill="currentColor">
              <path d="M2 2l15 6.5-6.5 2-2 6.5z" />
            </svg>
          </motion.div>

          {/* Floating Cursor Badge — Right (desktop only, safely inside outer margins) */}
          <motion.div
            aria-hidden="true"
            animate={inView ? { y: [0, 6, 0], x: [0, -4, 0] } : { y: 0, x: 0 }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="hidden lg:flex items-center gap-1.5 absolute -right-24 xl:-right-32 top-12 pointer-events-none select-none"
          >
            <svg viewBox="0 0 20 20" className="w-4 h-4 -mt-4 -mr-0.5 text-[#d95f6e]" fill="currentColor">
              <path d="M18 2L3 8.5l6.5 2 2 6.5z" />
            </svg>
            <span className="px-3.5 py-1.5 rounded-full bg-[#b83c4c] text-white text-[14px] font-medium">
              Full Ownership
            </span>
          </motion.div>
        </motion.div>

          {/* Interactive 3D Fanned Card Deck Stage (drag/swipe, keyboard, click, 3D hover tilt) */}
          <ParallaxPlane range={[26, -24]} scaleRange={[0.96, 1.02, 0.99]}>
        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected client projects"
          onKeyDown={handleStageKeyDown}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onPointerDown={(e) => {
            swipeStartX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (swipeStartX.current == null) return;
            const dx = e.clientX - swipeStartX.current;
            swipeStartX.current = null;
            if (Math.abs(dx) >= 44) stepCard(dx < 0 ? 1 : -1);
          }}
          className="focus-ring relative mt-6 sm:mt-8 h-[420px] sm:h-[460px] lg:h-[490px] flex items-center justify-center overflow-x-clip overflow-y-visible rounded-[32px]"
        >
          {/* Flanking Animated Vector Props matching reference illustration depth */}
          <motion.div
            aria-hidden="true"
            animate={inView ? { y: [-5, 5, -5], rotate: [-12, -8, -12] } : { y: 0 }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden lg:flex items-center gap-1.5 absolute left-10 top-10 z-20 pointer-events-none select-none"
          >
            <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#1E1F20] grid place-items-center text-[#2b5cd9] dark:text-[#989aff]">
              <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h4l9-5v14l-9-5H5z" fill="#4285f4" stroke="none" />
                <path d="M5 12h4l9-5v14l-9-5H5z" />
                <path d="M22 10.5c1 .9 1.5 2.1 1.5 3.5s-.5 2.6-1.5 3.5" />
              </svg>
            </div>
            <span className="w-3.5 h-3.5 rounded-full bg-[#e8f858] -mt-6" />
          </motion.div>

          <motion.div
            aria-hidden="true"
            animate={inView ? { y: [5, -5, 5], rotate: [10, 14, 10] } : { y: 0 }}
            transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            className="hidden lg:flex items-center gap-1 absolute right-10 top-12 z-20 pointer-events-none select-none"
          >
            <div className="w-12 h-10 rounded-xl bg-[#4285f4] p-2 flex flex-col justify-between">
              <span className="h-1.5 w-6 rounded-full bg-white/80" />
              <span className="h-2.5 w-full rounded bg-[#141517]" />
            </div>
            <svg viewBox="0 0 18 18" className="w-4 h-4 text-[#111318] dark:text-white -ml-2 mt-6" fill="currentColor">
              <path d="M2 2l13 5.5-5.5 1.8-1.8 5.5z" />
            </svg>
          </motion.div>

          <div
            style={{ perspective: '1400px' }}
            className="relative w-full h-full flex items-center justify-center"
          >
            {SHOWCASE_PROJECTS.map((project, idx) => {
              const rawOffset = ((idx - activeIdx + 9) % 6) - 3;
              return (
                <FannedProjectCard
                  key={project.id}
                  project={project}
                  rawOffset={rawOffset}
                  spreadMode={spreadMode}
                  onSelect={() => setActiveIdx(idx)}
                  onOpenCase={setActiveCase}
                />
              );
            })}
          </div>
        </div>
          </ParallaxPlane>

        {/* Interactive Deck Navigation Dock & Smooth Progress Indicator */}
        <div className="mt-6 flex flex-col items-center gap-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-[#161718] p-1.5">
            <button
              type="button"
              onClick={() => stepCard(-1)}
              aria-label="Previous project"
              className="focus-ring w-9 h-9 rounded-full bg-[#ebeff5] text-[#111318]/80 hover:text-[#111318] dark:bg-[#1E1F20] dark:text-white/80 dark:hover:text-white grid place-items-center transition-transform active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5 px-2">
              {SHOWCASE_PROJECTS.map((project, idx) => {
                const selected = idx === activeIdx;
                const theme = CARD_THEMES[project.id] || { cardColor: '#ffffff' };
                const indicatorColor = theme.cardColor === '#0a7385' ? '#32c5da' : theme.cardColor;
                const isAnimating = selected && inView && !paused && !hovered && !activeCase;

                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Focus ${project.name}`}
                    className={`focus-ring relative h-2.5 rounded-full overflow-hidden transition-[width,background-color] duration-300 ${
                      selected
                        ? 'w-9 bg-[#dfe5ef] dark:bg-[#26282a]'
                        : 'w-2.5 bg-[#111318]/20 hover:bg-[#111318]/40 dark:bg-white/25 dark:hover:bg-white/45'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        key={`work-progress-${project.id}-${isAnimating ? 'live' : 'hold'}`}
                        initial={{ scaleX: isAnimating ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: isAnimating ? 4.8 : 0.25, ease: 'linear' }}
                        style={{ backgroundColor: indicatorColor }}
                        className="absolute inset-0 w-full h-full origin-left rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play project showcase carousel' : 'Pause project showcase carousel'}
              className="focus-ring w-9 h-9 rounded-full bg-[#ebeff5] text-[#111318]/80 hover:text-[#111318] dark:bg-[#1E1F20] dark:text-white/80 dark:hover:text-white grid place-items-center transition-transform active:scale-95"
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => stepCard(1)}
              aria-label="Next project"
              className="focus-ring w-9 h-9 rounded-full bg-[#ebeff5] text-[#111318]/80 hover:text-[#111318] dark:bg-[#1E1F20] dark:text-white/80 dark:hover:text-white grid place-items-center transition-transform active:scale-95"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`work-caption-${activeProject.id}`}
              initial={{ opacity: 0.45, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.45, y: -4 }}
              transition={{ duration: 0.24, ease: FLOW_EASE }}
              className="space-y-3 max-w-xl"
            >
              <p className="text-[16px] text-[#111318]/75 dark:text-white/80">
                <span className="text-[#111318] dark:text-white font-medium">{activeProject.name}</span> — {activeProject.summary}.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2">
                {activeProject.stack?.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-white text-[#111318]/75 dark:bg-[#161718] dark:text-white/75 text-[14px]">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 text-[14px] font-medium pt-0.5">
                <button
                  type="button"
                  onClick={() => setActiveCase(activeProject)}
                  className="focus-ring inline-flex items-center gap-1.5 text-[#2b5cd9] hover:text-[#111318] dark:text-[#989aff] dark:hover:text-white underline underline-offset-4 transition-colors"
                >
                  <span>Inspect case details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1.5 text-[#111318] hover:text-[#1d7a45] dark:text-white dark:hover:text-[#6fd19a] transition-colors"
                  >
                    <span>Live site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1.5 text-[#111318] hover:text-[#2b5cd9] dark:text-white dark:hover:text-[#989aff] transition-colors"
                  >
                    <GitBranch className="w-3.5 h-3.5" />
                    <span>View GitHub repo</span>
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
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
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.2 });
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const current = DEMO_REVIEWS[activeIdx];

  const selectReview = (nextIdx, dir = 1) => {
    setDirection(dir);
    setActiveIdx((nextIdx + DEMO_REVIEWS.length) % DEMO_REVIEWS.length);
  };

  useEffect(() => {
    if (!inView || paused || hovered) return undefined;
    const id = window.setInterval(() => {
      setDirection(1);
      setActiveIdx((prev) => (prev + 1) % DEMO_REVIEWS.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [inView, paused, hovered]);

  const bubbleHighlights = [
    { reviewIdx: 0, text: 'Fast sprint', bg: '#2347b8' },
    { reviewIdx: 1, text: '12h saved', bg: '#1c7c4d' },
    { reviewIdx: 3, text: 'Schema live', bg: '#46388a' },
  ];

  return (
    <section ref={sectionRef} id="reviews" className="relative py-16 sm:py-24 px-5 sm:px-8 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...REVEAL_PROPS} className="max-w-3xl mx-auto text-center">
          <MaskHeadline className="font-display font-medium text-[#111318] dark:text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] tracking-[-0.03em]">
            Trusted by launching teams
            <SparkAccent color="#6fd19a" />
          </MaskHeadline>
          <p className="mt-4 mx-auto max-w-xl text-[18px] leading-relaxed text-[#111318]/75 dark:text-white/75">
            Demo client feedback highlighting web performance, automated workflows, and sprint ownership.
          </p>

          {/* Clip-inspired Orbiting Avatar & Micro-Bubble Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {bubbleHighlights.map((item, bIdx) => {
              const rev = DEMO_REVIEWS[item.reviewIdx];
              const isSelected = activeIdx === item.reviewIdx;
              return (
                <motion.button
                  key={rev.id}
                  type="button"
                  onClick={() => selectReview(item.reviewIdx, item.reviewIdx >= activeIdx ? 1 : -1)}
                  animate={inView ? { y: [0, bIdx % 2 === 0 ? -3 : 3, 0] } : { y: 0 }}
                  transition={{ duration: 3.4 + bIdx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                  className={`focus-ring inline-flex items-center gap-2 pl-1.5 pr-3.5 py-1.5 rounded-full transition-transform active:scale-95 ${
                    isSelected
                      ? 'bg-[#ebeff5] text-[#111318] dark:bg-[#1E1F20] dark:text-white'
                      : 'bg-white text-[#111318]/75 hover:text-[#111318] dark:bg-[#141517] dark:text-white/75 dark:hover:text-white'
                  }`}
                >
                  <MinimalAvatar {...rev.avatar} size={28} />
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[14px] text-white font-medium"
                    style={{ backgroundColor: item.bg }}
                  >
                    {item.text}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          {...REVEAL_PROPS}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="mt-10 sm:mt-12 grid lg:grid-cols-[1.15fr_0.85fr] gap-5 items-stretch"
        >
          {/* Left Animated Spotlight Review Card with Minimal Directional Arrow Controls */}
          <ParallaxPlane range={[20, -20]} className="min-w-0 flex">
            <div className="min-w-0 w-full rounded-[28px] bg-white dark:bg-[#141517] p-6 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full ag-dot-live shrink-0"
                    style={{ backgroundColor: current.accent }}
                  />
                  <span className="px-3.5 py-1 rounded-full bg-[#ebeff5] text-[#111318]/85 dark:bg-[#1E1F20] dark:text-white/85 text-[14px]">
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

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => selectReview(activeIdx - 1, -1)}
                    aria-label="Previous review"
                    className="focus-ring w-8 h-8 rounded-full bg-[#ebeff5] text-[#111318]/75 hover:text-[#111318] dark:bg-[#1E1F20] dark:text-white/75 dark:hover:text-white grid place-items-center transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? 'Resume reviews carousel' : 'Pause reviews carousel'}
                    className="focus-ring w-8 h-8 rounded-full bg-[#ebeff5] text-[#111318]/75 hover:text-[#111318] dark:bg-[#1E1F20] dark:text-white/75 dark:hover:text-white grid place-items-center transition-colors"
                  >
                    {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => selectReview(activeIdx + 1, 1)}
                    aria-label="Next review"
                    className="focus-ring w-8 h-8 rounded-full bg-[#ebeff5] text-[#111318]/75 hover:text-[#111318] dark:bg-[#1E1F20] dark:text-white/75 dark:hover:text-white grid place-items-center transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div aria-hidden="true" className="h-1 w-full rounded-full bg-[#ebeff5] dark:bg-[#1E1F20] overflow-hidden">
                <motion.div
                  key={`review-bar-${current.id}-${paused || hovered || !inView ? 'paused' : 'live'}`}
                  initial={{ scaleX: paused || hovered || !inView ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: paused || hovered || !inView ? 0.25 : 5, ease: 'linear' }}
                  className="h-full w-full origin-left rounded-full"
                  style={{ backgroundColor: current.accent }}
                />
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.blockquote
                key={`review-quote-${current.id}`}
                initial={{ opacity: 0.55, x: direction * 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0.4, x: direction * -16 }}
                transition={{ duration: 0.28, ease: FLOW_EASE }}
                className="my-auto"
              >
                <Quote className="w-7 h-7 mb-4 opacity-50" style={{ color: current.accent }} aria-hidden="true" />
                <p className="font-display text-[#111318] dark:text-white text-[18px] sm:text-[24px] font-medium leading-[1.35] tracking-[-0.02em]">
                  “{current.quote}”
                </p>
              </motion.blockquote>
            </AnimatePresence>

            <motion.div
              key={`review-author-${current.id}`}
              initial={{ opacity: 0.75, x: direction * 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.28, ease: FLOW_EASE }}
              className="flex items-center gap-4 pt-2"
            >
              <MinimalAvatar {...current.avatar} size={52} />
              <div className="min-w-0">
                <p className="text-[16px] font-medium text-[#111318] dark:text-white">{current.name}</p>
                <p className="text-[14px] text-[#111318]/65 dark:text-white/65">{current.role}</p>
              </div>
            </motion.div>
          </div>
          </ParallaxPlane>

          {/* Right Reviewer Selector Rail */}
          <ParallaxPlane range={[8, -8]} className="min-w-0 flex">
            <div className="min-w-0 w-full rounded-[28px] bg-white dark:bg-[#141517] p-3 sm:p-4 flex flex-col justify-between gap-2">
            {DEMO_REVIEWS.map((review, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => selectReview(idx, idx >= activeIdx ? 1 : -1)}
                  onMouseEnter={() => selectReview(idx, idx >= activeIdx ? 1 : -1)}
                  className={`relative focus-ring w-full text-left rounded-2xl p-4 flex items-center justify-between gap-4 transition-[transform,background-color] duration-200 ${
                    active ? 'bg-[#ebeff5] dark:bg-[#1E1F20] translate-x-1' : 'hover:bg-[#f4f6fa] dark:hover:bg-[#191b1d]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <MinimalAvatar {...review.avatar} size={44} />
                    <div className="min-w-0">
                      <p className={`text-[16px] font-medium truncate ${active ? 'text-[#111318] dark:text-white' : 'text-[#111318]/70 dark:text-white/70'}`}>
                        {review.name}
                      </p>
                      <p className="text-[14px] text-[#111318]/55 dark:text-white/55 truncate">{review.service}</p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                      active ? 'text-[#111318] dark:text-white translate-x-0.5' : 'text-[#111318]/30 dark:text-white/30'
                    }`}
                  />
                </button>
              );
            })}
          </div>
          </ParallaxPlane>
        </motion.div>
      </div>
    </section>
  );
}

export function Contact({ onBook }) {
  return (
    <footer className="relative py-16 sm:py-20 px-5 sm:px-8 bg-[#f7f8fb] dark:bg-black overflow-x-clip transition-colors duration-300">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...REVEAL_PROPS} className="max-w-3xl mx-auto text-center pb-16 sm:pb-20">
          <MaskHeadline className="font-display font-medium text-[#111318] dark:text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] tracking-[-0.03em]">
            Tell us what you want to build
          </MaskHeadline>
          <p className="mt-4 mx-auto max-w-lg text-[18px] leading-relaxed text-[#111318]/75 dark:text-white/75">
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

        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[14px] text-[#111318]/65 dark:text-white/60">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="text-[#111318] dark:text-white/90 font-medium">© 2026 Nebulyx</span>
            <span>{CONTACT.location}</span>
            <a
              href={`mailto:${CONTACT.email}`}
              className="focus-ring hover:text-[#111318] dark:hover:text-white transition-colors"
            >
              {CONTACT.email}
            </a>
            <a href="/about/" className="focus-ring hover:text-[#111318] dark:hover:text-white transition-colors">
              About Us
            </a>
            <a href="/privacy.html" className="focus-ring hover:text-[#111318] dark:hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="/terms.html" className="focus-ring hover:text-[#111318] dark:hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>

          <SocialIconRow />
        </div>

        {/* Antigravity kinetic wordmark with scroll-driven panoramic rise */}
        <ParallaxPlane range={[34, 0]} scaleRange={[0.93, 1, 1]}>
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
                  transition: { type: 'spring', stiffness: 360, damping: 18 },
                }}
                className="inline-block text-[#111318]/15 hover:text-[#111318] dark:text-white/20 dark:hover:text-white cursor-default transition-colors duration-200"
              >
                {char}
              </motion.span>
            ))}
          </div>
        </div>
        </ParallaxPlane>
      </div>
    </footer>
  );
}
