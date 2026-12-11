import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import SiteNav from './components/site/SiteNav';
import { Welcome, About, Services, Process, Work, Studio, Testimonials, Contact } from './components/site/Sections';
import FaqSection from './components/FaqSection';
import ConsultationDrawer from './components/ConsultationDrawer';

const SECTION_IDS = ['overview', 'showcase', 'services', 'process', 'tools', 'work', 'reviews', 'faq'];

export default function App() {
  const [activeId, setActiveId] = useState('overview');
  const [consult, setConsult] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (!params.has('book')) return;
    setConsult(params.get('book') || '');
    params.delete('book');
    const qs = params.toString();
    window.history.replaceState(null, '', window.location.pathname + (qs ? `?${qs}` : '') + window.location.hash);
  }, []);

  useEffect(() => {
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
  }, []);

  const book = (service = '') => setConsult(service);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-black text-white font-sans antialiased overflow-x-clip">
        {/* Google Flow Ambient Optical Circles (Flat Fills + Gaussian Blur, Zero Gradients) */}
        <div aria-hidden="true" className="flow-aura-layer">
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
        </div>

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

        {consult !== null && (
          <ConsultationDrawer onClose={() => setConsult(null)} preselectedService={consult} />
        )}
      </div>
    </MotionConfig>
  );
}
