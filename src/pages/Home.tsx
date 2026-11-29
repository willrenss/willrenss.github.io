import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { About, Contact, Education, Experience, Hero, Skills, Stats, TechRibbon } from '../sections/Sections';
import { Work } from '../sections/Work';

export function Home() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) requestAnimationFrame(() => el.scrollIntoView());
  }, [hash]);

  return (
    <main id="main">
      <Hero />
      <TechRibbon />
      <Stats />
      <About />
      <Work />
      <Experience />
      <Education />
      <Skills />
      <Contact />
    </main>
  );
}
