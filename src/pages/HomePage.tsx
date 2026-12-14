import React, { useState } from 'react';
import { CONSTRUCTION_COMPANIES, FEATURED_DESIGNS } from '../data/marketplaceData';
import type { BuildingDesign, ConstructionCompany } from '../types/buildx';
import { HeroSection } from '../components/home/HeroSection';
import { StatsSection } from '../components/home/StatsSection';
import { FeaturedDesignsSection } from '../components/home/FeaturedDesignsSection';
import { CompaniesSection } from '../components/home/CompaniesSection';
import { HowItWorksSection } from '../components/home/HowItWorksSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { UploadSiteSection } from '../components/home/UploadSiteSection';
import { AiAssistantSection } from '../components/home/AiAssistantSection';
import { WhyChooseSection } from '../components/home/WhyChooseSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import { CompanyProfileModal, DesignDetailModal } from '../components/common/Modals';

interface HomePageProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ favorites, onToggleFavorite }) => {
  const [selectedDesign, setSelectedDesign] = useState<BuildingDesign | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<ConstructionCompany | null>(null);

  return (
    <main className="bg-slate-50">
      {/* 2. Hero Section */}
      <HeroSection />
      {/* 3. Statistics Section */}
      <StatsSection />
      {/* 4. Featured Building Designs */}
      <FeaturedDesignsSection
        designs={FEATURED_DESIGNS}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
        onViewDetails={setSelectedDesign}
      />
      {/* 5. Construction Companies */}
      <CompaniesSection
        companies={CONSTRUCTION_COMPANIES}
        onViewProfile={setSelectedCompany}
      />
      {/* 6. How BUILDX Works */}
      <HowItWorksSection />
      {/* 7. Our Services */}
      <ServicesSection />
      {/* 8. Upload Your Site */}
      <UploadSiteSection />
      {/* 9. AI Assistant */}
      <AiAssistantSection />
      {/* 10. Why Choose BUILDX */}
      <WhyChooseSection />
      {/* 11. Customer Testimonials */}
      <TestimonialsSection />
      {/* 12. Final Call To Action */}
      <FinalCtaSection />

      <DesignDetailModal design={selectedDesign} onClose={() => setSelectedDesign(null)} />
      <CompanyProfileModal company={selectedCompany} onClose={() => setSelectedCompany(null)} />
    </main>
  );
};
