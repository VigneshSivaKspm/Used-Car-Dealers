import {
  FileText,
  UserCheck,
  Wrench,
  Shield,
  ClipboardCheck,
  FolderCheck,
  Info,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const DOC_CATEGORIES = [
  {
    Icon: FileText,
    title: 'Vehicle registration information',
    note: 'General registration particulars and chassis/engine alignment as applicable locally.',
  },
  {
    Icon: UserCheck,
    title: 'Ownership details',
    note: 'Historical ownership count and seller identity alignment for transfer readiness.',
  },
  {
    Icon: Wrench,
    title: 'Available service records',
    note: 'Dated maintenance logs or workshop invoices where preserved by prior owners.',
  },
  {
    Icon: Shield,
    title: 'Vehicle insurance information',
    note: 'Active policy status, coverage type, and transferability requirements.',
  },
  {
    Icon: ClipboardCheck,
    title: 'Applicable vehicle inspection information',
    note: 'Statutory fitness, emissions, or independent mechanical evaluation records.',
  },
  {
    Icon: FolderCheck,
    title: 'Relevant purchase and transfer documentation',
    note: 'Signed sale terms, clearance letters, and jurisdiction-specific transfer forms.',
  },
];

export default function VehicleDocumentation() {
  return (
    <section
      id="documentation"
      className="leo-section bg-[#EDF3F6] border-y border-[#DCE5EA]"
    >
      <div className="leo-container space-y-10">
        <div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          data-aos="fade-up"
        >
          <SectionHeading
            eyebrow="Vehicle Documentation Awareness"
            title="Important Information Deserves a Closer Look."
            subtitle="Understanding which categories of paperwork typically matter helps buyers prepare thoughtful questions before completing any real-world vehicle transaction."
          />

          <div className="bg-white rounded-xl border border-[#DCE5EA] p-4 flex items-start gap-2.5 text-xs text-[#202C35] max-w-md">
            <Info className="w-4 h-4 text-[#164B63] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              Documentation requirements and procedures depend on the applicable jurisdiction and vehicle circumstances. Any actual transaction must use current verified requirements and appropriate documentation.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DOC_CATEGORIES.map(({ Icon, title, note }, idx) => (
            <div
              key={title}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 65, 325)}
              className="bg-white rounded-2xl border border-[#DCE5EA] p-5 sm:p-6 shadow-[var(--shadow-card)] flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-[#E5F4EE] text-[#164B63] inline-flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#657480] mb-1">
                  Generic Category
                </p>
                <h3 className="font-heading font-bold text-base text-[#183044] capitalize">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm text-[#657480] leading-relaxed">{note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
