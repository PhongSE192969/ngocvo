import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { CINEMATIC_PRODUCTS, CinematicProduct } from '../data/cinematicProducts';

interface ProductDetailModalProps {
  product: CinematicProduct | null;
  onClose: () => void;
  onChange: (product: CinematicProduct) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose, onChange }) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const isOpen = Boolean(product);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])'),
        ).filter((element) => !element.hasAttribute('disabled'));
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!product) return;
    const handleArrowKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        const index = CINEMATIC_PRODUCTS.findIndex((item) => item.id === product.id);
        onChange(CINEMATIC_PRODUCTS[(index + 1) % CINEMATIC_PRODUCTS.length]);
      }
      if (event.key === 'ArrowLeft') {
        const index = CINEMATIC_PRODUCTS.findIndex((item) => item.id === product.id);
        onChange(CINEMATIC_PRODUCTS[(index - 1 + CINEMATIC_PRODUCTS.length) % CINEMATIC_PRODUCTS.length]);
      }
    };
    window.addEventListener('keydown', handleArrowKey);
    return () => window.removeEventListener('keydown', handleArrowKey);
  }, [product, onChange]);

  if (!product) return null;
  const index = CINEMATIC_PRODUCTS.findIndex((item) => item.id === product.id);
  const previous = CINEMATIC_PRODUCTS[(index - 1 + CINEMATIC_PRODUCTS.length) % CINEMATIC_PRODUCTS.length];
  const next = CINEMATIC_PRODUCTS[(index + 1) % CINEMATIC_PRODUCTS.length];

  return (
    <div className="product-modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        ref={dialogRef}
        className="product-modal"
        data-product={product.id}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        style={{
          '--modal-bg': product.palette.background,
          '--modal-fg': product.palette.foreground,
          '--modal-accent': product.palette.accent,
          '--modal-soft': product.palette.soft,
        } as React.CSSProperties}
      >
        <button ref={closeRef} type="button" className="modal-close" onClick={onClose} aria-label="Close product details">
          <X aria-hidden="true" />
        </button>
        <div className="modal-visual">
          <span aria-hidden="true">{product.displayName[0]}</span>
          <img src={product.image} alt={product.imageAlt} />
        </div>
        <div className="modal-content">
          <div className="modal-index">{product.scene} / 04</div>
          <h2 id="product-modal-title">{product.name}</h2>
          <p className="modal-tagline">{product.tagline}</p>
          <p className="modal-description">{product.description}</p>
          <div className="modal-ingredients">
            <span>Ingredients</span>
            <ul>{product.ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}</ul>
          </div>
          <div className="modal-controls">
            <button type="button" onClick={() => onChange(previous)} aria-label={`Previous: ${previous.name}`}>
              <ArrowLeft aria-hidden="true" /> <span>{previous.name}</span>
            </button>
            <button type="button" onClick={() => onChange(next)} aria-label={`Next: ${next.name}`}>
              <span>{next.name}</span> <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
