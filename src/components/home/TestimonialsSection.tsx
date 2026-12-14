import React from 'react';
import { Star } from 'lucide-react';
import { CUSTOMER_TESTIMONIALS } from '../../data/marketplaceData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="bg-white border-t border-slate-200/70 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">Homeowner Stories</span>
          <h2 className="mt-2 text-3xl font-bold text-[#142B46]">Trusted by Families &amp; Builders</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CUSTOMER_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 shadow-soft"
            >
              <div className="flex items-center gap-1 text-[#F59E0B]">
                {Array.from({ length: item.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">“{item.review}”</p>
              <div className="mt-6 flex items-center gap-3 border-t border-slate-200/80 pt-4">
                <img
                  src={item.avatar}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = item.fallbackAvatar;
                  }}
                  className="h-11 w-11 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <div className="text-sm font-bold text-[#142B46]">{item.name}</div>
                  <div className="text-xs text-slate-500">{item.projectType} • {item.location}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
