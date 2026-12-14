import React from 'react';
import { Activity, Calculator, Compass, Hammer, UploadCloud } from 'lucide-react';
import { WORKFLOW_STEPS } from '../../data/marketplaceData';

const ICON_MAP = {
  Compass,
  UploadCloud,
  Calculator,
  Hammer,
  Activity
};

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">Simple 5-Step Journey</span>
        <h2 className="mt-2 text-3xl font-bold text-[#142B46]">How BUILDX Works</h2>
        <p className="mt-2 text-sm text-slate-600">
          From exploring multi-company architectural designs to tracking every milestone and rupee on site.
        </p>
      </div>

      <div className="relative grid grid-cols-1 gap-6 md:grid-cols-5">
        <div className="hidden md:block absolute top-11 left-[10%] right-[10%] h-0.5 bg-slate-200" aria-hidden="true" />
        {WORKFLOW_STEPS.map((step) => {
          const StepIcon = ICON_MAP[step.iconName];
          return (
            <div
              key={step.stepNumber}
              className="relative flex flex-col items-center text-center rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft hover:-translate-y-1 transition-transform"
            >
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#142B46] text-[#F59E0B] shadow-md">
                <StepIcon className="h-6 w-6" />
                <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#F59E0B] text-xs font-bold text-[#142B46]">
                  {step.stepNumber}
                </span>
              </div>
              <h3 className="mt-4 text-sm font-bold text-[#142B46]">
                Step {step.stepNumber}: {step.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{step.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
