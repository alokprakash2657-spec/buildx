import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';

export const FinalCtaSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-[#142B46] py-20 text-white">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8 space-y-6">
        <h2 className="text-3xl font-bold sm:text-4xl">Ready to Build Your Dream Home?</h2>
        <p className="mx-auto max-w-2xl text-base text-slate-300">
          Join BUILDX and experience a smarter way to plan, manage and build.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => navigate('/register')}
            className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-7 py-3.5 text-sm font-semibold text-[#142B46] shadow-lg hover:bg-[#D97706] hover:text-white transition-all"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/designs')}
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-all"
          >
            <Compass className="h-4 w-4 text-[#F59E0B]" />
            <span>Browse Designs</span>
          </button>
        </div>
      </div>
    </section>
  );
};
