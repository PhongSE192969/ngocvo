import React from 'react';
import { ArrowUp } from 'lucide-react';
import { HeroKineticFieldCanvas } from '../webgl/HeroKineticFieldCanvas';

export const ManifestoAndFooter: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* SECTION 20: BRAND MANIFESTO */}
      <section
        id="manifesto"
        className="relative surface-black text-white py-24 sm:py-32 overflow-hidden"
      >
        <HeroKineticFieldCanvas mode="black-manifesto" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 text-center space-y-7">
          <span className="inline-block rounded-full bg-[#0000FF] text-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
            The QUẬY Manifesto
          </span>

          <h2 className="hero-mega-title vn-diacritic-safe text-white max-w-4xl mx-auto">
            WE DON&apos;T FOLLOW THE MOOD.{' '}
            <span className="text-[#0000FF] bg-white px-4 py-0.5 rounded-xl inline-block mt-2">
              WE STIR IT UP.
            </span>
          </h2>

          <p className="max-w-2xl mx-auto font-sans-vn text-lg text-white/80 leading-relaxed">
            Every pour of roasted Olong matcha, every layer of cold milk and sea salt cream is
            crafted to challenge routine.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('#interactive-menu')}
              className="btn-editorial btn-blue-on-black"
            >
              <span>EXPLORE THE MENU</span>
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#product-film')}
              className="btn-editorial btn-outline-white"
            >
              <span>WATCH PRODUCT FILM</span>
            </button>
          </div>
        </div>
      </section>

      {/* PURE WHITE PREMIUM FOOTER — SO ORIGINAL BLUE LOGO STANDS OUT NATURALLY (MATCHING HEADER) */}
      <footer className="relative surface-white text-black border-t border-black/10 pt-16 pb-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-black/10">
            <div className="md:col-span-5 space-y-4">
              <a
                href="#hero"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#hero');
                }}
                aria-label="QUẬY Official Logo"
                data-official-logo-slot="footer-reserved-empty"
                className="official-logo-empty-slot"
              >
                <img
                  src="/images/logo/quay-logo-original.png"
                  alt="QUẬY Official Original Blue Logo"
                  width={893}
                  height={567}
                  loading="lazy"
                  className="h-16 sm:h-20 w-auto object-contain"
                />
              </a>
              <p className="font-sans-vn text-sm text-black/70 max-w-sm leading-relaxed">
                DON&apos;T JUST SIP. QUẬY. Bold flavors. Unexpected moments. Crafted to stir things
                up.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0000FF]">
                Signature Collection
              </div>
              <ul className="space-y-1.5 font-sans-vn text-sm text-black/80">
                <li className="vn-diacritic-safe font-medium">QUẬY Matcha</li>
                <li className="font-medium">Lai Cloud</li>
                <li className="font-medium">Peace Matcha</li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0000FF]">
                Olong Matcha &amp; Milk Tea
              </div>
              <ul className="space-y-1.5 font-sans-vn text-sm text-black/80">
                <li>Original &amp; Jasmine Olong Matcha</li>
                <li>Strawberry &amp; Coconut Matcha</li>
                <li>Jasmine &amp; Black Milk Tea</li>
                <li className="text-xs text-black/55 pt-1">Whole milk or oat milk (+$0.75)</li>
              </ul>
            </div>

            <div className="md:col-span-1 flex md:justify-end items-start">
              <button
                type="button"
                onClick={() => scrollTo('#hero')}
                aria-label="Scroll to top"
                className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center hover:bg-[#0000FF] hover:text-white hover:border-[#0000FF] transition-colors"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-black/60">
            <div className="font-wide font-bold text-xl text-black vn-diacritic-safe">
              QUẬY
            </div>
            <div>&copy; {new Date().getFullYear()} QUẬY. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </>
  );
};
