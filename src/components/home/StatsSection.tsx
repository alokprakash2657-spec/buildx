import React from 'react';
import { Building2, FolderKanban, Layers, Users } from 'lucide-react';
import { PLATFORM_STATS } from '../../data/marketplaceData';

const STAT_ICONS = [Building2, Layers, FolderKanban, Users];

export const StatsSection: React.FC = () => {
  return (
    <section className="relative z-10 -mt-8 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PLATFORM_STATS.map((stat, idx) => {
          const IconComponent = STAT_ICONS[idx % STAT_ICONS.length];
          return (
            <div
              key={stat.label}
              className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition-transform hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#F59E0B]">
                <IconComponent className="h-6 w-6" />
              </div>
              <div>
                <div className="text-2xl font-bold text-[#142B46]">{stat.value}</div>
                <div className="text-sm font-semibold text-slate-800">{stat.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{stat.detail}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
