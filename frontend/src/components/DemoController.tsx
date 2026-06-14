'use client';

import React, { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Globe, Calendar, LayoutDashboard, ChevronUp, ChevronDown } from 'lucide-react';

export default function DemoController() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const routes = [
    { name: 'Public Guest Portal', path: '/', icon: Globe, color: 'text-emerald-400' },
    { name: 'Booking Engine Wizard', path: '/book', icon: Calendar, color: 'text-amber-400' },
    { name: 'Executive Dashboard', path: '/dashboard', icon: LayoutDashboard, color: 'text-blue-400' },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="mb-3 w-72 rounded-2xl border border-gold-500/30 bg-navy-900/90 p-4 shadow-2xl backdrop-blur-xl"
          >
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
              <span className="flex items-center gap-2 text-xs font-semibold tracking-wider text-gold-400 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Demo Controller
              </span>
              <span className="rounded-full bg-gold-500/10 px-2 py-0.5 text-[10px] font-semibold text-gold-400 border border-gold-500/20">
                ACTIVE
              </span>
            </div>
            
            <p className="mb-4 text-xs text-white/60 leading-relaxed">
              Quickly switch client perspectives during presentations to demonstrate guest vs. staff workflows.
            </p>

            <div className="flex flex-col gap-2">
              {routes.map((route) => {
                const Icon = route.icon;
                const isActive = pathname === route.path || (route.path !== '/' && pathname?.startsWith(route.path));
                
                return (
                  <button
                    key={route.path}
                    onClick={() => {
                      router.push(route.path);
                      setIsOpen(false);
                    }}
                    className={`flex items-center gap-3 rounded-xl border p-2.5 text-left text-xs font-medium transition-all duration-300 ${
                      isActive
                        ? 'border-gold-500 bg-gold-500/10 text-gold-300 shadow-[0_0_12px_rgba(212,175,55,0.1)]'
                        : 'border-white/5 bg-white/5 text-white/70 hover:border-gold-500/30 hover:bg-gold-500/5 hover:text-white'
                    }`}
                  >
                    <div className={`rounded-lg bg-navy-950 p-1.5 ${route.color}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold">{route.name}</div>
                      <div className="text-[10px] text-white/40">{route.path}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 rounded-full border border-gold-500/40 bg-gradient-to-r from-gold-600 to-gold-400 px-4 py-3 text-sm font-semibold text-navy-950 shadow-[0_4px_20px_rgba(212,175,55,0.3)] hover:shadow-[0_4px_25px_rgba(212,175,55,0.4)]"
      >
        <Sparkles className="h-4 w-4 animate-pulse" />
        <span>AuraStay Nav</span>
        {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
      </motion.button>
    </div>
  );
}
