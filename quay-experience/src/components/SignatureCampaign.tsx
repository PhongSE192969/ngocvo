import React, { useState } from 'react';
import { SIGNATURE_COLLECTION, MILK_OPTIONS, DrinkProduct } from '../data/menuData';
import { LiquidEditorialCanvas } from '../webgl/LiquidEditorialCanvas';
import { ArrowLeft, ArrowRight, Film, Image as ImageIcon } from 'lucide-react';

interface SignatureCampaignProps {
  onInspectProduct: (product: DrinkProduct) => void;
}

export const SignatureCampaign: React.FC<SignatureCampaignProps> = ({ onInspectProduct }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedMilk, setSelectedMilk] = useState<'whole' | 'oat'>('whole');
  const [mediaMode, setMediaMode] = useState<'webgl-photo' | 'cinema-loop'>('webgl-photo');

  const activeDrink = SIGNATURE_COLLECTION[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SIGNATURE_COLLECTION.length) % SIGNATURE_COLLECTION.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SIGNATURE_COLLECTION.length);
  };

  return (
    <section
      id="signatures"
      className="relative surface-black text-white py-24 sm:py-32 border-b border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Clean Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/15">
          <div>
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#0000FF] bg-white px-3 py-1 rounded-full mb-4">
              Signature Collection
            </span>
            <h2 className="section-mega-heading vn-diacritic-safe text-white">
              THE QUẬY SIGNATURES.
            </h2>
          </div>

          {/* Simple Pill Tabs for the 3 Signature Drinks */}
          <div className="flex flex-wrap items-center gap-2" role="tablist">
            {SIGNATURE_COLLECTION.map((drink, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={drink.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`px-5 py-2.5 rounded-full font-sans-vn text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-[#0000FF] text-white'
                      : 'bg-white/10 text-white/75 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {drink.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-14 items-center">
          {/* Left: Product Visual (WebGL Photo or Video Loop) */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full max-w-[520px] mx-auto rounded-2xl overflow-hidden bg-[#0a0a0a] border border-white/15">
              {mediaMode === 'webgl-photo' ? (
                <LiquidEditorialCanvas
                  imageUrl={activeDrink.image}
                  alt={`${activeDrink.name} — ${activeDrink.ingredientsSummary}`}
                  className="w-full h-full"
                />
              ) : (
                <video
                  key={activeDrink.id}
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={activeDrink.image}
                  className="w-full h-full object-cover"
                >
                  <source
                    src={activeDrink.videoWebm || '/videos/quay-matcha-rotation.webm'}
                    type="video/webm"
                  />
                  <source
                    src={activeDrink.videoMp4 || '/videos/quay-matcha-rotation.mp4'}
                    type="video/mp4"
                  />
                </video>
              )}

              {/* Simple Toggle Pill at Bottom */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="inline-flex rounded-full bg-black/80 backdrop-blur-md border border-white/20 p-1">
                  <button
                    type="button"
                    onClick={() => setMediaMode('webgl-photo')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      mediaMode === 'webgl-photo'
                        ? 'bg-[#0000FF] text-white'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Photo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMediaMode('cinema-loop')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      mediaMode === 'cinema-loop'
                        ? 'bg-[#0000FF] text-white'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    <Film className="w-3.5 h-3.5" />
                    <span>Video</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Clean, Easy-to-Read Drink Info */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-2">
                Signature 0{activeIndex + 1} of 0{SIGNATURE_COLLECTION.length}
              </div>
              <h3 className="font-wide font-bold text-4xl sm:text-5xl text-white vn-diacritic-safe">
                {activeDrink.name}
              </h3>
              <p className="mt-4 font-sans-vn text-xl text-white font-medium">
                {activeDrink.ingredientsSummary}
              </p>
              <p className="mt-3 font-sans-vn text-base text-white/70 leading-relaxed">
                {activeDrink.campaignNote}
              </p>
            </div>

            {/* Ingredient Tags */}
            <div className="flex flex-wrap gap-2">
              {activeDrink.ingredientsList.map((ing) => (
                <span
                  key={ing}
                  className="rounded-full bg-white/10 px-4 py-1.5 font-sans-vn text-xs font-medium text-white"
                >
                  {ing}
                </span>
              ))}
            </div>

            {/* Tasting Notes */}
            <div className="grid grid-cols-3 gap-4 py-6 border-y border-white/15">
              <div>
                <div className="text-xs text-white/50">Base</div>
                <div className="font-sans-vn font-semibold text-sm mt-1">
                  {activeDrink.tastingProfile.structure}
                </div>
              </div>
              <div>
                <div className="text-xs text-white/50">Top</div>
                <div className="font-sans-vn font-semibold text-sm mt-1">
                  {activeDrink.tastingProfile.texture}
                </div>
              </div>
              <div>
                <div className="text-xs text-white/50">Finish</div>
                <div className="font-sans-vn font-semibold text-sm mt-1">
                  {activeDrink.tastingProfile.finish}
                </div>
              </div>
            </div>

            {/* Milk Option Selector */}
            <div className="space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-white/60">
                Milk Choice
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MILK_OPTIONS.map((milk) => {
                  const active = selectedMilk === milk.id;
                  return (
                    <button
                      key={milk.id}
                      type="button"
                      onClick={() => setSelectedMilk(milk.id)}
                      className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between ${
                        active
                          ? 'bg-[#0000FF] border-white text-white'
                          : 'bg-white/5 border-white/15 text-white/80 hover:border-white/40'
                      }`}
                    >
                      <span className="font-sans-vn font-semibold text-sm">{milk.label}</span>
                      <span className="text-xs font-mono-tech opacity-85">
                        {milk.surcharge || 'Included'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navigation & Detail Action */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous signature drink"
                  className="w-11 h-11 rounded-full border border-white/25 flex items-center justify-center hover:bg-[#0000FF] hover:border-[#0000FF] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next signature drink"
                  className="w-11 h-11 rounded-full border border-white/25 flex items-center justify-center hover:bg-[#0000FF] hover:border-[#0000FF] transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onInspectProduct(activeDrink)}
                className="btn-editorial btn-blue-on-black"
              >
                <span>View Drink Details</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
