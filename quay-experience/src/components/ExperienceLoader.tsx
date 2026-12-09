import React, { useEffect, useState } from 'react';
import { CINEMATIC_PRODUCTS } from '../data/cinematicProducts';

interface ExperienceLoaderProps {
  onReady: () => void;
}

export const ExperienceLoader: React.FC<ExperienceLoaderProps> = ({ onReady }) => {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let loaded = 0;
    let disposed = false;

    const finish = () => {
      if (disposed) return;
      setProgress(100);
      setLeaving(true);
      window.setTimeout(onReady, 520);
    };

    const markLoaded = () => {
      loaded += 1;
      setProgress(Math.round((loaded / CINEMATIC_PRODUCTS.length) * 100));
      if (loaded === CINEMATIC_PRODUCTS.length) finish();
    };

    CINEMATIC_PRODUCTS.forEach((product) => {
      const image = new Image();
      let settled = false;
      const settle = () => {
        if (settled) return;
        settled = true;
        markLoaded();
      };
      image.onload = settle;
      image.onerror = settle;
      image.src = product.image;
      if (image.complete) settle();
    });

    const safety = window.setTimeout(finish, 5000);
    return () => {
      disposed = true;
      window.clearTimeout(safety);
    };
  }, [onReady]);

  return (
    <div className={`experience-loader ${leaving ? 'is-leaving' : ''}`} aria-live="polite">
      <div className="loader-grain" />
      <div className="loader-wordmark">QUẨY MATCHA</div>
      <div className="loader-meta">
        <span>Preparing your matcha</span>
        <span>{progress.toString().padStart(3, '0')}%</span>
      </div>
      <div className="loader-track" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
};
