import { useState } from 'react';
import { Search, Info } from 'lucide-react';
import { BRAND } from '../config/brand';

const BUDGET_OPTIONS = [
  { value: 'all', label: 'Any Budget' },
  { value: 'under-4', label: 'Under ₹4 Lakh' },
  { value: '4-6', label: '₹4–6 Lakh' },
  { value: '6-8', label: '₹6–8 Lakh' },
  { value: '8-12', label: '₹8–12 Lakh' },
  { value: 'above-12', label: 'Above ₹12 Lakh' },
];

const BODY_TYPES = ['Any Body Type', 'Hatchback', 'Sedan', 'SUV', 'MPV'];
const FUEL_TYPES = ['Any Fuel Type', 'Petrol', 'Diesel', 'CNG', 'Hybrid', 'Electric'];
const TRANSMISSIONS = ['Any Transmission', 'Manual', 'Automatic'];

export default function QuickCarFinder({ onApplyQuickFilter, matchingPreviewCount }) {
  const [budget, setBudget] = useState('all');
  const [bodyType, setBodyType] = useState('Any Body Type');
  const [fuelType, setFuelType] = useState('Any Fuel Type');
  const [transmission, setTransmission] = useState('Any Transmission');

  const handleSubmit = (e) => {
    e.preventDefault();
    onApplyQuickFilter({
      budget,
      bodyType: bodyType === 'Any Body Type' ? 'all' : bodyType,
      fuelType: fuelType === 'Any Fuel Type' ? 'all' : fuelType,
      transmission: transmission === 'Any Transmission' ? 'all' : transmission,
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-[#DCE5EA] shadow-[0_12px_32px_-8px_rgba(24,48,68,0.1)] p-5 sm:p-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#164B63] mb-1.5">
            <span className="w-2 h-2 rounded-full bg-[#55C6A3]" aria-hidden="true" />
            Quick Car Finder
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#183044]">
            Find a Car That Fits Your Life.
          </h2>
        </div>

        <p className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#657480] bg-[#FDF6E9] border border-[#E4A84B]/40 rounded-lg px-3.5 py-2">
          <Info className="w-4 h-4 text-[#C28425] shrink-0" aria-hidden="true" />
          <span>{BRAND.notices.generalDataset}</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
        {/* Budget */}
        <div>
          <label
            htmlFor="finder-budget"
            className="block text-xs font-semibold uppercase tracking-wider text-[#657480] mb-1.5"
          >
            Budget
          </label>
          <select
            id="finder-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-[#202C35] text-sm font-medium focus:border-[#164B63] focus:bg-white transition-colors"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Body Type */}
        <div>
          <label
            htmlFor="finder-body"
            className="block text-xs font-semibold uppercase tracking-wider text-[#657480] mb-1.5"
          >
            Body Type
          </label>
          <select
            id="finder-body"
            value={bodyType}
            onChange={(e) => setBodyType(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-[#202C35] text-sm font-medium focus:border-[#164B63] focus:bg-white transition-colors"
          >
            {BODY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Fuel Type */}
        <div>
          <label
            htmlFor="finder-fuel"
            className="block text-xs font-semibold uppercase tracking-wider text-[#657480] mb-1.5"
          >
            Fuel Type
          </label>
          <select
            id="finder-fuel"
            value={fuelType}
            onChange={(e) => setFuelType(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-[#202C35] text-sm font-medium focus:border-[#164B63] focus:bg-white transition-colors"
          >
            {FUEL_TYPES.map((fuel) => (
              <option key={fuel} value={fuel}>
                {fuel}
              </option>
            ))}
          </select>
        </div>

        {/* Transmission */}
        <div>
          <label
            htmlFor="finder-transmission"
            className="block text-xs font-semibold uppercase tracking-wider text-[#657480] mb-1.5"
          >
            Transmission
          </label>
          <select
            id="finder-transmission"
            value={transmission}
            onChange={(e) => setTransmission(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-[#202C35] text-sm font-medium focus:border-[#164B63] focus:bg-white transition-colors"
          >
            {TRANSMISSIONS.map((tr) => (
              <option key={tr} value={tr}>
                {tr}
              </option>
            ))}
          </select>
        </div>

        {/* Primary CTA */}
        <div>
          <button
            type="submit"
            className="w-full h-11 px-5 rounded-xl bg-[#164B63] hover:bg-[#123D51] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 leo-btn-transition cursor-pointer shadow-xs"
          >
            <Search className="w-4 h-4 text-[#55C6A3]" aria-hidden="true" />
            <span>Show Matching Cars</span>
          </button>
        </div>
      </form>

      <div className="mt-4 pt-4 border-t border-[#DCE5EA] flex flex-wrap items-center justify-between gap-2 text-xs text-[#657480]">
        <span>
          Frontend demonstration filter using static sample vehicle concepts ({matchingPreviewCount} sample listings currently loaded).
        </span>
        <span className="font-mono-spec text-[#164B63] font-medium">
          Illustrative Demo Dataset
        </span>
      </div>
    </div>
  );
}
