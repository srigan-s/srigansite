'use client';

import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import { AsciiRobotLanding } from './AsciiRobotLanding';
import { ExperienceSection } from './ExperienceSection';
import { Footer } from './Footer';
import { CircuitBackground } from './GridHoverBackground';
import { Header } from './Header';
import { Hero } from './Hero';
import { ProjectsSection } from './ProjectsSection';
import { SkillsSection } from './SkillsSection';

const INTRO_SESSION_KEY = 'srigan-portfolio-intro-complete';
const sectionLinks = ['#portfolio', '#experience', '#projects', '#skills', '#github'];

export function PortfolioPage() {
  const [revealed, setRevealed] = useState<boolean | null>(null);
  const [introExited, setIntroExited] = useState(false);

  useEffect(() => {
    let introWasCompleted = false;

    try {
      introWasCompleted = window.sessionStorage.getItem(INTRO_SESSION_KEY) === 'true';
    } catch {
      // Storage can be unavailable in strict privacy modes; replaying the intro is a safe fallback.
    }

    // Section links should open the content directly, including project-page returns.
    introWasCompleted ||= sectionLinks.includes(window.location.hash);
    document.documentElement.toggleAttribute('data-skip-intro', introWasCompleted);

    setIntroExited(introWasCompleted);
    setRevealed(introWasCompleted);
  }, []);

  useEffect(() => {
    if (!revealed || !window.location.hash) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [revealed]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = introExited ? previousOverflow : 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [introExited]);

  const revealPortfolio = () => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // The page can still reveal normally when storage is unavailable.
    }

    setRevealed(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="page-shell" id="home">
        {/* Hide the exported intro before first paint on return visits and deep links. */}
        <script dangerouslySetInnerHTML={{ __html: `(() => {
          let skip = ${JSON.stringify(sectionLinks)}.includes(location.hash);
          try { skip ||= sessionStorage.getItem('${INTRO_SESSION_KEY}') === 'true'; } catch {}
          document.documentElement.toggleAttribute('data-skip-intro', skip);
        })();` }} />
        <CircuitBackground visible={revealed === true} />
        {!introExited && (
          <AnimatePresence onExitComplete={() => setIntroExited(true)}>
            {!revealed && <AsciiRobotLanding onComplete={revealPortfolio} />}
          </AnimatePresence>
        )}
        {revealed === true ? (
          <div className="portfolio-site">
            <Header />
            <main>
              <Hero />
              <ExperienceSection />
              <ProjectsSection />
              <SkillsSection />
            </main>
            <Footer />
          </div>
        ) : null}
      </div>
    </MotionConfig>
  );
}
