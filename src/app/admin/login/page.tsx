'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock, Mail, Sparkles, ArrowRight, AlertCircle, ShieldCheck } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@newshringer.in');
  const [password, setPassword] = useState('Admin@1987');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Invalid credentials');
      }

      router.push('/admin');
    } catch (err: any) {
      setErrorMsg(err.message || 'Login failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-pink-burgundy flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-pink-rose/40 text-pink-burgundy">
        {/* Brand Monogram */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-full bg-pink-burgundy text-pink-blush border-2 border-pink-primary flex items-center justify-center mx-auto mb-3 shadow-md">
            <span className="font-serif text-2xl font-bold">NS</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-pink-burgundy">
            New Shringer Admin
          </h1>
          <p className="text-xs text-pink-deep font-semibold mt-1 tracking-wider uppercase">
            Salon & Holistic Wellness Management
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-3 rounded-xl bg-red-50 text-red-700 text-xs flex items-center gap-2 border border-red-200">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Demo Credentials Helper Pill */}
        <div className="mb-6 p-3 bg-pink-blush/40 rounded-xl border border-pink-rose/40 text-[11px] text-pink-burgundy">
          <p className="font-bold text-pink-burgundy mb-0.5">Admin Demo Credentials:</p>
          <p>Email: <code className="text-pink-primary font-mono font-bold">admin@newshringer.in</code></p>
          <p>Password: <code className="text-pink-primary font-mono font-bold">Admin@1987</code></p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy font-medium"
              />
              <Mail className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3.5" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy font-medium"
              />
              <Lock className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3.5" />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white text-xs sm:text-sm font-bold py-3.5 rounded-full transition-colors shadow-luxury flex items-center justify-center gap-2 mt-2"
          >
            <span>{isLoading ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-8 pt-4 border-t border-pink-blush text-center">
          <Link href="/" className="text-xs text-muted-foreground hover:text-pink-primary">
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
