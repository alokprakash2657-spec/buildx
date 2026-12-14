import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { CONSTRUCTION_COMPANIES } from '../data/marketplaceData';
import type { ConstructionCompany } from '../types/buildx';
import { CompanyCard } from '../components/common/CompanyCard';
import { CompanyProfileModal } from '../components/common/Modals';

export const CompaniesPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<ConstructionCompany | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return CONSTRUCTION_COMPANIES.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.specialty.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 min-h-[75vh]">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">Verified Partners</span>
          <h1 className="mt-1 text-3xl font-bold text-[#142B46]">Approved Construction Companies</h1>
          <p className="mt-2 text-sm text-slate-600">
            Compare experience, completed homes, and verified ratings before inviting builders to quote.
          </p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search company or city..."
            className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((company) => (
          <CompanyCard key={company.id} company={company} onViewProfile={setSelectedCompany} />
        ))}
      </div>

      <CompanyProfileModal company={selectedCompany} onClose={() => setSelectedCompany(null)} />
    </main>
  );
};
