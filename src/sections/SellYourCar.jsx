import { CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoSellCar from '../components/DemoSellCar';

const SELLING_JOURNEY = [
  'Discuss basic vehicle information.',
  "Review the vehicle's overall condition.",
  'Consider available documentation.',
  'Explore how a professional evaluation may be conducted.',
  'Discuss an actual proposal with an appropriate real dealership.',
];

export default function SellYourCar() {
  return (
    <section id="sell-your-car" className="leo-section bg-[#FAFBFC]">
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Visual & 5-Step Journey */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-up">
            <SectionHeading
              eyebrow="Sell Your Car"
              title="Give Your Car Its Next Chapter."
              subtitle="See how a transparent pre-owned automobile dealership can guide vehicle owners through a calm, structured evaluation enquiry."
            />

            <div className="rounded-2xl overflow-hidden border border-[#DCE5EA] shadow-[var(--shadow-card)] bg-[#EDF3F6] aspect-[16/10]">
              <img
                src="/images/sections/sell-car-owner.webp"
                alt="Illustrative car owner standing beside a clean silver sedan in a bright modern dealership courtyard"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="bg-white rounded-2xl border border-[#DCE5EA] p-5 sm:p-6">
              <h3 className="font-heading font-bold text-base text-[#183044] mb-3.5">
                Demonstration Selling Journey
              </h3>
              <ol className="space-y-3">
                {SELLING_JOURNEY.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-[#202C35]">
                    <span className="w-6 h-6 rounded-full bg-[#E5F4EE] text-[#164B63] font-mono-spec text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-4 pt-3.5 border-t border-[#DCE5EA] flex items-center gap-2 text-xs text-[#657480]">
                <CheckCircle2 className="w-4 h-4 text-[#55C6A3] shrink-0" aria-hidden="true" />
                <span>Informational demonstration only — no actual valuations provided.</span>
              </div>
            </div>
          </div>

          {/* Right: Non-Collecting Demonstration Interface */}
          <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="100">
            <DemoSellCar />
          </div>
        </div>
      </div>
    </section>
  );
}
