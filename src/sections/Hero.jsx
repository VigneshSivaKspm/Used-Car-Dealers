import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';

const EXPERIENCE_PRINCIPLES = [
  'Clear Vehicle Details',
  'Practical Comparisons',
  'Budget-Based Discovery',
  'Personalised Enquiry Experience',
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-gradient-to-b from-[#EDF3F6] via-[#F4F8FA] to-[#FAFBFC] border-b border-[#DCE5EA] overflow-hidden"
    >
      <div className="leo-container py-10 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Spacious Light-Coloured Content Panel (shows first on mobile & left on desktop) */}
          <div
            className="lg:col-span-5 bg-white/95 rounded-2xl border border-[#DCE5EA] p-6 sm:p-8 lg:p-9 shadow-[0_16px_40px_-12px_rgba(24,48,68,0.1)]"
            data-aos="fade-up"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5F4EE] border border-[#55C6A3]/40 text-[#164B63] text-xs font-semibold tracking-wide mb-5">
              <span className="w-2 h-2 rounded-full bg-[#55C6A3]" aria-hidden="true" />
              Confidence Comes Standard — Demo Showcase
            </div>

            <h1 className="font-heading font-bold text-[#183044] leading-[1.08] tracking-tight text-[clamp(2.1rem,4vw,3.35rem)]">
              A Better Car.
              <br />
              <span className="text-[#164B63]">A Smarter Beginning.</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#657480] leading-relaxed">
              Discover pre-owned cars that match your lifestyle, preferences and budget through clear vehicle information and an organised car-buying experience.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <a
                href="#browse-cars"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#164B63] hover:bg-[#123D51] text-white text-sm font-semibold shadow-sm leo-btn-transition whitespace-nowrap"
              >
                <span>Browse Pre-Owned Cars</span>
                <ArrowRight className="w-4 h-4 text-[#55C6A3] shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#sell-your-car"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] hover:bg-[#EDF3F6] text-[#183044] text-sm font-semibold leo-btn-transition whitespace-nowrap"
              >
                <span>Sell or Exchange Your Car</span>
              </a>
            </div>

            {/* Four Experience Principles */}
            <ul className="mt-7 pt-6 border-t border-[#DCE5EA] grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EXPERIENCE_PRINCIPLES.map((principle) => (
                <li
                  key={principle}
                  className="flex items-center gap-2 text-sm font-semibold text-[#202C35]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#55C6A3] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Wide Architectural Showroom Photograph */}
          <div className="lg:col-span-7" data-aos="fade-in" data-aos-delay="120">
            <div className="relative rounded-2xl overflow-hidden border border-[#DCE5EA] shadow-[0_20px_44px_-12px_rgba(24,48,68,0.16)] bg-[#EDF3F6] aspect-[16/10]">
              <img
                src="/images/showroom/hero-showroom.webp"
                alt="Bright modern pre-owned automobile showroom displaying arranged hatchback, sedan, and family SUV concepts in natural daylight"
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#112735]/80 via-[#112735]/30 to-transparent p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 text-white">
                  <div>
                    <p className="font-heading font-semibold text-sm sm:text-base">
                      LEO Pre-Owned Cars — Illustrative Showroom Concept
                    </p>
                    <p className="text-xs text-[#CBD6DF]">
                      Compact Hatchbacks · Contemporary Sedans · Family SUVs · Executive Vehicles
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/15 backdrop-blur-xs border border-white/25 text-xs font-medium text-white">
                    <ShieldAlert className="w-3.5 h-3.5 text-[#E4A84B]" aria-hidden="true" />
                    Demonstration Imagery
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
