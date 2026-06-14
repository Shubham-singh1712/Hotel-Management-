'use client';

import React, { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Compass, LayoutDashboard, CalendarDays, BedDouble, 
  CalendarRange, Receipt, LogOut, ChevronLeft, ChevronRight
} from 'lucide-react';
import { useHotelStore } from '@/store/useHotelStore';

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const rooms = useHotelStore((state) => state.rooms);
  const setAuthorized = useHotelStore((state) => state.setAuthorized);
  
  // Collapse State
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Calculate current occupancy rate for live display
  const occupiedCount = rooms.filter(r => r.status === 'Occupied' || r.status === 'Reserved').length;
  const occupancyRate = Math.round((occupiedCount / rooms.length) * 100);

  const navigationGroups = [
    {
      title: 'Operations',
      items: [
        { name: 'Executive Overview', path: '/backoffice', icon: LayoutDashboard },
        { name: 'Reservations', path: '/backoffice/bookings', icon: CalendarDays },
        { name: 'Room Scheduler', path: '/backoffice/calendar', icon: CalendarRange },
      ]
    },
    {
      title: 'Property',
      items: [
        { name: 'Suite Directory', path: '/backoffice/rooms', icon: BedDouble },
      ]
    },
    {
      title: 'Finance',
      items: [
        { name: 'Invoice Ledger', path: '/backoffice/invoices', icon: Receipt },
      ]
    }
  ];

  return (
    <aside className={`border-r border-gold-500/10 bg-navy-950 flex flex-col justify-between shrink-0 sticky top-0 h-screen py-6 font-sans transition-all duration-300 relative z-40 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      
      {/* Floating Border Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-8 -right-3 h-6 w-6 rounded-full border border-gold-500/20 bg-navy-900 hover:border-gold-500/40 text-white/60 hover:text-gold-400 flex items-center justify-center shadow-lg transition-all hover:scale-110 cursor-pointer z-50"
        title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
      >
        {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
      </button>

      <div className="flex flex-col gap-8">
        
        {/* Brand Header */}
        <div className={`flex flex-col items-center gap-3 ${isCollapsed ? 'px-2' : 'px-6'}`}>
          <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-start'} w-full`}>
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg border border-gold-500/30 bg-navy-900 shadow-md shrink-0">
                <Compass className="h-5 w-5 text-gold-500" />
              </div>
              {!isCollapsed && (
                <div className="truncate">
                  <span className="block font-serif text-sm tracking-wider font-bold text-gold-400 leading-none">
                    AURASTAY
                  </span>
                  <span className="block text-[7px] tracking-[0.2em] text-white/50 uppercase font-sans mt-0.5 leading-none">
                    Operations Suite
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Premium Restricted badge */}
          {!isCollapsed ? (
            <div className="flex items-center gap-1.5 rounded-lg border border-gold-500/20 bg-gold-500/5 px-2.5 py-1 text-[8px] font-bold text-gold-400 select-none w-fit">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500 animate-pulse" />
              <span>GM SECURE CONSOLE</span>
            </div>
          ) : (
            <div className="h-2 w-2 rounded-full bg-gold-500 animate-pulse" title="GM SECURE CONSOLE" />
          )}
        </div>

        {/* Sidebar Navigation Grouped */}
        <nav className="flex flex-col gap-6 px-3">
          {navigationGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-1.5">
              {!isCollapsed ? (
                <span className="block px-4 text-[9px] uppercase tracking-[0.25em] font-bold text-white/30 truncate">
                  {group.title}
                </span>
              ) : (
                <div className="h-px bg-white/5 mx-2 my-1" />
              )}
              <div className="flex flex-col gap-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.path;
                  
                  return (
                    <LinkWrapper
                      key={item.path}
                      href={item.path}
                      className={`flex items-center rounded-xl border transition-all duration-300 relative group/tooltip ${
                        isCollapsed ? 'justify-center p-2.5' : 'gap-3 px-4 py-2.5'
                      } ${
                        isActive
                          ? 'border-gold-500/20 bg-gold-500/10 text-gold-300 shadow-[0_0_12px_rgba(212,175,55,0.06)]'
                          : 'border-transparent text-white/60 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-gold-400' : 'text-white/40'}`} />
                      {!isCollapsed ? (
                        <span className="text-xs font-semibold uppercase tracking-wider truncate">{item.name}</span>
                      ) : (
                        <span className="absolute left-16 scale-0 group-hover/tooltip:scale-100 bg-navy-900 border border-gold-500/30 text-gold-300 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1.5 rounded-lg shadow-xl origin-left transition-all duration-200 z-50 pointer-events-none whitespace-nowrap">
                          {item.name}
                        </span>
                      )}
                    </LinkWrapper>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      <div className={`flex flex-col gap-6 ${isCollapsed ? 'px-3' : 'px-6'}`}>
        
        {/* Today's Operations Card */}
        {!isCollapsed && (
          <div className="rounded-xl border border-gold-500/10 bg-navy-900/40 p-4">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/5">
              <span className="font-bold text-[9px] uppercase tracking-widest text-gold-400">Today's Operations</span>
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="flex flex-col gap-2.5 text-[10px]">
              <div className="flex justify-between">
                <span className="text-white/50">Occupancy</span>
                <span className="font-bold text-white">{occupancyRate}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Occupied Suites</span>
                <span className="font-bold text-white">{occupiedCount} / {rooms.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">In Maintenance</span>
                <span className="font-bold text-amber-400">{rooms.filter(r => r.status === 'Maintenance').length} Suites</span>
              </div>
            </div>
          </div>
        )}

        {/* Exit back to Guest Portal (Locks Session) */}
        <button
          onClick={() => {
            setAuthorized(false);
            router.push('/');
          }}
          className={`flex items-center justify-center rounded-xl border border-white/10 hover:border-gold-500/30 hover:bg-gold-500/5 py-3 text-xs font-bold uppercase tracking-widest text-white/80 hover:text-gold-400 hover:scale-102 transition-all cursor-pointer text-center w-full relative group/tooltip ${
            isCollapsed ? 'px-0' : 'gap-2'
          }`}
        >
          <LogOut className="h-3.5 w-3.5 shrink-0" />
          {!isCollapsed ? (
            <span>Lock & Exit Console</span>
          ) : (
            <span className="absolute left-16 scale-0 group-hover/tooltip:scale-100 bg-navy-900 border border-gold-500/30 text-gold-300 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1.5 rounded-lg shadow-xl origin-left transition-all duration-200 z-50 pointer-events-none whitespace-nowrap">
              Lock & Exit Console
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}

// Small helper to use standard link routing without layout bugs
function LinkWrapper({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
