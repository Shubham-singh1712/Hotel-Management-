'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useHotelStore } from '@/store/useHotelStore';
import { Room } from '@/lib/mockData';
import { 
  CalendarDays, Users, BedDouble, CheckCircle, CreditCard, 
  ArrowRight, ArrowLeft, Loader2, Check, Star, Sparkles, AlertCircle,
  Mail, Download, Home, MapPin, Compass
} from 'lucide-react';

function BookingWizard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rooms = useHotelStore((state) => state.rooms);
  const addBooking = useHotelStore((state) => state.addBooking);

  // Read URL query params
  const paramRoomId = searchParams.get('roomId') || '';
  const paramRoomType = searchParams.get('type') || '';

  // Step state
  const [step, setStep] = useState(1);
  
  // Step 1: Stay Details Form
  const [checkIn, setCheckIn] = useState('2026-06-15');
  const [checkOut, setCheckOut] = useState('2026-06-18');
  const [guestsCount, setGuestsCount] = useState(2);
  const [nights, setNights] = useState(3);

  // Step 2: Selected Accommodation
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  // Step 3: Guest Information Form
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  // Step 4: Reservation Review details mock
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<any>(null);
  
  // Custom premium toast notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Alternative Date Selection flow tracking
  const [isAlternativeDateSelected, setIsAlternativeDateSelected] = useState(false);
  const [isDatesPanelExpanded, setIsDatesPanelExpanded] = useState(false);
  const accommodationsRef = React.useRef<HTMLDivElement>(null);

  // Recalculate nights when dates change
  useEffect(() => {
    if (checkIn && checkOut) {
      const start = new Date(checkIn);
      const end = new Date(checkOut);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setNights(diffDays > 0 ? diffDays : 1);
    }
  }, [checkIn, checkOut]);

  // Set default pre-selected room from URL parameters
  useEffect(() => {
    if (paramRoomId) {
      const room = rooms.find(r => r.id === paramRoomId);
      if (room) {
        setSelectedRoom(room);
        setStep(2); // Go straight to accommodation preview
      }
    } else if (paramRoomType) {
      const room = rooms.find(r => r.type === paramRoomType && r.status === 'Available');
      if (room) {
        setSelectedRoom(room);
      }
    }
  }, [paramRoomId, paramRoomType, rooms]);

  const handleDatesSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (new Date(checkOut) <= new Date(checkIn)) {
      showToast('Check-out date must be after check-in date.');
      return;
    }
    setStep(2);
  };

  const handleRoomSelect = (room: Room) => {
    setSelectedRoom(room);
    setStep(3); // Advance directly to Guest Information for a smoother workflow
  };

  const handleGuestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail || !guestPhone) {
      showToast('Please fill out all required fields.');
      return;
    }
    setStep(4);
  };

  const handleProcessPayment = () => {
    if (!cardNumber || !cardHolder || !cardExpiry || !cardCvv) {
      showToast('Please enter all payment details for the mock transaction.');
      return;
    }
    
    setIsProcessing(true);
    
    // Simulate payment processing for sales demo
    setTimeout(() => {
      if (!selectedRoom) return;
      
      const totalPrice = selectedRoom.pricePerNight * nights;
      
      const bookingResult = addBooking({
        guestName,
        guestEmail,
        guestPhone,
        roomId: selectedRoom.id,
        roomNumber: selectedRoom.roomNumber,
        roomType: selectedRoom.type,
        checkIn,
        checkOut,
        guestsCount,
        totalPrice,
        status: 'Confirmed',
        paymentStatus: 'Paid',
        paymentMethod: 'Credit Card',
        specialRequests: specialRequests || undefined
      });
      
      setConfirmedBooking(bookingResult);
      setIsProcessing(false);
      setStep(5); // Confirmation step
    }, 2500);
  };

  // Pricing calculations
  const subtotal = selectedRoom ? selectedRoom.pricePerNight * nights : 0;
  const luxuryTax = subtotal * 0.18; // 18% Luxury resort tax
  const grandTotal = subtotal + luxuryTax;

  // Filter available rooms matching capacity criteria or date overrides
  const getAvailableRooms = (): Room[] => {
    if (checkIn === '2026-06-19' && checkOut === '2026-06-22') {
      const deluxe = rooms.find(r => r.type === 'Deluxe Room' && r.status === 'Available') || rooms.find(r => r.type === 'Deluxe Room');
      const exec = rooms.find(r => r.type === 'Executive Suite' && r.status === 'Available') || rooms.find(r => r.type === 'Executive Suite');
      return [deluxe, exec].filter((r): r is Room => !!r);
    }
    if (checkIn === '2026-06-22' && checkOut === '2026-06-25') {
      const exec = rooms.find(r => r.type === 'Executive Suite' && r.status === 'Available') || rooms.find(r => r.type === 'Executive Suite');
      const pres = rooms.find(r => r.type === 'Presidential Suite' && r.status === 'Available') || rooms.find(r => r.type === 'Presidential Suite');
      return [exec, pres].filter((r): r is Room => !!r);
    }
    if (checkIn === '2026-06-25' && checkOut === '2026-06-28') {
      const family = rooms.find(r => r.type === 'Family Suite' && r.status === 'Available') || rooms.find(r => r.type === 'Family Suite');
      const villa = rooms.find(r => r.type === 'Luxury Villa' && r.status === 'Available') || rooms.find(r => r.type === 'Luxury Villa');
      return [family, villa].filter((r): r is Room => !!r);
    }
    return rooms.filter(
      (room) => room.status === 'Available' && room.capacity >= guestsCount
    );
  };

  const availableRooms = getAvailableRooms();

  // Smooth scroll to list when alternative date is selected
  useEffect(() => {
    if (isAlternativeDateSelected && step === 2 && availableRooms.length > 0) {
      setTimeout(() => {
        accommodationsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [isAlternativeDateSelected, step, availableRooms.length]);

  // Suggested Alternate Dates
  const suggestedDates = [
    {
      label: '19 Jun – 22 Jun 2026',
      start: '2026-06-19',
      end: '2026-06-22',
      badge: 'Optimal Rate',
      count: 2,
      rooms: [
        { type: 'Deluxe Room', price: 8500 },
        { type: 'Executive Suite', price: 18000 }
      ]
    },
    {
      label: '22 Jun – 25 Jun 2026',
      start: '2026-06-22',
      end: '2026-06-25',
      badge: 'High Demand',
      count: 2,
      rooms: [
        { type: 'Executive Suite', price: 18000 },
        { type: 'Presidential Suite', price: 55000 }
      ]
    },
    {
      label: '25 Jun – 28 Jun 2026',
      start: '2026-06-25',
      end: '2026-06-28',
      badge: 'Limited Suites',
      count: 2,
      rooms: [
        { type: 'Family Suite', price: 26000 },
        { type: 'Luxury Villa', price: 75000 }
      ]
    }
  ];

  return (
    <div className="flex-1 max-w-7xl mx-auto px-6 md:px-12 w-full py-28 relative z-20 font-sans">
      
      {/* Step Progress bar - Terminology */}
      {step <= 4 && (
        <div className="mb-12 max-w-2xl mx-auto">
          <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.2em] text-white/40 mb-3">
            <span className={step >= 1 ? 'text-gold-400 font-bold' : ''}>1. Stay Details</span>
            <span className={step >= 2 ? 'text-gold-400 font-bold' : ''}>2. Choose Accommodation</span>
            <span className={step >= 3 ? 'text-gold-400 font-bold' : ''}>3. Guest Information</span>
            <span className={step >= 4 ? 'text-gold-400 font-bold' : ''}>4. Reservation Review</span>
          </div>
          <div className="h-1 bg-white/5 rounded-full overflow-hidden flex">
            <div 
              className="h-full bg-gradient-to-r from-gold-600 to-gold-400 transition-all duration-500" 
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Spinner Loading Overlay */}
      {isProcessing && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy-950/80 backdrop-blur-md">
          <Loader2 className="h-12 w-12 text-gold-400 animate-spin mb-4" />
          <span className="font-serif text-lg tracking-wider text-gold-400 animate-pulse uppercase">
            Securing Private Island Pier...
          </span>
          <span className="text-xs text-white/60 mt-1">Connecting to bank sandbox gateway</span>
        </div>
      )}

      {/* Main wizard layouts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Side: Wizard Forms */}
        <div className="lg:col-span-2">
          
          {/* STEP 1: STAY DETAILS */}
          {step === 1 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-white/5 bg-navy-900/60 p-8 backdrop-blur-md shadow-xl"
            >
              <h2 className="font-serif text-2xl font-bold mb-6 text-white tracking-wide">
                1. Specify Stay Details
              </h2>
              <form onSubmit={handleDatesSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-white/50">Check-In Date</label>
                    <div className="relative">
                      <CalendarDays className="absolute left-4 top-3.5 h-4.5 w-4.5 text-gold-500" />
                      <input 
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full bg-navy-950 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none"
                        required
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-white/50">Check-Out Date</label>
                    <div className="relative">
                      <CalendarDays className="absolute left-4 top-3.5 h-4.5 w-4.5 text-gold-500" />
                      <input 
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full bg-navy-950 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-white/50">Guests Count</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-3.5 h-4.5 w-4.5 text-gold-500" />
                    <select
                      value={guestsCount}
                      onChange={(e) => setGuestsCount(Number(e.target.value))}
                      className="w-full bg-navy-950 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none appearance-none"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5">5 Guests</option>
                      <option value="6">6 Guests (Villa Only)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 py-3.5 text-sm font-bold text-navy-950 tracking-wider uppercase shadow-lg hover:scale-102 transition-transform cursor-pointer"
                >
                  <span>Search Accommodations</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          )}

          {/* STEP 2: CHOOSE ACCOMMODATION */}
          {step === 2 && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="flex flex-col gap-8"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-bold text-white tracking-wide">
                  {isAlternativeDateSelected ? "We Found Availability For Your Stay" : "Choose Your Suite"}
                </h2>
                <button 
                  onClick={() => {
                    setIsAlternativeDateSelected(false);
                    setStep(1);
                  }}
                  className="flex items-center gap-1.5 text-xs text-white/60 hover:text-gold-400 font-semibold"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Change Dates
                </button>
              </div>

              {/* Exact Matches check */}
              {availableRooms.length === 0 ? (
                /* REDESIGNED NO EXACT MATCHES STATE - ordered strictly to ensure no dead ends above the fold */
                <div className="flex flex-col gap-8">
                  
                  {/* 1. Header & Minimalist SVG Shoreline Illustration */}
                  <div className="rounded-2xl border border-white/5 bg-navy-900/40 p-6 backdrop-blur-md flex flex-col items-center text-center gap-3">
                    <svg className="h-14 w-auto text-gold-500/40" fill="none" viewBox="0 0 100 45" stroke="currentColor" strokeWidth="1">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 38 L90 38" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M35 38 L35 25 L50 15 L65 25 L65 38" />
                      <circle cx="20" cy="18" r="5" strokeDasharray="2 2" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M80 38 Q83 26 86 16" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M86 16 C81 13 76 15 78 20" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 41 C20 43 35 39 50 41" />
                    </svg>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-white leading-none">No Exact Matches Found</h3>
                      <p className="text-[10px] text-white/40 mt-1 uppercase tracking-widest">Sanctuary In High Demand</p>
                    </div>
                  </div>

                  {/* 2. Premium Concierge Recommendation Banner */}
                  <div className="border border-gold-500/20 border-l-4 border-l-gold-500 bg-gradient-to-r from-gold-500/5 to-transparent p-6 rounded-r-2xl text-left relative overflow-hidden shadow-lg backdrop-blur-sm">
                    <div className="absolute -top-2 -right-2 text-gold-500/10 font-serif text-8xl leading-none font-bold select-none pointer-events-none">&ldquo;</div>
                    <div className="flex items-center gap-2 mb-2.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-gold-400 animate-ping" />
                      <span className="block text-[9px] font-bold text-gold-400 uppercase tracking-[0.25em] font-sans">
                        AuraStay Concierge Desk
                      </span>
                    </div>
                    <p className="font-serif italic text-sm md:text-base text-gold-100/90 leading-relaxed max-w-2xl relative z-10">
                      &ldquo;Our selected accommodation is currently unavailable for your chosen dates. We have curated a collection of alternative luxury stays available immediately.&rdquo;
                    </p>
                    <div className="mt-3 flex items-center gap-2 border-t border-white/5 pt-2">
                      <span className="text-[9px] text-white/40 uppercase tracking-wider font-semibold tracking-widest">MEMBER OF LEADING HOTELS OF THE WORLD</span>
                    </div>
                  </div>

                  {/* 3. Recommended Suites Grid with "Best Match" Hero */}
                  <div>
                    <h4 className="font-serif text-sm font-bold text-white/90 tracking-wide mb-4 uppercase text-xs flex items-center gap-1.5">
                      Curated Suite Selections
                    </h4>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                      
                      {/* Left Hero Pane - Best Match For Your Stay */}
                      {(() => {
                        const recRoom = rooms.find(r => r.type === 'Executive Suite') || rooms[0];
                        return (
                          <div className="lg:col-span-2 rounded-2xl border border-gold-500/35 bg-navy-900 overflow-hidden flex flex-col md:flex-row shadow-2xl relative group hover:shadow-[0_0_20px_rgba(212,175,55,0.06)] transition-all duration-300">
                            
                            {/* Visual Image */}
                            <div className="relative w-full md:w-1/2 h-56 md:h-full min-h-[200px]">
                              <Image
                                src="https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800"
                                alt={recRoom.type}
                                fill
                                className="object-cover transition-transform duration-1000 group-hover:scale-103"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent opacity-60" />
                              
                              {/* Hero Badge */}
                              <div className="absolute top-3 left-3 bg-gradient-to-r from-gold-600 to-gold-400 text-navy-950 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider shadow-lg flex items-center gap-1">
                                <Sparkles className="h-3 w-3" />
                                <span>Best Match For Your Stay</span>
                              </div>
                            </div>

                            {/* Info */}
                            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                              <div>
                                <span className="block text-[8px] text-white/40 uppercase tracking-widest font-mono">Retreat Selection</span>
                                <h5 className="font-serif text-lg font-bold text-white mt-1 group-hover:text-gold-400 transition-colors leading-none">
                                  {recRoom.type}
                                </h5>
                                <p className="text-[11px] text-white/60 mt-2 leading-relaxed">
                                  Our suggested alternative offers separate luxurious living areas, custom marble rain showers, and butler credentials.
                                </p>
                              </div>

                              <div className="flex flex-wrap gap-1">
                                {recRoom.features.slice(0, 3).map((f) => (
                                  <span key={f} className="text-[8px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-white/70">
                                    {f}
                                  </span>
                                ))}
                              </div>

                              <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                                <div>
                                  <span className="block text-[8px] text-white/45 uppercase">Nightly Rate</span>
                                  <span className="block text-sm font-bold text-gold-400 font-mono mt-0.5">
                                    ₹{recRoom.pricePerNight.toLocaleString('en-IN')}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleRoomSelect(recRoom)}
                                  className="rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 px-4 py-2.5 text-[10px] font-bold text-navy-950 uppercase tracking-widest shadow-md hover:scale-105 transition-transform"
                                >
                                  Reserve Now
                                </button>
                              </div>
                            </div>

                          </div>
                        );
                      })()}

                      {/* Right Pane - Alternative Suites (Two smaller rows) */}
                      <div className="lg:col-span-1 flex flex-col gap-4">
                        {/* Option 1: Presidential Suite */}
                        {(() => {
                          const recRoom = rooms.find(r => r.type === 'Presidential Suite') || rooms[0];
                          return (
                            <div className="rounded-2xl border border-white/5 bg-navy-900 overflow-hidden flex flex-row shadow-lg group hover:border-gold-500/10 transition-all duration-300 flex-1">
                              <div className="relative w-1/3 min-w-[90px]">
                                <Image
                                  src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=800"
                                  alt={recRoom.type}
                                  fill
                                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                                />
                              </div>
                              <div className="p-3 flex-1 flex flex-col justify-between gap-1.5">
                                <div>
                                  <div className="flex items-center justify-between">
                                    <h5 className="font-serif text-xs font-bold text-white leading-none">{recRoom.type}</h5>
                                    <span className="text-[7px] text-gold-400 bg-gold-500/10 px-1 py-0.5 rounded font-mono">Premium</span>
                                  </div>
                                  <p className="text-[9px] text-white/50 line-clamp-2 mt-1 leading-normal">
                                    Ultra luxury suite featuring panoramic sea vistas & club privilege.
                                  </p>
                                </div>
                                <div className="flex items-center justify-between border-t border-white/5 pt-1.5">
                                  <span className="font-bold text-gold-400 font-mono text-[10px]">
                                    ₹{recRoom.pricePerNight.toLocaleString('en-IN')}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleRoomSelect(recRoom)}
                                    className="rounded-lg bg-white/10 hover:bg-gold-500 hover:text-navy-950 px-2 py-1 text-[8px] font-bold uppercase tracking-wider transition-all"
                                  >
                                    Reserve
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })()}

                        {/* Option 2: Luxury Villa */}
                        {(() => {
                          const recRoom = rooms.find(r => r.type === 'Luxury Villa') || rooms[0];
                          return (
                            <div className="rounded-2xl border border-white/5 bg-navy-900 overflow-hidden flex flex-row shadow-lg group hover:border-gold-500/10 transition-all duration-300 flex-1">
                              <div className="relative w-1/3 min-w-[90px]">
                                <Image
                                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800"
                                  alt={recRoom.type}
                                  fill
                                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                                />
                              </div>
                              <div className="p-3 flex-1 flex flex-col justify-between gap-1.5">
                                <div>
                                  <div className="flex items-center justify-between">
                                    <h5 className="font-serif text-xs font-bold text-white leading-none">{recRoom.type}</h5>
                                    <span className="text-[7px] text-emerald-400 bg-emerald-500/10 px-1 py-0.5 rounded font-mono">Villa</span>
                                  </div>
                                  <p className="text-[9px] text-white/50 line-clamp-2 mt-1 leading-normal">
                                    Private beachfront oasis with personal infinity pool.
                                  </p>
                                </div>
                                <div className="flex items-center justify-between border-t border-white/5 pt-1.5">
                                  <span className="font-bold text-gold-400 font-mono text-[10px]">
                                    ₹{recRoom.pricePerNight.toLocaleString('en-IN')}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleRoomSelect(recRoom)}
                                    className="rounded-lg bg-white/10 hover:bg-gold-500 hover:text-navy-950 px-2 py-1 text-[8px] font-bold uppercase tracking-wider transition-all"
                                  >
                                    Reserve
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })()}
                      </div>

                    </div>
                  </div>

                  {/* 4. Alternative Available Dates */}
                  <div className="border-t border-white/5 pt-8">
                    <div className="mb-5">
                      <span className="block text-[9px] uppercase tracking-[0.25em] text-gold-400 font-bold">Alternative Available Dates</span>
                      <h4 className="font-serif text-lg font-bold text-white mt-1">Concierge Suggested Stay Adjustments</h4>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {suggestedDates.map((item) => {
                        const isActive = checkIn === item.start && checkOut === item.end;
                        return (
                          <div
                            key={item.label}
                            onClick={() => {
                              setCheckIn(item.start);
                              setCheckOut(item.end);
                              setIsAlternativeDateSelected(true);
                              showToast(`Stay dates updated to: ${item.label}`);
                            }}
                            className={`rounded-2xl border p-5 cursor-pointer transition-all duration-300 flex flex-col justify-between group relative ${
                              isActive 
                                ? 'border-gold-500 bg-gold-500/10 shadow-[0_0_20px_rgba(212,175,55,0.12)]' 
                                : 'border-white/5 bg-navy-900/40 hover:border-gold-500/25 hover:shadow-[0_0_15px_rgba(212,175,55,0.04)]'
                            }`}
                          >
                            <div>
                              {/* Header: Date Range & Badge */}
                              <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-3">
                                <span className="font-serif text-sm font-bold text-white group-hover:text-gold-400 transition-colors">
                                  {item.label.replace(' 2026', '')}
                                </span>
                                <span className={`text-[7px] font-bold uppercase tracking-wider px-2 py-0.5 rounded font-sans ${
                                  item.badge === 'Optimal Rate' 
                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                    : item.badge === 'High Demand' 
                                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' 
                                    : 'bg-gold-500/10 text-gold-400 border border-gold-500/20'
                                }`}>
                                  {item.badge}
                                </span>
                              </div>

                              {/* Availability Stat */}
                              <p className="text-[10px] text-white/50 font-medium tracking-wide flex items-center gap-1.5 mt-3">
                                <Sparkles className="h-3 w-3 text-gold-500 shrink-0 animate-pulse" />
                                <span className="font-bold text-white/80">{item.count} Accommodations</span> Available
                              </p>

                              {/* Room details list */}
                              <div className="bg-navy-950/60 rounded-xl p-3 flex flex-col gap-2 mt-3.5 border border-white/5">
                                {item.rooms.map((room) => (
                                  <div key={room.type} className="flex justify-between items-center text-[10px]">
                                    <span className="text-white/70 font-medium">{room.type}</span>
                                    <span className="text-gold-400 font-mono font-bold">
                                      ₹{room.price.toLocaleString('en-IN')}/night
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Luxury hint text */}
                            <div className="text-[9px] text-gold-400/80 group-hover:text-gold-400 mt-4 font-semibold tracking-wider flex items-center gap-1">
                              <span>Select dates & view suites</span>
                              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* 5. Upgrade Suggestions */}
                  <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                    <div>
                      <span className="block text-[9px] uppercase tracking-wider text-white/40">Exclusive Enhancements</span>
                      <span className="font-serif text-sm font-semibold text-white mt-0.5 block">Tailored Retreat Upgrades</span>
                    </div>
                    <div className="flex flex-wrap gap-2.5 items-center">
                      <span className="bg-gold-500/5 border border-gold-500/25 text-gold-400 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles className="h-3 w-3 animate-pulse" />
                        Private Infinity Pools
                      </span>
                      <span className="bg-gold-500/5 border border-gold-500/25 text-gold-400 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles className="h-3 w-3 animate-pulse" />
                        Dedicated Island Butler
                      </span>
                    </div>
                  </div>

                </div>
              ) : (
                /* Standard Available Accommodations list */
                <div ref={accommodationsRef} className="flex flex-col gap-6 scroll-mt-28">
                  
                  {/* Collapsible Alternative Dates Panel */}
                  <div className="rounded-2xl border border-white/5 bg-navy-900/35 overflow-hidden transition-all duration-300">
                    <button
                      type="button"
                      onClick={() => setIsDatesPanelExpanded(!isDatesPanelExpanded)}
                      className="w-full flex items-center justify-between p-4 bg-navy-900/60 hover:bg-gold-500/5 transition-all text-left cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-1.5">
                          <CalendarDays className="h-4.5 w-4.5 text-gold-400" />
                          <span className="text-xs font-serif font-bold text-white uppercase tracking-wider">
                            Alternative Resort Stay Options
                          </span>
                        </div>
                        <span className="text-[9px] bg-gold-500/10 text-gold-400 border border-gold-500/20 px-2.5 py-0.5 rounded-full font-bold">
                          View Suggested Dates
                        </span>
                      </div>
                      <span className="text-[10px] text-white/50 font-serif font-bold hover:text-gold-400 transition-colors uppercase tracking-wider">
                        {isDatesPanelExpanded ? 'Collapse Suggestions [-]' : 'Expand Suggestions [+]'}
                      </span>
                    </button>

                    <AnimatePresence>
                      {isDatesPanelExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="border-t border-white/5 bg-navy-950/20"
                        >
                          <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-5">
                            {suggestedDates.map((item) => {
                              const isActive = checkIn === item.start && checkOut === item.end;
                              return (
                                <div
                                  key={item.label}
                                  onClick={() => {
                                    setCheckIn(item.start);
                                    setCheckOut(item.end);
                                    setIsAlternativeDateSelected(true);
                                    showToast(`Stay dates updated to: ${item.label}`);
                                  }}
                                  className={`rounded-xl border p-4.5 cursor-pointer transition-all duration-300 flex flex-col justify-between group text-xs ${
                                    isActive 
                                      ? 'border-gold-500 bg-gold-500/10 shadow-[0_0_15px_rgba(212,175,55,0.08)]' 
                                      : 'border-white/5 bg-navy-900/30 hover:border-gold-500/25 hover:shadow-[0_0_10px_rgba(212,175,55,0.03)]'
                                  }`}
                                >
                                  <div>
                                    <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                                      <span className="font-serif font-bold text-white group-hover:text-gold-400 transition-colors">
                                        {item.label.replace(' 2026', '')}
                                      </span>
                                      <span className="text-[7px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded font-sans bg-gold-500/10 text-gold-400 border border-gold-500/20">
                                        {item.badge}
                                      </span>
                                    </div>
                                    <p className="text-[9px] text-white/50 font-medium tracking-wide flex items-center gap-1 mt-2.5">
                                      <Sparkles className="h-2.5 w-2.5 text-gold-500 shrink-0 animate-pulse" />
                                      <span className="font-bold text-white/80">{item.count} Suites Available</span>
                                    </p>
                                    <div className="bg-navy-950/60 rounded-lg p-2 flex flex-col gap-1 mt-2.5 border border-white/5">
                                      {item.rooms.map((room) => (
                                        <div key={room.type} className="flex justify-between items-center text-[9px]">
                                          <span className="text-white/60 font-medium">{room.type}</span>
                                          <span className="text-gold-400 font-mono font-bold">
                                            ₹{room.price.toLocaleString('en-IN')}/n
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {availableRooms.map((room) => (
                    <div
                      key={room.id}
                      onClick={() => handleRoomSelect(room)}
                      className="rounded-2xl border border-white/5 bg-navy-900/40 cursor-pointer hover:border-gold-500/20 hover:bg-gold-500/2 transition-all duration-300 p-5 flex flex-col md:flex-row gap-6 group relative"
                    >
                      <span className="absolute top-4 left-4 z-10 bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 backdrop-blur-sm px-2.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest">
                        Available Suite
                      </span>
                      
                      <div className="relative w-full md:w-48 h-36 rounded-xl overflow-hidden shrink-0">
                        <Image 
                          src={room.image}
                          alt={room.type}
                          fill
                          className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                      </div>
                      
                      <div className="flex-1 flex flex-col gap-2 justify-between">
                        <div>
                          <div className="flex items-start justify-between">
                            <h3 className="font-serif text-lg font-bold text-white group-hover:text-gold-400 transition-colors leading-none">
                              {room.type}
                            </h3>
                            <span className="text-xs font-bold text-gold-400 bg-gold-500/5 px-2 py-0.5 rounded border border-gold-500/10 font-mono">
                              Suite {room.roomNumber}
                            </span>
                          </div>
                          <p className="text-xs text-white/60 line-clamp-2 mt-2 leading-relaxed">
                            {room.description}
                          </p>
                        </div>
                        
                        <div className="flex flex-wrap gap-1 mt-2">
                          {room.features.slice(0, 4).map((f) => (
                            <span key={f} className="text-[9px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-white/70">
                              {f}
                            </span>
                          ))}
                        </div>

                        <div className="border-t border-white/5 pt-3 flex items-center justify-between text-xs mt-2">
                          <span className="text-white/40">Capacity: {room.capacity} Guests</span>
                          <div className="flex items-center gap-4">
                            <span className="font-bold text-gold-400 font-mono text-sm">
                              ₹{room.pricePerNight.toLocaleString('en-IN')} / night
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRoomSelect(room);
                              }}
                              className="rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 hover:scale-103 transition-transform text-navy-950 font-bold px-4 py-2 text-[10px] uppercase tracking-widest shadow-md"
                            >
                              Reserve Suite
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </motion.div>
          )}

          {/* STEP 3: GUEST INFORMATION */}
          {step === 3 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-white/5 bg-navy-900/60 p-8 backdrop-blur-md shadow-xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-2xl font-bold text-white tracking-wide">
                  3. Guest Information
                </h2>
                <button 
                  onClick={() => setStep(2)}
                  className="flex items-center gap-1.5 text-xs text-white/60 hover:text-gold-400 font-semibold"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Choose Accommodation
                </button>
              </div>

              <form onSubmit={handleGuestSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-white/50">Full Name</label>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="E.g. Vikram Aditya Birla"
                    className="w-full bg-navy-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-white/50">Email Address</label>
                    <input
                      type="email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="E.g. guest@resort.com"
                      className="w-full bg-navy-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-white/50">Contact Phone</label>
                    <input
                      type="tel"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="E.g. +91 98765 43210"
                      className="w-full bg-navy-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-white/50">Special Dietary or Room Requests</label>
                  <textarea
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    rows={3}
                    placeholder="E.g. Allergen pillow requests, early check-in preference, vegan meal curations."
                    className="w-full bg-navy-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 py-3.5 text-sm font-bold text-navy-950 tracking-wider uppercase shadow-lg hover:scale-102 transition-transform cursor-pointer"
                >
                  <span>Review Booking Details</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          )}

          {/* STEP 4: RESERVATION REVIEW & PAYMENT */}
          {step === 4 && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="flex flex-col gap-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-bold text-white tracking-wide">
                  4. Reservation Review
                </h2>
                <button 
                  onClick={() => setStep(3)}
                  className="flex items-center gap-1.5 text-xs text-white/60 hover:text-gold-400 font-semibold"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Modify Information
                </button>
              </div>

              {/* Luxury Mockup Card Visual */}
              <div className="relative w-full max-w-md mx-auto aspect-[1.58/1] rounded-2xl p-6 overflow-hidden bg-gradient-to-br from-gold-600/90 via-gold-500/80 to-gold-700/95 border border-gold-300/35 shadow-2xl text-navy-950 flex flex-col justify-between">
                {/* Visual accents */}
                <div className="absolute top-0 right-0 w-2/3 h-2/3 bg-white/15 rounded-full filter blur-3xl" />
                
                <div className="flex justify-between items-start z-10">
                  <div>
                    <span className="block text-[8px] font-bold tracking-[0.2em] uppercase leading-none opacity-60">Corporate Reserve</span>
                    <span className="block font-serif text-lg font-bold mt-1 tracking-widest text-navy-950">AuraStay</span>
                  </div>
                  <div className="w-12 h-8 rounded bg-white/20 border border-white/30 flex items-center justify-center font-bold italic text-xs">
                    VISA
                  </div>
                </div>

                <div className="font-mono text-lg tracking-[0.15em] py-2 z-10">
                  {cardNumber || '•••• •••• •••• ••••'}
                </div>

                <div className="flex justify-between items-end z-10">
                  <div>
                    <span className="block text-[7px] uppercase opacity-60 tracking-wider">Cardholder</span>
                    <span className="block text-xs font-bold font-mono tracking-wide">
                      {cardHolder.toUpperCase() || 'Vikram Aditya Birla'}
                    </span>
                  </div>
                  <div className="flex gap-4">
                    <div>
                      <span className="block text-[7px] uppercase opacity-60 tracking-wider">Expiry</span>
                      <span className="block text-xs font-bold font-mono">{cardExpiry || 'MM/YY'}</span>
                    </div>
                    <div>
                      <span className="block text-[7px] uppercase opacity-60 tracking-wider">CVV</span>
                      <span className="block text-xs font-bold font-mono">{cardCvv || '•••'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Input fields */}
              <div className="rounded-2xl border border-white/5 bg-navy-900/60 p-8 backdrop-blur-md shadow-xl flex flex-col gap-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gold-400 border-b border-white/10 pb-2">
                  Sandbox Reserve Guarantee
                </h3>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-white/50">Cardholder Name</label>
                  <input
                    type="text"
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    placeholder="Vikram Aditya Birla"
                    className="w-full bg-navy-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-white/50">Card Number</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => {
                      // auto format space
                      const val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                      const matches = val.match(/\d{4,16}/g);
                      const match = (matches && matches[0]) || '';
                      const parts = [];

                      for (let i = 0, len = match.length; i < len; i += 4) {
                        parts.push(match.substring(i, i + 4));
                      }

                      if (parts.length > 0) {
                        setCardNumber(parts.join(' '));
                      } else {
                        setCardNumber(val);
                      }
                    }}
                    maxLength={19}
                    placeholder="4111 2222 3333 4444"
                    className="w-full bg-navy-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-white/50">Expiration Date</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => {
                        let val = e.target.value.replace(/[^0-9]/g, '');
                        if (val.length >= 2) {
                          val = val.substring(0, 2) + '/' + val.substring(2, 4);
                        }
                        setCardExpiry(val);
                      }}
                      maxLength={5}
                      placeholder="MM/YY"
                      className="w-full bg-navy-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-white/50">Security Code (CVV)</label>
                    <input
                      type="password"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, '').substring(0, 3))}
                      maxLength={3}
                      placeholder="•••"
                      className="w-full bg-navy-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <button
                  onClick={handleProcessPayment}
                  className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 py-3.5 text-sm font-bold text-navy-950 tracking-wider uppercase shadow-lg hover:scale-102 transition-transform cursor-pointer"
                >
                  <CreditCard className="h-4 w-4" />
                  <span>Authorize Reservation & Retainer of ₹{grandTotal.toLocaleString('en-IN')}</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 5: BOOKING CONFIRMATION */}
          {step === 5 && confirmedBooking && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl border border-gold-500/25 bg-navy-900/60 p-8 backdrop-blur-md shadow-2xl flex flex-col gap-8 text-white text-xs font-sans"
            >
              {/* 1. Success Hero */}
              <div className="text-center py-6 flex flex-col items-center gap-4 border-b border-white/5 pb-8">
                <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold-500 bg-gold-500/5 text-gold-400 shadow-[0_0_30px_rgba(212,175,55,0.15)]">
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                  >
                    <CheckCircle className="h-10 w-10 text-gold-400" />
                  </motion.div>
                  {/* Glowing micro-animation ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full border border-gold-400/30"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  />
                </div>
                
                <div className="space-y-1">
                  <span className="text-[10px] text-gold-400 uppercase tracking-[0.3em] font-semibold">Your Sanctuary is Secured</span>
                  <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-wide text-white">
                    Reservation Confirmed
                  </h2>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/20 bg-gold-500/5 px-4 py-1.5 text-[10px] font-mono font-bold tracking-widest text-gold-400">
                  RESERVATION REFERENCE: {confirmedBooking.bookingId}
                </div>

                <p className="text-sm text-white/70 max-w-xl leading-relaxed mt-2 italic font-serif">
                  "Thank you for choosing AuraStay. It is our distinct privilege to welcome you to our coastal haven. We are preparing a bespoke experience crafted to rejuvenate your senses and exceed every expectation."
                </p>
              </div>

              {/* 2. Reservation Summary */}
              <div className="py-2">
                <h3 className="font-serif text-base font-bold text-gold-400 mb-4 uppercase tracking-wider flex items-center gap-2">
                  <Compass className="h-4.5 w-4.5 text-gold-500" />
                  <span>Reservation Details</span>
                </h3>
                
                <div className="rounded-xl border border-white/5 bg-navy-950/40 p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-xs">
                  <div className="flex flex-col gap-1 border-r border-white/5 pr-4">
                    <span className="text-white/40 uppercase tracking-widest text-[8px] font-semibold">Guest Name</span>
                    <span className="font-serif text-sm font-semibold text-white mt-1">{confirmedBooking.guestName}</span>
                  </div>
                  <div className="flex flex-col gap-1 border-r border-white/5 pr-4">
                    <span className="text-white/40 uppercase tracking-widest text-[8px] font-semibold">Reservation ID</span>
                    <span className="font-mono text-sm font-bold text-gold-400 mt-1">{confirmedBooking.bookingId}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-white/40 uppercase tracking-widest text-[8px] font-semibold">Accommodation</span>
                    <span className="font-serif text-sm font-semibold text-white mt-1">{confirmedBooking.roomType} (Suite {confirmedBooking.roomNumber})</span>
                  </div>
                  <div className="flex flex-col gap-1 border-r border-white/5 pr-4 pt-4 sm:border-t sm:border-white/5">
                    <span className="text-white/40 uppercase tracking-widest text-[8px] font-semibold">Check-In Date</span>
                    <span className="font-semibold text-white mt-1">{confirmedBooking.checkIn} <span className="text-white/30 text-[9px] block sm:inline font-normal">(from 14:00)</span></span>
                  </div>
                  <div className="flex flex-col gap-1 border-r border-white/5 pr-4 pt-4 sm:border-t sm:border-white/5">
                    <span className="text-white/40 uppercase tracking-widest text-[8px] font-semibold">Check-Out Date</span>
                    <span className="font-semibold text-white mt-1">{confirmedBooking.checkOut} <span className="text-white/30 text-[9px] block sm:inline font-normal">(by 12:00)</span></span>
                  </div>
                  <div className="flex flex-col gap-1 pt-4 sm:border-t sm:border-white/5">
                    <span className="text-white/40 uppercase tracking-widest text-[8px] font-semibold">Stay Duration</span>
                    <span className="font-semibold text-white mt-1">{nights} Nights / {confirmedBooking.guestsCount} {confirmedBooking.guestsCount === 1 ? 'Guest' : 'Guests'}</span>
                  </div>
                  <div className="flex flex-col gap-1 border-r border-white/5 pr-4 pt-4 border-t border-white/5">
                    <span className="text-white/40 uppercase tracking-widest text-[8px] font-semibold">Total Amount</span>
                    <span className="font-mono text-sm font-bold text-gold-400 mt-1">₹{(confirmedBooking.totalPrice * 1.18).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex flex-col gap-1 pr-4 pt-4 border-t border-white/5">
                    <span className="text-white/40 uppercase tracking-widest text-[8px] font-semibold">Reservation Status</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1.5 mt-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Confirmed
                    </span>
                  </div>
                </div>
              </div>

              {/* 3. What Happens Next */}
              <div className="border-t border-white/5 pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-serif text-sm font-bold text-gold-400 mb-4 uppercase tracking-wider">
                    What Happens Next
                  </h3>
                  
                  <ul className="flex flex-col gap-4 text-xs text-white/75">
                    <li className="flex gap-3 items-start">
                      <div className="h-5 w-5 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center shrink-0 text-gold-400 text-[9px] font-bold mt-0.5">1</div>
                      <div>
                        <strong className="text-white font-semibold block mb-0.5">Confirmation email sent</strong>
                        <span className="text-white/50 leading-relaxed text-[11px]">A copy of your guest folio and receipt has been sent to <span className="text-gold-400/95 underline select-all">{confirmedBooking.guestEmail}</span>.</span>
                      </div>
                    </li>
                    <li className="flex gap-3 items-start">
                      <div className="h-5 w-5 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center shrink-0 text-gold-400 text-[9px] font-bold mt-0.5">2</div>
                      <div>
                        <strong className="text-white font-semibold block mb-0.5">Concierge notified</strong>
                        <span className="text-white/50 leading-relaxed text-[11px]">Your luxury profile has been transmitted to our Guest Relations department. Your host is reviewing your requests.</span>
                      </div>
                    </li>
                    <li className="flex gap-3 items-start">
                      <div className="h-5 w-5 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center shrink-0 text-gold-400 text-[9px] font-bold mt-0.5">3</div>
                      <div>
                        <strong className="text-white font-semibold block mb-0.5">Priority arrival preparation</strong>
                        <span className="text-white/50 leading-relaxed text-[11px]">We are coordinating your arrival window to ensure your luxury villa is primed, climate-controlled, and ready for check-in.</span>
                      </div>
                    </li>
                  </ul>
                </div>
                
                {/* Concierge support block */}
                <div className="rounded-xl border border-white/5 bg-navy-950/40 p-5 flex flex-col justify-between gap-4">
                  <div>
                    <span className="block text-[8px] uppercase tracking-[0.15em] text-gold-400 font-semibold mb-1">Sanctuary Support Coordinates</span>
                    <span className="block font-serif font-bold text-white text-sm">Dedicated Concierge & Host Contact</span>
                    <p className="text-white/50 mt-2 leading-relaxed text-[11px]">
                      For limousine/helicopter transfers, private yacht coordinates, customized dining menus, or in-room setups, please reach out to our primary desk.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 font-mono text-[10px] text-gold-300 border-t border-white/5 pt-3">
                    <div className="flex justify-between">
                      <span className="opacity-65">Email Desk:</span>
                      <span className="font-semibold select-all">concierge@aurastayresorts.com</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="opacity-65">Concierge Desk Line:</span>
                      <span className="font-semibold">+91 99999 88888</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. Concierge Services */}
              <div className="border-t border-white/5 pt-6">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <span className="block text-[8px] uppercase tracking-widest text-gold-400 font-semibold">Bespoke Options</span>
                    <h3 className="font-serif text-sm font-bold text-white mt-0.5 uppercase tracking-wider">
                      Concierge Services
                    </h3>
                  </div>
                  <span className="text-[9px] text-white/40 italic">Inquire to customize your stay</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                  {/* Spa */}
                  <div className="rounded-xl border border-white/5 bg-navy-950/60 p-4.5 flex flex-col justify-between gap-3 group hover:border-gold-500/20 transition-all duration-300">
                    <div>
                      <span className="font-serif text-xs font-bold text-white group-hover:text-gold-400 transition-colors">Spa reservations</span>
                      <p className="text-white/50 mt-1.5 leading-relaxed text-[10px]">
                        Reserve wellness packages at our Soma Sanctuary, featuring ancient therapeutic massage rituals.
                      </p>
                    </div>
                    <button 
                      type="button"
                      onClick={() => showToast('Spa reservation request sent. A therapist will call to customize your menu.')}
                      className="text-[9px] font-bold text-gold-400 hover:text-gold-300 uppercase tracking-widest text-left mt-2 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform cursor-pointer"
                    >
                      <span>Inquire</span>
                      <span>&rarr;</span>
                    </button>
                  </div>

                  {/* Airport Transfer */}
                  <div className="rounded-xl border border-white/5 bg-navy-950/60 p-4.5 flex flex-col justify-between gap-3 group hover:border-gold-500/20 transition-all duration-300">
                    <div>
                      <span className="font-serif text-xs font-bold text-white group-hover:text-gold-400 transition-colors">Airport transfers</span>
                      <p className="text-white/50 mt-1.5 leading-relaxed text-[10px]">
                        Secure private yacht schedules or airport limousine collection for seamless terminal-to-resort transfers.
                      </p>
                    </div>
                    <button 
                      type="button"
                      onClick={() => showToast('Transfer coordinator alerted. Yacht schedule and car options will be emailed.')}
                      className="text-[9px] font-bold text-gold-400 hover:text-gold-300 uppercase tracking-widest text-left mt-2 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform cursor-pointer"
                    >
                      <span>Inquire</span>
                      <span>&rarr;</span>
                    </button>
                  </div>

                  {/* Dining */}
                  <div className="rounded-xl border border-white/5 bg-navy-950/60 p-4.5 flex flex-col justify-between gap-3 group hover:border-gold-500/20 transition-all duration-300">
                    <div>
                      <span className="font-serif text-xs font-bold text-white group-hover:text-gold-400 transition-colors">Fine dining experiences</span>
                      <p className="text-white/50 mt-1.5 leading-relaxed text-[10px]">
                        Pre-book shoreline dining tables at Lumiere for bespoke multi-course chef tasting menus.
                      </p>
                    </div>
                    <button 
                      type="button"
                      onClick={() => showToast('Dining request forwarded. A Sommelier will contact you for tasting preferences.')}
                      className="text-[9px] font-bold text-gold-400 hover:text-gold-300 uppercase tracking-widest text-left mt-2 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform cursor-pointer"
                    >
                      <span>Inquire</span>
                      <span>&rarr;</span>
                    </button>
                  </div>

                  {/* Local Excursions */}
                  <div className="rounded-xl border border-white/5 bg-navy-950/60 p-4.5 flex flex-col justify-between gap-3 group hover:border-gold-500/20 transition-all duration-300">
                    <div>
                      <span className="font-serif text-xs font-bold text-white group-hover:text-gold-400 transition-colors">Local excursions</span>
                      <p className="text-white/50 mt-1.5 leading-relaxed text-[10px]">
                        Arrange private chartered helicopter cruises, deep-sea excursions, or guided heritage trails.
                      </p>
                    </div>
                    <button 
                      type="button"
                      onClick={() => showToast('Excursion desk notified. Premium curated itineraries will be provided upon arrival.')}
                      className="text-[9px] font-bold text-gold-400 hover:text-gold-300 uppercase tracking-widest text-left mt-2 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform cursor-pointer"
                    >
                      <span>Inquire</span>
                      <span>&rarr;</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 5. Action Buttons */}
              <div className="border-t border-white/5 pt-6 flex flex-wrap gap-4 items-center justify-between font-sans">
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => showToast('Generating secure PDF folio details for download...')}
                    className="rounded-xl border border-white/10 hover:border-gold-500/30 px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-white hover:text-gold-400 transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Reservation</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => showToast(`Stay dossier emailed successfully to ${confirmedBooking.guestEmail}`)}
                    className="rounded-xl border border-white/10 hover:border-gold-500/30 px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-white hover:text-gold-400 transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Email Reservation</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => router.push('/rooms')}
                    className="rounded-xl border border-white/10 hover:border-gold-500/30 px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-white hover:text-gold-400 transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Compass className="h-3.5 w-3.5" />
                    <span>Explore Experiences</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    router.push('/');
                    setTimeout(() => {
                      setStep(1);
                      setSelectedRoom(null);
                      setGuestName('');
                      setGuestEmail('');
                      setGuestPhone('');
                      setCardNumber('');
                      setCardHolder('');
                      setCardExpiry('');
                      setCardCvv('');
                    }, 500);
                  }}
                  className="rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-navy-950 hover:scale-103 transition-transform cursor-pointer flex items-center gap-2"
                >
                  <Home className="h-3.5 w-3.5" />
                  <span>Return Home</span>
                </button>
              </div>
            </motion.div>
          )}

        </div>

        {/* Right Side: Booking Summary Overlay or Pre-Arrival Curation Suite */}
        {step <= 4 ? (
          <div className="rounded-2xl border border-white/5 bg-navy-900/40 p-6 backdrop-blur-md shadow-xl flex flex-col gap-6">
            <h3 className="font-serif text-sm font-bold text-gold-400 border-b border-white/10 pb-2 uppercase tracking-wider">
              Booking Summary
            </h3>
            
            {/* Dates preview */}
            <div className="flex flex-col gap-3.5 text-xs">
              <div className="flex justify-between">
                <span className="text-white/50">Check-in</span>
                <span className="font-semibold">{checkIn || 'Not selected'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Check-out</span>
                <span className="font-semibold">{checkOut || 'Not selected'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Duration</span>
                <span className="font-semibold text-gold-400">{nights} Nights</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Guests count</span>
                <span className="font-semibold">{guestsCount} Guests</span>
              </div>
            </div>

            {/* Selected Room Details */}
            {selectedRoom && (
              <div className="border-t border-white/10 pt-4 flex flex-col gap-3.5 text-xs">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="block font-serif font-bold text-white text-sm">{selectedRoom.type}</span>
                    <span className="text-[10px] text-white/50 mt-0.5 block">Suite {selectedRoom.roomNumber}</span>
                  </div>
                  <span className="text-gold-400 font-bold shrink-0">
                    ₹{selectedRoom.pricePerNight.toLocaleString('en-IN')}
                  </span>
                </div>
                
                <div className="border-t border-white/5 pt-4 flex flex-col gap-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-white/50">Room Rent (Subtotal)</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/50">Resort Luxury Tax (18%)</span>
                    <span>₹{luxuryTax.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between border-t border-white/10 pt-3 text-sm font-bold">
                    <span className="text-gold-400">Grand Total</span>
                    <span className="text-gold-400">₹{grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          step === 5 && confirmedBooking && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="rounded-2xl border border-gold-500/20 bg-navy-900/60 p-6 backdrop-blur-md shadow-xl flex flex-col gap-6 text-white font-sans"
            >
              <h3 className="font-serif text-sm font-bold text-gold-400 border-b border-white/10 pb-2.5 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-gold-400 animate-pulse" />
                <span>Pre-Arrival Curation Suite</span>
              </h3>
              
              {/* Guidelines */}
              <div className="flex flex-col gap-4 text-xs">
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Resort Guidelines</span>
                
                <div className="flex flex-col gap-4 pl-3 relative border-l border-white/10 ml-2 py-1">
                  <div className="relative flex items-start gap-3">
                    <div className="absolute -left-5 top-1.5 h-3 w-3 rounded-full bg-gold-500 border border-navy-950 flex items-center justify-center shadow-[0_0_8px_rgba(212,175,55,0.3)]">
                      <span className="h-1 w-1 rounded-full bg-navy-950" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-white">Private Yacht Transfer</span>
                      <span className="block text-[10px] text-white/50 mt-0.5 leading-relaxed">
                        Arrivals from the main terminal board our private yachts at Pier 4. Please coordinate your flight details.
                      </span>
                    </div>
                  </div>

                  <div className="relative flex items-start gap-3">
                    <div className="absolute -left-5 top-1.5 h-3 w-3 rounded-full bg-gold-500 border border-navy-950 flex items-center justify-center shadow-[0_0_8px_rgba(212,175,55,0.3)]">
                      <span className="h-1 w-1 rounded-full bg-navy-950" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-white">Valet & Lounge Concierge</span>
                      <span className="block text-[10px] text-white/50 mt-0.5 leading-relaxed">
                        If driving, valet parking is fully complimentary. Our lounge hosts will greet you directly.
                      </span>
                    </div>
                  </div>

                  <div className="relative flex items-start gap-3">
                    <div className="absolute -left-5 top-1.5 h-3 w-3 rounded-full bg-gold-500 border border-navy-950 flex items-center justify-center shadow-[0_0_8px_rgba(212,175,55,0.3)]">
                      <span className="h-1 w-1 rounded-full bg-navy-950" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-white">Resort Attire & Policies</span>
                      <span className="block text-[10px] text-white/50 mt-0.5 leading-relaxed">
                        We observe resort-casual attire throughout the day. Fine dining venues require smart-casual dress.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Special Requests Log */}
              {confirmedBooking.specialRequests && (
                <div className="border-t border-white/10 pt-4 flex flex-col gap-2.5">
                  <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Your Requests Logged</span>
                  <div className="rounded-xl bg-gold-500/5 border border-gold-500/10 p-3.5 text-[11px] text-gold-300 leading-relaxed italic font-serif">
                    "Our hospitality team is coordinating your preferences: {confirmedBooking.specialRequests}"
                  </div>
                </div>
              )}

              {/* General Manager Signature Greeting */}
              <div className="border-t border-white/10 pt-4 flex flex-col gap-4 text-xs">
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Executive Welcome</span>
                
                <div className="rounded-xl border border-white/5 bg-navy-950/40 p-4.5 space-y-4">
                  <p className="text-white/60 leading-relaxed text-[11px] font-serif italic">
                    "From our butler hosts to our culinary artisans, we are committed to making your stay a beautiful chapter of rest. Safe travels to AuraStay."
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <div>
                      <span className="block text-white font-serif font-semibold text-xs">Rohan Malhotra</span>
                      <span className="block text-[9px] text-white/40 uppercase tracking-wider">General Manager, AuraStay</span>
                    </div>
                    {/* Visual Signature Accent */}
                    <div className="font-serif italic text-gold-500/35 text-xl select-none pointer-events-none">
                      R. Malhotra
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        )}

      </div>

      {/* Toast Notification Container */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 rounded-xl border border-gold-500/30 bg-navy-950/90 px-5 py-3 text-xs text-gold-400 font-sans shadow-2xl backdrop-blur-md flex items-center gap-2.5"
          >
            <Sparkles className="h-4 w-4 animate-pulse text-gold-500" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default function Book() {
  return (
    <div className="bg-navy-950 text-white min-h-screen flex flex-col font-sans">
      <Navbar />
      <Suspense fallback={
        <div className="flex-1 flex items-center justify-center text-gold-400">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      }>
        <BookingWizard />
      </Suspense>
      <Footer />
    </div>
  );
}
