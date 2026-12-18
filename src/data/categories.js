export const CAR_CATEGORIES = [
  {
    id: 'budget-friendly',
    name: 'Budget-Friendly Cars',
    description:
      'Compact and practical vehicle concepts displayed within lower illustrative price categories.',
    filterPreset: { budget: 'under-6' },
    image: '/images/vehicles/metro-hatch.webp',
    alt: 'Compact white hatchback vehicle concept in bright showroom lighting',
    tag: 'Practical Value',
  },
  {
    id: 'city-hatchbacks',
    name: 'City Hatchbacks',
    description:
      'Everyday vehicle concepts designed around compact dimensions and convenient urban transportation.',
    filterPreset: { bodyType: 'Hatchback' },
    image: '/images/vehicles/urban-compact.webp',
    alt: 'Silver five-door compact city hatchback front three-quarter view',
    tag: 'Urban Mobility',
  },
  {
    id: 'comfortable-sedans',
    name: 'Comfortable Sedans',
    description:
      'Passenger vehicle concepts with refined styling and practical cabin arrangements.',
    filterPreset: { bodyType: 'Sedan' },
    image: '/images/vehicles/aspire-sedan.webp',
    alt: 'Contemporary four-door passenger sedan in bright studio setting',
    tag: 'Refined Travel',
  },
  {
    id: 'family-suvs',
    name: 'Family SUVs',
    description:
      'Versatile vehicle concepts suitable for exploring different family transportation requirements.',
    filterPreset: { bodyType: 'SUV' },
    image: '/images/vehicles/terra-suv.webp',
    alt: 'Modern compact family SUV parked in clean natural daylight',
    tag: 'Versatile Space',
  },
  {
    id: 'automatic-cars',
    name: 'Automatic Cars',
    description:
      'Pre-owned vehicle concepts featuring illustrative automatic transmission specifications.',
    filterPreset: { transmission: 'Automatic' },
    image: '/images/vehicles/city-glide.webp',
    alt: 'Modern petrol-blue hatchback representing automatic transmission convenience',
    tag: 'Effortless Drive',
  },
  {
    id: 'premium-pre-owned',
    name: 'Premium Pre-Owned Cars',
    description:
      'Sophisticated vehicle concepts inspired by refined styling and elevated interior comfort.',
    filterPreset: { budget: 'above-12' },
    image: '/images/vehicles/royale-executive.webp',
    alt: 'Executive dark charcoal sedan showcasing refined exterior proportions',
    tag: 'Executive Comfort',
  },
  {
    id: 'seven-seater',
    name: 'Seven-Seater Vehicles',
    description:
      'Passenger vehicle concepts offering additional seating configurations.',
    filterPreset: { seating: '7' },
    image: '/images/vehicles/summit-suv.webp',
    alt: 'Full-size seven-seater family SUV with generous cabin proportions',
    tag: '7-Seat Flexibility',
  },
  {
    id: 'electric-hybrid',
    name: 'Electric and Hybrid Cars',
    description:
      'Alternative-powertrain vehicle concepts for customers exploring different mobility technologies.',
    filterPreset: { fuelGroup: 'alt-powertrain' },
    image: '/images/vehicles/volt-ev.webp',
    alt: 'Modern white electric crossover vehicle concept in clean studio daylight',
    tag: 'Alternative Powertrain',
  },
];
