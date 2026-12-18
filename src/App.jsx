import { useEffect, useMemo, useState } from 'react';
import AOS from 'aos';
import Header from './components/Header';
import MobileMenu from './components/MobileMenu';
import VehicleDetailModal from './components/VehicleDetailModal';
import Footer from './components/Footer';

import Hero from './sections/Hero';
import CarFinder from './sections/CarFinder';
import CarCategories from './sections/CarCategories';
import VehicleListings from './sections/VehicleListings';
import ConditionShowcase from './sections/ConditionShowcase';
import InspectionExample from './sections/InspectionExample';
import VehicleComparison from './sections/VehicleComparison';
import BudgetCollections from './sections/BudgetCollections';
import SellYourCar from './sections/SellYourCar';
import CarExchange from './sections/CarExchange';
import BuyerGuide from './sections/BuyerGuide';
import VehicleDocumentation from './sections/VehicleDocumentation';
import FinancingInformation from './sections/FinancingInformation';
import About from './sections/About';
import WhyChooseUs from './sections/WhyChooseUs';
import Showroom from './sections/Showroom';
import BrandStats from './sections/BrandStats';
import Gallery from './sections/Gallery';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import CTA from './sections/CTA';
import Contact from './sections/Contact';

import { VEHICLES, DEFAULT_COMPARISON_IDS } from './data/vehicles';

const INITIAL_FILTERS = {
  budget: 'all',
  year: 'all',
  maxMileage: 'all',
  bodyType: 'all',
  fuelType: 'all',
  transmission: 'all',
  seating: 'all',
  ownership: 'all',
};

