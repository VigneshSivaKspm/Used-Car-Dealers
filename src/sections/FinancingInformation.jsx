import { AlertCircle, Calculator, IndianRupee } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { BRAND } from '../config/brand';

const OWNERSHIP_COST_CATEGORIES = [
  'Actual vehicle purchase price',
  'Applicable registration or transfer-related costs',
  'Insurance',
  'Financing costs, where applicable',
  'Fuel or charging expenses',
  'Routine maintenance',
  'Potential repairs',
];

const STATIC_FINANCE_FIELDS = [
  { label: 'Vehicle Price', value: 'Illustrative' },
  { label: 'Down Payment', value: 'Not Calculated' },
  { label: 'Finance Duration', value: 'Not Selected' },
  { label: 'Interest Rate', value: 'Not Connected' },
  { label: 'Monthly EMI', value: 'Not Available' },
];

export default function FinancingInformation() {
  return (
    <section id="financing-info" className="leo-section bg-[#FAFBFC]">
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Total Ownership Cost Categories */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-up">
            <SectionHeading
              eyebrow="Used Car Generalised Financing Information"
              title="Understand the Full Cost of Ownership."
              subtitle="Planning for a pre-owned car goes beyond the sticker figure. Reviewing everyday ownership expense categories helps set realistic expectations."
            />

            <div className="bg-white rounded-2xl border border-[#DCE5EA] p-5 sm:p-6 shadow-[var(--shadow-card)]">
              <h3 className="font-heading font-bold text-base text-[#183044] mb-4 flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-[#164B63]" aria-hidden="true" />
                <span>Common Vehicle Ownership Cost Categories</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OWNERSHIP_COST_CATEGORIES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#202C35] bg-[#FAFBFC] border border-[#DCE5EA] rounded-xl px-3.5 py-2.5"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#55C6A3] shrink-0 mt-2" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Compact Static Finance Information Interface */}
          <div className="lg:col-span-6" data-aos="fade-up" data-aos-delay="90">
            <div className="bg-white rounded-2xl border border-[#DCE5EA] shadow-[var(--shadow-card)] overflow-hidden">
              <div className="bg-[#164B63] text-white px-6 py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Calculator className="w-5 h-5 text-[#55C6A3]" aria-hidden="true" />
                  <h3 className="font-heading font-bold text-lg text-white">
                    Static Finance Information Overview
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-white/15 text-xs font-semibold">
                  Not Connected
                </span>
              </div>

              <dl className="divide-y divide-[#DCE5EA]">
                {STATIC_FINANCE_FIELDS.map((field) => (
                  <div
                    key={field.label}
                    className="flex items-center justify-between px-6 py-4 text-sm"
                  >
                    <dt className="font-medium text-[#657480]">{field.label}</dt>
                    <dd className="font-mono-spec font-semibold text-[#183044] bg-[#EDF3F6] px-3 py-1 rounded-lg">
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="px-6 py-4 bg-[#FDF6E9] border-t border-[#E4A84B]/40 flex items-start gap-2.5 text-xs sm:text-sm text-[#7A5212]">
                <AlertCircle className="w-4 h-4 text-[#C28425] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-medium">{BRAND.notices.financingDisclaimer}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
