import { AlertTriangle } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import InspectionHotspots from '../components/InspectionHotspots';
import { BRAND } from '../config/brand';

export default function ConditionShowcase() {
  return (
    <section id="condition-showcase" className="leo-section bg-[#FAFBFC]">
      <div className="leo-container space-y-8">
        <div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          data-aos="fade-up"
        >
          <SectionHeading
            eyebrow="Transparent Vehicle Condition Showcase"
            title="Know More Before You Decide."
            subtitle="Explore the ten practical review areas a pre-owned car buyer may examine with qualified professionals prior to making a purchase decision."
          />

          <div className="rounded-xl bg-[#FDF6E9] border border-[#E4A84B]/50 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#7A5212] max-w-md">
            <AlertTriangle className="w-4 h-4 text-[#C28425] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-medium">{BRAND.notices.inspectionDisclaimer}</p>
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="90">
          <InspectionHotspots />
        </div>
      </div>
    </section>
  );
}
