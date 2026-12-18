import { AlertTriangle, FileText, Info } from 'lucide-react';
import { SAMPLE_INSPECTION_REPORT } from '../data/inspections';

export default function InspectionReport() {
  return (
    <div className="bg-white rounded-2xl border border-[#DCE5EA] shadow-[var(--shadow-card)] overflow-hidden">
      {/* Report Header */}
      <div className="bg-[#183044] text-white px-5 sm:px-7 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5 text-[#55C6A3]" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#55C6A3]">
              {SAMPLE_INSPECTION_REPORT.reportType}
            </p>
            <h3 className="font-heading font-bold text-xl text-white mt-0.5">
              {SAMPLE_INSPECTION_REPORT.vehicleName} ({SAMPLE_INSPECTION_REPORT.modelYear})
            </h3>
            <p className="text-xs text-[#CBD6DF] font-mono-spec mt-0.5">
              Recorded Mileage Example: {SAMPLE_INSPECTION_REPORT.mileageExample}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E4A84B]/20 border border-[#E4A84B]/50 text-[#F6D395] text-xs font-semibold self-start">
          <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
          Illustrative Preview Only — Not a Verified Certificate
        </span>
      </div>

      {/* Report Table */}
      <div className="divide-y divide-[#DCE5EA]">
        <div className="grid grid-cols-1 sm:grid-cols-12 px-5 sm:px-7 py-3 bg-[#FAFBFC] text-xs font-semibold uppercase tracking-wider text-[#657480]">
          <div className="sm:col-span-5">Review Area</div>
          <div className="sm:col-span-2 hidden sm:block">Category</div>
          <div className="sm:col-span-5">Demonstration Status</div>
        </div>

        {SAMPLE_INSPECTION_REPORT.rows.map((row) => (
          <div
            key={row.area}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 px-5 sm:px-7 py-4 items-center hover:bg-[#FAFBFC] transition-colors"
          >
            <div className="sm:col-span-5 font-semibold text-sm text-[#183044]">
              {row.area}
            </div>
            <div className="sm:col-span-2 hidden sm:block text-xs text-[#657480]">
              {row.category}
            </div>
            <div className="sm:col-span-5 flex sm:justify-start">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FDF6E9] border border-[#E4A84B]/45 text-xs font-semibold text-[#7A5212]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E4A84B]" aria-hidden="true" />
                {row.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Notice */}
      <div className="px-5 sm:px-7 py-4 bg-[#EDF3F6] border-t border-[#DCE5EA] flex items-start gap-2.5 text-xs text-[#202C35]">
        <Info className="w-4 h-4 text-[#164B63] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          This presentation-only report format illustrates how transparent condition notes may be structured. No technical verification, odometer check, or downloadable inspection certificate is generated.
        </p>
      </div>
    </div>
  );
}
