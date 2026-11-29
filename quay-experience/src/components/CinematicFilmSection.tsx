import React, { useRef, useState } from 'react';
import {
  ALL_DRINKS,
  OFFICIAL_AI_VIDEO_PROMPT,
  DrinkProduct,
} from '../data/menuData';
import { Play, Pause, Maximize2, Terminal } from 'lucide-react';

interface CinematicFilmSectionProps {
  onInspectProduct: (product: DrinkProduct) => void;
}

const FILM_REELS = [
  {
    id: 'reel-quay-matcha',
    title: 'QUẬY Matcha — Electric Blue Studio Film',
    drinkName: 'QUẬY Matcha',
    recipe: 'Olong matcha, milk, sea salt cream.',
    mp4: '/videos/quay-matcha-rotation.mp4',
    webm: '/videos/quay-matcha-rotation.webm',
    poster: '/images/products/quay-matcha.png',
    studioBackdrop: 'Electric Blue (#0000FF) studio with white rim light',
    cameraMotion: 'Smooth controlled studio camera arc (seamless loop)',
  },
  {
    id: 'reel-lai-cloud',
    title: 'Lai Cloud — Obsidian Studio Film',
    drinkName: 'Lai Cloud',
    recipe: 'Jasmine Olong matcha, milk, vanilla cream top.',
    mp4: '/videos/quay-signatures-reel.mp4',
    webm: '/videos/quay-signatures-reel.webm',
    poster: '/images/products/lai-cloud.png',
    studioBackdrop: 'Pure Black (#000000) obsidian slate with electric-blue reflection',
    cameraMotion: 'Smooth macro camera arc (seamless loop)',
  },
];

