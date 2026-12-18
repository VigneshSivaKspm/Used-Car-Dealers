import { Fuel, Gauge, Settings2, Users, Check, Plus, Eye } from 'lucide-react';
import { BRAND } from '../config/brand';

export default function VehicleCard({
  vehicle,
  onViewDetails,
  isCompared,
  onToggleCompare,
  compareLimitReached,
}) {
  return (
    <article className="bg-white rounded-2xl border border-[#DCE5EA] shadow-[var(--shadow-card)] overflow-hidden flex flex-col leo-card-hover leo-img-zoom">
      {/* Vehicle Image */}
      <div className="relative aspect-[4/3] bg-[#EDF3F6] overflow-hidden">
        <img
          src={vehicle.image}
          alt={vehicle.alt}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-[2px] border border-[#DCE5EA] text-[11px] font-semibold text-[#183044]">
            {vehicle.categoryLabel}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-[#FDF6E9]/95 border border-[#E4A84B]/50 text-[11px] font-semibold text-[#7A5212]">
            Demo Concept
          </span>
        </div>
        <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-[#112735]/85 text-white text-xs font-mono-spec font-medium">
          {vehicle.year}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-heading font-bold text-lg text-[#183044] leading-snug">
              {vehicle.name}
            </h3>
            <p className="text-xs text-[#657480] mt-0.5">{vehicle.ownership}</p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-mono-spec font-semibold text-lg text-[#164B63]">
              {vehicle.priceLabel}
            </p>
            <p className="text-[11px] text-[#657480]">Sample price</p>
          </div>
        </div>

        <p className="mt-2.5 text-sm text-[#657480] leading-relaxed line-clamp-2">
          {vehicle.summary}
        </p>

        {/* Key Specs Grid */}
        <dl className="mt-4 pt-4 border-t border-[#DCE5EA] grid grid-cols-2 gap-y-2.5 gap-x-3 text-xs">
          <div className="flex items-center gap-2 text-[#202C35]">
            <Gauge className="w-3.5 h-3.5 text-[#164B63] shrink-0" aria-hidden="true" />
            <div>
              <dt className="sr-only">Recorded Mileage Example</dt>
              <dd className="font-mono-spec font-medium">{vehicle.mileageLabel}</dd>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[#202C35]">
            <Fuel className="w-3.5 h-3.5 text-[#164B63] shrink-0" aria-hidden="true" />
            <div>
              <dt className="sr-only">Fuel Type</dt>
              <dd className="font-medium">{vehicle.fuel}</dd>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[#202C35]">
            <Settings2 className="w-3.5 h-3.5 text-[#164B63] shrink-0" aria-hidden="true" />
            <div>
              <dt className="sr-only">Transmission</dt>
              <dd className="font-medium">{vehicle.transmission}</dd>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[#202C35]">
            <Users className="w-3.5 h-3.5 text-[#164B63] shrink-0" aria-hidden="true" />
            <div>
              <dt className="sr-only">Seating Capacity</dt>
              <dd className="font-mono-spec font-medium">{vehicle.seating} Seats</dd>
            </div>
          </div>
        </dl>

        {/* Price Disclaimer */}
        <p className="mt-3.5 text-[11px] text-[#657480] leading-snug bg-[#FAFBFC] border border-[#DCE5EA] rounded-lg px-2.5 py-1.5">
          {BRAND.notices.priceNotice}
        </p>

        {/* Actions */}
        <div className="mt-4 pt-3 border-t border-[#DCE5EA] flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(vehicle)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#164B63] hover:bg-[#123D51] text-white text-sm font-semibold leo-btn-transition cursor-pointer"
          >
            <Eye className="w-4 h-4 text-[#55C6A3]" aria-hidden="true" />
            <span>View Car Details</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleCompare(vehicle.id)}
            disabled={!isCompared && compareLimitReached}
            aria-pressed={isCompared}
            title={
              !isCompared && compareLimitReached
                ? 'Maximum of 3 vehicles can be compared at once'
                : isCompared
                  ? `Remove ${vehicle.name} from comparison`
                  : `Add ${vehicle.name} to comparison`
            }
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-semibold leo-btn-transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
              isCompared
                ? 'bg-[#E5F4EE] border-[#55C6A3] text-[#183044]'
                : 'bg-[#FAFBFC] border-[#DCE5EA] text-[#202C35] hover:bg-[#EDF3F6]'
            }`}
          >
            {isCompared ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#164B63]" aria-hidden="true" />
                <span>Compared</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 text-[#164B63]" aria-hidden="true" />
                <span>Compare</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
