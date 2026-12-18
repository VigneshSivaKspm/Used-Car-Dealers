import {
  Compass,
  Wallet,
  Scale,
  FileSearch,
  Wrench,
  FileCheck2,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const GUIDE_STAGES = [
  {
    Icon: Compass,
    title: 'Understand Your Requirements',
    description:
      'Consider passenger needs, regular travelling patterns and parking requirements.',
  },
  {
    Icon: Wallet,
    title: 'Review Your Overall Budget',
    description:
      'Consider the intended purchase budget alongside other relevant ownership expenses.',
  },
  {
    Icon: Scale,
    title: 'Compare Suitable Vehicles',
    description:
      'Review categories, model years, transmission types and verified vehicle specifications.',
  },
  {
    Icon: FileSearch,
    title: 'Review Documentation',
    description:
      'Ensure appropriate vehicle documents are examined by suitable professionals.',
  },
  {
    Icon: Wrench,
    title: 'Arrange an Appropriate Inspection',
    description:
      'Consider a qualified mechanical inspection before making a purchase decision.',
  },
  {
    Icon: FileCheck2,
    title: 'Review the Final Agreement',
    description:
      'Confirm actual pricing, terms and responsibilities with the real seller.',
  },
];

export default function BuyerGuide() {
  return (
    <section id="buyer-guide" className="leo-section bg-[#FAFBFC]">
      <div className="leo-container space-y-10">
        <div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5"
          data-aos="fade-up"
        >
          <SectionHeading
            eyebrow="First-Time Car Buyer Guide"
            title="Your First Car, with More Confidence."
            subtitle="A practical six-stage visual checklist outlining key factors first-time buyers often consider when evaluating a pre-owned vehicle."
          />
          <p className="text-xs text-[#657480] max-w-sm">
            Educational guidance only — real transactions always require independent due diligence and professional verification.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GUIDE_STAGES.map(({ Icon, title, description }, idx) => (
            <div
              key={title}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 65, 325)}
              className="bg-white rounded-2xl border border-[#DCE5EA] p-6 shadow-[var(--shadow-card)] flex flex-col justify-between leo-card-hover"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#EDF3F6] text-[#164B63] inline-flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono-spec text-xs font-semibold px-2.5 py-1 rounded-md bg-[#E5F4EE] text-[#164B63]">
                    Stage 0{idx + 1}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-lg text-[#183044]">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-[#657480] leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
