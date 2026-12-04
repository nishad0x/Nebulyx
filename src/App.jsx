import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import WorldCanvas from './world/WorldCanvas';
import { useWorldScroll } from './world/useWorldScroll';
import { useDepthFlight } from './world/useDepthFlight';
import { worldState } from './world/store';
import './world/quality';
import SiteNav from './components/site/SiteNav';
import ChapterTag from './components/site/ChapterTag';
import ScrollRail from './components/site/ScrollRail';
import { Welcome, About, Services, Process, Work, Studio, Contact } from './components/site/Sections';
import FaqSection from './components/FaqSection';
import ConsultationDrawer from './components/ConsultationDrawer';

export default function App() {
  const chapter = useWorldScroll();
  const [consult, setConsult] = useState(null);
  useDepthFlight();

  useEffect(() => {
    worldState.intro = 1;
  }, []);

  useEffect(() => {
    if (consult === null) worldState.lenis?.start();
    else worldState.lenis?.stop();
  }, [consult]);

  const book = (service = '') => setConsult(service);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (!params.has('book')) return;
    setConsult(params.get('book') || '');
    window.history.replaceState(null, '', window.location.pathname + window.location.hash);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div data-entered="true" className="relative text-[#E3E3E3] antialiased">
        <WorldCanvas />
        <div aria-hidden="true" className="vignette" />
        <SiteNav chapter={chapter} onBook={() => book()} />
        <ChapterTag chapter={chapter} />
        <ScrollRail chapter={chapter} />

        <main>
          <Welcome onBook={() => book()} />
          <About />
          <Services onBookService={book} />
          <Process />
          <Work />
          <Studio />
          <FaqSection />
          <Contact onBook={() => book()} />
        </main>

        {consult !== null && <ConsultationDrawer onClose={() => setConsult(null)} preselectedService={consult} />}
        <div aria-hidden="true" className="grain" />
      </div>
    </MotionConfig>
  );
}
