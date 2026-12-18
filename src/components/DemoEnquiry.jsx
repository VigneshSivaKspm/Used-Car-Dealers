import { Info, ShieldAlert } from 'lucide-react';
import { BRAND } from '../config/brand';

const ENQUIRY_TYPES = [
  'Buy a Pre-Owned Car',
  'Sell an Existing Car',
  'Exchange a Car',
  'Request Vehicle Information',
  'Test-Drive Enquiry',
];

export default function DemoEnquiry({ prefilledVehicleName }) {
  return (
    <div className="bg-white rounded-2xl border border-[#DCE5EA] shadow-[var(--shadow-card)] p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#DCE5EA]">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#164B63]">
            Static Presentation Interface
          </span>
          <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#183044] mt-0.5">
            Demonstration Enquiry Interface
          </h3>
        </div>
        <span className="px-3 py-1 rounded-lg bg-[#FDF6E9] border border-[#E4A84B]/50 text-xs font-semibold text-[#7A5212]">
          Non-Collecting Demo
        </span>
      </div>

      {/* Mandatory Non-Collecting Disclaimer */}
      <div className="mt-5 rounded-xl bg-[#FDF6E9] border border-[#E4A84B]/50 p-4 flex items-start gap-3 text-xs sm:text-sm text-[#6E4910]">
        <ShieldAlert className="w-5 h-5 text-[#C28425] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="font-medium">{BRAND.notices.enquiryDisclaimer}</p>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-name" className="block text-xs font-semibold text-[#657480] mb-1">
            Full Name
          </label>
          <input
            id="enq-name"
            type="text"
            disabled
            readOnly
            placeholder="Visitor Name (Demo Placeholder)"
            className="w-full h-10 px-3.5 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#657480] cursor-not-allowed"
          />
        </div>

        <div>
          <label htmlFor="enq-phone" className="block text-xs font-semibold text-[#657480] mb-1">
            Contact Number
          </label>
          <input
            id="enq-phone"
            type="text"
            disabled
            readOnly
            placeholder="+91 XXXXX XXXXX (Demo Placeholder)"
            className="w-full h-10 px-3.5 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#657480] cursor-not-allowed font-mono-spec"
          />
        </div>

        <div>
          <label htmlFor="enq-email" className="block text-xs font-semibold text-[#657480] mb-1">
            Email Address
          </label>
          <input
            id="enq-email"
            type="email"
            disabled
            readOnly
            placeholder="visitor@example.com (Demo Placeholder)"
            className="w-full h-10 px-3.5 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#657480] cursor-not-allowed"
          />
        </div>

        <div>
          <label htmlFor="enq-category" className="block text-xs font-semibold text-[#657480] mb-1">
            Preferred Vehicle Category
          </label>
          <select
            id="enq-category"
            disabled
            defaultValue="Hatchback"
            className="w-full h-10 px-3.5 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#657480] cursor-not-allowed"
          >
            <option>Hatchback</option>
            <option>Sedan</option>
            <option>SUV</option>
            <option>MPV</option>
            <option>Electric / Hybrid</option>
          </select>
        </div>

        <div>
          <label htmlFor="enq-model" className="block text-xs font-semibold text-[#657480] mb-1">
            Preferred Vehicle Model
          </label>
          <input
            id="enq-model"
            type="text"
            disabled
            readOnly
            value={prefilledVehicleName || ''}
            placeholder="e.g., Terra Compact SUV (Demo)"
            className="w-full h-10 px-3.5 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#183044] cursor-not-allowed"
          />
        </div>

        <div>
          <label htmlFor="enq-budget" className="block text-xs font-semibold text-[#657480] mb-1">
            Approximate Budget
          </label>
          <select
            id="enq-budget"
            disabled
            defaultValue="₹6–8 Lakh"
            className="w-full h-10 px-3.5 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#657480] cursor-not-allowed"
          >
            <option>Under ₹4 Lakh</option>
            <option>₹4–6 Lakh</option>
            <option>₹6–8 Lakh</option>
            <option>₹8–12 Lakh</option>
            <option>Above ₹12 Lakh</option>
          </select>
        </div>

        <div>
          <label htmlFor="enq-fuel" className="block text-xs font-semibold text-[#657480] mb-1">
            Preferred Fuel Type
          </label>
          <select
            id="enq-fuel"
            disabled
            defaultValue="Petrol"
            className="w-full h-10 px-3.5 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#657480] cursor-not-allowed"
          >
            <option>Petrol</option>
            <option>Diesel</option>
            <option>CNG</option>
            <option>Hybrid</option>
            <option>Electric</option>
          </select>
        </div>

        <div>
          <label htmlFor="enq-trans" className="block text-xs font-semibold text-[#657480] mb-1">
            Transmission Preference
          </label>
          <select
            id="enq-trans"
            disabled
            defaultValue="Automatic"
            className="w-full h-10 px-3.5 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#657480] cursor-not-allowed"
          >
            <option>Manual</option>
            <option>Automatic</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enq-type" className="block text-xs font-semibold text-[#657480] mb-1">
            Enquiry Type
          </label>
          <select
            id="enq-type"
            disabled
            defaultValue={ENQUIRY_TYPES[0]}
            className="w-full h-10 px-3.5 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#657480] cursor-not-allowed"
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enq-message" className="block text-xs font-semibold text-[#657480] mb-1">
            Additional Message
          </label>
          <textarea
            id="enq-message"
            rows={3}
            disabled
            readOnly
            placeholder="Conceptual enquiry message field — disabled in demonstration mode."
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm text-[#657480] cursor-not-allowed resize-none"
          />
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-[#DCE5EA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-xs text-[#657480]">
          <Info className="w-4 h-4 text-[#164B63]" aria-hidden="true" />
          Static demonstration preview only — no form submission occurs.
        </span>
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="px-6 py-3 rounded-xl bg-[#164B63]/65 text-white text-sm font-semibold cursor-not-allowed shrink-0"
        >
          Request Car Enquiry — Demo
        </button>
      </div>
    </div>
  );
}
