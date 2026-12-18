import { Info, Lock } from 'lucide-react';

const CONCEPTUAL_FIELDS = [
  { id: 'sell-make', label: 'Vehicle Make — Example', placeholder: 'e.g., Sample Compact Brand (Demo)' },
  { id: 'sell-model', label: 'Vehicle Model — Example', placeholder: 'e.g., City Hatchback Concept (Demo)' },
  { id: 'sell-year', label: 'Manufacturing Year', placeholder: 'e.g., 2021 (Illustrative)' },
  { id: 'sell-fuel', label: 'Fuel Type', placeholder: 'e.g., Petrol / Diesel / CNG / EV' },
  { id: 'sell-transmission', label: 'Transmission', placeholder: 'e.g., Manual / Automatic' },
  { id: 'sell-km', label: 'Kilometres Driven', placeholder: 'e.g., 35,000 km (Example only)' },
  { id: 'sell-ownership', label: 'Example Ownership Details', placeholder: 'e.g., 1st Owner Concept' },
  { id: 'sell-condition', label: 'Vehicle Condition Information', placeholder: 'General condition notes (not evaluated)' },
  { id: 'sell-contact', label: 'Preferred Contact Method', placeholder: 'Phone or Email (Demo placeholder)' },
];

export default function DemoSellCar() {
  return (
    <div className="bg-white rounded-2xl border border-[#DCE5EA] shadow-[var(--shadow-card)] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#DCE5EA]">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#164B63]">
            <Lock className="w-3.5 h-3.5 text-[#55C6A3]" aria-hidden="true" />
            Non-Submitting Interface
          </span>
          <h3 className="font-heading font-bold text-xl text-[#183044] mt-0.5">
            Demonstration Vehicle Selling Interface
          </h3>
        </div>
        <span className="px-2.5 py-1 rounded-md bg-[#FDF6E9] border border-[#E4A84B]/40 text-[#7A5212] text-xs font-semibold">
          Presentation Only
        </span>
      </div>

      <div className="mt-4 rounded-xl bg-[#EDF3F6] border border-[#DCE5EA] p-3.5 flex items-start gap-2.5 text-xs text-[#202C35]">
        <Info className="w-4 h-4 text-[#164B63] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          These disabled conceptual fields illustrate what information a dealership evaluation conversation may cover. No registration numbers, personal identifiers, photographs, or valuations are collected or calculated.
        </p>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {CONCEPTUAL_FIELDS.map((field, index) => (
          <div
            key={field.id}
            className={index === CONCEPTUAL_FIELDS.length - 1 ? 'sm:col-span-2' : ''}
          >
            <label
              htmlFor={field.id}
              className="block text-xs font-semibold text-[#657480] mb-1"
            >
              {field.label}
            </label>
            <input
              id={field.id}
              type="text"
              disabled
              readOnly
              value=""
              placeholder={field.placeholder}
              className="w-full h-10 px-3 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#657480] cursor-not-allowed opacity-85"
            />
          </div>
        ))}
      </div>

      <div className="mt-5 pt-4 border-t border-[#DCE5EA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-[#657480]">
          No data is transmitted, stored, or used to generate a valuation.
        </p>
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="px-5 py-3 rounded-xl bg-[#164B63]/65 text-white text-sm font-semibold cursor-not-allowed shrink-0"
        >
          Request Car Evaluation — Demo
        </button>
      </div>
    </div>
  );
}
