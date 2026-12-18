import { MapPin, Phone, Mail, Clock, Building2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoEnquiry from '../components/DemoEnquiry';
import { BRAND } from '../config/brand';

export default function Contact({ prefilledVehicleName }) {
  return (
    <section id="contact" className="leo-section bg-[#FAFBFC]">
      <div className="leo-container space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Contact and Demonstration Enquiry"
            title="Let's Find the Car That Feels Right."
            subtitle="Review the fictional dealership contact placeholders and explore the non-collecting demonstration enquiry layout."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Demonstration Contact Details & Static Location Placeholder */}
          <div className="lg:col-span-5 space-y-5" data-aos="fade-up">
            <div className="bg-white rounded-2xl border border-[#DCE5EA] p-6 shadow-[var(--shadow-card)] space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DCE5EA]">
                <h3 className="font-heading font-bold text-lg text-[#183044]">
                  Demonstration Contact Details
                </h3>
                <span className="px-2.5 py-0.5 rounded-md bg-[#FDF6E9] border border-[#E4A84B]/40 text-[11px] font-semibold text-[#7A5212]">
                  Fictional Placeholders
                </span>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-[#164B63] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#657480]">
                      Business Name
                    </dt>
                    <dd className="font-semibold text-[#183044]">{BRAND.contact.businessName}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#164B63] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#657480]">
                      Location (Placeholder)
                    </dt>
                    <dd className="text-[#202C35]">{BRAND.contact.location}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#164B63] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#657480]">
                      Phone (Placeholder)
                    </dt>
                    <dd className="font-mono-spec text-[#202C35]">{BRAND.contact.phone}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#164B63] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#657480]">
                      Email (Sample)
                    </dt>
                    <dd className="text-[#164B63] font-medium">{BRAND.contact.email}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#164B63] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#657480]">
                      Business Hours (Demo Placeholder)
                    </dt>
                    <dd className="text-[#202C35]">{BRAND.contact.hours}</dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Static Showroom Location Placeholder (No Location API) */}
            <div className="bg-[#EDF3F6] rounded-2xl border border-[#DCE5EA] p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="font-heading font-bold text-sm text-[#183044]">
                  Static Showroom Location Placeholder
                </p>
                <span className="text-[11px] font-mono-spec text-[#164B63] font-semibold">
                  No Live Map API
                </span>
              </div>
              <div className="rounded-xl bg-white border border-[#DCE5EA] p-5 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-[#E5F4EE] text-[#164B63] inline-flex items-center justify-center mx-auto">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="font-heading font-semibold text-sm text-[#183044]">
                  {BRAND.contact.location}
                </p>
                <p className="text-xs text-[#657480]">
                  Illustrative dealership pin for layout demonstration only. No real showroom address or mapping API is connected.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Non-Collecting Demo Enquiry Interface */}
          <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="90">
            <DemoEnquiry prefilledVehicleName={prefilledVehicleName} />
          </div>
        </div>
      </div>
    </section>
  );
}
