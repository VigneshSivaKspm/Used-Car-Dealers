import { Info } from 'lucide-react';
import { BRAND } from '../config/brand';

const CAPABILITIES = [
  { label: 'Vehicle Categories', figure: '8+' },
  { label: 'Demonstration Car Concepts', figure: '50+' },
  { label: 'Vehicle Discovery Options', figure: '20+' },
  { label: 'Illustrative Industry Experience', figure: '10+ Years' },
];

export default function BrandStats() {
  return (
    <section
      aria-label="Sample Business Capabilities"
      className="bg-[#164B63] text-white py-12 sm:py-16 border-y border-[#112735]"
    >
      <div className="leo-container space-y-6">
        <div
          className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/15"
          data-aos="fade-in"
        >
          {CAPABILITIES.map((item) => (
            <div key={item.label} className="px-4 py-4 sm:py-2 text-center">
              <p className="font-mono-spec font-semibold text-3xl sm:text-4xl text-[#55C6A3] tracking-tight">
                {item.figure}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#E5EFF4]">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-[#CBD6DF] inline-flex items-center justify-center gap-1.5 w-full">
          <Info className="w-3.5 h-3.5 text-[#E4A84B] shrink-0" aria-hidden="true" />
          <span>{BRAND.notices.statsDisclaimer}</span>
        </p>
      </div>
    </section>
  );
}
