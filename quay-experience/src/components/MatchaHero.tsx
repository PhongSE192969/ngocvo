import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { HeroKineticFieldCanvas } from '../webgl/HeroKineticFieldCanvas';

gsap.registerPlugin(ScrollTrigger);

export const MatchaHero: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);
  const cupRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!rootRef.current || !cupRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-line > span', { yPercent: 115 }, {
        yPercent: 0,
        duration: 1.15,
        ease: 'power4.out',
        stagger: 0.09,
        delay: 0.1,
      });
      gsap.fromTo(cupRef.current, { yPercent: 20, rotate: -4, scale: 0.82, opacity: 0 }, {
        yPercent: 0,
        rotate: 0,
        scale: 1,
        opacity: 1,
        duration: 1.35,
        delay: 0.18,
        ease: 'expo.out',
      });
      gsap.to(cupRef.current, {
        yPercent: 28,
        rotate: 5,
        scale: 0.84,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
      gsap.to('.hero-type', {
        yPercent: -14,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }, rootRef);

    const xTo = gsap.quickTo(cupRef.current, 'x', { duration: 0.8, ease: 'power3.out' });
    const rotateTo = gsap.quickTo(cupRef.current, 'rotation', { duration: 0.8, ease: 'power3.out' });
    const handlePointer = (event: PointerEvent) => {
      const offset = event.clientX / window.innerWidth - 0.5;
      xTo(offset * 34);
      rotateTo(offset * 3);
    };
    window.addEventListener('pointermove', handlePointer, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointer);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={rootRef} id="top" className="matcha-hero" aria-labelledby="hero-title">
      <HeroKineticFieldCanvas className="hero-webgl" />
      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />

      <div className="hero-kicker">Oolong ritual · Canadian energy</div>
      <h1 id="hero-title" className="hero-type">
        <span className="hero-line"><span>Not your</span></span>
        <span className="hero-line hero-line-accent"><span>average</span></span>
        <span className="hero-line"><span>matcha.</span></span>
      </h1>

      <div className="hero-product-wrap">
        <div className="hero-halo" aria-hidden="true" />
        <img
          ref={cupRef}
          className="hero-product"
          src="/images/products/original-oolong-matcha.png"
          alt="Original Oolong Matcha with marbled matcha and milk"
        />
      </div>

      <div className="hero-copy">
        <p>Bold flavours. Creamy layers. Good energy.</p>
        <a href="#showcase">Explore the menu</a>
      </div>

      <a href="#showcase" className="hero-scroll" aria-label="Scroll to the matcha showcase">
        <ArrowDown aria-hidden="true" />
        <span>Scroll to stir</span>
      </a>
    </section>
  );
};
