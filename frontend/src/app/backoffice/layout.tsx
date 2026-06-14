'use client';

import React, { useState, useEffect } from 'react';
import { useHotelStore } from '@/store/useHotelStore';
import DashboardSidebar from '@/components/DashboardSidebar';
import NotificationCenter from '@/components/NotificationCenter';
import { Search, Compass, ShieldAlert, Key, Loader2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isAuthorized = useHotelStore((state) => state.isAuthorized);
  const setAuthorized = useHotelStore((state) => state.setAuthorized);

  // Gateway form states
  const [accessCode, setAccessCode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  // Steps for verifying credentials animation
  const verificationSteps = [
    'Verifying Credentials...',
    'Checking Operations Registry...',
    'Loading Property Intelligence...',
    'Access Granted'
  ];

  useEffect(() => {
    useHotelStore.getState().initializeStore();
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (accessCode.trim() !== 'AURA-GM-2026') {
      setError('Invalid Operational Access Token. Access Denied.');
      return;
    }

    setIsLoading(true);
    setLoadingStep(0);
  };

  // Run sequence logging animation
  useEffect(() => {
    if (!isLoading) return;

    if (loadingStep < verificationSteps.length) {
      const timer = setTimeout(() => {
        setLoadingStep(prev => prev + 1);
      }, 700); // interval between console logs
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setAuthorized(true);
        setIsLoading(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isLoading, loadingStep, setAuthorized]);

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-navy-950 flex flex-col justify-center items-center p-6 font-sans relative overflow-hidden">
        {/* Abstract luxury security background grids */}
        <div className="absolute inset-0 bg-navy-950 grid grid-cols-12 grid-rows-12 opacity-15 pointer-events-none">
          {[...Array(144)].map((_, i) => (
            <div key={i} className="border border-white/5" />
          ))}
        </div>
        <div className="absolute -top-40 w-96 h-96 bg-gold-500/5 rounded-full filter blur-3xl" />
        <div className="absolute -bottom-40 w-96 h-96 bg-blue-500/5 rounded-full filter blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md relative z-10"
        >
          {/* visual security headers */}
          <div className="text-center mb-8 flex flex-col items-center">
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-gold-500/35 bg-navy-900 text-gold-400 shadow-[0_0_20px_rgba(212,175,55,0.2)] mb-4">
              <Key className="h-6 w-6" />
            </div>
            <h1 className="font-serif text-2xl font-bold tracking-wider text-white">
              AuraStay Operations Suite
            </h1>
            <p className="text-[10px] tracking-[0.2em] text-gold-400 uppercase mt-1">
              Confidential Business Terminal
            </p>
          </div>

          {/* Login Card */}
          <div className="rounded-2xl border border-gold-500/20 bg-navy-900/60 p-8 shadow-2xl backdrop-blur-xl relative">
            
            {/* Premium confidentiality indicator */}
            <div className="mb-6 rounded-xl border border-gold-500/20 bg-gold-500/5 p-4 flex gap-3 text-xs leading-relaxed text-gold-400">
              <Sparkles className="h-5 w-5 text-gold-400 shrink-0 mt-0.5 animate-pulse" />
              <div>
                <span className="font-bold block uppercase tracking-wider text-[9px] tracking-widest">General Manager Console Gateway</span>
                <span className="block text-[10px] text-gold-200/70 mt-1">
                  Accessing the property operations, revenue reports, and schedule ledger of AuraStay Resorts. Authenticating via token key.
                </span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {!isLoading ? (
                <motion.form 
                  key="login-form"
                  onSubmit={handleUnlock} 
                  className="flex flex-col gap-5 text-xs"
                >
                  <div className="flex flex-col gap-2">
                    <label className="font-bold text-white/50 uppercase tracking-wider">Operational Token Code</label>
                    <input
                      type="password"
                      value={accessCode}
                      onChange={(e) => setAccessCode(e.target.value)}
                      placeholder="••••••••••••••"
                      className="w-full bg-navy-950 border border-white/10 rounded-xl px-4 py-3 text-center text-sm font-mono tracking-[0.2em] text-white focus:border-gold-500 focus:outline-none"
                      disabled={isLoading}
                      required
                    />
                  </div>

                  {error && (
                    <span className="text-red-400 font-semibold text-[10px] text-center bg-red-500/10 border border-red-500/15 py-2 rounded-lg">
                      {error}
                    </span>
                  )}

                  <button
                    type="submit"
                    className="rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 py-3 text-xs font-bold text-navy-950 uppercase tracking-widest shadow-lg hover:scale-102 transition-transform cursor-pointer text-center"
                  >
                    Unlock Executive Suite
                  </button>

                  {/* Demo Help block */}
                  <div className="mt-2 rounded-xl border border-white/5 bg-white/2 p-3 text-[10px] text-white/50 leading-relaxed">
                    <span className="font-bold text-gold-400 uppercase block mb-1">Demo Code Credentials:</span>
                    Enter access code <code className="bg-navy-950 px-1.5 py-0.5 rounded text-gold-300 font-mono">AURA-GM-2026</code> to unlock the operations dashboard.
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="loading-sequence"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center py-6 gap-4 font-mono text-[11px]"
                >
                  <Loader2 className="h-8 w-8 text-gold-400 animate-spin" />
                  
                  {/* sequential console logs listing */}
                  <div className="w-full flex flex-col gap-2 mt-4 text-left border border-white/5 bg-navy-950/70 p-4 rounded-xl leading-relaxed text-white/60">
                    {verificationSteps.slice(0, loadingStep + 1).map((stepText, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2">
                        <span className="text-gold-500">&gt;</span>
                        <span className={sIdx === verificationSteps.length - 1 ? 'text-emerald-400 font-bold' : ''}>
                          {stepText}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    );
  }

  // If authorized, render the actual dashboard interface
  return (
    <div className="flex bg-navy-950 text-white min-h-screen font-sans">
      {/* Sidebar Navigation */}
      <DashboardSidebar />

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto no-scrollbar">
        
        {/* Top Management Bar */}
        <header className="h-16 border-b border-gold-500/10 bg-navy-950/80 backdrop-blur-md pl-12 pr-8 flex items-center justify-between shrink-0 top-0 z-30">
          
          {/* Mock Console Search Bar */}
          <div className="relative w-80 hidden md:block shrink-0">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-white/40" />
            <input
              type="text"
              placeholder="Search reservations, rooms, or logs..."
              className="w-full bg-navy-900 border border-white/5 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder:text-white/40 focus:border-gold-500/30 focus:outline-none"
            />
          </div>

          {/* Premium Restricted indicators in header */}
          <div className="hidden xl:flex items-center gap-2 text-[10px] font-bold text-gold-400 bg-gold-500/5 border border-gold-500/20 px-3 py-1.5 rounded-lg select-none shrink-0">
            <span className="h-2 w-2 rounded-full bg-gold-500 animate-pulse" />
            <span>AURA OPERATIONS CONSOLE &middot; CONFIDENTIAL GENERAL MANAGER LOG</span>
          </div>

          {/* Right Header Metadata */}
          <div className="flex items-center gap-6">
            
            {/* System Date Badge */}
            <div className="text-right hidden sm:block">
              <span className="block text-[8px] text-white/40 uppercase tracking-widest leading-none mb-1">System Time</span>
              <span className="block text-xs font-semibold text-gold-400 font-mono">
                12 Jun 2026
              </span>
            </div>

            <div className="h-8 w-px bg-white/10 hidden sm:block" />

            {/* Notification bell */}
            <NotificationCenter />

            <div className="h-8 w-px bg-white/10" />

            {/* Avatar Profile */}
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <span className="block text-xs font-bold text-white leading-none">Rohan Malhotra</span>
                <span className="block text-[9px] text-white/40 mt-1 uppercase">General Manager</span>
              </div>
              <div className="h-9 w-9 rounded-full border border-gold-500/30 bg-navy-900 overflow-hidden relative shadow-md">
                <div className="absolute inset-0 bg-gradient-to-tr from-gold-600 to-gold-400 flex items-center justify-center font-bold text-navy-950 text-sm">
                  RM
                </div>
              </div>
            </div>

          </div>
        </header>

        {/* Dynamic Nested Viewports */}
        <main className="flex-1 p-8 bg-navy-950">
          {children}
        </main>
      </div>
    </div>
  );
}
