import React from 'react';
import { NebulyxLogo } from './Brand';
import { SERVICES_DATA } from '../../data/services';
import { SERVICE_PAGES, PROCESS_STEPS } from '../../data/servicePages';
import { CONTACT } from '../../data/contact';
import { SocialIconRow } from './SocialLinks';
import MinimalAvatar from './MinimalAvatar';
import ServiceVisual from './ServiceVisual';
import ThemeToggle from './ThemeToggle';
import { servicePath } from './ServicePage';
import { IO_SCRIPT, delay, BgShape, Check, StepIcon } from './labs';

const ink = 'text-[color:var(--sp-ink)]';
const muted = 'text-[color:var(--sp-muted)]';
const link = 'text-[color:var(--sp-accent-ink)] underline decoration-[color:var(--sp-line-strong)] underline-offset-4 hover:decoration-current';
const h2 = `font-display font-medium ${ink} text-[clamp(1.9rem,3.8vw,3.05rem)] leading-[1.12] tracking-[-0.015em]`;
const navLink = 'focus-ring transition-colors';
const footLink = 'focus-ring transition-colors hover:text-[color:var(--sp-ink)]';

export const ABOUT_PATH = '/about/';

const STORY_MILESTONES = [
  {
    phase: 'The problem we saw',
    accent: '#4285f4',
    text: 'Founders were hiring one shop for brand design, another developer for code, a freelancer for automations, and an SEO consultant — losing weeks just keeping vendors aligned.',
  },
  {
    phase: 'What we built instead',
    accent: '#989aff',
    text: 'We united custom web engineering, workflow automation, and AI answer-engine clarity inside one studio team where scope, deadlines, and ownership are transparent from day one.',
  },
  {
    phase: 'Where we are today',
    accent: '#6fd19a',
    text: 'Across shipped sprints spanning SaaS, security data, AI tools, and D2C brands, every project leaves with full code and account ownership in the client’s hands.',
  },
];

const PRINCIPLES = [
  ['One team, one plan', 'Design, engineering, AI and growth sit in the same team, so nothing gets lost between agencies and you deal with one point of contact.'],
  ['A written price before work starts', 'Every project begins with a short call and a written scope, timeline and price. Nothing starts until you approve it.'],
  ['Progress you can see every week', 'We work in short cycles and show you working results every week, so you can steer early instead of waiting for a big reveal.'],
  ['You own everything', 'Code, domains, accounts and content are set up in your name. You can keep working with us, take it in-house or move to another team.'],
  ['Built to be found', 'Sites are fast, readable by search engines and AI assistants from the first page view, and measured cleanly.'],
  ['Honest about what AI can do', 'We use AI where it saves real time, keep a person in charge of edge cases, and never promise magic rankings.'],
];

const FOUNDERS = [
  {
    name: CONTACT.founder,
    alias: CONTACT.founderAlias,
    role: 'Founder',
    department: 'Engineering & Technology',
    tone: 'is-primary',
    avatar: { variant: 'blue', hair: 'parted', glasses: true },
    meta: 'Chandigarh, IN · 6+ yrs Web & AI Systems (Demo)',
    emailDemo: 'sonu@nebulyx.live (demo)',
    bio: 'Leads technical architecture, full-stack engineering and AI workflow systems. Saw how slow legacy templates and disconnected scripts hurt early teams, so Sonu designs unified product codebases built for speed, automation, and AI search visibility.',
    leads: ['Engineering & Technology', 'AI Automations', 'Architecture & Brand'],
    link: { href: '/#work', label: 'Explore selected work →' },
    signature: true,
  },
  {
    name: CONTACT.coFounder,
    role: 'Co-founder',
    department: 'Client Relationship',
    tone: 'is-secondary',
    avatar: { variant: 'iris', hair: 'swept', glasses: false },
    meta: 'Global Client Partner · Discovery & Growth (Demo)',
    emailDemo: 'hari@nebulyx.live (demo)',
    bio: 'Leads client relationships, scoping strategy and launch growth alignment. Experienced firsthand how vague timelines frustrate founders, so Hari runs clear weekly discovery loops and turns launches into sustainable client outcomes.',
    leads: ['Client Relationship', 'Discovery & Scoping', 'Growth Strategy'],
    link: { href: '/?book=', label: 'Book a scoping call →' },
  },
  {
    name: CONTACT.secondCoFounder,
    role: 'Co-founder',
    department: 'Operations & Management',
    tone: 'is-tertiary',
    avatar: { variant: 'mint', hair: 'short', glasses: false },
    meta: 'Chandigarh, IN · Delivery & Operations Lead (Demo)',
    emailDemo: 'nishad@nebulyx.live (demo)',
    bio: 'Leads studio operations, sprint scheduling and handover governance. Focused on eliminating agency bottlenecks through disciplined weekly QA, documentation, and smooth repository and domain handovers.',
    leads: ['Operations & Management', 'Sprint Delivery', 'QA & Handover'],
    link: { href: '/#process', label: 'See how sprints ship →' },
  },
];

