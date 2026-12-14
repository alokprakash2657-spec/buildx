import React from 'react';
import { BadgeDollarSign, Building2, LineChart, Users } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../../data/marketplaceData';

const WHY_ICONS = {
  Building2,
  BadgeDollarSign,
  LineChart,
  Users
};

export const WhyChooseSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">Built For Modern Homebuilding</span>
        <h2 className="mt-2 text-3xl font-bold text-[#142B46]">Why Choose BUILDX</h2>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {WHY_CHOOSE_ITEMS.map((item) => {
          const IconComp = WHY_ICONS[item.iconName];
          return (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft hover:-translate-y-1 transition-all"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-[#F59E0B]">
                <IconComp className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#142B46]">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
};
