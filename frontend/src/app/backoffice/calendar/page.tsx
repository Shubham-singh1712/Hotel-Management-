'use client';

import React, { useState } from 'react';
import { useHotelStore } from '@/store/useHotelStore';
import { Booking } from '@/lib/mockData';
import { Calendar, ChevronLeft, ChevronRight, CheckCircle, Sparkles, AlertTriangle, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Generate 14 days starting from system date 2026-06-12
const generateDateRange = (startDateStr: string, daysCount: number): Date[] => {
  const dates = [];
  const start = new Date(startDateStr);
  for (let i = 0; i < daysCount; i++) {
    const current = new Date(start);
    current.setDate(start.getDate() + i);
    dates.push(current);
  }
  return dates;
};

export default function CalendarTimeline() {
  const rooms = useHotelStore((state) => state.rooms);
  const bookings = useHotelStore((state) => state.bookings);

  // Focus timeline around June 12, 2026 (System Date)
  const [timelineStart, setTimelineStart] = useState('2026-06-10');
  const dates = generateDateRange(timelineStart, 14);

  // Modal tooltip state for click events
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  // Shift timeline offset
  const shiftTimeline = (days: number) => {
    const current = new Date(timelineStart);
    current.setDate(current.getDate() + days);
    setTimelineStart(current.toISOString().split('T')[0]);
  };

  const getStatusColor = (status: Booking['status']) => {
    switch (status) {
      case 'Checked In': return 'bg-blue-500/80 border-blue-400 text-white shadow-[0_0_10px_rgba(59,130,246,0.2)]';
      case 'Confirmed': return 'bg-gold-500/80 border-gold-400 text-navy-950 shadow-[0_0_10px_rgba(212,175,55,0.2)]';
      case 'Checked Out': return 'bg-slate-700/80 border-slate-600 text-white/70';
      case 'Cancelled': return 'bg-red-500/80 border-red-400 text-white';
      default: return 'bg-white/10 border-white/20 text-white';
    }
  };

  return (
    <div className="flex flex-col gap-8 font-sans">
      {/* Headings */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-wide mb-1 text-white">
            Gantt Room Scheduler
          </h1>
          <p className="text-xs text-white/50">
            Horizontal scheduling timeline mapping check-ins, occupancies, and vacancies.
          </p>
        </div>

        {/* Navigation shifts */}
        <div className="flex items-center gap-3 bg-navy-900 border border-white/5 p-1 rounded-xl">
          <button 
            onClick={() => shiftTimeline(-7)}
            className="p-2 hover:bg-white/5 rounded-lg text-white/70 hover:text-gold-400 transition-all cursor-pointer"
          >
            <ChevronLeft className="h-4.5 w-4.5" />
          </button>
          <span className="text-[10px] font-bold uppercase tracking-wider text-gold-400 px-2 font-mono">
            {dates[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {dates[13].toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
          <button 
            onClick={() => shiftTimeline(7)}
            className="p-2 hover:bg-white/5 rounded-lg text-white/70 hover:text-gold-400 transition-all cursor-pointer"
          >
            <ChevronRight className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>

      {/* Gantt Chart Layout */}
      <div className="rounded-2xl border border-white/5 bg-navy-900/30 overflow-hidden shadow-2xl backdrop-blur-md">
        
        {/* Timeline Header Row (Dates) */}
        <div className="grid grid-cols-[140px_1fr] border-b border-white/5 bg-navy-950/70">
          <div className="p-4 border-r border-white/5 font-serif text-xs font-bold text-gold-400 flex items-center justify-center">
            Suite Inventory
          </div>
          <div className="grid grid-cols-[repeat(14,_minmax(0,_1fr))] text-center">
            {dates.map((date, idx) => {
              const isToday = date.toISOString().split('T')[0] === '2026-06-12';
              return (
                <div 
                  key={idx} 
                  className={`p-3 border-r border-white/5 last:border-r-0 flex flex-col justify-center min-w-0 ${
                    isToday ? 'bg-gold-500/10 text-gold-400 border-x border-gold-500/20' : 'text-white/60'
                  }`}
                >
                  <span className="text-[8px] uppercase tracking-wider font-bold">
                    {date.toLocaleDateString('en-US', { weekday: 'short' })}
                  </span>
                  <span className="text-sm font-bold font-mono mt-0.5">{date.getDate()}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Suite Rows */}
        <div className="flex flex-col">
          {rooms.map((room) => {
            return (
              <div 
                key={room.id} 
                className="grid grid-cols-[140px_1fr] border-b border-white/5 last:border-b-0 hover:bg-white/1"
              >
                {/* Suite column metadata */}
                <div className="p-3 border-r border-white/5 bg-navy-950/20 flex flex-col justify-center shrink-0">
                  <span className="font-serif text-xs font-bold text-white leading-none">Suite {room.roomNumber}</span>
                  <span className="text-[8px] uppercase tracking-wider text-white/40 block mt-1 leading-none">{room.type.split(' ')[0]}</span>
                </div>

                {/* Timeline Grid Cell Wrapper */}
                <div className="relative h-14 grid grid-cols-[repeat(14,_minmax(0,_1fr))]">
                  {/* Visual Background grid lines */}
                  {[...Array(14)].map((_, colIdx) => (
                    <div 
                      key={colIdx} 
                      className="border-r border-white/5 last:border-r-0 h-full w-full" 
                    />
                  ))}

                  {/* Absolute positioned overlapped reservation blocks */}
                  {bookings
                    .filter((b) => b.roomNumber === room.roomNumber && b.status !== 'Cancelled')
                    .map((b) => {
                      const checkIn = new Date(b.checkIn);
                      const checkOut = new Date(b.checkOut);
                      
                      // Find columns offset
                      const timelineStartDay = dates[0];
                      const timelineEndDay = dates[13];

                      // Check if overlaps timeline window
                      if (checkOut <= timelineStartDay || checkIn >= timelineEndDay) return null;

                      // Calculate grid columns offset
                      const daysFromStart = Math.round((checkIn.getTime() - timelineStartDay.getTime()) / (1000 * 60 * 60 * 24));
                      const stayDuration = Math.round((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));

                      const startCol = Math.max(0, daysFromStart);
                      const endCol = Math.min(14, daysFromStart + stayDuration);
                      const colSpan = endCol - startCol;

                      if (colSpan <= 0) return null;

                      const leftPercent = (startCol / 14) * 100;
                      const widthPercent = (colSpan / 14) * 100;

                      return (
                        <div
                          key={b.id}
                          onClick={() => setSelectedBooking(b)}
                          style={{
                            left: `${leftPercent}%`,
                            width: `${widthPercent}%`,
                          }}
                          className={`absolute top-2.5 h-9 border rounded-lg px-2 flex items-center justify-between cursor-pointer text-[10px] font-semibold tracking-wide overflow-hidden select-none z-10 transition-transform hover:scale-102 hover:z-20 ${getStatusColor(b.status)}`}
                          title={`${b.guestName} (${b.checkIn} to ${b.checkOut})`}
                        >
                          <span className="truncate pr-1">{b.guestName}</span>
                          <span className="text-[8px] opacity-75 font-mono shrink-0">{b.bookingId.split('-')[2]}</span>
                        </div>
                      );
                    })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend descriptors */}
      <div className="flex gap-6 justify-center text-[10px] text-white/50 border-t border-white/5 pt-4">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded bg-gold-500/80 border border-gold-400 inline-block" />
          <span>Confirmed Stays</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded bg-blue-500/80 border border-blue-400 inline-block" />
          <span>Checked In Guests</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded bg-slate-700/80 border border-slate-600 inline-block" />
          <span>Checked Out / Archived Stays</span>
        </div>
      </div>

      {/* DETAIL MODAL OVERLAY */}
      <AnimatePresence>
        {selectedBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBooking(null)}
              className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              className="relative w-full max-w-sm rounded-2xl border border-gold-500/20 bg-navy-900 p-6 shadow-2xl backdrop-blur-xl text-white font-sans"
            >
              <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-4">
                <span className="font-serif text-sm font-bold text-gold-400 flex items-center gap-2">
                  <Calendar className="h-4.5 w-4.5" />
                  Gantt Schedule Block
                </span>
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="p-1 rounded-lg hover:bg-white/10 text-white/60 hover:text-white"
                >
                  Close
                </button>
              </div>

              <div className="flex flex-col gap-4 text-xs">
                {/* Guest & Reservation Metadata */}
                <div className="bg-navy-950/80 rounded-xl p-4 border border-white/5 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-gold-500" />
                    <span className="font-bold text-white text-sm leading-none">{selectedBooking.guestName}</span>
                  </div>
                  <span className="text-[10px] text-white/50">{selectedBooking.guestEmail}</span>
                  <div className="h-px bg-white/5 my-1" />
                  <div className="flex justify-between font-mono text-[10px] text-gold-400 leading-none">
                    <span>{selectedBooking.bookingId}</span>
                    <span>Suite {selectedBooking.roomNumber} &middot; {selectedBooking.roomType.split(' ')[0]}</span>
                  </div>
                </div>

                {/* Check In / Out dates summary */}
                <div className="grid grid-cols-2 gap-4 border-b border-white/5 pb-4 text-[10px]">
                  <div>
                    <span className="block text-white/45 uppercase tracking-wider mb-0.5">Stay In</span>
                    <span className="block font-semibold text-white">{selectedBooking.checkIn}</span>
                  </div>
                  <div>
                    <span className="block text-white/45 uppercase tracking-wider mb-0.5">Stay Out</span>
                    <span className="block font-semibold text-white">{selectedBooking.checkOut}</span>
                  </div>
                </div>

                {/* Price block */}
                <div className="flex justify-between items-center text-xs">
                  <span className="text-white/45 uppercase font-bold tracking-wider">Gross Receipts</span>
                  <span className="text-gold-400 font-bold font-mono text-base">₹{selectedBooking.totalPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
