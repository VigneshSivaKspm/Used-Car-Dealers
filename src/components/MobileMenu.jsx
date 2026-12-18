import { useEffect, useRef, useState } from 'react';
import { X, ArrowRight, Mail, Phone } from 'lucide-react';
import { BRAND } from '../config/brand';

export default function MobileMenu({ isOpen, onClose }) {
  const closeButtonRef = useRef(null);
  const [logoSrc, setLogoSrc] = useState(BRAND.logo.local);

  useEffect(() => {
    if (!isOpen) return undefined;

    closeButtonRef.current?.focus();
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#112735]/50 backdrop-blur-[2px] leo-modal-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-xs bg-white h-full shadow-2xl flex flex-col border-l border-[#DCE5EA]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#DCE5EA] bg-[#FAFBFC]">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-auto flex items-center justify-center rounded-md bg-white border border-[#DCE5EA] px-1.5 py-1">
              <img
                src={logoSrc}
                onError={() => setLogoSrc(BRAND.logo.fallback)}
                alt={BRAND.logo.alt}
                className="h-full w-auto object-contain"
                width="32"
                height="32"
              />
            </div>
            <span className="font-heading font-bold text-[#183044] text-base">
              {BRAND.name}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close mobile menu"
            className="p-2 rounded-lg text-[#657480] hover:text-[#183044] hover:bg-[#EDF3F6] transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="Mobile Navigation Links"
          className="flex-1 overflow-y-auto px-4 py-5 space-y-1"
        >
          {BRAND.navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="flex items-center justify-between px-3.5 py-3 rounded-xl text-base font-semibold text-[#202C35] hover:text-[#164B63] hover:bg-[#EDF3F6] transition-colors"
            >
              <span>{item.label}</span>
              <ArrowRight className="w-4 h-4 text-[#657480]" aria-hidden="true" />
            </a>
          ))}

          <div className="pt-4 mt-4 border-t border-[#DCE5EA] space-y-2.5 px-1">
            <a
              href={BRAND.primaryCta.href}
              onClick={onClose}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#164B63] hover:bg-[#123D51] text-white text-sm font-semibold leo-btn-transition"
            >
              <span>{BRAND.primaryCta.label}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              onClick={onClose}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] hover:bg-[#EDF3F6] text-[#183044] text-sm font-semibold leo-btn-transition"
            >
              <span>Demo Showroom Enquiry</span>
            </a>
          </div>
        </nav>

        <div className="px-5 py-4 bg-[#EDF3F6] border-t border-[#DCE5EA] text-xs text-[#657480] space-y-1.5">
          <div className="flex items-center gap-2 text-[#183044] font-medium">
            <Mail className="w-3.5 h-3.5 text-[#164B63]" aria-hidden="true" />
            <span>{BRAND.contact.email}</span>
          </div>
          <div className="flex items-center gap-2 font-mono-spec">
            <Phone className="w-3.5 h-3.5 text-[#164B63]" aria-hidden="true" />
            <span>{BRAND.contact.phone}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
