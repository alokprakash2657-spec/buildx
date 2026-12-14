import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Building2, CheckCircle2, Compass } from 'lucide-react';
import { HERO_MEDIA } from '../../data/marketplaceData';

export const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-[#142B46] text-white">
      <img
        src={HERO_MEDIA.residentialHero}
        alt="Modern residential architectural home"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = HERO_MEDIA.fallbackHero;
        }}
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#142B46] via-[#142B46]/90 to-[#142B46]/55" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-amber-300 backdrop-blur-md">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#F59E0B]" />
              <span>Everything You Need to Build Smarter.</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
              Build Your Dream Home With Trusted Construction Companies
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Explore stunning building designs, compare construction companies, calculate your construction budget and manage your entire building journey in one platform.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('/designs')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3.5 text-sm font-semibold text-[#142B46] shadow-lg hover:bg-[#D97706] hover:text-white transition-all"
              >
                <Compass className="h-4 w-4" />
                <span>Explore Designs</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/companies')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all"
              >
                <Building2 className="h-4 w-4 text-[#F59E0B]" />
                <span>Find Companies</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 hidden lg:block">
            <div className="overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-3 backdrop-blur-md shadow-2xl">
              <div className="relative h-72 overflow-hidden rounded-2xl">
                <img
                  src={HERO_MEDIA.residentialHero}
                  alt="Featured modern villa design"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = HERO_MEDIA.fallbackHero;
                  }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-[#142B46]/90 p-3.5 backdrop-blur-md border border-white/15">
                  <div className="flex items-center justify-between text-xs text-amber-300 font-semibold">
                    <span>Centralized Marketplace</span>
                    <span>150+ Builders</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-white">Build Your Dream. We Manage The Rest.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
