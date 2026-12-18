import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const SHOWROOM_SPACES = [
  {
    title: 'Organised Vehicle Display Area',
    caption: 'Clearly spaced demonstration vehicles arranged by body style and category.',
    image: '/images/showroom/hero-showroom.webp',
    alt: 'Organised pre-owned vehicle display area in natural daylight',
  },
  {
    title: 'Indoor Premium Vehicle Section',
    caption: 'Dedicated indoor bays showcasing executive and family vehicle concepts.',
    image: '/images/showroom/indoor-display.webp',
    alt: 'Indoor premium pre-owned vehicle section with architectural lighting',
  },
  {
    title: 'Customer Consultation Desk',
    caption: 'Bright advisory space for reviewing specifications and comparison notes.',
    image: '/images/showroom/consultation-desk.webp',
    alt: 'Bright customer consultation desk in an automotive showroom',
  },
  {
    title: 'Vehicle Inspection Workspace',
    caption: 'Illustrative bay demonstrating structured visual and mechanical review areas.',
    image: '/images/showroom/inspection-bay.webp',
    alt: 'Clean modern vehicle inspection workspace bay',
  },
  {
    title: 'Exterior Display Area',
    caption: 'Daylight courtyard display allowing natural-light exterior viewing.',
    image: '/images/showroom/exterior-display.webp',
    alt: 'Exterior pre-owned car display courtyard in natural daylight',
  },
  {
    title: 'Vehicle Handover Setting',
    caption: 'Minimalist indoor handover bay designed for calm customer walkthroughs.',
    image: '/images/showroom/handover-bay.webp',
    alt: 'Clean modern indoor vehicle handover setting',
  },
];

export default function Showroom() {
  return (
    <section id="showroom" className="leo-section bg-[#EDF3F6] border-y border-[#DCE5EA]">
      <div className="leo-container space-y-10">
        <div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          data-aos="fade-up"
        >
          <SectionHeading
            eyebrow="Professional Showroom Experience"
            title="Explore Your Options in a Better Environment."
            subtitle="All showroom spaces below represent illustrative demonstration imagery of an organised, daylight-filled pre-owned automobile retail environment."
          />

          <a
            href="#gallery"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#164B63] hover:bg-[#123D51] text-white text-sm font-semibold leo-btn-transition self-start lg:self-auto shrink-0"
          >
            <span>Explore Our Showroom</span>
            <ArrowRight className="w-4 h-4 text-[#55C6A3]" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SHOWROOM_SPACES.map((space, idx) => (
            <figure
              key={space.title}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 65, 325)}
              className="bg-white rounded-2xl border border-[#DCE5EA] overflow-hidden shadow-[var(--shadow-card)] leo-card-hover leo-img-zoom"
            >
              <div className="relative aspect-[16/10] bg-[#EDF3F6] overflow-hidden">
                <img
                  src={space.image}
                  alt={space.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 border border-[#DCE5EA] text-[11px] font-semibold text-[#183044]">
                  Illustrative Demo Space
                </span>
              </div>
              <figcaption className="p-5">
                <h3 className="font-heading font-bold text-base sm:text-lg text-[#183044]">
                  {space.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#657480] leading-relaxed">
                  {space.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
