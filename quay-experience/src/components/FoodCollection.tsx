import React, { useState } from 'react';
import { FOOD_ARCHIVE_SLOTS, FoodArchiveSlot } from '../data/menuData';
import { X } from 'lucide-react';

export const FoodCollection: React.FC = () => {
  const [selectedSlot, setSelectedSlot] = useState<FoodArchiveSlot | null>(null);

  return (
    <section
      id="food-collection"
      className="relative surface-black text-white py-24 sm:py-32 border-b border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/15">
          <div>
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#0000FF] bg-white px-3 py-1 rounded-full mb-4">
              Culinary Offerings
            </span>
            <h2 className="section-mega-heading vn-diacritic-safe text-white">
              FOOD COLLECTION.
            </h2>
          </div>

          <p className="max-w-md font-sans-vn text-sm text-white/70 leading-relaxed">
            Our official food menu is currently being finalized. Categories below are reserved for
            upcoming confirmed releases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
          {FOOD_ARCHIVE_SLOTS.map((slot, idx) => (
            <article
              key={slot.id}
              onClick={() => setSelectedSlot(slot)}
              className="rounded-2xl border border-white/15 bg-white/[0.03] p-8 flex flex-col justify-between hover:border-[#0000FF] transition-colors cursor-pointer"
            >
              <div className="space-y-4">
                <span className="inline-block rounded-full bg-[#0000FF]/20 text-white px-3 py-1 text-xs font-medium">
                  0{idx + 1} &bull; Coming Soon
                </span>
                <h3 className="font-wide font-bold text-xl text-white">
                  {slot.category}
                </h3>
                <p className="font-sans-vn text-sm text-white/65 leading-relaxed">
                  {slot.editorialBrief}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
                <span>Official Release Pending</span>
                <span className="text-white font-semibold underline">Details</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedSlot && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-w-lg w-full rounded-2xl border border-white/20 bg-black text-white p-8 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0000FF]">
                Coming Soon
              </span>
              <button
                type="button"
                onClick={() => setSelectedSlot(null)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <h3 className="font-wide font-bold text-2xl text-white">
                {selectedSlot.category}
              </h3>
              <p className="font-sans-vn text-sm text-white/75 mt-3 leading-relaxed">
                {selectedSlot.editorialBrief}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedSlot(null)}
              className="btn-editorial btn-blue-on-black w-full"
            >
              <span>Close</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
