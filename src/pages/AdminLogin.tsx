import React, { useState } from 'react';
import { Lock, ArrowLeft, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { YggdrasilLogo } from '../components/ui/YggdrasilLogo';
import { supabase } from '../lib/supabase';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onBackToSite: () => void;
}

export function AdminLogin({ onLoginSuccess, onBackToSite }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setLoading(false);

    if (authError) {
      setError(authError.message || 'Invalid email or password.');
      return;
    }

    onLoginSuccess();
  };

  return (
    <div className="min-h-screen bg-[#EFFDF0] flex flex-col justify-center items-center px-4 py-10 relative">
      <button
        type="button"
        onClick={onBackToSite}
        className="absolute top-6 left-6 inline-flex items-center gap-2 text-sm font-medium text-[#1a3d1a] hover:text-[#E86A10] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Website</span>
      </button>

      <div className="w-full max-w-md bg-white rounded-3xl border border-[#1a3d1a]/10 shadow-xl p-8">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="flex items-center justify-center h-[48px] mb-4">
            <YggdrasilLogo className="h-full" />
          </div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest bg-[#1a3d1a]/10 text-[#1a3d1a] px-3 py-1 rounded-full mb-2">
            <Lock className="w-3 h-3" />
            <span>Staff Portal</span>
          </div>
          <h1 className="font-serif-display text-3xl text-[#1a3d1a]">Sign In</h1>
          <p className="text-xs text-gray-500 mt-1">
            Authorized clinic staff only &bull; No public registration
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl px-3.5 py-2.5">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Staff Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@yggdrasilvet.com"
              className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3d1a]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3d1a]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1a3d1a] hover:bg-[#2a5a2a] disabled:opacity-60 text-white font-medium text-sm py-3 rounded-full transition-colors shadow-sm"
          >
            {loading ? 'Signing In...' : 'Log In to Dashboard'}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-gray-100 flex items-start gap-2 text-[11px] text-gray-500">
          <ShieldCheck className="w-4 h-4 text-[#1a3d1a] shrink-0 mt-0.5" />
          <span>
            Protected by Supabase Auth. Contact the clinic administrator if you need access.
          </span>
        </div>
      </div>
    </div>
  );
}