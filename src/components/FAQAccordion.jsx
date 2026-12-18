import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/faqs';

export default function FAQAccordion() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3">
      {FAQS.map((item, idx) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
          <div
            key={item.id}
            className={`rounded-2xl border transition-colors ${
              isOpen
                ? 'bg-white border-[#164B63]/40 shadow-[var(--shadow-card)]'
                : 'bg-white border-[#DCE5EA] hover:border-[#B6C7D1]'
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="w-full px-5 sm:px-6 py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer rounded-2xl"
              >
                <span className="flex items-start gap-3">
                  <span className="font-mono-spec text-xs font-semibold text-[#164B63] bg-[#EDF3F6] px-2 py-0.5 rounded-md mt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-heading font-semibold text-base sm:text-lg text-[#183044]">
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#164B63] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 sm:px-6 pb-5 pt-0"
            >
              <div className="pl-0 sm:pl-10 text-sm sm:text-base text-[#657480] leading-relaxed border-t border-[#DCE5EA]/70 pt-3.5">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
