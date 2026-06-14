'use client';

import React, { useState } from 'react';
import { useHotelStore } from '@/store/useHotelStore';
import { Booking } from '@/lib/mockData';
import { 
  Search, Filter, CheckCircle2, Navigation, Undo, XCircle, 
  HelpCircle, Eye, X, Phone, Mail, FileText, Calendar 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BookingManagement() {
  const bookings = useHotelStore((state) => state.bookings);
  const updateBookingStatus = useHotelStore((state) => state.updateBookingStatus);

  // Table State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  // Filter Logic
  const filteredBookings = bookings.filter((b) => {
    const matchesSearch = 
      b.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.guestEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.bookingId.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesStatus = selectedStatus === 'All' || b.status === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = (id: string, status: Booking['status']) => {
    updateBookingStatus(id, status);
    // If modal is open, update the reference
    if (selectedBooking && selectedBooking.id === id) {
      setSelectedBooking(prev => prev ? { ...prev, status } : null);
    }
  };

  const statusBadges = {
    Confirmed: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400',
    Pending: 'border-amber-500/20 bg-amber-500/10 text-amber-400',
    'Checked In': 'border-blue-500/20 bg-blue-500/10 text-blue-400',
    'Checked Out': 'border-slate-500/20 bg-slate-500/10 text-slate-400',
    Cancelled: 'border-red-500/20 bg-red-500/10 text-red-400',
  };

  return (
    <div className="flex flex-col gap-8 font-sans">
      {/* Headings */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-wide mb-1 text-white">
            Reservations Registry
          </h1>
          <p className="text-xs text-white/50">
            Check guests in/out, approve pending bookings, or inspect customer coordinates.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between border-b border-white/5 pb-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by ID, guest name, or email..."
            className="w-full bg-navy-900 border border-white/5 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-white/40 focus:border-gold-500/30 focus:outline-none"
          />
        </div>

        {/* Status filters */}
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto no-scrollbar py-1">
          {['All', 'Pending', 'Confirmed', 'Checked In', 'Checked Out', 'Cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-4 py-2 rounded-xl border text-[10px] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer whitespace-nowrap ${
                selectedStatus === status
                  ? 'border-gold-500/20 bg-gold-500/15 text-gold-400'
                  : 'border-white/5 bg-navy-900/40 text-white/60 hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Bookings Table */}
      <div className="rounded-2xl border border-white/5 bg-navy-900/30 overflow-hidden shadow-2xl backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/5 bg-navy-950/60 uppercase tracking-widest text-[9px] text-white/40">
                <th className="p-5">Booking ID</th>
                <th className="p-5">Guest</th>
                <th className="p-5">Suite Assigned</th>
                <th className="p-5">Stay dates</th>
                <th className="p-5">Grand Total</th>
                <th className="p-5">Status</th>
                <th className="p-5 text-right">Operations</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((b) => {
                const checkInDate = new Date(b.checkIn);
                const checkOutDate = new Date(b.checkOut);
                const diffTime = Math.abs(checkOutDate.getTime() - checkInDate.getTime());
                const nightsCount = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                return (
                  <tr key={b.id} className="border-b border-white/5 last:border-b-0 hover:bg-white/2 transition-colors">
                    {/* Booking ID */}
                    <td className="p-5 font-mono text-gold-400 font-bold tracking-wider">{b.bookingId}</td>
                    {/* Guest Name */}
                    <td className="p-5">
                      <span className="font-semibold text-white block">{b.guestName}</span>
                      <span className="text-[10px] text-white/40 block mt-0.5">{b.guestEmail}</span>
                    </td>
                    {/* Assigned Room */}
                    <td className="p-5">
                      <span className="font-bold text-white/80 block">{b.roomType}</span>
                      <span className="text-[10px] text-white/40 block mt-0.5">Suite {b.roomNumber}</span>
                    </td>
                    {/* Stays duration */}
                    <td className="p-5">
                      <span className="text-white/80 block font-semibold">{b.checkIn} to {b.checkOut}</span>
                      <span className="text-[10px] text-white/40 block mt-0.5">{nightsCount} Nights &middot; {b.guestsCount} Guests</span>
                    </td>
                    {/* Total billing */}
                    <td className="p-5 font-bold font-mono text-white/95">
                      ₹{b.totalPrice.toLocaleString('en-IN')}
                    </td>
                    {/* Status Badge */}
                    <td className="p-5">
                      <span className={`inline-block border px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${statusBadges[b.status]}`}>
                        {b.status}
                      </span>
                    </td>
                    {/* Actions */}
                    <td className="p-5 text-right">
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => setSelectedBooking(b)}
                          className="p-2 rounded-lg border border-white/5 bg-navy-950/60 text-white/60 hover:text-gold-400 hover:border-gold-500/20 transition-all cursor-pointer"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        
                        {/* Quick state actions based on current status */}
                        {b.status === 'Pending' && (
                          <button
                            onClick={() => handleStatusChange(b.id, 'Confirmed')}
                            className="p-2 rounded-lg border border-white/5 bg-navy-950/60 text-emerald-500/70 hover:text-emerald-400 hover:border-emerald-500/20 transition-all cursor-pointer"
                            title="Confirm Booking"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </button>
                        )}
                        {b.status === 'Confirmed' && (
                          <button
                            onClick={() => handleStatusChange(b.id, 'Checked In')}
                            className="p-2 rounded-lg border border-white/5 bg-navy-950/60 text-blue-500/70 hover:text-blue-400 hover:border-blue-500/20 transition-all cursor-pointer"
                            title="Check In Guest"
                          >
                            <Navigation className="h-4 w-4" />
                          </button>
                        )}
                        {b.status === 'Checked In' && (
                          <button
                            onClick={() => handleStatusChange(b.id, 'Checked Out')}
                            className="p-2 rounded-lg border border-white/5 bg-navy-950/60 text-slate-400 hover:text-white hover:border-white/20 transition-all cursor-pointer"
                            title="Check Out and Bill"
                          >
                            <Undo className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredBookings.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-white/40">
                    No reservations matching your parameters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DETAIL MODAL DRAWER */}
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
              className="relative w-full max-w-lg rounded-2xl border border-gold-500/20 bg-navy-900 p-6 shadow-2xl backdrop-blur-xl text-white overflow-hidden max-h-[90vh] overflow-y-auto no-scrollbar flex flex-col gap-6"
            >
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <span className="flex items-center gap-2 font-serif text-lg font-bold text-gold-400">
                  <FileText className="h-5 w-5" />
                  Reservation Details
                </span>
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="p-1 rounded-lg hover:bg-white/10 text-white/60 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Status Header info */}
              <div className="flex justify-between items-center bg-navy-950/70 p-4 rounded-xl border border-white/5">
                <div>
                  <span className="block text-[8px] uppercase tracking-widest text-white/40 leading-none mb-1">Booking ID</span>
                  <span className="font-mono text-gold-400 text-sm font-bold tracking-wider">{selectedBooking.bookingId}</span>
                </div>
                <span className={`border px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusBadges[selectedBooking.status]}`}>
                  {selectedBooking.status}
                </span>
              </div>

              {/* Grid content info */}
              <div className="grid grid-cols-2 gap-6 text-xs border-b border-white/5 pb-5">
                <div className="flex flex-col gap-1.5">
                  <span className="text-white/45 font-bold uppercase tracking-wider">Guest Name</span>
                  <span className="text-white font-semibold text-sm">{selectedBooking.guestName}</span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-white/45 font-bold uppercase tracking-wider">Suite Assigned</span>
                  <span className="text-white font-semibold text-sm">{selectedBooking.roomType} (Suite {selectedBooking.roomNumber})</span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-white/45 font-bold uppercase tracking-wider">Check-in / Out</span>
                  <span className="text-white font-semibold leading-relaxed">
                    Check-in: {selectedBooking.checkIn} <br />
                    Check-out: {selectedBooking.checkOut}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-white/45 font-bold uppercase tracking-wider">Grand Total Billing</span>
                  <span className="text-gold-400 font-bold text-base font-mono">₹{selectedBooking.totalPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Contacts */}
              <div className="flex flex-col gap-3 text-xs border-b border-white/5 pb-5">
                <span className="font-bold text-white/45 uppercase tracking-wider leading-none">Guest Coordinates</span>
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex items-center gap-2 text-white/70">
                    <Phone className="h-4 w-4 text-gold-500" />
                    <span>{selectedBooking.guestPhone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/70">
                    <Mail className="h-4 w-4 text-gold-500" />
                    <span>{selectedBooking.guestEmail}</span>
                  </div>
                </div>
              </div>

              {/* Requests */}
              {selectedBooking.specialRequests && (
                <div className="flex flex-col gap-2 text-xs border-b border-white/5 pb-5">
                  <span className="font-bold text-white/45 uppercase tracking-wider leading-none">Bespoke Requests</span>
                  <p className="text-white/75 bg-navy-950/80 p-3 rounded-lg border border-white/5 italic leading-relaxed">
                    {selectedBooking.specialRequests}
                  </p>
                </div>
              )}

              {/* Action Operations inside details */}
              <div className="flex gap-3 justify-end mt-2">
                {selectedBooking.status === 'Pending' && (
                  <button
                    onClick={() => handleStatusChange(selectedBooking.id, 'Confirmed')}
                    className="px-4 py-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-widest hover:bg-emerald-500/20 transition-all cursor-pointer"
                  >
                    Confirm Reservation
                  </button>
                )}
                {selectedBooking.status === 'Confirmed' && (
                  <button
                    onClick={() => handleStatusChange(selectedBooking.id, 'Checked In')}
                    className="px-4 py-2.5 rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase tracking-widest hover:bg-blue-500/20 transition-all cursor-pointer"
                  >
                    Check In Guest
                  </button>
                )}
                {selectedBooking.status === 'Checked In' && (
                  <button
                    onClick={() => handleStatusChange(selectedBooking.id, 'Checked Out')}
                    className="px-4 py-2.5 rounded-xl border border-slate-500/20 bg-slate-500/10 text-slate-300 text-[10px] font-bold uppercase tracking-widest hover:bg-slate-500/20 transition-all cursor-pointer"
                  >
                    Check Out & Bill
                  </button>
                )}
                {selectedBooking.status !== 'Cancelled' && selectedBooking.status !== 'Checked Out' && (
                  <button
                    onClick={() => handleStatusChange(selectedBooking.id, 'Cancelled')}
                    className="px-4 py-2.5 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 text-[10px] font-bold uppercase tracking-widest hover:bg-red-500/20 transition-all cursor-pointer"
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
