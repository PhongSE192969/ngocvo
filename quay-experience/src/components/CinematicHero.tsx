import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, Pause, ArrowDownRight } from 'lucide-react';
import { HeroKineticFieldCanvas } from '../webgl/HeroKineticFieldCanvas';

export const CinematicHero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal-line',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.1,
        }
      );

      gsap.fromTo(
        '.hero-film-stage',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: 'power3.out',
          delay: 0.18,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full surface-blue overflow-hidden flex flex-col justify-between pt-28 sm:pt-32 lg:pt-36 pb-10"
    >
      {/* Silky Electric-Blue (#0000FF) WebGL Studio Backdrop */}
      <HeroKineticFieldCanvas mode="blue-hero" />

      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-10 my-auto py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14">
          {/* Left: Bold Fashion Campaign Typography */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            <div className="hero-reveal-line inline-flex items-center gap-2.5 rounded-full bg-white text-black px-4 py-1.5 text-xs font-bold tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-[#0000FF]" />
              <span>CAMPAIGN 01 &bull; FASHION-FORWARD F&amp;B</span>
            </div>

            <h1 className="hero-mega-title vn-diacritic-safe text-white">
              <span className="hero-reveal-line block">DON&apos;T JUST SIP.</span>
              <span className="hero-reveal-line inline-block bg-black text-white px-5 py-1 rounded-2xl mt-2 border border-white/25">
                QUẬY.
              </span>
            </h1>

            <p className="hero-reveal-line max-w-xl font-sans-vn text-lg sm:text-xl text-white/95 leading-relaxed font-normal">
              Bold flavors. Unexpected moments. Crafted to stir things up.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-reveal-line pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('#interactive-menu')}
                className="btn-editorial btn-white-on-blue"
              >
                <span>EXPLORE THE MENU</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#signatures')}
                className="btn-editorial btn-outline-white bg-black/25 backdrop-blur-sm"
              >
                <span>DISCOVER QUẬY</span>
              </button>
            </div>
          </div>

          {/* Right: Ergonomically Proportioned Flagship Commercial Product Film */}
          <div className="lg:col-span-5">
            <div className="hero-film-stage relative w-full max-w-[400px] lg:max-w-[420px] mx-auto aspect-[4/5] rounded-2xl overflow-hidden bg-black border border-white/20 shadow-[0_28px_80px_rgba(0,0,0,0.6)]">
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="/images/products/quay-matcha.png"
                className="w-full h-full object-cover object-center"
              >
                <source src="/videos/quay-matcha-rotation.webm" type="video/webm" />
                <source src="/videos/quay-matcha-rotation.mp4" type="video/mp4" />
              </video>

              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.82) 100%)',
                }}
              />

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                <div>
                  <div className="font-sans-vn text-[11px] font-semibold uppercase tracking-widest text-white/75">
                    Signature Look 01
                  </div>
                  <div className="font-wide font-bold text-lg text-white vn-diacritic-safe">
                    QUẬY Matcha
                  </div>
                  <div className="font-sans-vn text-xs text-white/85 mt-0.5">
                    Olong matcha, milk, sea salt cream.
                  </div>
                </div>

                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label={isPlaying ? 'Pause product video' : 'Play product video'}
                  className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-[#0000FF] hover:text-white transition-colors shrink-0"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Bottom Editorial Anchor Bar */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-10 pt-6 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans-vn text-white/90">
        <div>
          <span className="font-bold text-white">01 / SIGNATURES</span> &mdash; QUẬY Matcha, Lai Cloud, Peace Matcha
        </div>
        <div>
          <span className="font-bold text-white">02 / OLONG MATCHA</span> &mdash; Original, Jasmine, Strawberry, Coconut
        </div>
        <div className="sm:text-right">
          <span className="font-bold text-white">MILK OPTIONS</span> &mdash; Whole Milk or Oat Milk (+$0.75)
        </div>
      </div>
    </section>
  );
};
