import SectionHeading from '../components/SectionHeading';
import ComparisonTable from '../components/ComparisonTable';

export default function VehicleComparison({
  allVehicles,
  comparedIds,
  onAddVehicle,
  onRemoveVehicle,
  onViewDetails,
}) {
  return (
    <section id="compare-cars" className="leo-section bg-[#FAFBFC]">
      <div className="leo-container space-y-8">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Interactive Car Comparison"
            title="Compare the Cars That Interest You."
            subtitle="Place up to three fictional pre-owned vehicles side by side to review body types, model years, illustrative mileage, powertrains, seating, and sample prices."
          />
        </div>

        <div data-aos="fade-up" data-aos-delay="80">
          <ComparisonTable
            allVehicles={allVehicles}
            selectedIds={comparedIds}
            onAddVehicle={onAddVehicle}
            onRemoveVehicle={onRemoveVehicle}
            onViewDetails={onViewDetails}
          />
        </div>
      </div>
    </section>
  );
}
