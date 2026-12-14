import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ConstructionCompany } from '../../types/buildx';
import { CompanyCard } from '../common/CompanyCard';

interface CompaniesSectionProps {
  companies: ConstructionCompany[];
  onViewProfile: (company: ConstructionCompany) => void;
}

export const CompaniesSection: React.FC<CompaniesSectionProps> = ({ companies, onViewProfile }) => {
  const navigate = useNavigate();

  return (
    <section className="bg-white border-y border-slate-200/70 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">Verified Builders</span>
            <h2 className="mt-2 text-3xl font-bold text-[#142B46]">Find the Right Construction Partner</h2>
            <p className="mt-2 text-sm text-slate-600">
              Compare verified experience, completed homes, and homeowner ratings across approved companies.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/companies')}
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-xl border border-[#142B46]/20 px-5 py-3 text-sm font-semibold text-[#142B46] hover:bg-[#142B46] hover:text-white transition-colors"
          >
            <span>Explore All Companies</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {companies.slice(0, 3).map((company) => (
            <CompanyCard key={company.id} company={company} onViewProfile={onViewProfile} />
          ))}
        </div>
      </div>
    </section>
  );
};
