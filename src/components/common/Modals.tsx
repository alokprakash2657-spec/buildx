import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bath, BedDouble, Building2, Check, Layers, MapPin, Maximize2, Star, X } from 'lucide-react';
import type { BuildingDesign, ConstructionCompany } from '../../types/buildx';

export const DesignDetailModal: React.FC<{
  design: BuildingDesign | null;
  onClose: () => void;
}> = ({ design, onClose }) => {
  const navigate = useNavigate();
  if (!design) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={design.name}
        className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 bg-slate-200">
          <img
            src={design.image}
            alt={design.name}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = design.fallbackImage;
            }}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close design modal"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#142B46] shadow-md hover:bg-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <div className="text-xs font-semibold text-[#F59E0B] flex items-center gap-1.5">
              <Building2 className="h-4 w-4" />
              <span>Designed by {design.companyName}</span>
            </div>
            <h3 className="mt-1 text-2xl font-bold text-[#142B46]">{design.name}</h3>
            <p className="mt-2 text-sm text-slate-600">{design.summary}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-2xl bg-slate-50 p-4 text-xs font-medium text-slate-700">
            <div className="flex items-center gap-2"><BedDouble className="h-4 w-4 text-[#F59E0B]" />{design.bedrooms} Beds</div>
            <div className="flex items-center gap-2"><Bath className="h-4 w-4 text-[#F59E0B]" />{design.bathrooms} Baths</div>
            <div className="flex items-center gap-2"><Layers className="h-4 w-4 text-[#F59E0B]" />{design.floors} Floors</div>
            <div className="flex items-center gap-2"><Maximize2 className="h-4 w-4 text-[#F59E0B]" />{design.areaSqFt.toLocaleString()} sq ft</div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Engineering Highlights</h4>
            {design.highlights.map((h) => (
              <div key={h} className="flex items-center gap-2 text-sm text-slate-700">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>{h}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <div>
              <div className="text-xs text-slate-500">Indicative Estimated Build Cost</div>
              <div className="text-2xl font-bold text-[#142B46]">{design.estimatedPrice}</div>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate('/upload-site');
                }}
                className="rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#142B46] hover:bg-[#D97706] hover:text-white transition-colors"
              >
                Request Quotation for My Site
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const CompanyProfileModal: React.FC<{
  company: ConstructionCompany | null;
  onClose: () => void;
}> = ({ company, onClose }) => {
  const navigate = useNavigate();
  if (!company) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        className="w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-bold text-white shadow-md"
              style={{ backgroundColor: company.badgeColor }}
            >
              {company.initials}
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#142B46]">{company.name}</h3>
              <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span>{company.location}</span>
              </div>
            </div>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-slate-600">{company.description}</p>

        <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl bg-slate-50 p-4 text-center">
          <div>
            <div className="text-lg font-bold text-[#142B46]">{company.experienceYears} yrs</div>
            <div className="text-[11px] text-slate-500">Experience</div>
          </div>
          <div>
            <div className="text-lg font-bold text-[#142B46]">{company.completedProjects}+</div>
            <div className="text-[11px] text-slate-500">Completed</div>
          </div>
          <div>
            <div className="text-lg font-bold text-[#142B46] flex items-center justify-center gap-1">
              <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
              {company.rating}
            </div>
            <div className="text-[11px] text-slate-500">{company.reviewsCount} Reviews</div>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              navigate('/designs');
            }}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#142B46] hover:bg-slate-50"
          >
            Browse Designs
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              navigate('/upload-site');
            }}
            className="rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#142B46] hover:bg-[#D97706] hover:text-white transition-colors"
          >
            Request Quote
          </button>
        </div>
      </div>
    </div>
  );
};