const STUDIO_DETAILS = [
  { label: 'Studio Base', value: 'Chandigarh, India · Remote sprints worldwide' },
  { label: 'Delivery Model', value: 'Senior engineering, AI automation & sprint handover' },
  { label: 'Response Commitment', value: 'Reply within 1 business day · Mon–Sat (demo)' },
  { label: 'Direct Desk', value: CONTACT.email },
  { label: 'Sprint Structure', value: 'Fixed timeline, written scope & weekly Friday previews' },
  { label: 'Ownership Policy', value: '100% repository, DNS & ad account handover' },
];

const SIGNATURE_PATHS = [
  'M12 104C60 104 100 101 128 99',
  'M198 32C192 18 166 16 158 30C150 44 168 54 180 62C194 72 198 92 182 104C168 114 140 112 128 99',
  'M224 16C223 52 218 94 208 142',
  'M262 28C248 44 236 56 224 65C238 68 248 82 254 100',
  'M262 100L266 80M266 87C270 80 276 79 281 83',
  'M298 82C289 80 284 92 289 98C295 103 304 95 302 87C301 82 297 80 294 82',
  'M330 85C324 79 313 83 313 92C313 100 323 102 330 96',
  'M344 58L337 100M356 80L341 91L357 100C372 99 392 96 414 94',
];

function SignatureMark() {
  return (
    <svg viewBox="0 0 430 150" role="img" aria-label="Signature: SKROCK" className="sig-draw shrink-0 w-[120px] sm:w-[140px] h-auto -mb-2" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
      <g transform="translate(24 0) skewX(-12)">
        {SIGNATURE_PATHS.map((d, i) => <path key={d} d={d} pathLength="1" style={{ '--sd': `${(0.5 + i * 0.16).toFixed(2)}s` }} />)}
      </g>
      <circle cx="426" cy="94" r="3" fill="currentColor" stroke="none" className="sig-dot" />
    </svg>
  );
}

