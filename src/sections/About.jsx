import SectionHeading from '../components/SectionHeading';

export default function About() {
  return (
    <section id="about" className="leo-section bg-[#EDF3F6] border-y border-[#DCE5EA]">
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Editorial Content */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-up">
            <SectionHeading
              eyebrow="About LEO Pre-Owned Cars"
              title="A Modern Approach to Pre-Owned Car Discovery."
            />

            <div className="space-y-4 text-base text-[#202C35] leading-relaxed">
              <p>
                LEO Pre-Owned Cars represents a contemporary used automobile dealership concept focused on clear vehicle information, practical comparisons and an accessible customer experience.
              </p>
              <p>
                Our demonstration vehicle portfolio illustrates a variety of automotive categories, model years, powertrains and budget preferences to help visitors understand the potential of an organised pre-owned vehicle platform.
              </p>
              <p>
                From discovering a suitable car to reviewing example specifications and understanding the importance of vehicle condition and documentation, LEO Pre-Owned Cars showcases a thoughtful approach to automotive retail presentation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white rounded-2xl border border-[#DCE5EA] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#164B63]">
                  Mission
                </p>
                <p className="mt-2 text-sm text-[#202C35] leading-relaxed">
                  To demonstrate a clear, approachable and customer-focused pre-owned vehicle discovery experience.
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-[#DCE5EA] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#164B63]">
                  Vision
                </p>
                <p className="mt-2 text-sm text-[#202C35] leading-relaxed">
                  To represent a modern automobile destination where transparent information and thoughtful customer guidance support informed vehicle exploration.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Bright Contemporary Showroom Lineup */}
          <div className="lg:col-span-6" data-aos="fade-up" data-aos-delay="100">
            <div className="rounded-2xl overflow-hidden border border-[#DCE5EA] shadow-[var(--shadow-card)] bg-white aspect-[16/11]">
              <img
                src="/images/showroom/indoor-display.webp"
                alt="Bright contemporary pre-owned car showroom with an organised indoor vehicle lineup"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
