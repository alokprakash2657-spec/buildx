import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Calculator, ClipboardCheck, FlaskConical, Gavel, HardHat, LayoutGrid, ShieldCheck } from 'lucide-react';
import { SERVICES_LIST } from '../../data/marketplaceData';

const SERVICE_ICONS = {
  LayoutGrid,
  Calculator,
  FlaskConical,
  HardHat,
  ClipboardCheck,
  Gavel
};

export const ServicesSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-white border-y border-slate-200/70 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">End-to-End Platform Capabilities</span>
            <h2 className="mt-2 text-3xl font-bold text-[#142B46]">Our Services</h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Everything homeowners and builders need—from design selection and tender auctions to shared engineering professionals.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-medium text-[#142B46]">
            <ShieldCheck className="h-4 w-4 text-[#F59E0B] shrink-0" />
            <span>Soil Testing &amp; Site Operators are shared pros centrally managed by Super Admin.</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service) => {
            const IconComp = SERVICE_ICONS[service.iconName];
            return (
              <article
                key={service.id}
                className="flex flex-col rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6 shadow-soft transition-all hover:-translate-y-1 hover:bg-white hover:shadow-elevated"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#142B46] text-[#F59E0B]">
                    <IconComp className="h-6 w-6" />
                  </div>
                  {service.badge && (
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold text-[#142B46]">
                      {service.badge}
                    </span>
                  )}
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#142B46]">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{service.description}</p>
                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F59E0B] hover:text-[#142B46] transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
