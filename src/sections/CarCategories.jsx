import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { CAR_CATEGORIES } from '../data/categories';

export default function CarCategories({ onSelectCategory }) {
  return (
    <section id="categories" className="leo-section bg-[#FAFBFC]">
      <div className="leo-container">
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12"
          data-aos="fade-up"
        >
          <SectionHeading
            eyebrow="Pre-Owned Car Collections"
            title="Explore Cars for Every Kind of Journey."
            subtitle="Browse eight practical vehicle discovery categories tailored around everyday budgets, passenger needs, and preferred drivetrains."
          />
          <p className="text-xs sm:text-sm text-[#657480] max-w-xs">
            Select any category to filter the illustrative vehicle listings below.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CAR_CATEGORIES.map((category, idx) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.filterPreset)}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 65, 390)}
              className="group text-left bg-white rounded-2xl border border-[#DCE5EA] overflow-hidden shadow-[var(--shadow-card)] flex flex-col leo-card-hover leo-img-zoom cursor-pointer"
            >
              <div className="relative aspect-[4/3] bg-[#EDF3F6] overflow-hidden w-full">
                <img
                  src={category.image}
                  alt={category.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 border border-[#DCE5EA] text-[11px] font-semibold text-[#164B63]">
                  {category.tag}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading font-bold text-lg text-[#183044] group-hover:text-[#164B63] transition-colors">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#657480] leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#164B63]">
                  <span>Explore Category</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
