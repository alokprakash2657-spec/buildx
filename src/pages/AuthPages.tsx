import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, CheckCircle2 } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [signedIn, setSignedIn] = useState(false);

  return (
    <main className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">
      <div className="w-full rounded-3xl border border-slate-200 bg-white p-8 shadow-elevated">
        <div className="flex items-center gap-2.5 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#142B46] text-[#F59E0B]">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#142B46]">Welcome back to BUILDX</h1>
            <p className="text-xs text-slate-500">Sign in to manage your builds and designs</p>
          </div>
        </div>

        {signedIn ? (
          <div className="space-y-4 text-center py-4">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
            <p className="text-sm font-semibold text-[#142B46]">Signed in as {email}</p>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="w-full rounded-xl bg-[#F59E0B] py-3 text-sm font-semibold text-[#142B46]"
            >
              Continue to Home
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSignedIn(true);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-[#142B46] mb-1">Email Address</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#142B46] mb-1">Password</label>
              <input
                required
                type="password"
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#142B46] py-3 text-sm font-semibold text-white hover:bg-[#F59E0B] hover:text-[#142B46] transition-colors"
            >
              Login
            </button>
            <p className="text-center text-xs text-slate-500">
              New to BUILDX?{' '}
              <Link to="/register" className="font-semibold text-[#F59E0B] hover:underline">
                Create an account
              </Link>
            </p>
          </form>
        )}
      </div>
    </main>
  );
};

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState<'customer' | 'company'>('customer');
  const [registered, setRegistered] = useState(false);

  return (
    <main className="mx-auto flex min-h-[75vh] max-w-lg items-center px-4 py-12">
      <div className="w-full rounded-3xl border border-slate-200 bg-white p-8 shadow-elevated">
        <h1 className="text-2xl font-bold text-[#142B46]">Create Your BUILDX Account</h1>
        <p className="mt-1 text-xs text-slate-500">Build Your Dream. We Manage The Rest.</p>

        {registered ? (
          <div className="mt-6 space-y-4 text-center py-4">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
            <p className="text-sm font-semibold text-[#142B46]">
              Demo registration complete ({role === 'customer' ? 'Homeowner' : 'Construction Company'})!
            </p>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="w-full rounded-xl bg-[#F59E0B] py-3 text-sm font-semibold text-[#142B46]"
            >
              Go to Marketplace
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setRegistered(true);
            }}
            className="mt-6 space-y-4"
          >
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole('customer')}
                className={`rounded-xl border py-2.5 text-xs font-semibold transition-colors ${
                  role === 'customer' ? 'border-[#F59E0B] bg-amber-50 text-[#142B46]' : 'border-slate-200 text-slate-600'
                }`}
              >
                Homeowner / Client
              </button>
              <button
                type="button"
                onClick={() => setRole('company')}
                className={`rounded-xl border py-2.5 text-xs font-semibold transition-colors ${
                  role === 'company' ? 'border-[#F59E0B] bg-amber-50 text-[#142B46]' : 'border-slate-200 text-slate-600'
                }`}
              >
                Construction Company
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#142B46] mb-1">Full Name / Company Name</label>
              <input required className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#142B46] mb-1">Email Address</label>
              <input required type="email" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#142B46] mb-1">Password</label>
              <input required type="password" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]" />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#F59E0B] py-3 text-sm font-semibold text-[#142B46] hover:bg-[#D97706] hover:text-white transition-colors"
            >
              Register Account
            </button>
          </form>
        )}
      </div>
    </main>
  );
};
