import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CINEMATIC_PRODUCTS, CinematicProduct } from '../data/cinematicProducts';

interface ProductCollectionProps {
  onOpenProduct: (product: CinematicProduct) => void;
}

export const ProductCollection: React.FC<ProductCollectionProps> = ({ onOpenProduct }) => (
  <section id="collection" className="product-collection" aria-labelledby="collection-title">
    <div className="collection-heading">
      <p>Four moods. One green obsession.</p>
      <h2 id="collection-title">Find your<br /><em>matcha.</em></h2>
      <span>Choose the flavour that moves with you.</span>
    </div>

    <div className="collection-grid">
      {CINEMATIC_PRODUCTS.map((product, index) => (
        <article
          key={product.id}
          data-product={product.id}
          className={`collection-item collection-item-${index + 1}`}
          style={{
            '--card-bg': product.palette.background,
            '--card-fg': product.palette.foreground,
            '--card-accent': product.palette.accent,
          } as React.CSSProperties}
        >
          <div className="collection-card-meta">
            <span>{product.scene}</span>
            <span>{product.atmosphere}</span>
          </div>
          <div className="collection-image-wrap">
            <span className="collection-word" aria-hidden="true">{product.displayName[0]}</span>
            <img src={product.image} alt={product.imageAlt} loading="lazy" />
          </div>
          <div className="collection-card-bottom">
            <div>
              <h3>{product.name}</h3>
              <p>{product.tagline}</p>
            </div>
            <button type="button" onClick={() => onOpenProduct(product)} aria-label={`View ${product.name} details`}>
              <ArrowUpRight aria-hidden="true" />
            </button>
          </div>
        </article>
      ))}
    </div>
  </section>
);
