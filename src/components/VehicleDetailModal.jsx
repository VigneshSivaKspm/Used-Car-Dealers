import { useEffect, useRef } from 'react';
import { X, AlertCircle, Check, Plus, ArrowRight } from 'lucide-react';
import { getVehicleDetailData } from '../data/vehicleDetails';
import { BRAND } from '../config/brand';
import VehicleGallery from './VehicleGallery';

export default function VehicleDetailModal({
  vehicle,
  onClose,
  isCompared,
  onToggleCompare,
  compareLimitReached,
  onExploreEnquiry,
}) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!vehicle) return undefined;
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  const { gallery, conditionSummary } = getVehicleDetailData(vehicle);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#112735]/60 backdrop-blur-[2px] leo-modal-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl border border-[#DCE5EA] shadow-[var(--shadow-modal)] leo-modal-panel">
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-white/95 backdrop-blur-xs border-b border-[#DCE5EA]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-[#E5F4EE] text-[#164B63] text-xs font-semibold">
                {vehicle.categoryLabel}
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-[#FDF6E9] border border-[#E4A84B]/40 text-[#7A5212] text-xs font-semibold">
                Fictional Demonstration Listing
              </span>
            </div>
            <h2
              id="vehicle-modal-title"
              className="font-heading font-bold text-xl sm:text-2xl text-[#183044] mt-1"
            >
              {vehicle.name}
            </h2>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close vehicle detail modal"
            className="p-2.5 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] hover:bg-[#EDF3F6] text-[#183044] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-7 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Left: 8-Angle Photography */}
            <div className="lg:col-span-7 space-y-3">
              <VehicleGallery images={gallery} />
              <p className="text-xs text-[#657480]">
                Photographs are illustrative demonstration visuals and do not constitute proof of mechanical or structural condition.
              </p>
            </div>

            {/* Right: Vehicle Overview & Actions */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-xl bg-[#EDF3F6] border border-[#DCE5EA] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#657480]">
                  Sample Asking Price
                </p>
                <p className="font-mono-spec font-semibold text-2xl sm:text-3xl text-[#164B63] mt-1">
                  {vehicle.priceLabel}
                </p>
                <p className="text-xs text-[#657480] mt-1.5">
                  {BRAND.notices.priceNotice}
                </p>
              </div>

              <div>
                <h3 className="font-heading font-bold text-base text-[#183044] mb-3">
                  Vehicle Overview (Example Information)
                </h3>
                <dl className="divide-y divide-[#DCE5EA] border border-[#DCE5EA] rounded-xl overflow-hidden bg-[#FAFBFC] text-sm">
                  {[
                    ['Vehicle Name', vehicle.name],
                    ['Model Year', vehicle.year],
                    ['Fuel Type', vehicle.fuel],
                    ['Transmission', vehicle.transmission],
                    ['Seating Configuration', `${vehicle.seating} Seater`],
                    ['Recorded Mileage Example', vehicle.mileageLabel],
                    ['Example Ownership Count', vehicle.ownership],
                    ['Sample Asking Price', vehicle.priceLabel],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between px-4 py-2.5 gap-3">
                      <dt className="text-[#657480]">{label}</dt>
                      <dd className="font-semibold text-[#183044] font-mono-spec text-right">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Action CTAs */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => onToggleCompare(vehicle.id)}
                  disabled={!isCompared && compareLimitReached}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold leo-btn-transition cursor-pointer disabled:opacity-45 ${
                    isCompared
                      ? 'bg-[#E5F4EE] border-[#55C6A3] text-[#183044]'
                      : 'bg-white border-[#DCE5EA] text-[#183044] hover:bg-[#EDF3F6]'
                  }`}
                >
                  {isCompared ? (
                    <>
                      <Check className="w-4 h-4 text-[#164B63]" aria-hidden="true" />
                      <span>Added to Comparison</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 text-[#164B63]" aria-hidden="true" />
                      <span>Compare This Car</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onExploreEnquiry(vehicle)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#164B63] hover:bg-[#123D51] text-white text-sm font-semibold leo-btn-transition cursor-pointer"
                >
                  <span>Explore Test-Drive Enquiry</span>
                  <ArrowRight className="w-4 h-4 text-[#55C6A3]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Illustrative Condition Information */}
          <div className="border-t border-[#DCE5EA] pt-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="font-heading font-bold text-lg text-[#183044]">
                  Illustrative Condition Summary
                </h3>
                <p className="text-sm text-[#657480]">
                  Neutral demonstration placeholders illustrating categories reviewed before purchasing a pre-owned vehicle.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FDF6E9] border border-[#E4A84B]/40 text-xs font-semibold text-[#7A5212] self-start">
                <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                Not Evaluated / Verification Required
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {conditionSummary.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-sm text-[#183044]">{item.label}</p>
                    <span className="px-2 py-0.5 rounded-md bg-[#EDF3F6] text-[#164B63] text-[11px] font-semibold shrink-0">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#657480] leading-relaxed">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
