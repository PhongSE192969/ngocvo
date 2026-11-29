import React from 'react';

export const BrandStatement: React.FC = () => {
  return (
    <section
      id="brand-statement"
      className="relative surface-white text-black py-20 sm:py-28 border-b border-black/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Editorial Brand Signature without duplicating the header logo right above it */}
          <div className="lg:col-span-4 space-y-4">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#0000FF]">
              01 // Brand Philosophy
            </span>
            <div className="font-wide font-black text-4xl sm:text-5xl tracking-tight text-black vn-diacritic-safe">
              QUẬY
            </div>
            <div className="inline-block rounded-full bg-[#0000FF]/10 text-[#0000FF] px-3.5 py-1 font-mono-tech text-xs font-semibold">
              /quậy/ &bull; Verb &bull; To Stir Things Up
            </div>
            <p className="font-sans-vn text-sm text-black/65 leading-relaxed max-w-xs pt-1">
              Independent fashion-editorial sensibility translated into contemporary beverage craft.
            </p>
          </div>

          {/* Right Column: Clean Editorial Statement & 3 Pillars */}
          <div className="lg:col-span-8 space-y-10">
            <h2 className="font-wide font-bold text-2xl sm:text-4xl lg:text-[42px] leading-[1.18] text-black vn-diacritic-safe">
              Confidence, movement, and individuality—distilled into every layered pour.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-base text-black/75 leading-relaxed font-sans-vn">
              <p>
                <strong className="text-black font-semibold">QUẬY</strong> is built like a modern
                fashion house rather than a conventional café. Every drink balances visual clarity
                with bold flavor contrast.
              </p>
              <p>
                From deep roasted Olong matcha and aromatic Jasmine infusions to velvety sea salt
                and vanilla cream tops, each recipe is stripped of excess to let pure ingredients
                stand out.
              </p>
            </div>

            {/* Clean 3-Column Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-black/10">
              <div className="p-5 rounded-2xl bg-black/[0.02] border border-black/5 space-y-2">
                <div className="text-xs font-bold uppercase tracking-widest text-[#0000FF]">
                  01 / Structure
                </div>
                <div className="font-sans-vn font-bold text-base text-black">
                  Olong Matcha Core
                </div>
                <p className="font-sans-vn text-sm text-black/65 leading-relaxed">
                  Roasted and floral Jasmine Olong matcha whisked for clean mineral depth.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-black/[0.02] border border-black/5 space-y-2">
                <div className="text-xs font-bold uppercase tracking-widest text-[#0000FF]">
                  02 / Texture
                </div>
                <div className="font-sans-vn font-bold text-base text-black">
                  Sculpted Cream Tops
                </div>
                <p className="font-sans-vn text-sm text-black/65 leading-relaxed">
                  Dense savory sea salt cream, aerated vanilla cloud tops, and marshmallow accents.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-black/[0.02] border border-black/5 space-y-2">
                <div className="text-xs font-bold uppercase tracking-widest text-[#0000FF]">
                  03 / Identity
                </div>
                <div className="font-sans-vn font-bold text-base text-black">
                  Blue &bull; White &bull; Black
                </div>
                <p className="font-sans-vn text-sm text-black/65 leading-relaxed">
                  Unmistakable Electric Blue (#0000FF), Pure White, and Pure Black visual rhythm.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
