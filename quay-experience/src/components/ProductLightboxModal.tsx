import React, { useState } from 'react';
import { DrinkProduct, MILK_OPTIONS } from '../data/menuData';
import { X, Film, Image as ImageIcon } from 'lucide-react';

interface ProductLightboxModalProps {
  product: DrinkProduct | null;
  onClose: () => void;
}

export const ProductLightboxModal: React.FC<ProductLightboxModalProps> = ({
  product,
  onClose,
}) => {
  const [selectedMilk, setSelectedMilk] = useState<'whole' | 'oat'>('whole');
  const [viewVideo, setViewVideo] = useState(false);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="relative max-w-4xl w-full rounded-2xl border border-white/20 bg-black text-white grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-2xl my-auto">
        {/* Left Media Column */}
        <div className="lg:col-span-6 relative aspect-[4/5] bg-[#080808]">
          {viewVideo ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={product.image}
              className="w-full h-full object-cover"
            >
              <source
                src={product.videoWebm || '/videos/quay-matcha-rotation.webm'}
                type="video/webm"
              />
              <source
                src={product.videoMp4 || '/videos/quay-matcha-rotation.mp4'}
                type="video/mp4"
              />
            </video>
          ) : (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
          )}

          <div className="absolute bottom-4 left-4 inline-flex rounded-full bg-black/80 backdrop-blur-md border border-white/20 p-1">
            <button
              type="button"
              onClick={() => setViewVideo(false)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 ${
                !viewVideo ? 'bg-[#0000FF] text-white' : 'text-white/70'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Photo</span>
            </button>
            <button
              type="button"
              onClick={() => setViewVideo(true)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 ${
                viewVideo ? 'bg-[#0000FF] text-white' : 'text-white/70'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>Video</span>
            </button>
          </div>
        </div>

        {/* Right Info Column */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0000FF] bg-white px-3 py-1 rounded-full">
                {product.collectionLabel}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <h3 className="font-wide font-bold text-3xl sm:text-4xl vn-diacritic-safe">
                {product.name}
              </h3>
              <p className="font-sans-vn text-lg font-medium text-white mt-2">
                {product.ingredientsSummary}
              </p>
              <p className="font-sans-vn text-sm text-white/70 mt-3 leading-relaxed">
                {product.campaignNote}
              </p>
            </div>

            {product.supportsMilkChoice && (
              <div className="space-y-2 pt-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-white/60">
                  Milk Option
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {MILK_OPTIONS.map((milk) => {
                    const active = selectedMilk === milk.id;
                    return (
                      <button
                        key={milk.id}
                        type="button"
                        onClick={() => setSelectedMilk(milk.id)}
                        className={`p-3 rounded-xl border text-left transition-colors ${
                          active
                            ? 'bg-[#0000FF] text-white border-white'
                            : 'bg-white/5 text-white/75 border-white/15'
                        }`}
                      >
                        <div className="font-sans-vn text-xs font-semibold">{milk.label}</div>
                        <div className="text-[11px] opacity-75">
                          {milk.surcharge || 'Included'}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="btn-editorial btn-blue-on-black w-full"
          >
            <span>Close</span>
          </button>
        </div>
      </div>
    </div>
  );
};
