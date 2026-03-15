'use client';

import { signIn } from 'next-auth/react';
import { motion } from 'framer-motion';
import { Building2, Chrome, Mail, Lock, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function SignInContent() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';

  const handleCredentialsSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    await signIn('credentials', { email, password, callbackUrl });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative z-10 w-full max-w-md"
    >
      <div className="glass-card p-10 rounded-[2.5rem] border-white/40 shadow-2xl">
        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <Link href="/" className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl nvb-gradient flex items-center justify-center shadow-lg">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-[#1A2B48] tracking-tight">
              NVB <span className="text-[#C5A059]">Ventures</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-[#1A2B48] mb-2">Welcome Back</h1>
          <p className="text-[#1A2B48]/60 text-sm font-medium">Sign in to manage your wishlist and visits</p>
        </div>

        <div className="space-y-6">
          {/* Google Sign In */}
          <button
            onClick={() => signIn('google', { callbackUrl })}
            className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-white text-[#1A2B48] font-bold shadow-xl hover:-translate-y-1 transition-all group"
          >
            <Chrome className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform" />
            Continue with Google
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#1A2B48]/10"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-transparent px-2 text-[#1A2B48]/40 font-bold">Or continue with</span></div>
          </div>

          {/* Credentials Form */}
          <form onSubmit={handleCredentialsSignIn} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#1A2B48]/70 ml-1 uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1A2B48]/40 w-4 h-4" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/50 border border-gray-200/50 text-[#1A2B48] placeholder:text-[#1A2B48]/30 focus:outline-none focus:ring-2 focus:ring-[#C5A059]/40 backdrop-blur-md transition-all sm:text-sm"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-[#1A2B48]/70 ml-1 uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1A2B48]/40 w-4 h-4" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/50 border border-gray-200/50 text-[#1A2B48] placeholder:text-[#1A2B48]/30 focus:outline-none focus:ring-2 focus:ring-[#C5A059]/40 backdrop-blur-md transition-all sm:text-sm"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-4 mt-2 rounded-2xl bg-[#C5A059] text-white font-bold shadow-lg shadow-[#C5A059]/20 hover:bg-[#D4B57A] hover:-translate-y-1 transition-all group"
            >
              Sign In
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>

        <p className="mt-8 text-center text-[#1A2B48]/40 text-[10px] uppercase font-bold tracking-widest">
          By signing in, you agree to our <span className="text-[#1A2B48]/60 hover:text-[#1A2B48] cursor-pointer transition-colors">Terms of Service</span>
        </p>
      </div>
    </motion.div>
  );
}

export default function SignInPage() {
  return (
    <main className="min-h-screen hero-gradient flex items-center justify-center p-6 bg-fixed">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#C5A059] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#2a4572] rounded-full blur-[120px]" />
      </div>

      <Suspense fallback={<div className="text-[#1A2B48] font-semibold animate-pulse">Loading...</div>}>
        <SignInContent />
      </Suspense>
    </main>
  );
}
