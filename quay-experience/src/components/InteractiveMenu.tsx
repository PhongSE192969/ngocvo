import React, { useState } from 'react';
import {
  ALL_DRINKS,
  MILK_OPTIONS,
  DrinkProduct,
} from '../data/menuData';

interface InteractiveMenuProps {
  onInspectProduct: (product: DrinkProduct) => void;
}

export const InteractiveMenu: React.FC<InteractiveMenuProps> = ({ onInspectProduct }) => {
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'SIGNATURE' | 'OLONG_MATCHA' | 'MILK_TEA'>('ALL');
  const [selectedMilk, setSelectedMilk] = useState<'whole' | 'oat'>('whole');
  const [hoveredDrink, setHoveredDrink] = useState<DrinkProduct>(ALL_DRINKS[0]);

  const filteredDrinks =
    activeFilter === 'ALL'
      ? ALL_DRINKS
      : ALL_DRINKS.filter((d) => d.collection === activeFilter);

  return (
    <section
      id="interactive-menu"
      className="relative surface-white text-black py-24 sm:py-32 border-b border-black/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Clean Menu Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-black/10">
          <div>
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#0000FF] mb-3">
              Official Beverage Directory
            </span>
            <h2 className="section-mega-heading vn-diacritic-safe text-black">
              THE MENU.
            </h2>
          </div>

          {/* Clean Milk Base Selector */}
          <div className="flex flex-wrap items-center gap-2 bg-black/[0.03] p-1.5 rounded-full border border-black/10">
            {MILK_OPTIONS.map((milk) => (
              <button
                key={milk.id}
                type="button"
                onClick={() => setSelectedMilk(milk.id)}
                className={`px-4 py-2 rounded-full font-sans-vn text-xs font-semibold transition-colors ${
                  selectedMilk === milk.id
                    ? 'bg-[#0000FF] text-white'
                    : 'text-black/70 hover:text-black'
                }`}
              >
                {milk.label} {milk.surcharge ? `(${milk.surcharge})` : ''}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'ALL', label: 'All Drinks' },
                { id: 'SIGNATURE', label: 'Signature Collection' },
                { id: 'OLONG_MATCHA', label: 'Olong Matcha Collection' },
                { id: 'MILK_TEA', label: 'Milk Tea' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-full font-sans-vn text-xs font-semibold transition-colors ${
                  activeFilter === tab.id
                    ? 'bg-black text-white'
                    : 'bg-black/5 text-black/75 hover:bg-black/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="font-sans-vn text-xs font-medium text-black/60">
            Whole milk or oat milk (+$0.75)
          </div>
        </div>

        {/* Clean Menu List + Visual Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-6 items-start">
          <div className="lg:col-span-7 divide-y divide-black/10 border-y border-black/10">
            {filteredDrinks.map((drink) => {
              const isHovered = hoveredDrink.id === drink.id;
              return (
                <div
                  key={drink.id}
                  onMouseEnter={() => setHoveredDrink(drink)}
                  onClick={() => onInspectProduct(drink)}
                  className={`py-6 px-4 rounded-xl cursor-pointer transition-colors flex items-center justify-between gap-4 ${
                    isHovered ? 'bg-[#0000FF] text-white' : 'hover:bg-black/[0.02]'
                  }`}
                >
                  <div>
                    <div
                      className={`text-xs font-medium ${
                        isHovered ? 'text-white/80' : 'text-[#0000FF]'
                      }`}
                    >
                      {drink.collectionLabel}
                    </div>
                    <h3 className="font-wide font-bold text-xl sm:text-2xl vn-diacritic-safe mt-0.5">
                      {drink.name}
                    </h3>
                    <p
                      className={`font-sans-vn text-sm mt-1 ${
                        isHovered ? 'text-white/90' : 'text-black/65'
                      }`}
                    >
                      {drink.ingredientsSummary}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    {drink.supportsMilkChoice && (
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                          isHovered
                            ? 'bg-white/20 text-white'
                            : 'bg-black/5 text-black/70'
                        }`}
                      >
                        {selectedMilk === 'oat' ? 'Oat Milk +$0.75' : 'Whole Milk'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky Preview Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-black/10 bg-black text-white overflow-hidden shadow-xl">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-black">
              <img
                src={hoveredDrink.image}
                alt={hoveredDrink.name}
                className="w-full h-full object-cover object-center transition-all duration-500"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-white/60">
                {hoveredDrink.collectionLabel}
              </div>
              <h4 className="font-wide font-bold text-2xl vn-diacritic-safe">
                {hoveredDrink.name}
              </h4>
              <p className="font-sans-vn text-sm text-white/85">
                {hoveredDrink.ingredientsSummary}
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => onInspectProduct(hoveredDrink)}
                  className="btn-editorial btn-blue-on-black w-full"
                >
                  <span>View Details</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
