import React from 'react';
import { Award, CheckCircle2, MapPin, Star } from 'lucide-react';
import type { ConstructionCompany } from '../../types/buildx';

interface CompanyCardProps {
  company: ConstructionCompany;
  onViewProfile: (company: ConstructionCompany) => void;
}

export const CompanyCard: React.FC<CompanyCardProps> = ({ company, onViewProfile }) => {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-lg font-bold text-white shadow-md"
            style={{ backgroundColor: company.badgeColor }}
          >
            {company.initials}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-base font-bold text-[#142B46]">{company.name}</h3>
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
            </div>
            <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
              <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
              <span>{company.location}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-[#142B46]">
          <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
          <span>{company.rating.toFixed(1)}</span>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-600">{company.description}</p>

      <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5">
        <div>
          <div className="text-[11px] text-slate-500">Experience</div>
          <div className="mt-0.5 flex items-center gap-1.5 text-sm font-bold text-[#142B46]">
            <Award className="h-4 w-4 text-[#F59E0B]" />
            <span>{company.experienceYears} Years</span>
          </div>
        </div>
        <div>
          <div className="text-[11px] text-slate-500">Completed Projects</div>
          <div className="mt-0.5 text-sm font-bold text-[#142B46]">{company.completedProjects}+ Homes</div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onViewProfile(company)}
        className="mt-5 w-full rounded-xl border border-[#142B46]/15 bg-white py-2.5 text-sm font-semibold text-[#142B46] hover:bg-[#142B46] hover:text-white transition-colors"
      >
        View Profile
      </button>
    </article>
  );
};
