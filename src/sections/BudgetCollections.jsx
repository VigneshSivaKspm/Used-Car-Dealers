import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import BudgetSelector from '../components/BudgetSelector';
import { BRAND } from '../config/brand';

export default function BudgetCollections({
  activeBudgetId,
  onSelectBudget,
  matchingVehicles,
  onViewDetails,
  onBrowseAllWithBudget,
}) {
  return (
    <section id="budget-discovery" className="leo-section bg-[#E5F4EE]/55 border-y border-[#DCE5EA]">
      <div className="leo-container space-y-8">
        <div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5"
          data-aos="fade-up"
        >
          <SectionHeading
            eyebrow="Cars by Budget"
            title="Explore Within Your Preferred Budget."
            subtitle="Select an illustrative price bracket to preview matching fictional pre-owned car concepts without urgency banners or speculative financing claims."
          />

          <div className="rounded-xl bg-white border border-[#DCE5EA] px-4 py-2.5 flex items-start gap-2.5 text-xs text-[#657480] max-w-md">
            <Info className="w-4 h-4 text-[#164B63] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{BRAND.notices.budgetNotice}</span>
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="80">
          <BudgetSelector
            activeBudgetId={activeBudgetId}
            onSelectBudget={onSelectBudget}
            matchingVehicles={matchingVehicles}
            onViewDetails={onViewDetails}
            onBrowseAllWithBudget={onBrowseAllWithBudget}
          />
        </div>
      </div>
    </section>
  );
}
