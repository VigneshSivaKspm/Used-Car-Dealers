import { useState } from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { INSPECTION_HOTSPOTS } from '../data/inspections';

export default function InspectionHotspots() {
  const [selectedId, setSelectedId] = useState(INSPECTION_HOTSPOTS[0].id);

  const activeHotspot =
    INSPECTION_HOTSPOTS.find((item) => item.id === selectedId) ||
    INSPECTION_HOTSPOTS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
      {/* Interactive Inspection Workspace Visual */}
      <div className="lg:col-span-7 space-y-4">
        <div className="relative rounded-2xl overflow-hidden border border-[#DCE5EA] bg-[#EDF3F6] shadow-[var(--shadow-card)] aspect-[16/10]">
          <img
            src="/images/showroom/inspection-bay.webp"
            alt="Illustrative vehicle inspection workspace showing a modern compact SUV concept"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#112735]/35 via-transparent to-transparent pointer-events-none" />

          {/* Clickable Demonstration Hotspots */}
          {INSPECTION_HOTSPOTS.map((spot, idx) => {
            const isSelected = spot.id === activeHotspot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setSelectedId(spot.id)}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                aria-label={`Review ${spot.category} demonstration area`}
                aria-pressed={isSelected}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full font-mono-spec text-xs font-bold flex items-center justify-center transition-all cursor-pointer border-2 ${
                  isSelected
                    ? 'bg-[#164B63] text-white border-[#55C6A3] scale-110 shadow-lg z-20'
                    : 'bg-white/95 text-[#183044] border-[#164B63] hover:scale-105 leo-hotspot-dot z-10'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}

          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <span className="px-3 py-1.5 rounded-lg bg-[#112735]/85 text-white text-xs font-medium">
              Select numbered areas (1–10) to view illustrative review checkpoints
            </span>
          </div>
        </div>

        {/* Category Pills Quick Selector */}
        <div className="flex flex-wrap gap-2">
          {INSPECTION_HOTSPOTS.map((spot, idx) => {
            const isSelected = spot.id === activeHotspot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setSelectedId(spot.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#164B63] text-white border-[#164B63]'
                    : 'bg-white text-[#202C35] border-[#DCE5EA] hover:bg-[#EDF3F6]'
                }`}
              >
                <span className="font-mono-spec mr-1.5 opacity-80">{idx + 1}.</span>
                {spot.category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Hotspot Explanation Panel */}
      <div className="lg:col-span-5 space-y-4">
        <div className="bg-white rounded-2xl border border-[#DCE5EA] p-6 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#DCE5EA]">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#164B63]">
                Illustrative Review Area
              </span>
              <h3 className="font-heading font-bold text-xl text-[#183044] mt-0.5">
                {activeHotspot.category}
              </h3>
            </div>
            <span className="px-2.5 py-1 rounded-md bg-[#FDF6E9] border border-[#E4A84B]/40 text-[#7A5212] text-xs font-semibold">
              Demo Guide
            </span>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#657480]">
                Focus Area
              </p>
              <p className="text-sm sm:text-base font-semibold text-[#183044] mt-1">
                {activeHotspot.reviewArea}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#657480]">
                What Qualified Professionals Typically Review
              </p>
              <p className="text-sm text-[#202C35] leading-relaxed mt-1">
                {activeHotspot.guidance}
              </p>
            </div>

            <div className="rounded-xl bg-[#EDF3F6] border border-[#DCE5EA] p-3.5 flex items-start gap-2.5 text-xs text-[#183044]">
              <Info className="w-4 h-4 text-[#164B63] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{activeHotspot.reviewerNote}</span>
            </div>
          </div>
        </div>

        {/* All 10 Inspection Categories Summary Table */}
        <div className="bg-white rounded-2xl border border-[#DCE5EA] p-5">
          <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-[#183044] mb-3">
            Example Inspection Categories
          </h4>
          <ul className="divide-y divide-[#DCE5EA] text-xs">
            {INSPECTION_HOTSPOTS.map((spot) => (
              <li
                key={spot.id}
                className="py-2 flex items-center justify-between gap-3"
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(spot.id)}
                  className={`font-semibold text-left cursor-pointer hover:text-[#164B63] ${
                    spot.id === activeHotspot.id ? 'text-[#164B63]' : 'text-[#183044]'
                  }`}
                >
                  {spot.category}
                </button>
                <span className="text-[#657480] text-right">{spot.reviewArea}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
