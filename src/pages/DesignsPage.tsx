import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { FEATURED_DESIGNS } from '../data/marketplaceData';
import type { BuildingDesign } from '../types/buildx';
import { DesignCard } from '../components/common/DesignCard';
import { DesignDetailModal } from '../components/common/Modals';

interface DesignsPageProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export const DesignsPage: React.FC<DesignsPageProps> = ({ favorites, onToggleFavorite }) => {
  const [query, setQuery] = useState('');
  const [floorsFilter, setFloorsFilter] = useState<'all' | '1' | '2' | '3'>('all');
  const [selectedDesign, setSelectedDesign] = useState<BuildingDesign | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return FEATURED_DESIGNS.filter((d) => {
      const matchQ =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.companyName.toLowerCase().includes(q) ||
        d.style.toLowerCase().includes(q);
      const matchFloors = floorsFilter === 'all' || String(d.floors) === floorsFilter;
      return matchQ && matchFloors;
    });
  }, [query, floorsFilter]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 min-h-[75vh]">
      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">Centralized Catalog</span>
        <h1 className="mt-1 text-3xl font-bold text-[#142B46]">Building Designs Marketplace</h1>
        <p className="mt-2 text-sm text-slate-600">
          Browse approved architectural blueprints from every partner construction company in one unified feed.
        </p>
      </div>

      <div className="mb-8 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by design name, style, or construction company..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]"
          />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-slate-500" />
          {(['all', '1', '2', '3'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFloorsFilter(f)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                floorsFilter === f ? 'bg-[#142B46] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {f === 'all' ? 'All Floors' : `${f} Floor${f === '1' ? '' : 's'}`}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((design) => (
          <DesignCard
            key={design.id}
            design={design}
            isFavorite={favorites.includes(design.id)}
            onToggleFavorite={onToggleFavorite}
            onViewDetails={setSelectedDesign}
          />
        ))}
      </div>

      <DesignDetailModal design={selectedDesign} onClose={() => setSelectedDesign(null)} />
    </main>
  );
};
