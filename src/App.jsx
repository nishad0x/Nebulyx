import React, { useEffect, useState } from 'react';
import { MotionConfig, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import SiteNav from './components/site/SiteNav';
import { Welcome, About, Services, Process, Work, Studio, Testimonials, Contact } from './components/site/Sections';
import FaqSection from './components/FaqSection';
import ConsultationDrawer from './components/ConsultationDrawer';
import AboutPage from './components/site/AboutPage';
import ServicePage from './components/site/ServicePage';
import AiCheckPage from './components/site/AiCheckPage';
import { JournalIndex, ArticlePage } from './components/site/JournalPages';
import { SERVICE_PAGES } from './data/servicePages';
import { ARTICLES } from './data/journal';

const SECTION_IDS = ['overview', 'showcase', 'services', 'process', 'tools', 'work', 'reviews', 'faq'];

function GlobalParallaxAura() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -160]);
  const y2 = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [40, -260]);
  const y3 = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [90, -190]);

  return (
    <div aria-hidden="true" className="flow-aura-layer">
      <motion.div style={{ y: y1 }} className="absolute inset-0">
        <div
          className="flow-aura-blob"
          style={{
            width: '48vw',
            height: '48vw',
            maxWidth: 680,
            maxHeight: 680,
            top: '-10%',
            left: '8%',
            backgroundColor: '#4285f4',
          }}
        />
      </motion.div>
      <motion.div style={{ y: y2 }} className="absolute inset-0">
        <div
          className="flow-aura-blob"
          style={{
            width: '44vw',
            height: '44vw',
            maxWidth: 620,
            maxHeight: 620,
            top: '32%',
            right: '-6%',
            animationDelay: '-6s',
            backgroundColor: '#989aff',
          }}
        />
      </motion.div>
      <motion.div style={{ y: y3 }} className="absolute inset-0">
        <div
          className="flow-aura-blob"
          style={{
            width: '42vw',
            height: '42vw',
            maxWidth: 600,
            maxHeight: 600,
            bottom: '6%',
            left: '22%',
            animationDelay: '-11s',
            backgroundColor: '#5e97f6',
          }}
        />
      </motion.div>
    </div>
  );
}

function normalizePath(raw) {
  if (!raw || raw === '/index.html') return '/';
  return raw.endsWith('/') && raw.length > 1 ? raw.slice(0, -1) : raw;
}

function resolveRoute(pathname) {
  const clean = normalizePath(pathname);
  if (clean === '/') return { type: 'home' };
  if (clean === '/about') return { type: 'about' };
  if (clean === '/ai-visibility-check') return { type: 'aicheck' };
  if (clean === '/journal') return { type: 'journal-index' };
  if (clean.startsWith('/journal/')) {
    const slug = clean.slice('/journal/'.length);
    if (ARTICLES.some((a) => a.slug === slug)) return { type: 'journal-article', slug };
  }
  if (clean.startsWith('/services/')) {
    const slug = clean.slice('/services/'.length);
    const match = Object.entries(SERVICE_PAGES).find(([, p]) => p.slug === slug);
    if (match) return { type: 'service', id: match[0] };
  }
  return { type: 'home' };
}

function scrollToHashOrTop(hash) {
  if (hash && hash.length > 1) {
    const id = hash.slice(1);
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

export default function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [activeId, setActiveId] = useState('overview');
  const [consult, setConsult] = useState(null);

  const route = resolveRoute(pathname);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (!params.has('book')) return;
    setConsult(params.get('book') || '');
    params.delete('book');
    const qs = params.toString();
    window.history.replaceState(null, '', window.location.pathname + (qs ? `?${qs}` : '') + window.location.hash);
  }, [pathname]);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
      scrollToHashOrTop(window.location.hash);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Client-side route handling so About Us and Service links work seamlessly in dev & preview modes
  useEffect(() => {
    const onDocClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = e.target instanceof Element ? e.target.closest('a[href]') : null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (
        !href ||
        anchor.target === '_blank' ||
        anchor.hasAttribute('download') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('#')
      ) {
        return;
      }
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === '/privacy.html' || url.pathname === '/terms.html') return;

      e.preventDefault();
      if (url.searchParams.has('book')) {
        setConsult(url.searchParams.get('book') || '');
        return;
      }

      const nextFull = url.pathname + url.search + url.hash;
      const samePath = normalizePath(url.pathname) === normalizePath(window.location.pathname);
      if (!samePath) {
        window.history.pushState(null, '', nextFull);
        setPathname(url.pathname);
      } else if (url.hash) {
        window.history.pushState(null, '', nextFull);
      }
      scrollToHashOrTop(url.hash);
    };

    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  // Active nav indicator for home sections
  useEffect(() => {
    if (route.type !== 'home') return undefined;
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length || typeof IntersectionObserver === 'undefined') return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.1, 0.35, 0.65] }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [route.type]);

  // Reveal [data-io] elements when rendering sub-pages via client routing
  useEffect(() => {
    if (route.type === 'home') {
      document.documentElement.classList.remove('js-io');
      return undefined;
    }
    const els = [...document.querySelectorAll('[data-io]')];
    if (!els.length) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }

    const vh = window.innerHeight;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 1.15 && r.bottom > 0) el.classList.add('is-in');
    });
    document.documentElement.classList.add('js-io');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -6% 0px' }
    );

    els.forEach((el) => {
      if (!el.classList.contains('is-in')) io.observe(el);
    });

    return () => {
      io.disconnect();
      document.documentElement.classList.remove('js-io');
    };
  }, [route.type, pathname]);

  const book = (service = '') => setConsult(service);

  const renderPage = () => {
    switch (route.type) {
      case 'about':
        return <AboutPage onBook={() => book()} />;
      case 'service':
        return <ServicePage id={route.id} onBook={book} />;
      case 'aicheck':
        return <AiCheckPage />;
      case 'journal-index':
        return <JournalIndex />;
      case 'journal-article':
        return <ArticlePage slug={route.slug} />;
      default:
        return (
          <div className="relative min-h-screen bg-[#f7f8fb] text-[#111318] dark:bg-black dark:text-white font-sans antialiased overflow-x-clip">
            {/* Google Flow Ambient Optical Circles with Multi-Plane Scroll Parallax */}
            <GlobalParallaxAura />

            <SiteNav activeId={activeId} onBook={() => book()} />

            <main className="relative z-10 overflow-x-clip">
              <Welcome onBook={() => book()} />
              <About />
              <Services onBookService={book} />
              <Process />
              <Work />
              <Studio onBookService={book} />
              <Testimonials />
              <FaqSection />
              <Contact onBook={() => book()} />
            </main>
          </div>
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      {renderPage()}
      {consult !== null && (
        <ConsultationDrawer onClose={() => setConsult(null)} preselectedService={consult} />
      )}
    </MotionConfig>
  );
}
