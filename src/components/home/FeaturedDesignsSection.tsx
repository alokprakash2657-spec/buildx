import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { BuildingDesign } from '../../types/buildx';
import { DesignCard } from '../common/DesignCard';

interface FeaturedDesignsSectionProps {
  designs: BuildingDesign[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onViewDetails: (design: BuildingDesign) => void;
}

export const FeaturedDesignsSection: React.FC<FeaturedDesignsSectionProps> = ({
  designs,
  favorites,
  onToggleFavorite,
  onViewDetails
}) => {
  const navigate = useNavigate();

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">Centralized Design Marketplace</span>
          <h2 className="mt-2 text-3xl font-bold text-[#142B46]">Discover Your Dream Home</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Explore building designs from multiple construction companies, all in one place.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/designs')}
          className="inline-flex items-center gap-2 self-start md:self-auto rounded-xl bg-[#142B46] px-5 py-3 text-sm font-semibold text-white hover:bg-[#F59E0B] hover:text-[#142B46] transition-colors"
        >
          <span>View All Designs</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {designs.slice(0, 4).map((design) => (
          <DesignCard
            key={design.id}
            design={design}
            isFavorite={favorites.includes(design.id)}
            onToggleFavorite={onToggleFavorite}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </section>
  );
};
