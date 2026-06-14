'use client';

import React, { useState } from 'react';
import { Bell, Check, Sparkles, AlertCircle, CalendarRange } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHotelStore } from '@/store/useHotelStore';

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'info' | 'alert' | 'event';
  read: boolean;
}

export default function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const notifications = useHotelStore((state) => state.notifications);
  const markAllAsRead = useHotelStore((state) => state.markAllNotificationsAsRead);
  const toggleRead = useHotelStore((state) => state.toggleNotificationRead);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="relative font-sans">
      {/* Icon Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2.5 rounded-xl border border-white/5 bg-navy-900/60 text-white/70 hover:text-gold-400 hover:border-gold-500/20 transition-all shadow-md cursor-pointer"
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold-500 text-[9px] font-bold text-navy-950 border border-navy-950">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Click-out backdrop */}
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.95 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              className="absolute right-0 mt-3 w-80 rounded-2xl border border-gold-500/20 bg-navy-900/95 p-4 shadow-2xl backdrop-blur-xl z-50 text-white"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                <div className="flex items-center gap-2 font-serif font-bold text-sm tracking-wide">
                  <Sparkles className="h-4.5 w-4.5 text-gold-400" />
                  <span>Concierge Feed</span>
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-[10px] font-bold text-gold-400 hover:underline uppercase"
                  >
                    Clear All
                  </button>
                )}
              </div>

              <div className="flex flex-col gap-2.5 max-h-72 overflow-y-auto no-scrollbar">
                {notifications.map((n) => {
                  const Icons = {
                    info: Check,
                    alert: AlertCircle,
                    event: CalendarRange
                  };
                  const Icon = Icons[n.type];
                  
                  const colors = {
                    info: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
                    alert: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
                    event: 'text-gold-400 bg-gold-500/10 border-gold-500/20'
                  };

                  return (
                    <div
                      key={n.id}
                      onClick={() => toggleRead(n.id)}
                      className={`flex gap-3 border p-3 rounded-xl cursor-pointer transition-colors leading-relaxed ${
                        n.read
                          ? 'border-white/5 bg-white/2 hover:bg-white/5 text-white/50'
                          : 'border-gold-500/10 bg-gold-500/5 hover:bg-gold-500/8 text-white'
                      }`}
                    >
                      <div className={`h-8 w-8 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${colors[n.type]}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline gap-2">
                          <span className={`font-semibold text-xs leading-none truncate ${!n.read && 'text-gold-300'}`}>
                            {n.title}
                          </span>
                          <span className="text-[9px] text-white/30 whitespace-nowrap shrink-0">{n.time}</span>
                        </div>
                        <p className="text-[10px] text-white/60 mt-1 line-clamp-2 leading-relaxed">
                          {n.message}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {notifications.length === 0 && (
                <div className="text-center py-6 text-xs text-white/40">
                  No notifications currently.
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
