import { useCallback, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IntroOverlay } from './components/IntroOverlay';
import { LiquidTransition } from './components/LiquidTransition';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { usePortfolioAnimations } from './hooks/usePortfolioAnimations';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [heroReady, setHeroReady] = useState<boolean>(false);

  usePortfolioAnimations(heroReady);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setHeroReady(true);
  }, []);

  return (
    <div
      data-hero-state={heroReady ? 'ready' : 'pending'}
      className="min-h-screen flex flex-col bg-canvas text-ink"
    >
      {showIntro && <IntroOverlay onComplete={handleIntroComplete} />}
      <CustomCursor />
      <Navbar />
      <main className="flex-1 w-full">
        <div className="relative w-full bg-[#152E96]">
          <div className="sticky top-0 z-[1] w-full">
            <div data-hero-shell className="w-full origin-top will-change-transform">
              <Hero />
            </div>
            <div
              data-hero-veil
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[6] bg-[#0F2373] opacity-0"
            />
          </div>

          <div className="relative z-10 w-full">
            <LiquidTransition />
            <Projects />
          </div>
        </div>
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
