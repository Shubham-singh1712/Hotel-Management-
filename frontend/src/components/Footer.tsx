'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, Mail, Phone, MapPin } from 'lucide-react';

const socialIcons = [
  // Instagram
  <svg key="ig" className="h-4 w-4 text-white/70 group-hover:text-gold-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>,
  // Facebook
  <svg key="fb" className="h-4 w-4 text-white/70 group-hover:text-gold-400" fill="currentColor" viewBox="0 0 24 24">
    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
  </svg>,
  // X / Twitter
  <svg key="x" className="h-4 w-4 text-white/70 group-hover:text-gold-400" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
];


export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-gold-500/10 font-sans pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Brand Column */}
        <div className="md:col-span-1 flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg border border-gold-500/30 bg-navy-900 shadow-md">
              <Compass className="h-4.5 w-4.5 text-gold-500" />
            </div>
            <div>
              <span className="block font-serif text-base tracking-wider font-bold text-gold-400">
                AURASTAY
              </span>
              <span className="block text-[7px] tracking-[0.25em] text-white/50 uppercase font-sans -mt-0.5">
                LUXURY RESORT
              </span>
            </div>
          </div>
          <p className="text-xs text-white/60 leading-relaxed">
            Where heritage meets contemporary elegance. Experience sanctuary living with 360-degree ocean views, personal culinary experiences, and rejuvenating spa rituals.
          </p>
          <div className="flex gap-4 mt-2">
            {socialIcons.map((icon, idx) => (
              <a
                key={idx}
                href="#"
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-gold-500 hover:scale-115 transition-all duration-300 group"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-serif text-sm text-gold-400 tracking-wider font-bold mb-4 uppercase">
            Resort Navigation
          </h4>
          <div className="flex flex-col gap-2.5 text-xs text-white/70">
            <Link href="/" className="hover:text-gold-400 transition-colors">Luxury Suites</Link>
            <Link href="/#amenities" className="hover:text-gold-400 transition-colors">Amenities & Wellness</Link>
            <Link href="/#gallery" className="hover:text-gold-400 transition-colors">Media Gallery</Link>
            <Link href="/book" className="hover:text-gold-400 transition-colors">Online Reservations</Link>
          </div>
        </div>

        {/* Contact Coordinates */}
        <div>
          <h4 className="font-serif text-sm text-gold-400 tracking-wider font-bold mb-4 uppercase">
            The Sanctuary
          </h4>
          <div className="flex flex-col gap-3.5 text-xs text-white/70">
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-gold-500 shrink-0 mt-0.5" />
              <span>Aura Beachfront Road, Private Island Cove, Goa, 403001, India</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-gold-500 shrink-0" />
              <span>+91 832 299 4444</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-gold-500 shrink-0" />
              <span>concierge@aurastayluxury.com</span>
            </div>
          </div>
        </div>

        {/* Newsletter Mockup */}
        <div>
          <h4 className="font-serif text-sm text-gold-400 tracking-wider font-bold mb-4 uppercase">
            Newsletter
          </h4>
          <p className="text-xs text-white/60 leading-relaxed mb-4">
            Receive exclusive updates, curations, and priority access invitation codes.
          </p>
          <div className="flex rounded-lg overflow-hidden border border-white/10 bg-navy-900 p-1.5 focus-within:border-gold-500/50 transition-colors">
            <input
              type="email"
              placeholder="Your email address"
              className="bg-transparent text-xs text-white placeholder:text-white/40 flex-1 px-2.5 focus:outline-none"
            />
            <button className="rounded-md bg-gold-500 px-3 py-1.5 text-xs font-bold text-navy-950 transition-transform duration-300 hover:scale-105">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-white/40">
        <div>
          © {new Date().getFullYear()} AuraStay Luxury Resorts. Developed for demonstration purposes only.
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gold-400">Privacy Policy</a>
          <a href="#" className="hover:text-gold-400">Terms of Luxury Living</a>
          <a href="#" className="hover:text-gold-400">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
