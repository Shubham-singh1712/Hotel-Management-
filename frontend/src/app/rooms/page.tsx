'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useHotelStore } from '@/store/useHotelStore';
import { Sparkles, Filter, CheckCircle, AlertTriangle, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Rooms() {
  const router = useRouter();
  const rooms = useHotelStore((state) => state.rooms);
  
  // Interactive Filters
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<number>(80000);

  const roomTypes = ['All', 'Deluxe Room', 'Executive Suite', 'Family Suite', 'Presidential Suite', 'Luxury Villa'];
  
  // Filter Logic
  const filteredRooms = rooms.filter((room) => {
    const typeMatch = selectedType === 'All' || room.type === selectedType;
    const statusMatch = selectedStatus === 'All' || room.status === selectedStatus;
    const priceMatch = room.pricePerNight <= priceRange;
    return typeMatch && statusMatch && priceMatch;
  });

  return (
    <div className="bg-navy-950 text-white min-h-screen flex flex-col font-sans">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1600')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/50 to-black/40 z-10" />
        </div>
        
        <div className="relative z-20 text-center px-6">
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-wide mb-3">
            Luxury Suites & Villas
          </h1>
          <p className="text-white/60 text-xs sm:text-sm tracking-wider max-w-lg mx-auto leading-relaxed">
            Discover a sanctuary tailored precisely to your soul. Explore our catalog of 25 oceanfront private domains.
          </p>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section className="py-8 bg-navy-900/40 border-y border-white/5 relative z-30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
          
          {/* Filters layout */}
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400">
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </div>
            
            {/* Room Type Selector */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-navy-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white/80 focus:border-gold-500 focus:outline-none"
            >
              {roomTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            {/* Status Selector */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-navy-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white/80 focus:border-gold-500 focus:outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Available">Available</option>
              <option value="Occupied">Occupied</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Reserved">Reserved</option>
            </select>
          </div>

          {/* Pricing slider */}
          <div className="w-full lg:w-80 flex flex-col gap-2">
            <div className="flex justify-between text-xs font-bold text-white/60">
              <span>Max Price Per Night</span>
              <span className="text-gold-400">₹{priceRange.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="8500"
              max="75000"
              step="1000"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-gold-500"
            />
          </div>

        </div>
      </section>

      {/* Room Grid Section */}
      <section className="py-16 flex-1 max-w-7xl mx-auto px-6 md:px-12 w-full">
        {filteredRooms.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-3xl bg-navy-900/30">
            <HelpCircle className="h-12 w-12 text-white/30 mx-auto mb-4" />
            <h3 className="text-lg font-serif text-white mb-2">No Suites Found</h3>
            <p className="text-xs text-white/50 max-w-xs mx-auto">
              We couldn&apos;t find any suites fitting your exact criteria. Try adjusting your filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRooms.map((room) => {
              const statusColors = {
                Available: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400',
                Occupied: 'border-blue-500/20 bg-blue-500/10 text-blue-400',
                Maintenance: 'border-amber-500/20 bg-amber-500/10 text-amber-400',
                Reserved: 'border-gold-500/20 bg-gold-500/10 text-gold-400'
              };
              
              const statusIcons = {
                Available: CheckCircle,
                Occupied: Sparkles,
                Maintenance: AlertTriangle,
                Reserved: Sparkles
              };

              const StatusIcon = statusIcons[room.status];

              return (
                <motion.div
                  key={room.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-2xl border border-white/5 bg-navy-900/80 overflow-hidden shadow-xl hover:border-gold-500/20 hover:shadow-[0_4px_30px_rgba(212,175,55,0.04)] hover:-translate-y-1 transition-all duration-500 group flex flex-col"
                >
                  {/* Image wrapper */}
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={room.image}
                      alt={room.type}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent opacity-60" />
                    
                    {/* Status Badge */}
                    <div className={`absolute top-4 left-4 border backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${statusColors[room.status]}`}>
                      <StatusIcon className="h-3.5 w-3.5" />
                      <span>{room.status}</span>
                    </div>

                    {/* Room Number Badge */}
                    <div className="absolute top-4 right-4 bg-navy-950/70 border border-white/10 text-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold">
                      Suite {room.roomNumber}
                    </div>

                    {/* Pricing */}
                    <div className="absolute bottom-4 left-4">
                      <span className="block text-[10px] text-white/50 uppercase tracking-widest leading-none mb-1">Price Per Night</span>
                      <span className="block text-xl font-bold text-gold-400">
                        ₹{room.pricePerNight.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  {/* Body description */}
                  <div className="p-6 flex flex-col flex-1 gap-4">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-white mb-2 leading-none">{room.type}</h3>
                      <p className="text-xs text-white/60 line-clamp-3 leading-relaxed">
                        {room.description}
                      </p>
                    </div>

                    {/* Features checklist */}
                    <div className="flex flex-wrap gap-1.5 my-2">
                      {room.features.map((feature) => (
                        <span key={feature} className="text-[9px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-white/70">
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Footer CTA */}
                    <div className="border-t border-white/5 pt-4 flex items-center justify-between mt-auto">
                      <span className="text-[10px] text-white/40 uppercase">Max {room.capacity} Occupants</span>
                      <button
                        onClick={() => {
                          if (room.status === 'Maintenance') {
                            alert('This room is currently undergoing routine luxury maintenance and cannot be booked.');
                          } else {
                            router.push(`/book?roomId=${room.id}&type=${encodeURIComponent(room.type)}`);
                          }
                        }}
                        disabled={room.status === 'Maintenance'}
                        className={`text-xs font-bold uppercase tracking-wider transition-colors ${
                          room.status === 'Maintenance'
                            ? 'text-white/20 cursor-not-allowed'
                            : 'text-gold-400 hover:text-gold-300'
                        }`}
                      >
                        {room.status === 'Maintenance' ? 'Unavailable' : 'Select Suite'} &rarr;
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
