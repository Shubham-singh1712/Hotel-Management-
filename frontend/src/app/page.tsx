'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Sparkles, ChevronLeft, ChevronRight, MapPin, Send, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ROOM_TYPES_INFO, testimonials, galleryImages } from '@/lib/mockData';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1600',
  'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1600',
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1600'
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Auto-play hero background carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="bg-navy-950 text-white min-h-screen overflow-x-hidden font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image Carousel */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.15 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${HERO_IMAGES[currentSlide]})` }}
            />
          </AnimatePresence>
          {/* Black & Navy Gradients Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/45 to-black/60 z-10" />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex items-center gap-2 mb-4 border border-gold-500/30 rounded-full px-4 py-1 bg-navy-950/60 backdrop-blur-md"
          >
            <Sparkles className="h-4 w-4 text-gold-400" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-gold-300 uppercase">
              Voted Best Beach Resort 2026
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-wide mb-6 leading-tight"
          >
            Where Luxury <br />
            <span className="gold-gradient-text italic font-normal">Meets Serenity</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-white/70 text-sm sm:text-base md:text-lg max-w-2xl mb-8 leading-relaxed font-light"
          >
            Nestled on private shores, AuraStay provides a sanctuary of peace and contemporary elegance. Explore private beachfront suites, award-winning wellness journeys, and bespoke dining events.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/book"
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-gold-600 to-gold-400 text-navy-950 font-bold text-xs tracking-widest uppercase shadow-[0_4px_20px_rgba(212,175,55,0.25)] hover:shadow-[0_4px_30px_rgba(212,175,55,0.4)] hover:scale-105 transition-all duration-300"
            >
              Book Your Sanctuary
            </Link>
            <Link
              href="/rooms"
              className="px-8 py-3.5 rounded-full border border-white/20 hover:border-gold-500/50 hover:bg-gold-500/5 text-white font-bold text-xs tracking-widest uppercase transition-all duration-300"
            >
              Explore Suites
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
          <span className="text-[9px] tracking-[0.25em] text-white/40 uppercase font-semibold">
            Scroll to Explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-6 bg-gradient-to-b from-gold-500 to-transparent rounded-full"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="relative h-[480px] rounded-2xl overflow-hidden border border-gold-500/10 shadow-2xl group">
          <Image
            src="https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=800"
            alt="Resort Entrance"
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-500/30 bg-navy-900/90 text-gold-400 backdrop-blur-sm shadow-md">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs font-bold tracking-wider uppercase text-gold-400">Our Heritage</span>
              <span className="block text-[10px] text-white/60 uppercase">Crafted Excellence Since 1992</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">
            Whispered Hospitality
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-wide leading-tight">
            An Uncompromising <br />
            <span className="italic font-normal gold-gradient-text">Standard of Grandeur</span>
          </h2>
          <div className="w-12 h-0.5 bg-gold-500"></div>
          <p className="text-sm text-white/70 leading-relaxed font-light">
            Founded with the singular purpose of offering guests a sanctuary where time stands still, AuraStay represents the pinnacle of luxury boutique lodging. Inspired by the heritage palaces of India and the seamless architecture of modern beach villas, we offer curated, ultra-private experiences tailored to the soul.
          </p>
          <p className="text-sm text-white/70 leading-relaxed font-light">
            Every room features bespoke furnishings, local artisan works, and state-of-the-art automation. Our dedicated staff-to-guest ratio ensures that your preferences are anticipating before they are voiced.
          </p>
          <Link
            href="/#testimonials"
            className="flex items-center gap-2 text-xs font-bold tracking-widest text-gold-400 hover:text-gold-300 uppercase transition-colors mt-2"
          >
            <span>Read Guest Journals</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Featured Rooms Section */}
      <section id="rooms" className="py-24 bg-navy-900/40 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-baseline gap-4 mb-16">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase block mb-3">
                Private Sanctuaries
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-wide">
                Bespoke Rooms & Suites
              </h2>
            </div>
            <Link
              href="/rooms"
              className="text-xs font-bold tracking-widest text-gold-400 hover:text-gold-300 hover:underline uppercase transition-all"
            >
              View All 25 Rooms &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(Object.keys(ROOM_TYPES_INFO) as Array<keyof typeof ROOM_TYPES_INFO>).slice(0, 3).map((type, index) => {
              const info = ROOM_TYPES_INFO[type];
              return (
                <div
                  key={type}
                  className="rounded-2xl border border-white/5 bg-navy-900 overflow-hidden shadow-xl hover:border-gold-500/20 hover:shadow-gold-500/5 hover:-translate-y-1 transition-all duration-500 group flex flex-col"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={info.image}
                      alt={type}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent opacity-60" />
                    <div className="absolute top-4 right-4 bg-navy-950/70 border border-gold-500/30 text-gold-400 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold tracking-wider">
                      ₹{info.price.toLocaleString('en-IN')} / Night
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1 gap-4">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-white mb-2">{type}</h3>
                      <p className="text-xs text-white/60 line-clamp-2 leading-relaxed">
                        {info.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {info.features.slice(0, 3).map((f) => (
                        <span key={f} className="text-[9px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-white/75">
                          {f}
                        </span>
                      ))}
                    </div>
                    <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                      <span className="text-[10px] text-white/50 uppercase">Capacity: up to {info.capacity} Guests</span>
                      <Link
                        href={`/book?type=${encodeURIComponent(type)}`}
                        className="text-xs font-bold text-gold-400 hover:text-gold-300 uppercase transition-colors"
                      >
                        Reserve Suite &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase block mb-3">
            Bespoke Activities
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-wide">
            Curated Resort Amenities
          </h2>
          <div className="w-12 h-0.5 bg-gold-500 mx-auto mt-6 mb-4"></div>
          <p className="text-xs text-white/60 leading-relaxed font-light">
            Indulge your senses. Discover our curated amenities designed to provide wellness, dining excellence, and luxury entertainment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            { name: 'Soma Spa & Wellness', desc: 'Indulge in holistic Ayurvedic treatments, thermal pools, and healing sound baths with master practitioners.', img: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=800' },
            { name: 'Infinity Beach Club', desc: 'Overlooking the Arabian sea, our private pool club serves curated cocktails and hand-rolled premium sushi.', img: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=800' },
            { name: 'Lumiere Fine Dining', desc: 'Savor Michelin-inspired coastal delicacies and organic garden pairings crafted by Executive Chef D’Souza.', img: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800' },
            { name: 'The Royal Ballroom', desc: 'A breathtaking glass facade overlooking ocean cliffs, designed for premium beach weddings and gala banquets.', img: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=800' },
            { name: 'Sunset Deck Pavilion', desc: 'Experience daily custom high tea, sunrise yoga sessions, and candlelit evening champagne pairings.', img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800' }
          ].map((item) => (
            <div
              key={item.name}
              className="group relative h-80 rounded-2xl overflow-hidden border border-white/5 bg-navy-900 shadow-lg"
            >
              <Image
                src={item.img}
                alt={item.name}
                fill
                className="object-cover opacity-60 transition-transform duration-1000 group-hover:scale-105 group-hover:opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-2">
                <h3 className="font-serif text-lg font-bold text-white group-hover:text-gold-400 transition-colors">
                  {item.name}
                </h3>
                <p className="text-[11px] text-white/70 line-clamp-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-navy-900/40 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase block mb-3">
              Media Archives
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-wide">
              The AuraStay Gallery
            </h2>
            <div className="w-12 h-0.5 bg-gold-500 mx-auto mt-6 mb-4"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-white/5 shadow-lg group"
              >
                <Image
                  src={image.url}
                  alt={image.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-navy-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 bg-navy-950/80 border border-gold-500/20 px-3 py-2 rounded-xl backdrop-blur-md opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 flex items-center justify-between">
                  <span className="text-xs font-bold text-gold-400">{image.title}</span>
                  <span className="text-[9px] uppercase tracking-wider text-white/50">Oceanfront</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase block mb-3">
            Guest Journals
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-wide">
            Testimonials of Peace
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto rounded-3xl border border-gold-500/15 bg-navy-900/50 p-8 sm:p-16 shadow-2xl backdrop-blur-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center text-center gap-6"
            >
              <div className="flex gap-1">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-gold-400 text-gold-400" />
                ))}
              </div>
              <p className="font-serif text-lg sm:text-2xl text-white/90 italic leading-relaxed">
                &ldquo;{testimonials[currentTestimonial].comment}&rdquo;
              </p>
              <div className="mt-4">
                <span className="block font-bold text-sm text-gold-400 tracking-wider">
                  {testimonials[currentTestimonial].name}
                </span>
                <span className="block text-xs text-white/50 mt-1">
                  {testimonials[currentTestimonial].role} &middot; {testimonials[currentTestimonial].location}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="absolute top-1/2 -translate-y-1/2 left-4 sm:left-6">
            <button
              onClick={prevTestimonial}
              className="w-10 h-10 rounded-full border border-white/10 bg-navy-950 flex items-center justify-center text-white/80 hover:border-gold-500 hover:text-gold-400 transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-4 sm:right-6">
            <button
              onClick={nextTestimonial}
              className="w-10 h-10 rounded-full border border-white/10 bg-navy-950 flex items-center justify-center text-white/80 hover:border-gold-500 hover:text-gold-400 transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Contact & Map Section */}
      <section className="py-24 bg-navy-900/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="flex flex-col gap-6">
            <span className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">
              Bespoke Assistance
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-wide">
              Contact Concierge
            </h2>
            <p className="text-xs text-white/60 leading-relaxed font-light">
              Connect with our staff to arrange private sea plane transfers, dietary curations, or custom villa event decorations. Let us tailor your sanctuary stay.
            </p>
            
            <form className="flex flex-col gap-4 mt-2">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="rounded-xl border border-white/10 bg-navy-950 px-4 py-3.5 text-xs text-white placeholder:text-white/40 focus:border-gold-500 focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="rounded-xl border border-white/10 bg-navy-950 px-4 py-3.5 text-xs text-white placeholder:text-white/40 focus:border-gold-500 focus:outline-none"
                />
              </div>
              <input
                type="text"
                placeholder="Inquiry Subject"
                className="rounded-xl border border-white/10 bg-navy-950 px-4 py-3.5 text-xs text-white placeholder:text-white/40 focus:border-gold-500 focus:outline-none"
              />
              <textarea
                placeholder="How may our concierge assist you?"
                rows={4}
                className="rounded-xl border border-white/10 bg-navy-950 px-4 py-3.5 text-xs text-white placeholder:text-white/40 focus:border-gold-500 focus:outline-none resize-none"
              />
              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-full border border-gold-500/35 bg-gold-500 px-6 py-3.5 text-xs font-bold tracking-wider text-navy-950 uppercase transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/10 hover:scale-105 align-self-start"
              >
                <Send className="h-3.5 w-3.5" />
                Submit Request
              </button>
            </form>
          </div>

          {/* Styled Map Container */}
          <div className="relative h-[420px] rounded-3xl border border-gold-500/15 bg-navy-950 shadow-2xl overflow-hidden flex flex-col justify-end p-6">
            {/* Mock Vector Map Artwork */}
            <div className="absolute inset-0 bg-navy-950 grid grid-cols-6 grid-rows-6 opacity-25">
              {[...Array(36)].map((_, i) => (
                <div key={i} className="border border-white/5" />
              ))}
            </div>
            {/* Sea Grid representation */}
            <div className="absolute top-0 right-0 w-3/4 h-2/3 bg-blue-900/10 rounded-bl-full filter blur-3xl" />
            
            {/* Custom Interactive Elements representing Goan Island Map */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* Radar Ring */}
                <span className="absolute -inset-8 rounded-full border border-gold-500/20 animate-ping"></span>
                <span className="absolute -inset-16 rounded-full border border-gold-500/10 animate-pulse"></span>
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-gold-500 bg-navy-900 text-gold-400 shadow-[0_0_25px_rgba(212,175,55,0.4)]">
                  <Compass className="h-6 w-6 animate-spin-slow" />
                </div>
              </div>
            </div>

            <div className="relative z-10 rounded-2xl border border-gold-500/20 bg-navy-900/95 p-5 backdrop-blur-md flex flex-col gap-1 shadow-2xl">
              <span className="flex items-center gap-2 font-serif text-sm font-bold text-gold-400">
                <MapPin className="h-4 w-4" />
                The Island Sanctuary
              </span>
              <p className="text-[11px] text-white/70 leading-relaxed font-light mt-1">
                Aura Private Beach, South Cove Islands, Goa. Accessible via 15-minute resort speedboat transfer from Private Pier, Miramar.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
