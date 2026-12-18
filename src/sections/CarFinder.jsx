import QuickCarFinder from '../components/QuickCarFinder';

export default function CarFinder({ onApplyQuickFilter, totalCount }) {
  return (
    <section id="quick-finder" className="relative -mt-4 sm:-mt-6 pb-10 sm:pb-14 z-10">
      <div className="leo-container" data-aos="fade-up">
        <QuickCarFinder
          onApplyQuickFilter={onApplyQuickFilter}
          matchingPreviewCount={totalCount}
        />
      </div>
    </section>
  );
}
