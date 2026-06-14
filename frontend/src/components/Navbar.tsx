'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Compass, CalendarDays, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHotelStore } from '@/store/useHotelStore';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    useHotelStore.getState().initializeStore();

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Rooms & Villas', href: '/rooms' },
    { name: 'Amenities', href: '/#amenities' },
    { name: 'Gallery', href: '/#gallery' },
    { name: 'Testimonials', href: '/#testimonials' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 font-sans ${
          isScrolled
            ? 'bg-navy-950/85 backdrop-blur-md border-b border-gold-500/10 py-3 shadow-lg'
            : 'bg-gradient-to-b from-navy-950/65 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg border border-gold-500/30 bg-navy-900 shadow-md transition-transform duration-500 group-hover:rotate-12">
              <Compass className="h-5.5 w-5.5 text-gold-500 group-hover:text-gold-400" />
              <div className="absolute inset-0 rounded-lg border border-gold-500/10 scale-110 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500"></div>
            </div>
            <div>
              <span className="block font-serif text-lg tracking-wider font-bold text-gold-400 group-hover:text-gold-300 transition-colors">
                AURASTAY
              </span>
              <span className="block text-[8px] tracking-[0.25em] text-white/50 uppercase font-sans -mt-0.5">
                LUXURY RESORT
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xs font-semibold tracking-widest text-white/70 hover:text-gold-400 uppercase transition-colors duration-300 relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => router.push('/book')}
              className="flex items-center gap-2 rounded-full border border-gold-500/30 bg-gradient-to-r from-gold-600 to-gold-400 px-5 py-2.5 text-xs font-bold tracking-widest text-navy-950 uppercase shadow-md transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/10 hover:scale-105"
            >
              <CalendarDays className="h-4 w-4" />
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center p-2 rounded-lg text-white/80 hover:text-gold-400 transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 md:hidden bg-navy-950/95 backdrop-blur-lg flex flex-col justify-center px-8"
          >
            <div className="flex flex-col gap-6 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-2xl tracking-wider text-white hover:text-gold-400 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="h-px bg-white/10 my-4"></div>
              
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  router.push('/book');
                }}
                className="flex items-center justify-center gap-2 rounded-full border border-gold-500/30 bg-gradient-to-r from-gold-600 to-gold-400 py-3 text-sm font-bold tracking-widest text-navy-950 uppercase shadow-lg"
              >
                <CalendarDays className="h-4 w-4" />
                Book Stay
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
