import { RotateCcw, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { BUDGET_TIERS } from '../data/vehicles';

export default function VehicleFilters({
  filters,
  onChangeFilter,
  sortBy,
  onChangeSort,
  onReset,
  resultCount,
  totalCount,
}) {
  const hasActiveFilters =
    filters.budget !== 'all' ||
    filters.year !== 'all' ||
    filters.maxMileage !== 'all' ||
    filters.bodyType !== 'all' ||
    filters.fuelType !== 'all' ||
    filters.transmission !== 'all' ||
    filters.seating !== 'all' ||
    filters.ownership !== 'all';

  return (
    <div className="bg-white rounded-2xl border border-[#DCE5EA] p-5 sm:p-6 shadow-[var(--shadow-card)]">
      {/* Top Row: Title, Count, Sort & Reset */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#DCE5EA]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#EDF3F6] flex items-center justify-center text-[#164B63]">
            <SlidersHorizontal className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-base sm:text-lg text-[#183044]">
              Filter Demonstration Vehicles
            </h3>
            <p className="text-xs sm:text-sm text-[#657480]">
              Showing{' '}
              <span className="font-mono-spec font-semibold text-[#164B63]">
                {resultCount}
              </span>{' '}
              of{' '}
              <span className="font-mono-spec font-semibold text-[#183044]">
                {totalCount}
              </span>{' '}
              illustrative vehicle listings
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label
              htmlFor="sort-vehicles"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#657480] whitespace-nowrap"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-[#164B63]" aria-hidden="true" />
              <span>Sort by:</span>
            </label>
            <select
              id="sort-vehicles"
              value={sortBy}
              onChange={(e) => onChangeSort(e.target.value)}
              className="h-10 px-3 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm font-medium text-[#202C35] focus:border-[#164B63] focus:bg-white"
            >
              <option value="price-asc">Sample Price: Low to High</option>
              <option value="price-desc">Sample Price: High to Low</option>
              <option value="year-desc">Newest Model Year</option>
              <option value="mileage-asc">Lowest Illustrative Mileage</option>
            </select>
          </div>

          <button
            type="button"
            onClick={onReset}
            disabled={!hasActiveFilters && sortBy === 'price-asc'}
            className="h-10 px-3.5 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] hover:bg-[#EDF3F6] text-xs font-semibold text-[#183044] inline-flex items-center gap-1.5 leo-btn-transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#164B63]" aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        </div>
      </div>

      {/* Filter Controls Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 pt-5">
        {/* Sample Price Range */}
        <div>
          <label
            htmlFor="filter-budget"
            className="block text-xs font-semibold text-[#657480] mb-1"
          >
            Sample Price Range
          </label>
          <select
            id="filter-budget"
            value={filters.budget}
            onChange={(e) => onChangeFilter('budget', e.target.value)}
            className="w-full h-10 px-3 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#202C35]"
          >
            {BUDGET_TIERS.map((tier) => (
              <option key={tier.id} value={tier.id}>
                {tier.label}
              </option>
            ))}
            <option value="under-6">Under ₹6 Lakh</option>
          </select>
        </div>

        {/* Manufacturing Year */}
        <div>
          <label
            htmlFor="filter-year"
            className="block text-xs font-semibold text-[#657480] mb-1"
          >
            Manufacturing Year
          </label>
          <select
            id="filter-year"
            value={filters.year}
            onChange={(e) => onChangeFilter('year', e.target.value)}
            className="w-full h-10 px-3 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#202C35]"
          >
            <option value="all">All Years</option>
            <option value="2023">2023</option>
            <option value="2022">2022</option>
            <option value="2021">2021</option>
            <option value="2020">2020</option>
          </select>
        </div>

        {/* Recorded Mileage Example */}
        <div>
          <label
            htmlFor="filter-mileage"
            className="block text-xs font-semibold text-[#657480] mb-1"
          >
            Recorded Mileage Example
          </label>
          <select
            id="filter-mileage"
            value={filters.maxMileage}
            onChange={(e) => onChangeFilter('maxMileage', e.target.value)}
            className="w-full h-10 px-3 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#202C35]"
          >
            <option value="all">Any Mileage</option>
            <option value="25000">Up to 25,000 km</option>
            <option value="35000">Up to 35,000 km</option>
            <option value="45000">Up to 45,000 km</option>
            <option value="60000">Up to 60,000 km</option>
          </select>
        </div>

        {/* Body Type */}
        <div>
          <label
            htmlFor="filter-body"
            className="block text-xs font-semibold text-[#657480] mb-1"
          >
            Body Type
          </label>
          <select
            id="filter-body"
            value={filters.bodyType}
            onChange={(e) => onChangeFilter('bodyType', e.target.value)}
            className="w-full h-10 px-3 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#202C35]"
          >
            <option value="all">All Body Types</option>
            <option value="Hatchback">Hatchback</option>
            <option value="Sedan">Sedan</option>
            <option value="SUV">SUV</option>
            <option value="MPV">MPV</option>
          </select>
        </div>

        {/* Fuel Type */}
        <div>
          <label
            htmlFor="filter-fuel"
            className="block text-xs font-semibold text-[#657480] mb-1"
          >
            Fuel Type
          </label>
          <select
            id="filter-fuel"
            value={filters.fuelType}
            onChange={(e) => onChangeFilter('fuelType', e.target.value)}
            className="w-full h-10 px-3 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#202C35]"
          >
            <option value="all">All Fuel Types</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="CNG">CNG</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Electric">Electric</option>
            <option value="alt-powertrain">Electric &amp; Hybrid</option>
          </select>
        </div>

        {/* Transmission */}
        <div>
          <label
            htmlFor="filter-transmission"
            className="block text-xs font-semibold text-[#657480] mb-1"
          >
            Transmission
          </label>
          <select
            id="filter-transmission"
            value={filters.transmission}
            onChange={(e) => onChangeFilter('transmission', e.target.value)}
            className="w-full h-10 px-3 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#202C35]"
          >
            <option value="all">All Transmissions</option>
            <option value="Manual">Manual</option>
            <option value="Automatic">Automatic</option>
          </select>
        </div>

        {/* Seating Capacity */}
        <div>
          <label
            htmlFor="filter-seating"
            className="block text-xs font-semibold text-[#657480] mb-1"
          >
            Seating Capacity
          </label>
          <select
            id="filter-seating"
            value={filters.seating}
            onChange={(e) => onChangeFilter('seating', e.target.value)}
            className="w-full h-10 px-3 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#202C35]"
          >
            <option value="all">Any Seating</option>
            <option value="5">5 Seats</option>
            <option value="7">7 Seats</option>
          </select>
        </div>

        {/* Example Ownership Count */}
        <div>
          <label
            htmlFor="filter-ownership"
            className="block text-xs font-semibold text-[#657480] mb-1"
          >
            Example Ownership Count
          </label>
          <select
            id="filter-ownership"
            value={filters.ownership}
            onChange={(e) => onChangeFilter('ownership', e.target.value)}
            className="w-full h-10 px-3 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#202C35]"
          >
            <option value="all">Any Ownership Example</option>
            <option value="1">1st Owner (Example)</option>
            <option value="2">2nd Owner (Example)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
