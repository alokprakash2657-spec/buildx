import React, { useState } from 'react';
import { Camera, CheckCircle2, MapPin, UploadCloud } from 'lucide-react';

export const UploadSitePage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [location, setLocation] = useState('');
  const [plotArea, setPlotArea] = useState('2400');
  const [issues, setIssues] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [fileNames, setFileNames] = useState<string[]>([]);

  const ISSUE_OPTIONS = [
    'Sloped / uneven terrain',
    'Waterlogging or drainage concern',
    'Narrow road access (< 20 ft)',
    'Needs soil bearing test',
    'Existing boundary demolition'
  ];

  const toggleIssue = (issue: string) => {
    setIssues((prev) => (prev.includes(issue) ? prev.filter((i) => i !== issue) : [...prev, issue]));
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 min-h-[75vh]">
      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">Site Intake &amp; Quotations</span>
        <h1 className="mt-1 text-3xl font-bold text-[#142B46]">Upload Your Construction Site</h1>
        <p className="mt-2 text-sm text-slate-600">
          Submit your plot location, site photographs, and land issues to receive matched quotations and optional Soil Testing / Site Operator dispatch.
        </p>
      </div>

      {submitted ? (
        <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-soft space-y-4">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-bold text-[#142B46]">Site Details Submitted!</h2>
          <p className="mx-auto max-w-lg text-sm text-slate-600">
            Your plot in <strong>{location || 'Austin, TX'}</strong> ({plotArea} sq ft) has been shared with matching BUILDX partner companies. Super Admin will coordinate soil testing if requested.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-xl bg-[#142B46] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#F59E0B] hover:text-[#142B46]"
          >
            Submit Another Site
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-soft space-y-6"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#142B46] mb-1.5">Site Location / City</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#F59E0B]" />
                <input
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Cedar Park, Austin TX"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#142B46] mb-1.5">Plot Area (sq ft)</label>
              <input
                required
                type="number"
                min={300}
                value={plotArea}
                onChange={(e) => setPlotArea(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#142B46] mb-2">Report Site-Related Issues (Optional)</label>
            <div className="flex flex-wrap gap-2">
              {ISSUE_OPTIONS.map((issue) => {
                const active = issues.includes(issue);
                return (
                  <button
                    key={issue}
                    type="button"
                    onClick={() => toggleIssue(issue)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                      active
                        ? 'border-[#F59E0B] bg-amber-50 text-[#142B46]'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {issue}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#142B46] mb-2">Upload Site Photographs</label>
            <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 cursor-pointer hover:border-[#F59E0B] transition-colors">
              <Camera className="h-8 w-8 text-[#F59E0B]" />
              <span className="mt-2 text-sm font-medium text-[#142B46]">Click to attach plot photos</span>
              <span className="text-xs text-slate-500 mt-0.5">JPG, PNG up to 10MB</span>
              <input
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const files = Array.from(e.target.files || []).map((f) => f.name);
                  setFileNames(files);
                }}
              />
            </label>
            {fileNames.length > 0 && (
              <p className="mt-2 text-xs font-medium text-emerald-600">Attached: {fileNames.join(', ')}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#142B46] mb-1.5">Additional Notes for Builders</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Preferred timeline, number of floors, or target budget..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] py-3.5 text-sm font-semibold text-[#142B46] shadow-md hover:bg-[#D97706] hover:text-white transition-all"
          >
            <UploadCloud className="h-4 w-4" />
            <span>Submit Site &amp; Request Quotations</span>
          </button>
        </form>
      )}
    </main>
  );
};
