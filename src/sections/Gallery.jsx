import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import GalleryLightbox from '../components/GalleryLightbox';

const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Compact City Hatchback',
    category: 'Urban Mobility',
    src: '/images/vehicles/urban-compact.webp',
    alt: 'Compact city hatchback demonstration photograph',
    caption: 'Compact five-door hatchback proportions suited for everyday city navigation.',
  },
  {
    id: 'gal-2',
    title: 'Modern Sedan',
    category: 'Passenger Comfort',
    src: '/images/vehicles/aspire-sedan.webp',
    alt: 'Modern four-door sedan demonstration photograph',
    caption: 'Balanced three-box sedan profile illustrating passenger and boot separation.',
  },
  {
    id: 'gal-3',
    title: 'Family SUV',
    category: 'Versatile Utility',
    src: '/images/vehicles/terra-suv.webp',
    alt: 'Family compact SUV demonstration photograph',
    caption: 'Higher ride height and upright cabin layout for varied road conditions.',
  },
  {
    id: 'gal-4',
    title: 'Premium Pre-Owned Vehicle Concept',
    category: 'Executive Class',
    src: '/images/vehicles/royale-executive.webp',
    alt: 'Premium executive sedan demonstration photograph',
    caption: 'Refined executive proportions displayed in soft showroom lighting.',
  },
  {
    id: 'gal-5',
    title: 'Seven-Seater Passenger Vehicle',
    category: 'Multi-Row Seating',
    src: '/images/vehicles/summit-suv.webp',
    alt: 'Seven-seater family SUV demonstration photograph',
    caption: 'Extended wheelbase configuration illustrating three-row family seating.',
  },
  {
    id: 'gal-6',
    title: 'Electric Vehicle Concept',
    category: 'Alternative Powertrain',
    src: '/images/vehicles/volt-ev.webp',
    alt: 'Electric urban crossover demonstration photograph',
    caption: 'Modern aerodynamic electric crossover concept in clean showroom framing.',
  },
  {
    id: 'gal-7',
    title: 'Clean Vehicle Dashboard',
    category: 'Cockpit Ergonomics',
    src: '/images/details/sedan-dashboard.webp',
    alt: 'Clean modern vehicle dashboard and steering layout demonstration',
    caption: 'Clear instrument cluster and intuitive cabin controls (illustrative visual).',
  },
  {
    id: 'gal-8',
    title: 'Front-Seat Interior',
    category: 'Cabin Materials',
    src: '/images/details/suv-front-seats.webp',
    alt: 'Clean front-seat vehicle interior demonstration photograph',
    caption: 'Supportive front seating and tidy centre console presentation.',
  },
  {
    id: 'gal-9',
    title: 'Rear Passenger Seating',
    category: 'Rear Comfort',
    src: '/images/details/sedan-rear-seats.webp',
    alt: 'Rear passenger seating cabin demonstration photograph',
    caption: 'Rear bench ergonomics and accessible entry proportions.',
  },
  {
    id: 'gal-10',
    title: 'Professional Vehicle Inspection Environment',
    category: 'Condition Review',
    src: '/images/showroom/inspection-bay.webp',
    alt: 'Clean modern vehicle inspection workspace demonstration photograph',
    caption: 'Well-lit inspection workspace concept illustrating structured review areas.',
  },
  {
    id: 'gal-11',
    title: 'Organised Car Display Area',
    category: 'Showroom Layout',
    src: '/images/showroom/exterior-display.webp',
    alt: 'Organised outdoor pre-owned car display area demonstration photograph',
    caption: 'Spacious daylight exterior display enabling clear natural-light viewing.',
  },
  {
    id: 'gal-12',
    title: 'Premium Showroom Interior',
    category: 'Retail Experience',
    src: '/images/showroom/indoor-display.webp',
    alt: 'Bright contemporary indoor car showroom demonstration photograph',
    caption: 'Architectural indoor showroom floor designed for unhurried discovery.',
  },
];

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <section id="gallery" className="leo-section bg-[#FAFBFC]">
      <div className="leo-container space-y-10">
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-5"
          data-aos="fade-up"
        >
          <SectionHeading
            eyebrow="Automotive Gallery"
            title="Discover Cars from Every Angle."
            subtitle="Explore twelve illustrative exterior, cabin, and showroom perspectives. Select any frame to open the keyboard-accessible lightbox view."
          />
          <p className="text-xs text-[#657480] max-w-xs">
            All gallery visuals remain illustrative demonstration concepts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              data-aos="fade-up"
              data-aos-delay={Math.min((idx % 4) * 65, 240)}
              className="group text-left bg-white rounded-2xl border border-[#DCE5EA] overflow-hidden shadow-[var(--shadow-card)] leo-card-hover leo-img-zoom cursor-pointer"
            >
              <div className="relative aspect-[4/3] bg-[#EDF3F6] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-white/90 text-[#183044] inline-flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity shadow-xs">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
              <div className="p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#164B63]">
                  {item.category}
                </p>
                <h3 className="font-heading font-bold text-sm sm:text-base text-[#183044] mt-0.5">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
