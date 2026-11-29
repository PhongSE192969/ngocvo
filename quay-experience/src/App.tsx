import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrinkProduct } from './data/menuData';
import { Navbar } from './components/Navbar';
import { CinematicHero } from './components/CinematicHero';
import { BrandStatement } from './components/BrandStatement';
import { SignatureCampaign } from './components/SignatureCampaign';
import { MatchaCollection } from './components/MatchaCollection';
import { MilkTeaCollection } from './components/MilkTeaCollection';
import { CinematicFilmSection } from './components/CinematicFilmSection';
import { FoodCollection } from './components/FoodCollection';
import { InteractiveMenu } from './components/InteractiveMenu';
import { ManifestoAndFooter } from './components/ManifestoAndFooter';
import { ProductLightboxModal } from './components/ProductLightboxModal';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [inspectedProduct, setInspectedProduct] = useState<DrinkProduct | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-black text-white overflow-x-hidden selection:bg-[#0000FF] selection:text-white">
      {/* 1. Premium Navigation (with Dedicated Empty Official Logo Slot) */}
      <Navbar />

      <main>
        {/* 2. Cinematic Hero */}
        <CinematicHero />

        {/* 3. QUẬY Brand Statement */}
        <BrandStatement />

        {/* 4. Signature Product Campaign (THE QUẬY SIGNATURES) */}
        <SignatureCampaign onInspectProduct={setInspectedProduct} />

        {/* 5. Olong Matcha Collection */}
        <MatchaCollection onInspectProduct={setInspectedProduct} />

        {/* 6. Milk Tea Collection */}
        <MilkTeaCollection onInspectProduct={setInspectedProduct} />

        {/* 7. Cinematic Product Film Experience & Interactive Media Gallery */}
        <CinematicFilmSection onInspectProduct={setInspectedProduct} />

        {/* 8. Food Collection (Restrained Editable Archive System) */}
        <FoodCollection />

        {/* 9. Interactive Menu Index */}
        <InteractiveMenu onInspectProduct={setInspectedProduct} />

        {/* 10. Brand Manifesto, 11. Final Campaign CTA & 12. Premium Footer */}
        <ManifestoAndFooter />
      </main>

      {/* Campaign Lookbook Lightbox Modal */}
      <ProductLightboxModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
      />
    </div>
  );
};

export default App;
