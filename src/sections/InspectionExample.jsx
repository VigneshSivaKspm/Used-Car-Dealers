import SectionHeading from '../components/SectionHeading';
import InspectionReport from '../components/InspectionReport';

export default function InspectionExample() {
  return (
    <section id="inspection-report" className="leo-section bg-[#EDF3F6] border-y border-[#DCE5EA]">
      <div className="leo-container space-y-8">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Sample Vehicle Inspection Report"
            title="What a Clear Inspection Report Could Show."
            subtitle="An illustrative layout showing how review statuses can be communicated honestly—highlighting where verification or professional evaluation is still required."
          />
        </div>

        <div data-aos="fade-up" data-aos-delay="90">
          <InspectionReport />
        </div>
      </div>
    </section>
  );
}
