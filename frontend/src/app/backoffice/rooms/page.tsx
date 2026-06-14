'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useHotelStore } from '@/store/useHotelStore';
import { Room } from '@/lib/mockData';
import { 
  Plus, Edit, Trash2, CheckCircle, AlertTriangle, 
  HelpCircle, Sparkles, X, DollarSign, Bed 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RoomManagement() {
  const rooms = useHotelStore((state) => state.rooms);
  const addRoom = useHotelStore((state) => state.addRoom);
  const editRoom = useHotelStore((state) => state.editRoom);
  const deleteRoom = useHotelStore((state) => state.deleteRoom);

  // Modal Dialog states
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);

  // Form states
  const [roomNumber, setRoomNumber] = useState('');
  const [roomType, setRoomType] = useState<'Deluxe Room' | 'Executive Suite' | 'Family Suite' | 'Presidential Suite' | 'Luxury Villa'>('Deluxe Room');
  const [pricePerNight, setPricePerNight] = useState(10000);
  const [capacity, setCapacity] = useState(2);
  const [featuresText, setFeaturesText] = useState('');
  const [status, setStatus] = useState<Room['status']>('Available');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');

  const openAddModal = () => {
    setRoomNumber('');
    setRoomType('Deluxe Room');
    setPricePerNight(8500);
    setCapacity(2);
    setFeaturesText('King Bed, Rain Shower, Wi-Fi');
    setStatus('Available');
    setImage('https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=800');
    setDescription('A brand new luxury suite equipped with curated custom design details.');
    setIsAddOpen(true);
  };

  const openEditModal = (room: Room) => {
    setEditingRoom(room);
    setRoomNumber(room.roomNumber);
    setRoomType(room.type);
    setPricePerNight(room.pricePerNight);
    setCapacity(room.capacity);
    setFeaturesText(room.features.join(', '));
    setStatus(room.status);
    setImage(room.image);
    setDescription(room.description);
    setIsEditOpen(true);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomNumber) {
      alert('Please fill out the room number.');
      return;
    }
    
    // Check if room number already exists
    if (rooms.some(r => r.roomNumber === roomNumber)) {
      alert(`Room ${roomNumber} already exists in the inventory.`);
      return;
    }

    addRoom({
      roomNumber,
      type: roomType,
      pricePerNight,
      capacity,
      features: featuresText.split(',').map(f => f.trim()).filter(Boolean),
      status,
      image,
      description
    });
    
    setIsAddOpen(false);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRoom || !roomNumber) return;

    editRoom({
      id: editingRoom.id,
      roomNumber,
      type: roomType,
      pricePerNight,
      capacity,
      features: featuresText.split(',').map(f => f.trim()).filter(Boolean),
      status,
      image,
      description
    });

    setIsEditOpen(false);
  };

  const handleDelete = (id: string, roomNum: string) => {
    if (confirm(`Are you sure you want to remove Suite ${roomNum} from AuraStay inventory?`)) {
      deleteRoom(id);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-wide mb-1 text-white">
            Suite Inventory Manager
          </h1>
          <p className="text-xs text-white/50">
            Configure pricing metrics, statuses, features lists, and visual imagery.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 px-5 py-3 text-xs font-bold tracking-wider text-navy-950 uppercase shadow-lg hover:scale-103 transition-transform cursor-pointer"
        >
          <Plus className="h-4.5 w-4.5" />
          Add Luxury Suite
        </button>
      </div>

      {/* Main Suite Inventory Table */}
      <div className="rounded-2xl border border-white/5 bg-navy-900/30 overflow-hidden shadow-2xl backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/5 bg-navy-950/60 uppercase tracking-widest text-[9px] text-white/40">
                <th className="p-5">Suite Info</th>
                <th className="p-5">Type / Category</th>
                <th className="p-5">Pricing / Night</th>
                <th className="p-5">Capacity</th>
                <th className="p-5">Status</th>
                <th className="p-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => {
                const statusColors = {
                  Available: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400',
                  Occupied: 'border-blue-500/20 bg-blue-500/10 text-blue-400',
                  Maintenance: 'border-amber-500/20 bg-amber-500/10 text-amber-400',
                  Reserved: 'border-gold-500/20 bg-gold-500/10 text-gold-400'
                };

                return (
                  <tr key={room.id} className="border-b border-white/5 last:border-b-0 hover:bg-white/2 transition-colors">
                    {/* Visual & Room Number */}
                    <td className="p-5 flex items-center gap-4 min-w-[200px]">
                      <div className="relative h-12 w-20 rounded-lg overflow-hidden border border-white/10 shrink-0">
                        <Image src={room.image} alt={room.roomNumber} fill className="object-cover" />
                      </div>
                      <div>
                        <span className="font-serif text-sm font-bold text-white block">Suite {room.roomNumber}</span>
                        <span className="text-[9px] text-white/40 uppercase tracking-wider block mt-0.5">Aura Deck</span>
                      </div>
                    </td>
                    {/* Room Type */}
                    <td className="p-5 font-semibold text-white/80">{room.type}</td>
                    {/* Pricing */}
                    <td className="p-5 font-bold text-gold-400 font-mono text-sm">
                      ₹{room.pricePerNight.toLocaleString('en-IN')}
                    </td>
                    {/* Capacity */}
                    <td className="p-5 text-white/60">{room.capacity} Guests</td>
                    {/* Status Badge */}
                    <td className="p-5">
                      <span className={`inline-block border px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${statusColors[room.status]}`}>
                        {room.status}
                      </span>
                    </td>
                    {/* Actions */}
                    <td className="p-5 text-right">
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => openEditModal(room)}
                          className="p-2 rounded-lg border border-white/5 bg-navy-950/60 text-white/60 hover:text-gold-400 hover:border-gold-500/20 transition-all cursor-pointer"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(room.id, room.roomNumber)}
                          className="p-2 rounded-lg border border-white/5 bg-navy-950/60 text-white/60 hover:text-red-400 hover:border-red-500/20 transition-all cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODALS - ADD / EDIT DIALOGS */}
      <AnimatePresence>
        {(isAddOpen || isEditOpen) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop click-out */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsAddOpen(false);
                setIsEditOpen(false);
              }}
              className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm"
            />
            
            {/* Dialog Form Container */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              className="relative w-full max-w-lg rounded-2xl border border-gold-500/20 bg-navy-900 p-6 shadow-2xl backdrop-blur-xl text-white overflow-hidden max-h-[90vh] overflow-y-auto no-scrollbar font-sans"
            >
              <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-5">
                <span className="flex items-center gap-2 font-serif text-lg font-bold text-gold-400">
                  <Sparkles className="h-5 w-5" />
                  {isAddOpen ? 'Add Luxury Suite' : `Edit Suite ${roomNumber}`}
                </span>
                <button
                  onClick={() => {
                    setIsAddOpen(false);
                    setIsEditOpen(false);
                  }}
                  className="p-1 rounded-lg hover:bg-white/10 text-white/60 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={isAddOpen ? handleAddSubmit : handleEditSubmit} className="flex flex-col gap-4 text-xs">
                {/* Room Number & Type */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-bold text-white/50 uppercase tracking-wider">Suite Number</label>
                    <input
                      type="text"
                      value={roomNumber}
                      onChange={(e) => setRoomNumber(e.target.value)}
                      placeholder="E.g. 106"
                      className="bg-navy-950 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:border-gold-500 focus:outline-none font-mono"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-bold text-white/50 uppercase tracking-wider">Suite Category</label>
                    <select
                      value={roomType}
                      onChange={(e) => setRoomType(e.target.value as any)}
                      className="bg-navy-950 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:border-gold-500 focus:outline-none"
                    >
                      <option value="Deluxe Room">Deluxe Room</option>
                      <option value="Executive Suite">Executive Suite</option>
                      <option value="Family Suite">Family Suite</option>
                      <option value="Presidential Suite">Presidential Suite</option>
                      <option value="Luxury Villa">Luxury Villa</option>
                    </select>
                  </div>
                </div>

                {/* Price & Capacity */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-bold text-white/50 uppercase tracking-wider">Price / Night (INR)</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3.5 top-3 h-4 w-4 text-gold-500" />
                      <input
                        type="number"
                        value={pricePerNight}
                        onChange={(e) => setPricePerNight(Number(e.target.value))}
                        className="w-full bg-navy-950 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-white focus:border-gold-500 focus:outline-none font-mono"
                        required
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-bold text-white/50 uppercase tracking-wider">Capacity Limits</label>
                    <div className="relative">
                      <Bed className="absolute left-3.5 top-3 h-4 w-4 text-gold-500" />
                      <input
                        type="number"
                        value={capacity}
                        onChange={(e) => setCapacity(Number(e.target.value))}
                        className="w-full bg-navy-950 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-white focus:border-gold-500 focus:outline-none font-mono"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Status & Image Link */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-bold text-white/50 uppercase tracking-wider">Inventory Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as any)}
                      className="bg-navy-950 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:border-gold-500 focus:outline-none"
                    >
                      <option value="Available">Available</option>
                      <option value="Occupied">Occupied</option>
                      <option value="Maintenance">Maintenance</option>
                      <option value="Reserved">Reserved</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-bold text-white/50 uppercase tracking-wider">Visual Asset Link (Unsplash)</label>
                    <input
                      type="text"
                      value={image}
                      onChange={(e) => setImage(e.target.value)}
                      placeholder="URL string"
                      className="bg-navy-950 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:border-gold-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                {/* Features list (comma separated) */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-white/50 uppercase tracking-wider">Suites Luxury Features (Comma Separated)</label>
                  <input
                    type="text"
                    value={featuresText}
                    onChange={(e) => setFeaturesText(e.target.value)}
                    placeholder="E.g. Plunge pool, Ocean view, Butler service"
                    className="bg-navy-950 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:border-gold-500 focus:outline-none"
                  />
                </div>

                {/* Description */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-white/50 uppercase tracking-wider">Sanctuary Narrative Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                    placeholder="Resort narrative..."
                    className="bg-navy-950 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:border-gold-500 focus:outline-none resize-none"
                  />
                </div>

                {/* Form submit button */}
                <button
                  type="submit"
                  className="mt-4 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 py-3 text-xs font-bold text-navy-950 uppercase tracking-widest shadow-lg hover:scale-102 transition-transform cursor-pointer text-center"
                >
                  {isAddOpen ? 'Save New Suite' : 'Update Suite Specs'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
