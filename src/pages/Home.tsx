import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToSection } from '../scroll';
import { About, Contact, Education, Experience, Hero, Skills, Stats, TechRibbon } from '../sections/Sections';
import { Work } from '../sections/Work';

export function Home() {
  const location = useLocation();
  const section = (location.state as { section?: string } | null)?.section ?? location.hash.slice(1);
  useEffect(() => {
    if (!section) return;
    // Arriving from a project page (or an old /#section link): jump to the section, keep the URL clean.
    requestAnimationFrame(() => scrollToSection(section, false));
    if (location.hash) history.replaceState(history.state, '', location.pathname);
  }, [section, location.key, location.hash, location.pathname]);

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
