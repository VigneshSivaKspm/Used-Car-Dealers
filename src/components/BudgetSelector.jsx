import { Car, ArrowRight } from 'lucide-react';
import { BUDGET_TIERS } from '../data/vehicles';

const SELECTABLE_TIERS = BUDGET_TIERS.filter((t) => t.id !== 'all');

export default function BudgetSelector({
  activeBudgetId,
  onSelectBudget,
  matchingVehicles,
  onViewDetails,
  onBrowseAllWithBudget,
}) {
  return (
    <div className="space-y-8">
      {/* Budget Tier Tiles */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5"
        role="tablist"
        aria-label="Illustrative budget categories"
      >
        {SELECTABLE_TIERS.map((tier) => {
          const active = activeBudgetId === tier.id;
          return (
            <button
              key={tier.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectBudget(tier.id)}
              className={`text-left rounded-2xl p-5 border transition-all cursor-pointer leo-btn-transition ${
                active
                  ? 'bg-[#164B63] border-[#164B63] text-white shadow-md'
                  : 'bg-white border-[#DCE5EA] text-[#183044] hover:border-[#164B63]/40 hover:bg-[#FAFBFC]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`w-9 h-9 rounded-xl inline-flex items-center justify-center ${
                    active ? 'bg-white/15 text-[#55C6A3]' : 'bg-[#EDF3F6] text-[#164B63]'
                  }`}
                >
                  <Car className="w-5 h-5" aria-hidden="true" />
                </span>
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                    active
                      ? 'bg-[#55C6A3]/20 text-[#55C6A3]'
                      : 'bg-[#E5F4EE] text-[#164B63]'
                  }`}
                >
                  Demo Tier
                </span>
              </div>
              <p className="font-heading font-bold text-xl tracking-tight">
                {tier.label}
              </p>
              <p
                className={`text-xs mt-1 ${
                  active ? 'text-[#CBD6DF]' : 'text-[#657480]'
                }`}
              >
                Illustrative sample range
              </p>
            </button>
          );
        })}
      </div>

      {/* Matching Vehicles Preview Grid */}
      <div className="bg-white rounded-2xl border border-[#DCE5EA] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#DCE5EA]">
          <div>
            <h3 className="font-heading font-bold text-lg text-[#183044]">
              Matching Sample Cars:{' '}
              <span className="text-[#164B63]">
                {SELECTABLE_TIERS.find((t) => t.id === activeBudgetId)?.label}
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-[#657480]">
              {matchingVehicles.length} fictional demonstration{' '}
              {matchingVehicles.length === 1 ? 'listing' : 'listings'} in this illustrative range
            </p>
          </div>
          <button
            type="button"
            onClick={() => onBrowseAllWithBudget(activeBudgetId)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#164B63] hover:text-[#123D51] cursor-pointer"
          >
            <span>Open in Full Listings</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-5">
          {matchingVehicles.map((car) => (
            <div
              key={car.id}
              className="flex flex-col sm:flex-row md:flex-col rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] overflow-hidden leo-card-hover"
            >
              <div className="aspect-[16/10] sm:w-40 md:w-full bg-[#EDF3F6] shrink-0">
                <img
                  src={car.image}
                  alt={car.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-heading font-bold text-base text-[#183044]">
                      {car.name}
                    </h4>
                    <span className="font-mono-spec font-semibold text-sm text-[#164B63] shrink-0">
                      {car.priceLabel}
                    </span>
                  </div>
                  <p className="text-xs text-[#657480] mt-1 font-mono-spec">
                    {car.year} · {car.mileageLabel} · {car.fuel} · {car.transmission}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onViewDetails(car)}
                  className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#164B63] hover:underline cursor-pointer self-start"
                >
                  <span>View Car Details</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
