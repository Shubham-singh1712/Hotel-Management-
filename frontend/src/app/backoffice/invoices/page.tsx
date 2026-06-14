'use client';

import React, { useState } from 'react';
import { useHotelStore } from '@/store/useHotelStore';
import { Booking } from '@/lib/mockData';
import { Search, Compass, Receipt, Printer, ChevronRight, Check } from 'lucide-react';

export default function InvoiceLedger() {
  const bookings = useHotelStore((state) => state.bookings);
  
  // Search Reservation query
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBooking, setActiveBooking] = useState<Booking | null>(bookings[0] || null);

  // Filter list
  const matchingBookings = bookings.filter((b) => {
    return (
      b.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.bookingId.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }).slice(0, 8); // Cap length for quick sidebar search listing

  // Calculate pricing breakdown
  const calculateInvoiceDetails = (b: Booking) => {
    const checkIn = new Date(b.checkIn);
    const checkOut = new Date(b.checkOut);
    const nights = Math.max(1, Math.ceil(Math.abs(checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)));
    const pricePerNight = b.totalPrice / (nights * 1.18); // Back-calculate base rate before 18% tax
    const baseRateRounded = Math.round(pricePerNight);
    const subtotal = baseRateRounded * nights;
    const taxAmount = Math.round(subtotal * 0.18);
    const grandTotal = subtotal + taxAmount;

    return {
      nights,
      baseRate: baseRateRounded,
      subtotal,
      taxAmount,
      grandTotal
    };
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col gap-8 font-sans">
      
      {/* Headings - hidden when printing */}
      <div className="flex justify-between items-center print:hidden">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-wide mb-1 text-white">
            Billing Ledger & Invoices
          </h1>
          <p className="text-xs text-white/50">
            Search guest reservations, inspect stay charge breakdowns, and print invoices to PDF.
          </p>
        </div>
      </div>

      {/* Grid split view: Left search, Right invoice review */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start relative z-20">
        
        {/* Left Column: Booking search panel - hidden when printing */}
        <div className="lg:col-span-1 rounded-2xl border border-white/5 bg-navy-900/40 p-5 backdrop-blur-md shadow-xl flex flex-col gap-4 print:hidden">
          <h3 className="font-serif text-xs font-bold text-gold-400 border-b border-white/10 pb-2 uppercase tracking-wider">
            Find Reservation
          </h3>
          
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Guest Name or Booking ID..."
              className="w-full bg-navy-950 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder:text-white/40 focus:border-gold-500/30 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-2 mt-1 max-h-96 overflow-y-auto no-scrollbar">
            {matchingBookings.map((b) => {
              const isActive = activeBooking?.id === b.id;
              return (
                <div
                  key={b.id}
                  onClick={() => setActiveBooking(b)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all duration-300 flex items-center justify-between text-left ${
                    isActive
                      ? 'border-gold-500 bg-gold-500/5 text-gold-300 shadow-[0_0_12px_rgba(212,175,55,0.06)]'
                      : 'border-white/5 bg-navy-950/20 hover:border-white/20'
                  }`}
                >
                  <div>
                    <span className="block font-bold text-xs text-white/90 truncate">{b.guestName}</span>
                    <span className="block text-[9px] font-mono text-white/40 mt-1 uppercase tracking-wider">{b.bookingId}</span>
                  </div>
                  <ChevronRight className={`h-4.5 w-4.5 transition-transform ${isActive ? 'text-gold-400 translate-x-1' : 'text-white/30'}`} />
                </div>
              );
            })}

            {matchingBookings.length === 0 && (
              <div className="text-center py-6 text-xs text-white/40">
                No matching reservations.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Invoice visual sheet */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Action buttons bar - hidden when printing */}
          {activeBooking && (
            <div className="flex justify-end gap-3 print:hidden">
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 px-5 py-3 text-xs font-bold tracking-wider text-navy-950 uppercase shadow-lg hover:scale-103 transition-transform cursor-pointer"
              >
                <Printer className="h-4.5 w-4.5" />
                Print Invoice (PDF)
              </button>
            </div>
          )}

          {activeBooking ? (
            (() => {
              const details = calculateInvoiceDetails(activeBooking);
              return (
                <div className="w-full bg-navy-900/50 rounded-3xl border border-gold-500/15 p-8 sm:p-12 shadow-2xl backdrop-blur-md relative overflow-hidden text-white print:bg-white print:text-navy-950 print:border-none print:shadow-none print:p-0 print:m-0 print:w-full">
                  {/* Decorative corner background gradients - hidden when printing */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full filter blur-3xl print:hidden" />
                  
                  {/* Invoice Header */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/10 print:border-navy-950/15 pb-8 mb-8 gap-4">
                    {/* Brand */}
                    <div className="flex items-center gap-2.5">
                      <div className="flex items-center justify-center w-9 h-9 rounded-lg border border-gold-500/30 bg-navy-900 shadow-md print:bg-white print:border-navy-950">
                        <Compass className="h-5 w-5 text-gold-500 print:text-navy-950" />
                      </div>
                      <div>
                        <span className="block font-serif text-base tracking-wider font-bold text-gold-400 print:text-navy-950">
                          AURASTAY
                        </span>
                        <span className="block text-[7px] tracking-[0.25em] text-white/50 print:text-navy-950/50 uppercase font-sans -mt-0.5">
                          LUXURY RESORT
                        </span>
                      </div>
                    </div>

                    {/* Metadata summary */}
                    <div className="text-left sm:text-right text-xs">
                      <span className="block text-white/40 print:text-navy-950/40 uppercase tracking-widest text-[9px]">Document Invoice</span>
                      <span className="block font-bold text-white print:text-navy-950 font-mono tracking-wider mt-0.5">INV-2026-{activeBooking.bookingId.split('-')[2]}</span>
                      <span className="block text-white/30 print:text-navy-950/30 text-[9px] mt-1 font-mono">Date Generated: 12 Jun 2026</span>
                    </div>
                  </div>

                  {/* Customer & Stay Coordinates */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8 border-b border-white/5 print:border-navy-950/10 pb-8 text-xs">
                    {/* Guest details */}
                    <div className="flex flex-col gap-2">
                      <span className="text-white/40 print:text-navy-950/40 uppercase font-bold tracking-wider text-[9px]">Billed Client</span>
                      <div>
                        <span className="block font-bold text-white print:text-navy-950 text-sm">{activeBooking.guestName}</span>
                        <span className="block text-white/60 print:text-navy-950/70 mt-1">{activeBooking.guestPhone}</span>
                        <span className="block text-white/60 print:text-navy-950/70">{activeBooking.guestEmail}</span>
                      </div>
                    </div>

                    {/* Stay details */}
                    <div className="flex flex-col gap-2">
                      <span className="text-white/40 print:text-navy-950/40 uppercase font-bold tracking-wider text-[9px]">Stay Summary</span>
                      <div className="leading-relaxed">
                        <span className="block font-semibold text-white/90 print:text-navy-950/90">{activeBooking.roomType} &middot; Suite {activeBooking.roomNumber}</span>
                        <span className="block text-white/60 print:text-navy-950/70 mt-0.5">Dates: {activeBooking.checkIn} to {activeBooking.checkOut}</span>
                        <span className="block text-white/60 print:text-navy-950/70">Occupancy: {details.nights} Nights &middot; {activeBooking.guestsCount} Guests</span>
                      </div>
                    </div>
                  </div>

                  {/* Charge breakdown table */}
                  <div className="mb-8">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-white/10 print:border-navy-950/15 uppercase tracking-widest text-[9px] text-white/40 print:text-navy-950/50">
                          <th className="pb-3">Description</th>
                          <th className="pb-3 text-center">Unit Price</th>
                          <th className="pb-3 text-center">Nights</th>
                          <th className="pb-3 text-right">Total Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-white/5 print:border-navy-950/5">
                          <td className="py-4">
                            <span className="font-semibold text-white print:text-navy-950 block">{activeBooking.roomType} Rent</span>
                            <span className="text-[10px] text-white/45 print:text-navy-950/50 block mt-0.5">Daily luxury domain reservation charge</span>
                          </td>
                          <td className="py-4 text-center font-mono">₹{details.baseRate.toLocaleString('en-IN')}</td>
                          <td className="py-4 text-center font-mono">{details.nights}</td>
                          <td className="py-4 text-right font-bold font-mono">₹{details.subtotal.toLocaleString('en-IN')}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Pricing summaries list */}
                  <div className="flex flex-col items-end gap-3.5 border-t border-white/5 print:border-navy-950/10 pt-6 text-xs text-right">
                    <div className="w-64 flex justify-between">
                      <span className="text-white/50 print:text-navy-950/50">Room Subtotal:</span>
                      <span className="font-mono">₹{details.subtotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="w-64 flex justify-between">
                      <span className="text-white/50 print:text-navy-950/50">Luxury Resort Tax (18%):</span>
                      <span className="font-mono">₹{details.taxAmount.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="w-64 h-px bg-white/10 print:bg-navy-950/15 my-1" />
                    <div className="w-64 flex justify-between text-sm font-bold">
                      <span className="text-gold-400 print:text-navy-950">Grand Total Billed:</span>
                      <span className="text-gold-400 print:text-navy-950 font-mono text-base">₹{details.grandTotal.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Payment stamp indicator */}
                  <div className="flex justify-between items-end mt-12 border-t border-white/5 print:border-navy-950/10 pt-6">
                    <div className="text-[9px] text-white/30 print:text-navy-950/40 leading-relaxed font-light">
                      Aura Beachfront Road, Private Island Cove, Goa, India. <br />
                      concierge@aurastayluxury.com &middot; +91 832 299 4444
                    </div>
                    <div className="border border-emerald-500/30 bg-emerald-500/5 text-emerald-400 font-bold uppercase tracking-[0.2em] px-4 py-2 text-[10px] rounded-lg rotate-[-5deg] shadow-[0_0_12px_rgba(16,185,129,0.06)] print:border-emerald-500 print:text-emerald-500 flex items-center gap-1.5">
                      <Check className="h-4 w-4 shrink-0" />
                      <span>Invoice Paid</span>
                    </div>
                  </div>

                </div>
              );
            })()
          ) : (
            <div className="text-center py-20 border border-dashed border-white/10 rounded-3xl bg-navy-900/30 text-white/50">
              <Receipt className="h-10 w-10 mx-auto mb-3 opacity-40 text-gold-500" />
              <span>Select a client reservation block to build the billing invoice statement.</span>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
