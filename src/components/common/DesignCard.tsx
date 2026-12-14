import React from 'react';
import { Bath, BedDouble, Building2, Heart, Layers, Maximize2 } from 'lucide-react';
import type { BuildingDesign } from '../../types/buildx';

interface DesignCardProps {
  design: BuildingDesign;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onViewDetails: (design: BuildingDesign) => void;
}

export const DesignCard: React.FC<DesignCardProps> = ({
  design,
  isFavorite,
  onToggleFavorite,
  onViewDetails
}) => {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elevated">
      <div className="relative h-52 overflow-hidden bg-slate-200">
        <img
          src={design.image}
          alt={design.name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = design.fallbackImage;
          }}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full bg-[#142B46]/85 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          {design.style}
        </span>
        <button
          type="button"
          onClick={() => onToggleFavorite(design.id)}
          aria-label={`Favorite ${design.name}`}
          aria-pressed={isFavorite}
          className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all ${
            isFavorite
              ? 'bg-[#F59E0B] text-white shadow-md'
              : 'bg-white/90 text-slate-600 hover:text-rose-500'
          }`}
        >
          <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1.5 text-xs font-medium text-[#F59E0B]">
          <Building2 className="h-3.5 w-3.5" />
          <span>{design.companyName}</span>
        </div>
        <h3 className="mt-1 text-base font-bold text-[#142B46] line-clamp-1">{design.name}</h3>

        <div className="mt-4 grid grid-cols-2 gap-y-2 gap-x-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
          <div className="flex items-center gap-1.5">
            <BedDouble className="h-3.5 w-3.5 text-[#142B46]" />
            <span>{design.bedrooms} Bedrooms</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="h-3.5 w-3.5 text-[#142B46]" />
            <span>{design.bathrooms} Bathrooms</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-[#142B46]" />
            <span>{design.floors} {design.floors === 1 ? 'Floor' : 'Floors'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize2 className="h-3.5 w-3.5 text-[#142B46]" />
            <span>{design.areaSqFt.toLocaleString()} sq ft</span>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4">
          <div>
            <div className="text-[11px] font-medium text-slate-500">Indicative Est. Price</div>
            <div className="text-lg font-bold text-[#142B46]">{design.estimatedPrice}</div>
          </div>
          <button
            type="button"
            onClick={() => onViewDetails(design)}
            className="rounded-xl bg-[#142B46] px-4 py-2 text-xs font-semibold text-white hover:bg-[#F59E0B] hover:text-[#142B46] transition-colors"
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
};
