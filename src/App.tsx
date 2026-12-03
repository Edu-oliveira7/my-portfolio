import { useCallback, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IntroOverlay } from './components/IntroOverlay';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Stack } from './components/Stack';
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
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      {showIntro && <IntroOverlay onComplete={handleIntroComplete} />}
      <CustomCursor />
      <Navbar />
      <main className="flex-1 w-full">
        <Hero />
        <Projects />
        <Services />
        <About />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