export default function AboutPage({ onBook }) {
  const handleBookClick = (e) => {
    if (!onBook) return;
    e.preventDefault();
    onBook();
  };

  return (
    <div className="service-page min-h-[100svh] antialiased" data-tone="dark">
      <script dangerouslySetInnerHTML={{ __html: IO_SCRIPT }} />
      <header data-header data-surface="dark" className="sp-header">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 h-[68px] flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-4">
          <a href="/" aria-label="Nebulyx home" className="focus-ring justify-self-start"><NebulyxLogo /></a>
          <nav aria-label="Main" className="hidden md:flex justify-self-center items-center gap-0.5 rounded-full bg-[#ebeff5] dark:bg-[#161718] p-1 text-[14px] transition-colors">
            <a href="/#services" className={`${navLink} px-3.5 py-1.5 rounded-full text-[#111318]/70 hover:text-[#111318] hover:bg-black/[0.04] dark:text-white/70 dark:hover:text-white dark:hover:bg-white/[0.06]`}>Services</a>
            <a href="/#process" className={`${navLink} px-3.5 py-1.5 rounded-full text-[#111318]/70 hover:text-[#111318] hover:bg-black/[0.04] dark:text-white/70 dark:hover:text-white dark:hover:bg-white/[0.06]`}>Process</a>
            <a href="/#work" className={`${navLink} px-3.5 py-1.5 rounded-full text-[#111318]/70 hover:text-[#111318] hover:bg-black/[0.04] dark:text-white/70 dark:hover:text-white dark:hover:bg-white/[0.06]`}>Work</a>
            <a href="/#faq" className={`${navLink} px-3.5 py-1.5 rounded-full text-[#111318]/70 hover:text-[#111318] hover:bg-black/[0.04] dark:text-white/70 dark:hover:text-white dark:hover:bg-white/[0.06]`}>FAQ</a>
            <a href={ABOUT_PATH} aria-current="page" className={`${navLink} px-3.5 py-1.5 rounded-full bg-white text-[#111318] dark:bg-white/[0.14] dark:text-white`}>About Us</a>
          </nav>
          <div className="flex justify-self-end items-center gap-2">
            <ThemeToggle />
            <a href="/?book=" onClick={handleBookClick} className="sp-btn sp-btn-light h-10 px-5 text-[14px]">Book a call</a>
            <details className="md:hidden relative">
              <summary className="list-none cursor-pointer focus-ring px-3.5 py-2 rounded-full bg-[#ebeff5] dark:bg-[#161718] text-[14px] text-[#111318] dark:text-white font-medium select-none">
                Menu
              </summary>
              <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white dark:bg-[#161718] p-2 flex flex-col gap-1 z-50 shadow-[0_18px_48px_rgba(17,19,24,0.12)] dark:shadow-none">
                <a href="/#services" className="px-3.5 py-2 rounded-xl text-[14px] text-[#111318]/80 hover:bg-[#ebeff5] hover:text-[#111318] dark:text-white/80 dark:hover:bg-white/[0.06] dark:hover:text-white">Services</a>
                <a href="/#process" className="px-3.5 py-2 rounded-xl text-[14px] text-[#111318]/80 hover:bg-[#ebeff5] hover:text-[#111318] dark:text-white/80 dark:hover:bg-white/[0.06] dark:hover:text-white">Process</a>
                <a href="/#work" className="px-3.5 py-2 rounded-xl text-[14px] text-[#111318]/80 hover:bg-[#ebeff5] hover:text-[#111318] dark:text-white/80 dark:hover:bg-white/[0.06] dark:hover:text-white">Work</a>
                <a href="/#faq" className="px-3.5 py-2 rounded-xl text-[14px] text-[#111318]/80 hover:bg-[#ebeff5] hover:text-[#111318] dark:text-white/80 dark:hover:bg-white/[0.06] dark:hover:text-white">FAQ</a>
                <a href="/" className="px-3.5 py-2 rounded-xl text-[14px] text-[#111318]/80 hover:bg-[#ebeff5] hover:text-[#111318] dark:text-white/80 dark:hover:bg-white/[0.06] dark:hover:text-white">Home</a>
              </div>
            </details>
          </div>
        </div>
      </header>

      <div className="sp-hero-band sp-hero-band--full">
        <div data-hero className="sp-hero-sentinel" aria-hidden="true" />
        <BgShape color="rgba(66,133,244,0.16)" style={{ '--s': '480px', left: '8%', top: '60px' }} d="0.2s" />
        <BgShape color="rgba(186,139,252,0.12)" style={{ '--s': '440px', right: '-40px', top: '40px' }} d="0.35s" />
        <section className="relative mx-auto max-w-[1200px] px-5 sm:px-8 pt-16 sm:pt-24 pb-24 text-center">
          <nav aria-label="Breadcrumb" className="text-[14px] text-[#111318]/55 dark:text-white/55">
            <ol className="flex flex-wrap justify-center gap-2">
              <li><a href="/" className="focus-ring hover:text-[#111318] dark:hover:text-white">Home</a> /</li>
              <li aria-current="page" className="text-[#111318]/85 dark:text-white/85">About Us</li>
            </ol>
          </nav>
          <h1 className="mt-6 mx-auto max-w-4xl font-display font-medium text-[#111318] dark:text-white text-[clamp(2.5rem,6vw,4.65rem)] leading-[1.08] tracking-[-0.02em]">About Us</h1>
          <p className="mt-6 mx-auto max-w-2xl text-[18px] leading-relaxed text-[#111318]/75 dark:text-white/75">
            Nebulyx is a founder-led studio based in {CONTACT.location}. We saw how fragmented launches slow teams down, so we combined web engineering, AI automation and growth inside one focused team.
          </p>
        </section>
      </div>

      <main className="relative">
        {/* Our Story: Origin & Real-World Problems Solved */}
        <section className="px-5 sm:px-8 py-14 sm:py-20">
          <div className="mx-auto max-w-[1200px] grid lg:grid-cols-[0.9fr_1.1fr] gap-8 sm:gap-12 items-start">
            <div data-io>
              <h2 className={h2}>How Nebulyx started</h2>
              <p className="mt-5 text-[18px] leading-relaxed text-[#111318]/80 dark:text-white/80">
                Before Nebulyx, we kept seeing the same real-world bottlenecks across early startups and scaling teams: brilliant products slowed down by five disconnected vendors, generic websites that failed to explain what the company built, and operational staff losing hours daily to manual copy-paste workflows.
              </p>
              <p className="mt-4 text-[16px] leading-relaxed text-[#111318]/70 dark:text-white/70">
                So Sonu, S Hariharan and Nishad teamed up to run launches differently (demo story): one technical engineering partner, one client-relationship partner, and one operations lead working together in transparent fixed sprints — leaving every founder with software they fully own.
              </p>
            </div>

            <div className="space-y-4">
              {STORY_MILESTONES.map((step, idx) => (
                <div
                  key={step.phase}
                  className="sp-card p-6 sm:p-7"
                  data-io
                  style={delay(idx, 0.1)}
                >
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 rounded-full ag-dot-live shrink-0"
                      style={{ backgroundColor: step.accent }}
                    />
                    <h3 className={`font-sans text-[19px] font-normal leading-snug ${ink}`}>{step.phase}</h3>
                  </div>
                  <p className="mt-2.5 text-[16px] leading-relaxed text-[#111318]/75 dark:text-white/75">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founders & Profile Avatars */}
        <section className="py-16 sm:py-24 px-5 sm:px-8">
          <div className="mx-auto max-w-[1200px]">
            <div className="max-w-2xl mx-auto text-center" data-io>
              <h2 className={h2}>Meet the founders</h2>
              <p className="mt-4 text-[18px] leading-relaxed text-[#111318]/75 dark:text-white/75">
                One founder and two co-founders leading engineering, client partnerships and studio operations.
              </p>
            </div>

            <ul className="mt-12 grid md:grid-cols-3 gap-5">
              {FOUNDERS.map((f, i) => (
                <li key={f.name} className={`founder-card sp-card overflow-hidden flex flex-col ${f.tone}`} data-io style={delay(i, 0.1)}>
                  <div className="founder-band relative h-32">
                    <span aria-hidden="true" className="founder-aurora-clip"><span className="founder-aurora" /></span>
                    <span className="absolute right-6 top-5 px-3 py-1 rounded-full bg-white/85 text-[#111318] dark:bg-black/35 dark:text-white/90 text-[14px]">{f.role}</span>
                    <span className="founder-badge-wrap absolute left-7 -bottom-10">
                      <MinimalAvatar {...f.avatar} size={74} />
                    </span>
                  </div>
                  <div className="px-7 pt-14 pb-8 flex flex-col flex-1">
                    <p className={`font-sans text-[21px] font-normal leading-tight ${ink}`}>{f.name}</p>
                    <p className="mt-1 text-[14px] font-normal text-[#2b5cd9] dark:text-[#989aff]">{f.role} ({f.department})</p>
                    <p className="mt-1 text-[14px] text-[#111318]/55 dark:text-white/55">{f.meta}{f.alias ? ` · ${f.alias}` : ''}</p>
                    <p className="mt-4 text-[16px] leading-relaxed text-[#111318]/75 dark:text-white/75">{f.bio}</p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {f.leads.map((l) => (
                        <li key={l} className={`founder-tag px-3.5 py-1.5 rounded-full text-[14px] ${ink}`}>{l}</li>
                      ))}
                    </ul>

                    <p className="mt-4 text-[14px] text-[#111318]/60 dark:text-white/60">{f.emailDemo}</p>

                    <div className="mt-auto pt-6 flex items-end justify-between gap-4">
                      {f.link ? <a href={f.link.href} className={`whitespace-nowrap text-[14px] ${link}`}>{f.link.label}</a> : <span />}
                      {f.signature && <SignatureMark />}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Studio Principles */}
        <section className="relative py-16 sm:py-24 px-5 sm:px-8">
          <BgShape color="rgba(66, 133, 244, 0.14)" style={{ '--s': '520px', left: '-120px', top: '-20px' }} />
          <div className="relative mx-auto max-w-[1200px]">
            <h2 className={`${h2} text-center`} data-io>How we work</h2>
            <ul className="mt-12 sp-card p-7 sm:p-10 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PRINCIPLES.map(([title, text], i) => (
                <li key={title} data-io style={delay(i, 0.06)}>
                  <p className={`flex items-start gap-3 font-sans font-normal text-[19px] leading-snug ${ink}`}><Check /><span>{title}</span></p>
                  <p className="mt-2.5 text-[16px] leading-relaxed text-[#111318]/75 dark:text-white/75">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Delivery Steps */}
        <section className="py-16 sm:py-24 px-5 sm:px-8">
          <div className="mx-auto max-w-[1200px]">
            <h2 className={`${h2} text-center`} data-io>From first call to handover</h2>
            <div className="sp-steps mt-14" data-io>
              <div className="sp-rail" aria-hidden="true" />
              <ol className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {PROCESS_STEPS.map((step, i) => (
                  <li key={step.key} data-io style={delay(i, 0.14)}>
                    <StepIcon step={step} />
                    <p className={`mt-6 font-sans text-[21px] font-normal ${ink}`}>{step.key}</p>
                    <p className="mt-1 text-[16px] text-[#111318]/85 dark:text-white/85">{step.line}</p>
                    <p className="mt-2 text-[16px] leading-relaxed text-[#111318]/65 dark:text-white/65">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Studio Services Overview */}
        <section className="py-16 sm:py-24 px-5 sm:px-8">
          <div className="mx-auto max-w-[1200px]">
            <div className="flex flex-wrap items-end justify-between gap-6" data-io>
              <h2 className={h2}>What we build</h2>
              <a href="/#services" className={`text-[14px] ${link}`}>See all disciplines →</a>
            </div>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICES_DATA.slice(0, 3).map((s, i) => (
                <a key={s.id} href={servicePath(SERVICE_PAGES[s.id].slug)} className="sp-card focus-ring flex flex-col p-5" data-io style={delay(i, 0.08)}>
                  <div className="sp-mini"><ServiceVisual id={s.id} /></div>
                  <span className={`mt-5 block font-sans font-normal text-[21px] leading-tight ${ink}`}>{s.title}</span>
                  <span className="mt-2 block text-[16px] leading-snug text-[#111318]/75 dark:text-white/75">{s.tagline}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Studio Details & Contact Card */}
        <section className="py-12 sm:py-16 px-5 sm:px-8">
          <div className="mx-auto max-w-[1200px] sp-card p-7 sm:p-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center" data-io>
            <div className="grid sm:grid-cols-2 gap-6">
              {STUDIO_DETAILS.map((item) => (
                <div key={item.label}>
                  <p className="text-[14px] text-[#2b5cd9] dark:text-[#989aff]">{item.label}</p>
                  <p className={`mt-1 text-[16px] ${ink}`}>{item.value}</p>
                </div>
              ))}
            </div>
            <div className="lg:text-right flex flex-col lg:items-end gap-4">
              <p className="text-[16px] text-[#111318]/80 dark:text-white/80">Connect with Nebulyx</p>
              <SocialIconRow />
              <a href="/?book=" onClick={handleBookClick} className="sp-btn h-11 px-6 text-[14px]">Book a scoping call</a>
            </div>
          </div>
        </section>
      </main>

      <footer className={`mx-auto max-w-[1200px] px-5 sm:px-8 py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[14px] ${muted}`}>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="text-[#111318] dark:text-white/90">© 2026 Nebulyx</span>
          <span>{CONTACT.location}</span>
          <a href={`mailto:${CONTACT.email}`} className={footLink}>{CONTACT.email}</a>
          <a href="/privacy.html" className={footLink}>Privacy</a>
          <a href="/terms.html" className={footLink}>Terms</a>
        </div>
        <SocialIconRow />
      </footer>
    </div>
  );
}
