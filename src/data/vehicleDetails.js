// Builds consistent 8-angle demonstration photo sets and neutral condition summaries per vehicle

const BODY_DETAIL_IMAGES = {
  Hatchback: {
    side: '/images/details/hatch-side.webp',
    rear: '/images/details/hatch-rear.webp',
    dashboard: '/images/details/compact-dashboard.webp',
    frontSeats: '/images/details/compact-front-seats.webp',
    rearSeats: '/images/details/compact-rear-seats.webp',
    boot: '/images/details/hatch-boot.webp',
    wheel: '/images/details/alloy-wheel.webp',
  },
  Sedan: {
    side: '/images/details/sedan-side.webp',
    rear: '/images/details/sedan-rear.webp',
    dashboard: '/images/details/sedan-dashboard.webp',
    frontSeats: '/images/details/sedan-front-seats.webp',
    rearSeats: '/images/details/sedan-rear-seats.webp',
    boot: '/images/details/sedan-boot.webp',
    wheel: '/images/details/alloy-wheel.webp',
  },
  SUV: {
    side: '/images/details/suv-side.webp',
    rear: '/images/details/suv-rear.webp',
    dashboard: '/images/details/suv-dashboard.webp',
    frontSeats: '/images/details/suv-front-seats.webp',
    rearSeats: '/images/details/suv-rear-seats.webp',
    boot: '/images/details/suv-boot.webp',
    wheel: '/images/details/suv-wheel.webp',
  },
  MPV: {
    side: '/images/details/suv-side.webp',
    rear: '/images/details/suv-rear.webp',
    dashboard: '/images/details/suv-dashboard.webp',
    frontSeats: '/images/details/suv-front-seats.webp',
    rearSeats: '/images/details/suv-rear-seats.webp',
    boot: '/images/details/suv-boot.webp',
    wheel: '/images/details/alloy-wheel.webp',
  },
};

export function getVehicleDetailData(vehicle) {
  const detailSet = BODY_DETAIL_IMAGES[vehicle.bodyType] || BODY_DETAIL_IMAGES.Hatchback;

  const gallery = [
    {
      id: 'front-34',
      label: 'Front Three-Quarter View',
      src: vehicle.image,
      alt: `${vehicle.name} (${vehicle.year}) front three-quarter demonstration view`,
    },
    {
      id: 'side-profile',
      label: 'Side Profile',
      src: detailSet.side,
      alt: `${vehicle.name} illustrative side profile view`,
    },
    {
      id: 'rear-view',
      label: 'Rear View',
      src: detailSet.rear,
      alt: `${vehicle.name} illustrative rear three-quarter view`,
    },
    {
      id: 'dashboard',
      label: 'Dashboard',
      src: detailSet.dashboard,
      alt: `${vehicle.name} illustrative dashboard and steering cockpit view`,
    },
    {
      id: 'front-seats',
      label: 'Front Seats',
      src: detailSet.frontSeats,
      alt: `${vehicle.name} illustrative front seats cabin view`,
    },
    {
      id: 'rear-seats',
      label: 'Rear Seats',
      src: detailSet.rearSeats,
      alt: `${vehicle.name} illustrative rear passenger seating view`,
    },
    {
      id: 'boot-space',
      label: 'Boot Space',
      src: detailSet.boot,
      alt: `${vehicle.name} illustrative luggage and boot space view`,
    },
    {
      id: 'wheel-detail',
      label: 'Wheel Detail',
      src: detailSet.wheel,
      alt: `${vehicle.name} illustrative alloy wheel and tyre detail`,
    },
  ];

  const conditionSummary = [
    {
      label: 'Exterior Appearance',
      status: 'Example observation',
      note: 'Illustrative showroom presentation; physical bodywork review recommended.',
    },
    {
      label: 'Interior Appearance',
      status: 'Example observation',
      note: 'Cabin trim and upholstery shown for demonstration purposes only.',
    },
    {
      label: 'Tyre Condition',
      status: 'Verification required',
      note: 'Tread depth, sidewall wear, and manufacturing dates are not evaluated.',
    },
    {
      label: 'Cabin Features',
      status: 'Demonstration information',
      note: 'Electrical and comfort controls require live functional checks.',
    },
    {
      label: 'Service Documentation Status',
      status: 'Not evaluated',
      note: 'Maintenance invoices and service records have not been verified.',
    },
    {
      label: 'Preliminary Mechanical Inspection Status',
      status: 'Verification required',
      note: 'Qualified independent mechanical assessment is advised prior to any decision.',
    },
  ];

  return {
    gallery,
    conditionSummary,
  };
}
