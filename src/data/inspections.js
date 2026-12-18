export const INSPECTION_HOTSPOTS = [
  {
    id: 'exterior',
    category: 'Exterior',
    reviewArea: 'Paintwork, panels and visible body condition',
    x: 84,
    y: 55,
    guidance:
      'Qualified evaluators visually review panel alignment, uniform paint finish, glass integrity, headlamps, and external trim for signs of past bodywork.',
    reviewerNote: 'Visual demonstration hotspot — professional physical examination required.',
  },
  {
    id: 'interior',
    category: 'Interior',
    reviewArea: 'Seats, dashboard, trim and cabin appearance',
    x: 49,
    y: 32,
    guidance:
      'Cabin reviews typically cover seat upholstery wear, dashboard indicator lights, infotainment switches, climate controls, and odour or moisture checks.',
    reviewerNote: 'Visual demonstration hotspot — interior condition is not evaluated here.',
  },
  {
    id: 'engine',
    category: 'Engine',
    reviewArea: 'Appropriate professional mechanical evaluation',
    x: 74,
    y: 44,
    guidance:
      'A qualified technician inspects fluid levels, belt condition, cold-start behaviour, idle smoothness, and potential leaks beneath the bonnet.',
    reviewerNote: 'Professional mechanical evaluation required before any purchase.',
  },
  {
    id: 'transmission',
    category: 'Transmission',
    reviewArea: 'General operating-condition assessment',
    x: 56,
    y: 48,
    guidance:
      'Assessments check gear engagement smoothness, clutch feel on manual units, or shift response on automatic gearboxes during an appropriate road evaluation.',
    reviewerNote: 'Operating condition requires live professional assessment.',
  },
  {
    id: 'tyres',
    category: 'Tyres',
    reviewArea: 'Tread and visible condition',
    x: 55,
    y: 74,
    guidance:
      'Tyre reviews examine remaining tread depth across all four tyres plus the spare, sidewall integrity, and uniform wear patterns indicating wheel alignment.',
    reviewerNote: 'Tread depth and age codes must be checked physically.',
  },
  {
    id: 'brakes',
    category: 'Brakes',
    reviewArea: 'Professional braking-system inspection',
    x: 49,
    y: 66,
    guidance:
      'A brake specialist checks pad thickness, disc rotor condition, brake fluid quality, parking brake hold, and pedal responsiveness.',
    reviewerNote: 'Safety-critical system — professional inspection required.',
  },
  {
    id: 'electrical',
    category: 'Electrical Systems',
    reviewArea: 'Relevant electrical functionality checks',
    x: 68,
    y: 47,
    guidance:
      'Reviews cover battery health, power windows, central locking, exterior lighting, reverse sensors or cameras, and air-conditioning cooling.',
    reviewerNote: 'Electrical diagnostics require hands-on testing.',
  },
  {
    id: 'service-records',
    category: 'Service Records',
    reviewArea: 'Review of available maintenance documentation',
    x: 34,
    y: 42,
    guidance:
      'Customers may examine dated service invoices, scheduled maintenance stamps, and parts replacement logs to understand prior upkeep.',
    reviewerNote: 'Documentation authenticity must be verified independently.',
  },
  {
    id: 'documents',
    category: 'Vehicle Documents',
    reviewArea: 'Verification of relevant ownership information',
    x: 22,
    y: 34,
    guidance:
      'Important checks include registration details, insurance validity, ownership transfer history, and any applicable hypothecation clearance.',
    reviewerNote: 'Statutory document verification depends on local jurisdiction.',
  },
  {
    id: 'road-test',
    category: 'Road Test',
    reviewArea: 'Professional evaluation where appropriate',
    x: 12,
    y: 67,
    guidance:
      'An authorised road evaluation helps observe suspension composure, steering alignment, cabin acoustics, and braking stability at everyday speeds.',
    reviewerNote: 'Demonstrative concept only — no road test has been conducted.',
  },
];

export const SAMPLE_INSPECTION_REPORT = {
  vehicleName: 'Terra Compact SUV',
  modelYear: 2022,
  mileageExample: '34,500 km',
  reportType: 'Illustrative Demonstration Report Layout',
  rows: [
    {
      area: 'Exterior Condition',
      status: 'Example observations only',
      category: 'Visual',
    },
    {
      area: 'Interior Condition',
      status: 'Example observations only',
      category: 'Cabin',
    },
    {
      area: 'Engine Evaluation',
      status: 'Professional inspection required',
      category: 'Mechanical',
    },
    {
      area: 'Transmission Evaluation',
      status: 'Professional inspection required',
      category: 'Drivetrain',
    },
    {
      area: 'Tyre Condition',
      status: 'Verification required',
      category: 'Wear & Safety',
    },
    {
      area: 'Brake System',
      status: 'Verification required',
      category: 'Wear & Safety',
    },
    {
      area: 'Service History',
      status: 'Documentation not verified',
      category: 'Records',
    },
    {
      area: 'Ownership History',
      status: 'Documentation not verified',
      category: 'Records',
    },
    {
      area: 'Accident History',
      status: 'Not verified',
      category: 'History',
    },
  ],
};
