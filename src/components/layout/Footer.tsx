import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0D1E33] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-1 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F59E0B] text-[#142B46]">
                <Building2 className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-wider text-white">BUILDX</span>
            </Link>
            <p className="text-sm font-medium text-amber-400">Build Your Dream. We Manage The Rest.</p>
            <p className="text-xs leading-relaxed text-slate-400">
              The centralized construction marketplace uniting homeowners, curated building designs, trusted builders, and shared engineering professionals.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[
                { icon: Linkedin, label: 'LinkedIn' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Facebook, label: 'Facebook' }
              ].map(({ icon: SocialIcon, label }) => (
                <a
                  key={label}
                  href="#social"
                  onClick={(e) => e.preventDefault()}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-slate-300 hover:bg-[#F59E0B] hover:text-[#142B46] transition-colors"
                >
                  <SocialIcon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-[#F59E0B] transition-colors">Home</Link></li>
              <li><Link to="/companies" className="hover:text-[#F59E0B] transition-colors">Companies</Link></li>
              <li><Link to="/designs" className="hover:text-[#F59E0B] transition-colors">Building Designs</Link></li>
              <li><Link to="/services" className="hover:text-[#F59E0B] transition-colors">Services</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-[#F59E0B] transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-[#F59E0B] transition-colors">Contact</Link></li>
              <li><Link to="/upload-site" className="hover:text-[#F59E0B] transition-colors">Upload Your Site</Link></li>
              <li><Link to="/ai-assistant" className="hover:text-[#F59E0B] transition-colors">AI Assistant</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Legal &amp; Support</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/privacy" className="hover:text-[#F59E0B] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[#F59E0B] transition-colors">Terms and Conditions</Link></li>
              <li><a href="dashboard.html" className="hover:text-[#F59E0B] transition-colors">Project Tracker Portal</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 BUILDX. All Rights Reserved.</p>
          <p>Centralized Design Marketplace • Verified Builders • Super Admin Managed Field Pros</p>
        </div>
      </div>
    </footer>
  );
};