export const CinematicFilmSection: React.FC<CinematicFilmSectionProps> = ({
  onInspectProduct,
}) => {
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showPipelineSpec, setShowPipelineSpec] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState<'ALL' | 'SIGNATURE' | 'OLONG_MATCHA' | 'MILK_TEA'>('ALL');
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeReel = FILM_REELS[activeReelIdx];

  const handleTogglePlay = () => {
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

  const handleFullscreen = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.requestFullscreen) {
      v.requestFullscreen().catch(() => {});
    }
  };

  const filteredGallery =
    galleryFilter === 'ALL'
      ? ALL_DRINKS
      : ALL_DRINKS.filter((d) => d.collection === galleryFilter);

  return (
    <>
      {/* CINEMATIC PRODUCT FILM EXPERIENCE */}
      <section
        id="product-film"
        className="relative surface-black text-white py-24 sm:py-32 border-b border-white/10"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/15">
            <div>
              <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#0000FF] bg-white px-3 py-1 rounded-full mb-4">
                Product Cinematography
              </span>
              <h2 className="section-mega-heading vn-diacritic-safe text-white">
                STUDIO PRODUCT FILM.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {FILM_REELS.map((reel, idx) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => {
                    setActiveReelIdx(idx);
                    setIsPlaying(true);
                  }}
                  className={`px-5 py-2.5 rounded-full font-sans-vn text-sm font-semibold transition-colors ${
                    activeReelIdx === idx
                      ? 'bg-[#0000FF] text-white'
                      : 'bg-white/10 text-white/75 hover:bg-white/20'
                  }`}
                >
                  {reel.drinkName}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setShowPipelineSpec(!showPipelineSpec)}
                className="px-4 py-2.5 rounded-full font-sans-vn text-xs font-semibold border border-white/25 text-white/80 hover:text-white hover:border-white transition-colors inline-flex items-center gap-1.5"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>{showPipelineSpec ? 'Hide Film Specs' : 'AI Video Specs'}</span>
              </button>
            </div>
          </div>

          {/* Clean Screening Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-14 items-center">
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/5] max-h-[680px] w-full mx-auto rounded-2xl bg-[#050505] border border-white/15 overflow-hidden">
                <video
                  key={activeReel.id}
                  ref={videoRef}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={activeReel.poster}
                  className="w-full h-full object-cover"
                >
                  <source src={activeReel.webm} type="video/webm" />
                  <source src={activeReel.mp4} type="video/mp4" />
                </video>

                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 bg-black/75 backdrop-blur-md rounded-xl p-4 border border-white/15">
                  <div>
                    <div className="font-wide font-bold text-base text-white vn-diacritic-safe">
                      {activeReel.drinkName}
                    </div>
                    <div className="font-sans-vn text-xs text-white/75">
                      {activeReel.recipe}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      aria-label={isPlaying ? 'Pause film' : 'Play film'}
                      className="w-10 h-10 rounded-full bg-[#0000FF] text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={handleFullscreen}
                      aria-label="Fullscreen video"
                      className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/25 transition-colors"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <h3 className="font-wide font-bold text-3xl text-white vn-diacritic-safe">
                {activeReel.title}
              </h3>
              <p className="font-sans-vn text-base text-white/75 leading-relaxed">
                Filmed with commercial studio lighting to highlight natural glass condensation,
                distinct ingredient layers, and velvety cream texture.
              </p>

              <div className="space-y-4 pt-4 border-t border-white/15 font-sans-vn text-sm">
                <div>
                  <span className="text-white/50 block text-xs">Composition</span>
                  <span className="text-white font-medium">{activeReel.recipe}</span>
                </div>
                <div>
                  <span className="text-white/50 block text-xs">Studio Lighting</span>
                  <span className="text-white font-medium">{activeReel.studioBackdrop}</span>
                </div>
                <div>
                  <span className="text-white/50 block text-xs">Camera Movement</span>
                  <span className="text-white font-medium">{activeReel.cameraMotion}</span>
                </div>
              </div>
            </div>
          </div>

          {showPipelineSpec && (
            <div className="mt-12 rounded-2xl border border-white/20 bg-white/[0.03] p-6 sm:p-8 space-y-4">
              <div className="text-xs font-bold uppercase tracking-widest text-[#0000FF]">
                AI Video Production Prompt &amp; Pipeline Specification
              </div>
              <pre className="bg-black/80 rounded-xl border border-white/15 p-4 font-mono-tech text-xs text-white/85 whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {OFFICIAL_AI_VIDEO_PROMPT}
              </pre>
            </div>
          )}
        </div>
      </section>

      {/* INTERACTIVE MEDIA GALLERY */}
      <section
        id="media-gallery"
        className="relative surface-white text-black py-24 sm:py-32 border-b border-black/10"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-black/10">
            <div>
              <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#0000FF] mb-3">
                Visual Lookbook
              </span>
              <h2 className="section-mega-heading vn-diacritic-safe text-black">
                PRODUCT GALLERY.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'ALL', label: 'All Drinks' },
                  { id: 'SIGNATURE', label: 'Signatures' },
                  { id: 'OLONG_MATCHA', label: 'Olong Matcha' },
                  { id: 'MILK_TEA', label: 'Milk Tea' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setGalleryFilter(tab.id)}
                  className={`px-4 py-2 rounded-full font-sans-vn text-xs font-semibold transition-colors ${
                    galleryFilter === tab.id
                      ? 'bg-[#0000FF] text-white'
                      : 'bg-black/5 text-black/75 hover:bg-black/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Clean 3-Column Visual Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => onInspectProduct(item)}
                className="group cursor-pointer rounded-2xl overflow-hidden border border-black/10 bg-white hover:border-[#0000FF] transition-all"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-black">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-5">
                  <div className="text-xs font-medium text-[#0000FF]">
                    {item.collectionLabel}
                  </div>
                  <div className="font-wide font-bold text-lg text-black vn-diacritic-safe mt-1">
                    {item.name}
                  </div>
                  <div className="font-sans-vn text-xs text-black/65 mt-1">
                    {item.ingredientsSummary}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
