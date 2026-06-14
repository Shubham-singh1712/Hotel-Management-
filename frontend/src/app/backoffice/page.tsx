'use client';

import React from 'react';
import { useHotelStore } from '@/store/useHotelStore';
import { monthlyRevenueData, bookingSourceData, roomPopularityData } from '@/lib/mockData';
import { 
  DollarSign, Activity, Users, CalendarRange, BedDouble, 
  TrendingUp, Compass, ArrowUpRight, ShieldAlert 
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts';

// Custom Tooltip for charts
const GlassTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-navy-900/95 border border-gold-500/30 p-3 rounded-xl backdrop-blur-md shadow-2xl text-xs font-sans">
        <p className="font-bold text-white mb-1">{label}</p>
        {payload.map((item: any, index: number) => (
          <p key={index} className="font-mono text-gold-400">
            {item.name}: {typeof item.value === 'number' && item.name.toLowerCase().includes('revenue') 
              ? `₹${item.value.toLocaleString('en-IN')}` 
              : item.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function DashboardOverview() {
  const rooms = useHotelStore((state) => state.rooms);
  const bookings = useHotelStore((state) => state.bookings);
  const guests = useHotelStore((state) => state.guests);

  // Compute Live Metrics from store
  const totalRevenue = bookings
    .filter((b) => b.status !== 'Cancelled')
    .reduce((sum, b) => sum + b.totalPrice, 0);

  const totalRooms = rooms.length;
  const occupiedRooms = rooms.filter((r) => r.status === 'Occupied' || r.status === 'Reserved').length;
  const occupancyRate = Math.round((occupiedRooms / totalRooms) * 100);
  const activeReservationsCount = bookings.filter((b) => b.status === 'Confirmed' || b.status === 'Checked In').length;
  
  // Hospitality KPIs Calculation
  const activeBookings = bookings.filter((b) => b.status === 'Checked In' || b.status === 'Checked Out' || b.status === 'Confirmed');
  const totalStaysRevenue = activeBookings.reduce((sum, b) => sum + b.totalPrice, 0);
  const totalNights = activeBookings.reduce((sum, b) => {
    const start = new Date(b.checkIn);
    const end = new Date(b.checkOut);
    const diff = Math.ceil(Math.abs(end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return sum + (diff > 0 ? diff : 1);
  }, 0);

  const adr = totalNights > 0 ? totalStaysRevenue / totalNights : 28500;
  const revpar = adr * (occupancyRate / 100);

  // Pie colors matching luxury theme
  const PIE_COLORS = ['#D4AF37', '#8D9FB1', '#4E6985', '#293D52', '#172639'];

  // Sub-metrics lists
  const metricCards = [
    { 
      title: 'Gross Revenue', 
      value: `₹${totalRevenue.toLocaleString('en-IN')}`, 
      desc: 'Gross room receipts & billing', 
      icon: DollarSign, 
      change: '102.5% of seasonal goal', 
      target: 'Target: ₹8.0M',
      color: 'text-emerald-400' 
    },
    { 
      title: 'Active Reservations', 
      value: `${activeReservationsCount}`, 
      desc: 'Confirmed & Checked-In stays', 
      icon: CalendarRange, 
      change: 'Real-time dashboard sync', 
      target: 'Target: 50 active', 
      color: 'text-amber-400'
    },
    { 
      title: 'Occupancy Rate', 
      value: `${occupancyRate}%`, 
      desc: `${occupiedRooms} of ${totalRooms} suites blocked`, 
      icon: Activity, 
      change: '+4.2% vs last week', 
      target: 'Target: 80.0%',
      color: 'text-gold-400' 
    },
    { 
      title: 'Average Daily Rate (ADR)', 
      value: `₹${Math.round(adr).toLocaleString('en-IN')}`, 
      desc: 'Average rate per sold room-night', 
      icon: BedDouble, 
      change: 'High beachfront demand', 
      target: 'Target: ₹25,000',
      color: 'text-blue-400' 
    },
    { 
      title: 'RevPAR', 
      value: `₹${Math.round(revpar).toLocaleString('en-IN')}`, 
      desc: 'Revenue per available suite', 
      icon: TrendingUp, 
      change: 'Optimal yield score', 
      target: 'Target: ₹20,000',
      color: 'text-purple-400' 
    },
    { 
      title: 'Guest Satisfaction', 
      value: '98.2%', 
      desc: 'Post-stay concierge audits', 
      icon: Users, 
      change: '+1.2% this quarter', 
      target: 'Target: 95.0%',
      color: 'text-emerald-400' 
    },
  ];

  // Pick recent activities
  const recentActivities = bookings.slice(0, 5).map((b, idx) => {
    const actions = {
      'Confirmed': { text: 'New reservation created', color: 'text-gold-400 border-gold-500/20' },
      'Checked In': { text: 'Guest check-in successful', color: 'text-emerald-400 border-emerald-500/20' },
      'Checked Out': { text: 'Guest check-out and billed', color: 'text-blue-400 border-blue-500/20' },
      'Cancelled': { text: 'Reservation cancellation logging', color: 'text-red-400 border-red-500/20' },
      'Pending': { text: 'Draft reservation pending clearance', color: 'text-amber-400 border-amber-500/20' },
    };
    
    return {
      id: b.id,
      text: `${actions[b.status]?.text || 'Reservation log'} for ${b.guestName}`,
      detail: `${b.roomType} (Suite ${b.roomNumber}) · ₹${b.totalPrice.toLocaleString('en-IN')}`,
      time: b.createdAt,
      color: actions[b.status]?.color
    };
  });

  return (
    <div className="flex flex-col gap-8">
      {/* Overview Headings */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-wide mb-1 text-white">
            Good Morning, Rohan
          </h1>
          <p className="text-xs text-white/50">
            General overview of revenue streams, suite occupancies, and operational metrics.
          </p>
        </div>
        
        {/* Premium Restricted badge */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gold-500/20 bg-gold-500/5 text-gold-400 text-xs font-semibold select-none w-fit">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-500 animate-pulse" />
          <span>GM Console Active</span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {metricCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div 
              key={idx} 
              className="rounded-2xl border border-white/5 bg-navy-900/40 p-5 backdrop-blur-md shadow-xl flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-white/50">{card.title}</span>
                  <div className={`p-2 rounded-xl bg-navy-950/80 border border-white/5 ${card.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <div>
                  <span className="text-xl xl:text-2xl font-bold tracking-tight text-white font-mono">{card.value}</span>
                  <p className="text-[10px] text-white/45 mt-1 leading-relaxed">{card.desc}</p>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="h-px bg-white/5" />
                <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-1 text-[9px] text-white/40 font-medium">
                  <span className="text-gold-400 tracking-wide font-semibold truncate" title={card.change}>{card.change}</span>
                  <span className="font-mono text-white/30 shrink-0">{card.target}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart Grid: Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Area Chart */}
        <div className="lg:col-span-2 rounded-2xl border border-white/5 bg-navy-900/30 p-6 shadow-xl backdrop-blur-md flex flex-col gap-4">
          <div className="flex flex-col gap-4 border-b border-white/5 pb-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-serif text-lg font-bold text-white">Revenue Growth Ledger</h3>
                <span className="text-[10px] text-white/40 uppercase">Annualized receipts & booking volumes</span>
              </div>
              <span className="rounded-full bg-gold-500/10 px-3 py-1 text-[9px] font-bold text-gold-400 border border-gold-500/20 tracking-wider">
                REVENUE INTELLIGENCE
              </span>
            </div>
            {/* Business Summary */}
            <p className="text-[10px] leading-relaxed text-white/60 bg-navy-950/40 rounded-xl p-3 border border-white/5">
              <strong>Executive Summary:</strong> Gross receipts demonstrate a robust upward trajectory, peaking at ₹8.9M for June 2026. This represents a 28% year-over-year revenue expansion driven by an increase in luxury beachfront bookings and higher average occupancy rates.
            </p>
          </div>

          <div className="h-80 w-full font-sans text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyRevenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" opacity={0.03} />
                <XAxis dataKey="month" stroke="#ffffff" opacity={0.4} />
                <YAxis stroke="#ffffff" opacity={0.4} tickFormatter={(v) => `₹${v/100000}L`} />
                <Tooltip content={<GlassTooltip />} />
                <Area type="monotone" dataKey="revenue" name="Gross Revenue" stroke="#D4AF37" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Room Popularity Donut Chart */}
        <div className="rounded-2xl border border-white/5 bg-navy-900/30 p-6 shadow-xl backdrop-blur-md flex flex-col gap-4">
          <div className="flex flex-col gap-4 border-b border-white/5 pb-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-white">Suite Directory Popularity</h3>
              <span className="text-[10px] text-white/40 uppercase">Percentage share of reservations</span>
            </div>
            {/* Business Summary */}
            <p className="text-[10px] leading-relaxed text-white/60 bg-navy-950/40 rounded-xl p-3 border border-white/5">
              <strong>Key Insight:</strong> Deluxe Rooms and Executive Suites capture 70% of room nights. Luxury Villas represent a smaller volume but generate over 40% of room revenue.
            </p>
          </div>

          <div className="h-64 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={roomPopularityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {roomPopularityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<GlassTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Donut Center text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold font-mono text-gold-400">25</span>
              <span className="text-[9px] uppercase tracking-widest text-white/40">Total Domains</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-2 text-[10px] text-white/70">
            {roomPopularityData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }} />
                <span className="truncate">{entry.name} ({entry.value}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chart Grid: Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Booking Channels */}
        <div className="rounded-2xl border border-white/5 bg-navy-900/30 p-6 shadow-xl backdrop-blur-md flex flex-col gap-4">
          <div className="flex flex-col gap-4 border-b border-white/5 pb-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-white">Booking Channels</h3>
              <span className="text-[10px] text-white/40 uppercase">Resort acquisition coordinates</span>
            </div>
            {/* Business Summary */}
            <p className="text-[10px] leading-relaxed text-white/60 bg-navy-950/40 rounded-xl p-3 border border-white/5">
              <strong>Takeaway:</strong> Direct bookings generate 45% of total volume, decreasing dependency on OTA commission fee layers.
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bookingSourceData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" opacity={0.03} />
                <XAxis type="number" stroke="#ffffff" opacity={0.4} />
                <YAxis dataKey="name" type="category" stroke="#ffffff" opacity={0.4} width={80} tick={{ fontSize: 9 }} />
                <Tooltip content={<GlassTooltip />} />
                <Bar dataKey="value" name="Acquisition %" radius={[0, 4, 4, 0]}>
                  {bookingSourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Occupancy Trend */}
        <div className="rounded-2xl border border-white/5 bg-navy-900/30 p-6 shadow-xl backdrop-blur-md flex flex-col gap-4">
          <div className="flex flex-col gap-4 border-b border-white/5 pb-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-white">Occupancy Trajectories</h3>
              <span className="text-[10px] text-white/40 uppercase">Average monthly percentage gauge</span>
            </div>
            {/* Business Summary */}
            <p className="text-[10px] leading-relaxed text-white/60 bg-navy-950/40 rounded-xl p-3 border border-white/5">
              <strong>Analysis:</strong> Occupancy shows high seasonal consistency, peaking in December at 96% and remaining above 72% throughout the low season.
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyRevenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" opacity={0.03} />
                <XAxis dataKey="month" stroke="#ffffff" opacity={0.4} />
                <YAxis stroke="#ffffff" opacity={0.4} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                <Tooltip content={<GlassTooltip />} />
                <Area type="monotone" dataKey="occupancy" name="Occupancy %" stroke="#8D9FB1" fill="rgba(141,159,177,0.08)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent front desk activity */}
        <div className="rounded-2xl border border-white/5 bg-navy-900/30 p-6 shadow-xl backdrop-blur-md flex flex-col gap-4">
          <div className="border-b border-white/5 pb-4">
            <h3 className="font-serif text-lg font-bold text-white">Front Desk Journal</h3>
            <span className="text-[10px] text-white/40 uppercase">Recent state transactions logging</span>
          </div>

          <div className="flex flex-col gap-3.5 overflow-y-auto no-scrollbar">
            {recentActivities.map((act) => (
              <div 
                key={act.id} 
                className="flex items-start gap-3 border-b border-white/5 pb-3 last:border-b-0 text-xs"
              >
                <div className={`mt-1 flex h-4.5 w-4.5 items-center justify-center rounded-full border text-[9px] font-bold ${act.color}`}>
                  <Compass className="h-2.5 w-2.5 shrink-0" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block font-semibold text-white/95 truncate">
                    {act.text}
                  </span>
                  <span className="block text-[10px] text-white/50 mt-0.5">{act.detail}</span>
                </div>
                <span className="text-[9px] text-white/30 shrink-0 font-mono mt-1">{act.time}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
