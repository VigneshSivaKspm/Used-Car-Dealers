import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="leo-section bg-[#EDF3F6] border-y border-[#DCE5EA]">
      <div className="leo-container">
        <div
          className="rounded-3xl overflow-hidden border border-[#DCE5EA] bg-[#164B63] text-white shadow-[0_24px_48px_-14px_rgba(17,39,53,0.22)] grid grid-cols-1 lg:grid-cols-12 items-stretch"
          data-aos="fade-up"
        >
          {/* Left Content Panel */}
          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#55C6A3]">
              <span className="w-2 h-2 rounded-full bg-[#55C6A3]" aria-hidden="true" />
              Smarter Pre-Owned Discovery
            </span>

            <h2 className="font-heading font-bold text-white leading-[1.12] text-[clamp(1.75rem,3.2vw,2.6rem)]">
              Your Next Journey
              <br />
              Doesn&apos;t Have to Start with a New Car.
            </h2>

            <p className="text-base sm:text-lg text-[#D8E5EC] leading-relaxed">
              Explore pre-owned automobile concepts that match your preferences, lifestyle and intended budget through a clear and confident discovery experience.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href="#browse-cars"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#55C6A3] hover:bg-[#46B592] text-[#112735] text-sm sm:text-base font-bold leo-btn-transition"
              >
                <span>Browse Pre-Owned Cars</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#car-exchange"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/25 bg-white/10 hover:bg-white/15 text-white text-sm sm:text-base font-semibold leo-btn-transition"
              >
                <span>Explore Car Exchange</span>
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[380px] bg-[#112735]">
            <img
              src="/images/sections/final-cta-car.webp"
              alt="Modern passenger vehicle parked neatly outside a contemporary residential home in warm afternoon light"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
