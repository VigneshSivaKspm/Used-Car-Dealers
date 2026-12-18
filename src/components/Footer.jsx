import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Globe, Share2, MessageSquare } from 'lucide-react';
import { BRAND } from '../config/brand';
import DeveloperCredit from './DeveloperCredit';

export default function Footer({ onCategoryQuickSelect }) {
  const [logoSrc, setLogoSrc] = useState(BRAND.logo.local);

  const browseItems = [
    { label: 'Hatchbacks', filter: { bodyType: 'Hatchback' } },
    { label: 'Sedans', filter: { bodyType: 'Sedan' } },
    { label: 'SUVs', filter: { bodyType: 'SUV' } },
    { label: 'Automatic Cars', filter: { transmission: 'Automatic' } },
    { label: 'Budget-Friendly Cars', filter: { budget: 'under-6' } },
    { label: 'Electric and Hybrid Cars', filter: { fuelGroup: 'alt-powertrain' } },
  ];

  const experienceItems = [
    { label: 'Car Comparison', href: '#compare-cars' },
    { label: 'Sell Your Car', href: '#sell-your-car' },
    { label: 'Car Exchange', href: '#car-exchange' },
    { label: 'Inspection Information', href: '#condition-showcase' },
    { label: 'First-Time Buyer Guide', href: '#buyer-guide' },
    { label: 'Financing Information', href: '#financing-info' },
  ];

  const companyItems = [
    { label: 'About Us', href: '#about' },
    { label: 'Showroom', href: '#showroom' },
    { label: 'FAQs', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#112735] text-[#CBD6DF] pt-14 sm:pt-16 pb-6 border-t border-white/10">
      <div className="leo-container">
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12"
          data-aos="fade-in"
        >
          {/* Column 1 — Brand */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="inline-flex items-center gap-3 group">
              <div className="h-12 w-auto flex items-center justify-center rounded-xl bg-white px-2 py-1.5 shadow-xs">
                <img
                  src={logoSrc}
                  onError={() => setLogoSrc(BRAND.logo.fallback)}
                  alt={BRAND.logo.alt}
                  className="h-full w-auto object-contain"
                  width="40"
                  height="40"
                />
              </div>
              <div>
                <p className="font-heading font-bold text-lg text-white leading-tight">
                  {BRAND.name}
                </p>
                <p className="text-xs font-medium text-[#55C6A3] tracking-wide">
                  {BRAND.tagline}
                </p>
              </div>
            </a>

            <p className="text-sm text-[#B7C6D1] leading-relaxed max-w-sm">
              A demonstration pre-owned automobile destination showcasing vehicle discovery,
              practical comparisons and professional customer experiences.
            </p>

            {/* Demonstration Placeholder Social Icons (Non-linked) */}
            <div className="pt-1">
              <p className="text-[11px] uppercase tracking-wider text-[#8CA2B1] mb-2">
                Social Channels — Demonstration Placeholders
              </p>
              <div className="flex items-center gap-2.5">
                {[
                  { Icon: Globe, label: 'Website channel placeholder' },
                  { Icon: Share2, label: 'Social updates placeholder' },
                  { Icon: MessageSquare, label: 'Customer enquiry placeholder' },
                ].map(({ Icon, label }) => (
                  <span
                    key={label}
                    role="img"
                    aria-label={label}
                    title={`${label} (demo placeholder)`}
                    className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 inline-flex items-center justify-center text-[#9BB0BE]"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2 — Browse Cars */}
          <div className="lg:col-span-2">
            <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Browse Cars
            </h3>
            <ul className="space-y-2.5 text-sm">
              {browseItems.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onCategoryQuickSelect(item.filter)}
                    className="text-left text-[#B7C6D1] hover:text-[#55C6A3] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Customer Experience */}
          <div className="lg:col-span-3">
            <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Customer Experience
            </h3>
            <ul className="space-y-2.5 text-sm">
              {experienceItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#B7C6D1] hover:text-[#55C6A3] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Company & Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-2 text-sm mb-5">
              {companyItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#B7C6D1] hover:text-[#55C6A3] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="rounded-xl bg-white/5 border border-white/10 p-3.5 space-y-2 text-xs text-[#B7C6D1]">
              <p className="font-semibold text-white">
                Contact Placeholders (Fictional Demo)
              </p>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#55C6A3] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND.contact.location}</span>
              </div>
              <div className="flex items-center gap-2 font-mono-spec">
                <Phone className="w-3.5 h-3.5 text-[#55C6A3] shrink-0" aria-hidden="true" />
                <span>{BRAND.contact.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#55C6A3] shrink-0" aria-hidden="true" />
                <span>{BRAND.contact.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#55C6A3] shrink-0" aria-hidden="true" />
                <span>{BRAND.contact.hours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Demonstration Legal & Disclaimer Bar */}
        <div className="border-t border-white/10 py-6 space-y-4">
          <div className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-xs text-[#B7C6D1] leading-relaxed">
            <span className="font-semibold text-[#E4A84B]">Demonstration Notice: </span>
            {BRAND.notices.footerDisclaimer}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8CA2B1]">
            <p>Copyright © 2026 LEO Pre-Owned Cars</p>
            <div className="flex items-center gap-5">
              <span>Privacy Policy — Demo</span>
              <span>Terms and Conditions — Demo</span>
            </div>
          </div>
        </div>

        {/* Mandatory Developer Credit at Absolute Bottom */}
        <DeveloperCredit />
      </div>
    </footer>
  );
}
