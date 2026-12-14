import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, MapPin, UploadCloud } from 'lucide-react';
import { HERO_MEDIA } from '../../data/marketplaceData';

export const UploadSiteSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-elevated">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="relative min-h-[280px] lg:col-span-6 bg-[#142B46]">
            <img
              src={HERO_MEDIA.constructionSite}
              alt="Construction site inspection and land preparation"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = HERO_MEDIA.fallbackSite;
              }}
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#142B46]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" /> GPS Plot Pinning
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#142B46]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                <Camera className="h-3.5 w-3.5 text-[#F59E0B]" /> Site Photo &amp; Issue Upload
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">Site Submission &amp; Quotations</span>
            <h2 className="text-3xl font-bold text-[#142B46] leading-tight">
              Your Land. Your Dream. Let's Build It.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Share your construction site location, upload photographs and report land-related problems. Connect with suitable construction companies.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/upload-site')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3.5 text-sm font-semibold text-[#142B46] shadow-md hover:bg-[#D97706] hover:text-white transition-all"
              >
                <UploadCloud className="h-4 w-4" />
                <span>Upload Your Site</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
