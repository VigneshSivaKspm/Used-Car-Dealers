import { ArrowRight, RefreshCw } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const EXCHANGE_STEPS = [
  'Explore a preferred replacement vehicle.',
  "Review the existing vehicle's condition.",
  'Consider appropriate vehicle documentation.',
  'Discuss a professional evaluation.',
  'Review a proposed exchange arrangement with a real dealership.',
];

export default function CarExchange() {
  return (
    <section id="car-exchange" className="leo-section bg-[#EDF3F6] border-y border-[#DCE5EA]">
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Visual: Side-by-side Exchange Concept */}
          <div className="lg:col-span-6" data-aos="fade-up">
            <div className="relative rounded-2xl overflow-hidden border border-[#DCE5EA] shadow-[var(--shadow-card)] bg-white aspect-[16/10]">
              <img
                src="/images/sections/car-exchange.webp"
                alt="Balanced side-by-side visual showing an everyday compact vehicle concept and a newer contemporary replacement SUV concept"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1.5 rounded-lg bg-[#112735]/85 text-white text-xs font-medium inline-flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 text-[#55C6A3]" aria-hidden="true" />
                  Existing Vehicle → Replacement Concept (Illustrative)
                </span>
              </div>
            </div>
          </div>

          {/* Right Content: Demonstration Exchange Process */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-up" data-aos-delay="90">
            <SectionHeading
              eyebrow="Car Exchange Experience"
              title="Upgrade Your Drive, at Your Own Pace."
              subtitle="Understand the practical stages of transitioning from a current vehicle to another pre-owned model, without implied eligibility or fixed exchange promises."
            />

            <div className="bg-white rounded-2xl border border-[#DCE5EA] p-5 sm:p-6">
              <h3 className="font-heading font-bold text-base text-[#183044] mb-4">
                Demonstration Exchange Process
              </h3>
              <ol className="space-y-3">
                {EXCHANGE_STEPS.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3 text-sm sm:text-base text-[#202C35]">
                    <span className="w-6 h-6 rounded-lg bg-[#EDF3F6] text-[#164B63] font-mono-spec text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#164B63] hover:bg-[#123D51] text-white text-sm sm:text-base font-semibold shadow-sm leo-btn-transition"
              >
                <span>Explore Car Exchange</span>
                <ArrowRight className="w-4 h-4 text-[#55C6A3]" aria-hidden="true" />
              </a>
              <span className="text-xs text-[#657480]">
                Navigates to the non-collecting demonstration enquiry section.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
