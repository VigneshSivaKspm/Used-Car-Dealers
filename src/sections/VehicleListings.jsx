import { RotateCcw, SearchX } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import VehicleFilters from '../components/VehicleFilters';
import VehicleCard from '../components/VehicleCard';
import { BRAND } from '../config/brand';

export default function VehicleListings({
  vehicles,
  totalCount,
  filters,
  onChangeFilter,
  sortBy,
  onChangeSort,
  onResetFilters,
  onViewDetails,
  comparedIds,
  onToggleCompare,
}) {
  const compareLimitReached = comparedIds.length >= 3;

  return (
    <section id="browse-cars" className="leo-section bg-[#EDF3F6] border-y border-[#DCE5EA]">
      <div className="leo-container space-y-8">
        <div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5"
          data-aos="fade-up"
        >
          <SectionHeading
            eyebrow="Featured Pre-Owned Car Listings"
            title="Your Next Car Could Be Right Here."
            subtitle="Explore twelve fictional pre-owned vehicle concepts with transparent illustrative specifications, sample prices, and comparison controls."
          />

          <div className="bg-white border border-[#E4A84B]/50 rounded-xl px-4 py-2.5 text-xs text-[#7A5212] max-w-md">
            <strong className="font-semibold">Demonstration Notice: </strong>
            {BRAND.notices.generalDataset}
          </div>
        </div>

        {/* Advanced Filtering Controls */}
        <div data-aos="fade-up" data-aos-delay="80">
          <VehicleFilters
            filters={filters}
            onChangeFilter={onChangeFilter}
            sortBy={sortBy}
            onChangeSort={onChangeSort}
            onReset={onResetFilters}
            resultCount={vehicles.length}
            totalCount={totalCount}
          />
        </div>

        {/* Listings Grid or Empty State */}
        {vehicles.length === 0 ? (
          <div
            className="bg-white rounded-2xl border border-[#DCE5EA] p-10 sm:p-14 text-center max-w-2xl mx-auto"
            data-aos="fade-in"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#EDF3F6] text-[#164B63] flex items-center justify-center mx-auto mb-4">
              <SearchX className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-heading font-bold text-xl text-[#183044]">
              No sample cars match these preferences. Try adjusting your filters.
            </h3>
            <p className="mt-2 text-sm text-[#657480]">
              You can broaden the budget tier, year, mileage, or fuel selection to view more illustrative demonstration vehicles.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#164B63] hover:bg-[#123D51] text-white text-sm font-semibold leo-btn-transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[#55C6A3]" aria-hidden="true" />
              <span>Reset All Filters</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map((vehicle, idx) => (
              <div
                key={vehicle.id}
                data-aos="fade-up"
                data-aos-delay={Math.min((idx % 3) * 75, 225)}
              >
                <VehicleCard
                  vehicle={vehicle}
                  onViewDetails={onViewDetails}
                  isCompared={comparedIds.includes(vehicle.id)}
                  onToggleCompare={onToggleCompare}
                  compareLimitReached={compareLimitReached}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
