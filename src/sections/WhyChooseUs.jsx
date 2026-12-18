import {
  FileSpreadsheet,
  Wallet,
  GitCompare,
  ShieldCheck,
  LayoutGrid,
  MessageSquareHeart,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const ADVANTAGES = [
  {
    Icon: FileSpreadsheet,
    title: 'Transparent Vehicle Presentation',
    description:
      'Clearly organised illustrative model, mileage, transmission and price information.',
  },
  {
    Icon: Wallet,
    title: 'Budget-Based Discovery',
    description:
      'Explore vehicle concepts based on selected sample price categories.',
  },
  {
    Icon: GitCompare,
    title: 'Practical Vehicle Comparison',
    description:
      'Compare relevant characteristics using structured fictional data.',
  },
  {
    Icon: ShieldCheck,
    title: 'Condition Awareness',
    description:
      'Understand the types of inspection and documentation information worth reviewing.',
  },
  {
    Icon: LayoutGrid,
    title: 'Diverse Vehicle Categories',
    description:
      'Explore compact cars, sedans, SUVs, MPVs and alternative-powertrain concepts.',
  },
  {
    Icon: MessageSquareHeart,
    title: 'Customer-Focused Enquiries',
    description:
      'Discover an organised presentation of dealership enquiry experiences.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="leo-section bg-[#FAFBFC]">
      <div className="leo-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7" data-aos="fade-up">
            <SectionHeading
              eyebrow="Why Choose LEO Pre-Owned Cars"
              title="Clarity at Every Step of the Journey."
              subtitle="Designed around organised information, clear layouts, and helpful educational context rather than overwhelming classifieds clutter."
            />
          </div>
          <div className="lg:col-span-5" data-aos="fade-up" data-aos-delay="90">
            <div className="rounded-2xl overflow-hidden border border-[#DCE5EA] shadow-[var(--shadow-card)] aspect-[16/10] bg-[#EDF3F6]">
              <img
                src="/images/showroom/consultation-desk.webp"
                alt="Customer consultation desk in a bright modern pre-owned vehicle showroom"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ADVANTAGES.map(({ Icon, title, description }, idx) => (
            <div
              key={title}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 65, 325)}
              className="bg-white rounded-2xl border border-[#DCE5EA] p-6 shadow-[var(--shadow-card)] leo-card-hover"
            >
              <div className="w-11 h-11 rounded-xl bg-[#E5F4EE] text-[#164B63] inline-flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-bold text-lg text-[#183044]">{title}</h3>
              <p className="mt-2 text-sm text-[#657480] leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
