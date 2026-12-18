import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';

export default function FAQ() {
  return (
    <section id="faq" className="leo-section bg-[#FAFBFC]">
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-4" data-aos="fade-up">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Clear Answers About This Demonstration."
              subtitle="Direct explanations covering vehicle availability, illustrative pricing, condition checks, financing placeholders, and non-collecting enquiry forms."
            />
          </div>

          <div className="lg:col-span-8" data-aos="fade-up" data-aos-delay="80">
            <FAQAccordion />
          </div>
        </div>
      </div>
    </section>
  );
}
