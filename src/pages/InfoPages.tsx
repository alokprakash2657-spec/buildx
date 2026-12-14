import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { ServicesSection } from '../components/home/ServicesSection';

export const ServicesPage: React.FC = () => (
  <main className="min-h-[75vh]">
    <div className="bg-[#142B46] py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">Platform Ecosystem</span>
        <h1 className="mt-2 text-3xl font-bold">BUILDX Services &amp; Shared Professionals</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Site Operators and Soil Testing Workers operate as shared platform professionals centrally managed by Super Admin and assigned seamlessly across homeowner and company requests.
        </p>
      </div>
    </div>
    <ServicesSection />
  </main>
);

export const AboutPage: React.FC = () => (
  <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 min-h-[70vh] space-y-6">
    <span className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">About BUILDX</span>
    <h1 className="text-3xl font-bold text-[#142B46]">Build Your Dream. We Manage The Rest.</h1>
    <p className="text-base leading-relaxed text-slate-600">
      BUILDX is a centralized construction marketplace and project management platform built to eliminate fragmented contractor discovery, opaque cost estimates, and unverified site execution.
    </p>
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 flex items-start gap-3">
      <ShieldCheck className="h-6 w-6 text-[#F59E0B] shrink-0" />
      <p className="text-sm text-[#142B46]">
        Every approved builder publishes designs in our unified catalog, while Super Admin coordinates impartial shared Soil Testing and Site Operator professionals across active builds.
      </p>
    </div>
  </main>
);

export const ContactPage: React.FC = () => {
  const [sent, setSent] = useState(false);
  return (
    <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8 min-h-[70vh]">
      <h1 className="text-3xl font-bold text-[#142B46]">Contact BUILDX</h1>
      <p className="mt-2 text-sm text-slate-600">Questions about onboarding your construction firm or starting a home build?</p>
      {sent ? (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-sm font-semibold text-emerald-800">
          Thanks! Our BUILDX team received your inquiry.
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="mt-6 space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft"
        >
          <input required placeholder="Your Name" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]" />
          <input required type="email" placeholder="Email Address" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]" />
          <textarea required rows={4} placeholder="How can we help?" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]" />
          <button type="submit" className="rounded-xl bg-[#F59E0B] px-6 py-3 text-sm font-semibold text-[#142B46]">
            Send Message
          </button>
        </form>
      )}
    </main>
  );
};

export const LegalPage: React.FC<{ title: string }> = ({ title }) => (
  <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 min-h-[70vh] space-y-4">
    <h1 className="text-3xl font-bold text-[#142B46]">{title}</h1>
    <p className="text-sm leading-relaxed text-slate-600">
      This placeholder route outlines BUILDX platform governance, transparent quotation standards, and homeowner data protection policies for the 2026 release.
    </p>
  </main>
);
