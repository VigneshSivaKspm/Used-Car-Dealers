import { Quote, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { TESTIMONIALS } from '../data/testimonials';
import { BRAND } from '../config/brand';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="leo-section bg-[#EDF3F6] border-y border-[#DCE5EA]"
    >
      <div className="leo-container space-y-10">
        <div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5"
          data-aos="fade-up"
        >
          <SectionHeading
            eyebrow="Customer Experience Testimonials"
            title="Every Car Has a New Beginning."
            subtitle="Illustrative customer perspectives highlighting how clear vehicle specifications, comparisons, and exchange guidance support thoughtful decisions."
          />

          <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FDF6E9] border border-[#E4A84B]/50 text-xs font-semibold text-[#7A5212] self-start lg:self-auto">
            <Info className="w-4 h-4 text-[#C28425] shrink-0" aria-hidden="true" />
            {BRAND.notices.testimonialsDisclaimer}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <blockquote
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="bg-white rounded-2xl border border-[#DCE5EA] p-6 sm:p-7 shadow-[var(--shadow-card)] flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#E5F4EE] text-[#164B63] inline-flex items-center justify-center mb-4">
                  <Quote className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-base text-[#202C35] leading-relaxed">
                  “{item.quote}”
                </p>
              </div>

              <footer className="mt-6 pt-4 border-t border-[#DCE5EA] flex items-center justify-between gap-2">
                <div>
                  <p className="font-heading font-bold text-sm text-[#183044]">
                    {item.role}
                  </p>
                  <p className="text-xs text-[#657480]">{item.context}</p>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#FAFBFC] border border-[#DCE5EA] text-[11px] font-semibold text-[#657480]">
                  Demo Example
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
