import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function GalleryLightbox({ items, activeIndex, onClose, onNavigate }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onNavigate(activeIndex === 0 ? items.length - 1 : activeIndex - 1);
      }
      if (e.key === 'ArrowRight') {
        onNavigate(activeIndex === items.length - 1 ? 0 : activeIndex + 1);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (activeIndex === null || !items[activeIndex]) return null;

  const item = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery image preview: ${item.title}`}
    >
      <div
        className="fixed inset-0 bg-[#112735]/85 backdrop-blur-xs leo-modal-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-[var(--shadow-modal)] border border-[#DCE5EA] leo-modal-panel">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#DCE5EA] bg-[#FAFBFC]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#164B63]">
              {item.category} · Illustrative Photo ({activeIndex + 1}/{items.length})
            </p>
            <h3 className="font-heading font-bold text-base sm:text-lg text-[#183044]">
              {item.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery lightbox"
            className="p-2 rounded-lg border border-[#DCE5EA] bg-white hover:bg-[#EDF3F6] text-[#183044] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative bg-[#112735] aspect-[16/10] flex items-center justify-center">
          <img
            src={item.src}
            alt={item.alt}
            className="w-full h-full object-cover"
          />

          <button
            type="button"
            onClick={() =>
              onNavigate(activeIndex === 0 ? items.length - 1 : activeIndex - 1)
            }
            aria-label="Previous gallery image"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#183044] shadow-md inline-flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() =>
              onNavigate(activeIndex === items.length - 1 ? 0 : activeIndex + 1)
            }
            aria-label="Next gallery image"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#183044] shadow-md inline-flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 py-3.5 bg-white border-t border-[#DCE5EA] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#657480]">
          <span>{item.caption}</span>
          <span className="font-medium text-[#164B63] shrink-0">
            Illustrative demonstration imagery
          </span>
        </div>
      </div>
    </div>
  );
}
