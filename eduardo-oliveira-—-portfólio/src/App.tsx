import { useCallback, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IntroOverlay } from './components/IntroOverlay';
import { Navbar } from './components/Navbar';
import { Process } from './components/Process';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Stack } from './components/Stack';
import { usePortfolioAnimations } from './hooks/usePortfolioAnimations';

const INTRO_STORAGE_KEY = 'eo_portfolio_intro_seen';

function hasSeenIntroInSession(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => !hasSeenIntroInSession());
  const [heroReady, setHeroReady] = useState<boolean>(() => hasSeenIntroInSession());

  usePortfolioAnimations(heroReady);

  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setShowIntro(false);
    setHeroReady(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0A2540]">
      {showIntro && <IntroOverlay onComplete={handleIntroComplete} />}
      <CustomCursor />
      <Navbar />
      <main className="flex-1 w-full">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Process />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
