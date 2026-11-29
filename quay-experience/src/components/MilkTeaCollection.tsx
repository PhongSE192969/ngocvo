import React from 'react';
import { MILK_TEA_COLLECTION, DrinkProduct } from '../data/menuData';

interface MilkTeaCollectionProps {
  onInspectProduct: (product: DrinkProduct) => void;
}

export const MilkTeaCollection: React.FC<MilkTeaCollectionProps> = ({ onInspectProduct }) => {
  return (
    <section
      id="milk-tea-collection"
      className="relative surface-blue text-white py-24 sm:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Clean Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/20">
          <div>
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-white/80 mb-3">
              Essential Infusions
            </span>
            <h2 className="section-mega-heading vn-diacritic-safe text-white">
              MILK TEA.
            </h2>
          </div>

          <p className="max-w-md font-sans-vn text-base text-white/85 leading-relaxed">
            Pure tea leaf infusions balanced with chilled velvety milk.
          </p>
        </div>

        {/* Clean Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-14 items-center">
          {/* Studio Photography of Both Milk Teas */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden bg-black shadow-2xl">
            <img
              src="/images/products/milk-tea-duo.png"
              alt="Jasmine Milk Tea and Black Milk Tea"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Two Clean Cards for Jasmine Milk Tea & Black Milk Tea */}
          <div className="lg:col-span-5 space-y-6">
            {MILK_TEA_COLLECTION.map((tea, idx) => (
              <div
                key={tea.id}
                onClick={() => onInspectProduct(tea)}
                className={`p-8 rounded-2xl cursor-pointer transition-transform hover:-translate-y-1 ${
                  idx === 0
                    ? 'bg-white text-black'
                    : 'bg-black text-white border border-white/20'
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-widest opacity-60">
                  0{idx + 1} / Milk Tea Series
                </div>
                <h3 className="font-wide font-bold text-2xl sm:text-3xl mt-2">
                  {tea.name}
                </h3>
                <p className="mt-3 font-sans-vn text-sm opacity-80 leading-relaxed">
                  {tea.campaignNote}
                </p>
                <div className="mt-5 pt-4 border-t border-current/10 flex items-center justify-between text-xs font-semibold uppercase tracking-wider">
                  <span>{tea.tastingProfile.finish}</span>
                  <span className="underline">View Details</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
