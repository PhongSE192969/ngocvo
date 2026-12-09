import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { CINEMATIC_PRODUCTS, CinematicProduct } from '../data/cinematicProducts';

gsap.registerPlugin(ScrollTrigger);

interface CinematicShowcaseProps {
  onOpenProduct: (product: CinematicProduct) => void;
}

const motifSizes = {
  leaves: [1.4, 2.15, 2.9, 3.65],
  clouds: [3, 4.5, 6],
  marshmallows: [1.4, 2.15, 2.9, 3.65],
  energy: [0.6, 0.92, 1.24],
};

const Motif: React.FC<{ motif: CinematicProduct['motif']; active: boolean }> = ({ motif, active }) => (
  <div className={`scene-motifs motif-${motif} ${active ? 'is-active' : ''}`} aria-hidden="true">
    {Array.from({ length: 10 }, (_, index) => (
      <i
        key={index}
        style={{
          '--motif-index': index,
          '--motif-x': `${6 + ((index * 19) % 86)}%`,
          '--motif-y': `${10 + ((index * 23) % 75)}%`,
          '--motif-width': `${motifSizes[motif][index % motifSizes[motif].length]}rem`,
        } as React.CSSProperties}
      />
    ))}
  </div>
);

export const CinematicShowcase: React.FC<CinematicShowcaseProps> = ({ onOpenProduct }) => {
  const rootRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const media = gsap.matchMedia();
    media.add('(min-width: 821px) and (prefers-reduced-motion: no-preference)', () => {
      const trigger = ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const nextIndex = Math.min(
            CINEMATIC_PRODUCTS.length - 1,
            Math.floor(self.progress * CINEMATIC_PRODUCTS.length),
          );
          setActiveIndex(nextIndex);
        },
      });
      return () => trigger.kill();
    });
    return () => media.revert();
  }, []);

  const activeProduct = CINEMATIC_PRODUCTS[activeIndex];

  return (
    <section
      ref={rootRef}
      id="showcase"
      className="cinematic-showcase"
      style={{
        '--scene-bg': activeProduct.palette.background,
        '--scene-fg': activeProduct.palette.foreground,
        '--scene-accent': activeProduct.palette.accent,
        '--scene-soft': activeProduct.palette.soft,
      } as React.CSSProperties}
      aria-label="Four signature matcha scenes"
    >
      <div className="showcase-stage">
        <div className="stage-topline">
          <span>Signature collection · 2026</span>
          <span>{activeProduct.scene} / 04</span>
        </div>

        {CINEMATIC_PRODUCTS.map((product, index) => {
          const active = index === activeIndex;
          return (
            <article
              key={product.id}
              data-product={product.id}
              className={`product-scene ${active ? 'is-active' : ''}`}
              style={{
                '--scene-bg': product.palette.background,
                '--scene-fg': product.palette.foreground,
                '--scene-accent': product.palette.accent,
              } as React.CSSProperties}
              aria-hidden={!active}
            >
              <Motif motif={product.motif} active={active} />
              <div className="scene-giant-type" aria-hidden="true">
                <span>{product.displayName[0]}</span>
                <span>{product.displayName[1] || 'Matcha'}</span>
              </div>

              <div className="scene-product-shell">
                <div className="scene-product-glow" />
                <img
                  className="scene-product"
                  src={product.image}
                  alt={active ? product.imageAlt : ''}
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </div>

              <div className="scene-copy">
                <div className="scene-label">Scene {product.scene}</div>
                <h2>{product.name}</h2>
                <p className="scene-tagline">{product.tagline}</p>
                <p className="scene-description">{product.description}</p>
                <button type="button" onClick={() => onOpenProduct(product)} tabIndex={active ? 0 : -1}>
                  Discover this drink <ArrowUpRight aria-hidden="true" />
                </button>
              </div>

              <div className="scene-ingredients">
                <span>Ingredients</span>
                <p>{product.ingredients.join(' · ')}</p>
              </div>
            </article>
          );
        })}

        <div className="scene-progress" aria-label={`Scene ${activeIndex + 1} of 4`}>
          {CINEMATIC_PRODUCTS.map((product, index) => (
            <button
              key={product.id}
              type="button"
              className={index === activeIndex ? 'is-active' : ''}
              aria-label={`View ${product.name}`}
              onClick={() => {
                if (!rootRef.current) return;
                const start = rootRef.current.offsetTop;
                const travel = rootRef.current.offsetHeight - window.innerHeight;
                window.scrollTo({ top: start + travel * ((index + 0.08) / 4), behavior: 'smooth' });
              }}
            >
              <span />
            </button>
          ))}
        </div>

        <div className="mobile-scenes">
          {CINEMATIC_PRODUCTS.map((product) => (
            <article
              key={product.id}
              data-product={product.id}
              className="mobile-product-scene"
              style={{
                '--mobile-bg': product.palette.background,
                '--mobile-fg': product.palette.foreground,
                '--mobile-soft': product.palette.soft,
              } as React.CSSProperties}
            >
              <div className="mobile-scene-number">{product.scene} / 04</div>
              <h2>{product.name}</h2>
              <p>{product.tagline}</p>
              <img src={product.image} alt={product.imageAlt} loading="lazy" />
              <div className="mobile-scene-bottom">
                <span>{product.ingredients.join(' · ')}</span>
                <button type="button" onClick={() => onOpenProduct(product)}>View details</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
