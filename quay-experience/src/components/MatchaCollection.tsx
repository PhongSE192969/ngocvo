import React, { useState } from 'react';
import { OLONG_MATCHA_COLLECTION, MILK_OPTIONS, DrinkProduct } from '../data/menuData';

interface MatchaCollectionProps {
  onInspectProduct: (product: DrinkProduct) => void;
}

export const MatchaCollection: React.FC<MatchaCollectionProps> = ({ onInspectProduct }) => {
  const [globalMilk, setGlobalMilk] = useState<'whole' | 'oat'>('whole');

  return (
    <section
      id="matcha-collection"
      className="relative surface-white text-black py-20 sm:py-28 border-b border-black/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Clean Header + Simple Milk Choice Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-black/10">
          <div>
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#0000FF] mb-2">
              03 // Core Botanical Archive
            </span>
            <h2 className="section-mega-heading vn-diacritic-safe text-black">
              OLONG MATCHA COLLECTION.
            </h2>
          </div>

          {/* Simple, Readable Milk Toggle */}
          <div className="flex flex-wrap items-center gap-2 bg-black/[0.03] p-1.5 rounded-full border border-black/10">
            <span className="text-xs font-semibold uppercase tracking-wider text-black/60 px-3">
              Milk Choice:
            </span>
            {MILK_OPTIONS.map((milk) => {
              const active = globalMilk === milk.id;
              return (
                <button
                  key={milk.id}
                  type="button"
                  onClick={() => setGlobalMilk(milk.id)}
                  className={`px-4 py-2 rounded-full font-sans-vn text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#0000FF] text-white'
                      : 'bg-white text-black/75 hover:text-black border border-black/10'
                  }`}
                >
                  {milk.label} {milk.surcharge ? `(${milk.surcharge})` : ''}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ergonomic 4-Column Desktop Lookbook Row — Fits All 4 Drinks in a Single Viewport */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-12">
          {OLONG_MATCHA_COLLECTION.map((drink, index) => (
            <article
              key={drink.id}
              onClick={() => onInspectProduct(drink)}
              className="group cursor-pointer flex flex-col justify-between rounded-2xl overflow-hidden border border-black/10 bg-white hover:border-[#0000FF] hover:shadow-xl transition-all duration-300"
            >
              {/* Product Image */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-black">
                <img
                  src={drink.image}
                  alt={`${drink.name} — ${drink.ingredientsSummary}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-3 left-3 rounded-full bg-black/75 backdrop-blur-md text-white px-3 py-1 text-[11px] font-semibold">
                  0{index + 1}
                </div>
              </div>

              {/* Clean Product Caption */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-wide font-bold text-lg text-black group-hover:text-[#0000FF] transition-colors">
                    {drink.name}
                  </h3>
                  <p className="font-sans-vn text-sm font-semibold text-black/90 mt-1">
                    {drink.ingredientsSummary}
                  </p>
                  <p className="font-sans-vn text-xs text-black/60 leading-relaxed mt-2">
                    {drink.campaignNote}
                  </p>
                </div>

                <div className="pt-3 border-t border-black/10 flex items-center justify-between text-xs font-medium">
                  <span className="text-black/55">
                    {globalMilk === 'oat' ? 'Oat Milk (+$0.75)' : 'Whole Milk'}
                  </span>
                  <span className="text-[#0000FF] font-bold">Details &rarr;</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
