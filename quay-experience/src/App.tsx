import React, { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SiteNav } from './components/SiteNav';
import { ExperienceLoader } from './components/ExperienceLoader';
import { MatchaHero } from './components/MatchaHero';
import { CinematicShowcase } from './components/CinematicShowcase';
import { ProductCollection } from './components/ProductCollection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { BrandStoryFooter } from './components/BrandStoryFooter';
import { CinematicProduct } from './data/cinematicProducts';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [ready, setReady] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<CinematicProduct | null>(null);
  const handleReady = useCallback(() => setReady(true), []);
  const closeProduct = useCallback(() => setSelectedProduct(null), []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.08,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.15,
    });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="site-shell">
      {!ready && <ExperienceLoader onReady={handleReady} />}
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteNav />
      <main id="main-content">
        <MatchaHero />
        <section className="brand-intro" aria-label="Brand introduction">
          <p>Different moods.<br />Different matcha.</p>
          <div>
            <span>Born to be sipped slowly.</span>
            <span>Built to move differently.</span>
          </div>
        </section>
        <CinematicShowcase onOpenProduct={setSelectedProduct} />
        <ProductCollection onOpenProduct={setSelectedProduct} />
        <BrandStoryFooter />
      </main>
      <ProductDetailModal
        product={selectedProduct}
        onClose={closeProduct}
        onChange={setSelectedProduct}
      />
    </div>
  );
};

export default App;