function matchesBudget(priceLakhs, budgetId) {
  switch (budgetId) {
    case 'under-4':
      return priceLakhs < 4;
    case 'under-6':
      return priceLakhs < 6;
    case '4-6':
      return priceLakhs >= 4 && priceLakhs <= 6;
    case '6-8':
      return priceLakhs > 6 && priceLakhs <= 8;
    case '8-12':
      return priceLakhs > 8 && priceLakhs <= 12;
    case 'above-12':
      return priceLakhs > 12;
    default:
      return true;
  }
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [sortBy, setSortBy] = useState('price-asc');
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [comparedIds, setComparedIds] = useState(DEFAULT_COMPARISON_IDS);
  const [activeBudgetSectionId, setActiveBudgetSectionId] = useState('6-8');
  const [enquiryVehicleName, setEnquiryVehicleName] = useState('');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    AOS.init({
      duration: 750,
      offset: 85,
      easing: 'ease-out-cubic',
      once: true,
      disable: prefersReducedMotion,
    });
  }, []);

  const filteredVehicles = useMemo(() => {
    const list = VEHICLES.filter((car) => {
      if (!matchesBudget(car.priceLakhs, filters.budget)) return false;
      if (filters.year !== 'all' && String(car.year) !== filters.year) return false;
      if (filters.maxMileage !== 'all' && car.mileageKm > Number(filters.maxMileage)) {
        return false;
      }
      if (filters.bodyType !== 'all' && car.bodyType !== filters.bodyType) return false;
      if (filters.fuelType === 'alt-powertrain') {
        if (car.fuel !== 'Electric' && car.fuel !== 'Hybrid') return false;
      } else if (filters.fuelType !== 'all' && car.fuel !== filters.fuelType) {
        return false;
      }
      if (filters.transmission !== 'all' && car.transmission !== filters.transmission) {
        return false;
      }
      if (filters.seating !== 'all' && String(car.seating) !== filters.seating) {
        return false;
      }
      if (
        filters.ownership !== 'all' &&
        String(car.ownershipCount) !== filters.ownership
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceLakhs - b.priceLakhs;
      if (sortBy === 'price-desc') return b.priceLakhs - a.priceLakhs;
      if (sortBy === 'year-desc') return b.year - a.year;
      if (sortBy === 'mileage-asc') return a.mileageKm - b.mileageKm;
      return 0;
    });
  }, [filters, sortBy]);

  const budgetSectionVehicles = useMemo(() => {
    return VEHICLES.filter((car) => matchesBudget(car.priceLakhs, activeBudgetSectionId));
  }, [activeBudgetSectionId]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleApplyQuickFilter = (quick) => {
    setFilters({
      ...INITIAL_FILTERS,
      budget: quick.budget,
      bodyType: quick.bodyType,
      fuelType: quick.fuelType,
      transmission: quick.transmission,
    });
    scrollToSection('browse-cars');
  };

  const handleSelectCategory = (preset) => {
    setFilters({
      ...INITIAL_FILTERS,
      budget: preset.budget || 'all',
      bodyType: preset.bodyType || 'all',
      transmission: preset.transmission || 'all',
      seating: preset.seating || 'all',
      fuelType: preset.fuelGroup || 'all',
    });
    scrollToSection('browse-cars');
  };

  const handleChangeFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setSortBy('price-asc');
  };

  const handleToggleCompare = (vehicleId) => {
    setComparedIds((prev) => {
      if (prev.includes(vehicleId)) {
        return prev.filter((id) => id !== vehicleId);
      }
      if (prev.length >= 3) return prev;
      return [...prev, vehicleId];
    });
  };

  const handleAddCompareVehicle = (vehicleId) => {
    setComparedIds((prev) => {
      if (prev.includes(vehicleId) || prev.length >= 3) return prev;
      return [...prev, vehicleId];
    });
  };

  const handleRemoveCompareVehicle = (vehicleId) => {
    setComparedIds((prev) => prev.filter((id) => id !== vehicleId));
  };

  const handleBrowseAllWithBudget = (budgetId) => {
    setFilters({
      ...INITIAL_FILTERS,
      budget: budgetId,
    });
    scrollToSection('browse-cars');
  };

  const handleExploreEnquiry = (vehicle) => {
    setEnquiryVehicleName(`${vehicle.name} (${vehicle.year} — ${vehicle.priceLabel})`);
    setSelectedVehicle(null);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFC] text-[#202C35]">
      <Header onOpenMobileMenu={() => setMobileMenuOpen(true)} />
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <main className="flex-1">
        <Hero />
        <CarFinder
          onApplyQuickFilter={handleApplyQuickFilter}
          totalCount={VEHICLES.length}
        />
        <CarCategories onSelectCategory={handleSelectCategory} />
        <VehicleListings
          vehicles={filteredVehicles}
          totalCount={VEHICLES.length}
          filters={filters}
          onChangeFilter={handleChangeFilter}
          sortBy={sortBy}
          onChangeSort={setSortBy}
          onResetFilters={handleResetFilters}
          onViewDetails={setSelectedVehicle}
          comparedIds={comparedIds}
          onToggleCompare={handleToggleCompare}
        />
        <ConditionShowcase />
        <InspectionExample />
        <VehicleComparison
          allVehicles={VEHICLES}
          comparedIds={comparedIds}
          onAddVehicle={handleAddCompareVehicle}
          onRemoveVehicle={handleRemoveCompareVehicle}
          onViewDetails={setSelectedVehicle}
        />
        <BudgetCollections
          activeBudgetId={activeBudgetSectionId}
          onSelectBudget={setActiveBudgetSectionId}
          matchingVehicles={budgetSectionVehicles}
          onViewDetails={setSelectedVehicle}
          onBrowseAllWithBudget={handleBrowseAllWithBudget}
        />
        <SellYourCar />
        <CarExchange />
        <BuyerGuide />
        <VehicleDocumentation />
        <FinancingInformation />
        <About />
        <WhyChooseUs />
        <Showroom />
        <BrandStats />
        <Gallery />
        <Testimonials />
        <FAQ />
        <CTA />
        <Contact prefilledVehicleName={enquiryVehicleName} />
      </main>

      <Footer onCategoryQuickSelect={handleSelectCategory} />

      <VehicleDetailModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        isCompared={selectedVehicle ? comparedIds.includes(selectedVehicle.id) : false}
        onToggleCompare={handleToggleCompare}
        compareLimitReached={comparedIds.length >= 3}
        onExploreEnquiry={handleExploreEnquiry}
      />
    </div>
  );
}
