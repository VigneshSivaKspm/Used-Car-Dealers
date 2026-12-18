import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function VehicleGallery({ images }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const current = images[activeIndex] || images[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-3">
      {/* Main Display Frame */}
      <div className="relative aspect-[16/10] bg-[#EDF3F6] rounded-xl overflow-hidden border border-[#DCE5EA]">
        <img
          src={current.src}
          alt={current.alt}
          className="w-full h-full object-cover"
        />

        <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-[#112735]/85 text-white text-xs font-medium">
          {current.label} ({activeIndex + 1}/{images.length})
        </div>

        <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous vehicle angle"
            className="w-9 h-9 rounded-lg bg-white/90 hover:bg-white text-[#183044] border border-[#DCE5EA] inline-flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next vehicle angle"
            className="w-9 h-9 rounded-lg bg-white/90 hover:bg-white text-[#183044] border border-[#DCE5EA] inline-flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Angle Thumbnails */}
      <div
        className="grid grid-cols-4 sm:grid-cols-8 gap-2"
        role="tablist"
        aria-label="Vehicle photograph angles"
      >
        {images.map((item, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIndex(idx)}
              className={`group text-left rounded-lg overflow-hidden border transition-all cursor-pointer ${
                active
                  ? 'border-[#164B63] ring-2 ring-[#55C6A3]/60'
                  : 'border-[#DCE5EA] opacity-80 hover:opacity-100'
              }`}
            >
              <div className="aspect-[4/3] bg-[#EDF3F6]">
                <img
                  src={item.src}
                  alt={item.label}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="px-1 py-1 text-[10px] leading-tight font-medium text-[#202C35] truncate bg-white">
                {item.label}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
