import { useEffect, useState } from 'react';
import { Menu, Mail, Phone, Sparkles } from 'lucide-react';
import { BRAND } from '../config/brand';

export default function Header({ onOpenMobileMenu }) {
  const [scrolled, setScrolled] = useState(false);
  const [logoSrc, setLogoSrc] = useState(BRAND.logo.local);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#DCE5EA] transition-all duration-200">
      {/* Compact Top Utility Bar */}
      <div
        className={`bg-[#EDF3F6] border-b border-[#DCE5EA] text-xs text-[#202C35] transition-all duration-200 overflow-hidden ${
          scrolled ? 'max-h-0 opacity-0 border-b-0' : 'max-h-12 opacity-100'
        }`}
      >
        <div className="leo-container py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 text-[#183044] font-medium">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#55C6A3]" aria-hidden="true" />
              {BRAND.contact.utilityLabel}
            </span>
            <span className="hidden sm:inline text-[#DCE5EA]">|</span>
            <span className="hidden sm:inline text-[#657480]">
              {BRAND.contact.utilitySecondary}
            </span>
          </div>
          <div className="flex items-center gap-4 text-[#657480]">
            <a
              href={`mailto:${BRAND.contact.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#164B63] transition-colors font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-[#164B63]" aria-hidden="true" />
              <span>{BRAND.contact.email}</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 text-[#657480]">
              <Phone className="w-3.5 h-3.5 text-[#164B63]" aria-hidden="true" />
              <span className="font-mono-spec">{BRAND.contact.phone}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`leo-container flex items-center justify-between gap-4 transition-all duration-200 ${
          scrolled ? 'py-2.5' : 'py-3.5'
        }`}
      >
        {/* Official LEO Brand Identity */}
        <a
          href="#home"
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164B63] rounded-lg"
          aria-label="LEO Pre-Owned Cars Home"
        >
          <div className="h-10 sm:h-11 w-auto flex items-center justify-center rounded-lg bg-[#FAFBFC] border border-[#DCE5EA] px-1.5 py-1">
            <img
              src={logoSrc}
              onError={() => setLogoSrc(BRAND.logo.fallback)}
              alt={BRAND.logo.alt}
              className="h-full w-auto object-contain"
              width="40"
              height="40"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-heading font-bold text-[#183044] text-base sm:text-lg tracking-tight">
              {BRAND.name}
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-[#657480] tracking-wide">
              {BRAND.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {BRAND.navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-2 rounded-lg text-sm font-semibold text-[#202C35] hover:text-[#164B63] hover:bg-[#EDF3F6] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA & Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <a
            href={BRAND.primaryCta.href}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#164B63] hover:bg-[#123D51] text-white text-sm font-semibold shadow-xs leo-btn-transition whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4 text-[#55C6A3]" aria-hidden="true" />
            <span>{BRAND.primaryCta.label}</span>
          </a>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open mobile navigation menu"
            className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-lg border border-[#DCE5EA] bg-[#FAFBFC] text-[#183044] hover:bg-[#EDF3F6] transition-colors"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
