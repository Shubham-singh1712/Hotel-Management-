import { create } from 'zustand';
import { Room, Booking, Guest, initialRooms, initialBookings, mockGuests } from '../lib/mockData';

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'info' | 'alert' | 'event';
  read: boolean;
}

const initialNotifications: Notification[] = [
  { id: 'n1', title: 'VIP Guest Arrival', message: 'Vikram Aditya Birla (Platinum Member) check-in expected at 18:00 via Private Yacht.', time: '10 mins ago', type: 'event', read: false },
  { id: 'n2', title: 'Suite Maintenance Due', message: 'Presidential Suite 405 requires hot tub filter replacement.', time: '1 hr ago', type: 'alert', read: false },
  { id: 'n3', title: 'Spa Booking Confirmed', message: 'Aishwarya Sen booked Soma Spa treatment for tomorrow 11:00.', time: '3 hrs ago', type: 'info', read: true },
  { id: 'n4', title: 'Luxury Villa Cleared', message: 'Housekeeping reports Villa 501 is clean and ready for check-in.', time: '5 hrs ago', type: 'info', read: true }
];

interface HotelState {
  rooms: Room[];
  bookings: Booking[];
  guests: Guest[];
  notifications: Notification[];
  isAuthorized: boolean;
  
  // Lifecycle Actions
  initializeStore: () => void;
  
  // Room Actions
  addRoom: (room: Omit<Room, 'id'>) => void;
  editRoom: (room: Room) => void;
  deleteRoom: (id: string) => void;
  updateRoomStatus: (id: string, status: Room['status']) => void;
  
  // Booking Actions
  addBooking: (booking: Omit<Booking, 'id' | 'bookingId' | 'createdAt'>) => Booking;
  updateBookingStatus: (id: string, status: Booking['status']) => void;
  updatePaymentStatus: (id: string, status: Booking['paymentStatus']) => void;
  
  // Guest Actions
  addGuest: (guest: Omit<Guest, 'id' | 'totalSpend' | 'bookingsCount'>) => void;
  setAuthorized: (authorized: boolean) => void;

  // Notification Actions
  addNotification: (notification: Omit<Notification, 'id' | 'time' | 'read'>) => void;
  markAllNotificationsAsRead: () => void;
  toggleNotificationRead: (id: string) => void;
}

const saveToLocalStorage = (key: string, data: any) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(data));
  }
};

export const useHotelStore = create<HotelState>((set, get) => ({
  rooms: initialRooms,
  bookings: initialBookings,
  guests: mockGuests,
  notifications: initialNotifications,
  isAuthorized: false,
  
  initializeStore: () => {
    if (typeof window === 'undefined') return;
    const rooms = localStorage.getItem('aurastay_rooms');
    const bookings = localStorage.getItem('aurastay_bookings');
    const guests = localStorage.getItem('aurastay_guests');
    const notifications = localStorage.getItem('aurastay_notifications');
    const authorized = localStorage.getItem('aurastay_authorized');
    
    set({
      rooms: rooms ? JSON.parse(rooms) : initialRooms,
      bookings: bookings ? JSON.parse(bookings) : initialBookings,
      guests: guests ? JSON.parse(guests) : mockGuests,
      notifications: notifications ? JSON.parse(notifications) : initialNotifications,
      isAuthorized: authorized ? JSON.parse(authorized) : false
    });
  },
  
  setAuthorized: (authorized) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('aurastay_authorized', JSON.stringify(authorized));
    }
    set({ isAuthorized: authorized });
  },

  // Room Actions
  addRoom: (roomData) => set((state) => {
    const newId = `r${state.rooms.length + 1}`;
    const newRoom: Room = {
      ...roomData,
      id: newId,
    };
    const newRooms = [newRoom, ...state.rooms];
    saveToLocalStorage('aurastay_rooms', newRooms);
    return { rooms: newRooms };
  }),
  
  editRoom: (updatedRoom) => set((state) => {
    const newRooms = state.rooms.map((room) => room.id === updatedRoom.id ? updatedRoom : room);
    saveToLocalStorage('aurastay_rooms', newRooms);
    return { rooms: newRooms };
  }),
  
  deleteRoom: (id) => set((state) => {
    const newRooms = state.rooms.filter((room) => room.id !== id);
    saveToLocalStorage('aurastay_rooms', newRooms);
    return { rooms: newRooms };
  }),
  
  updateRoomStatus: (id, status) => set((state) => {
    const newRooms = state.rooms.map((room) => room.id === id ? { ...room, status } : room);
    saveToLocalStorage('aurastay_rooms', newRooms);
    return { rooms: newRooms };
  }),
  
  // Booking Actions
  addBooking: (bookingData) => {
    const state = get();
    const newId = `b${state.bookings.length + 1}`;
    const cleanNumber = 1000 + state.bookings.length + 1;
    const bookingId = `AURA-2026-${cleanNumber}`;
    
    const newBooking: Booking = {
      ...bookingData,
      id: newId,
      bookingId,
      createdAt: new Date().toISOString().split('T')[0],
    };
    
    // Create new notification for operations center
    const newNotification: Notification = {
      id: `n_book_${newId}`,
      title: 'New Reservation Received',
      message: `Booking ${bookingId} created for ${newBooking.guestName} (${newBooking.roomType} Suite ${newBooking.roomNumber}).`,
      time: 'Just now',
      type: 'info' as const,
      read: false
    };
    
    set((state) => {
      // 1. Add booking
      const newBookings = [newBooking, ...state.bookings];
      
      // 2. If booking is 'Checked In', change status to 'Occupied'. If 'Confirmed', change to 'Reserved'
      let newRooms = state.rooms;
      if (newBooking.status === 'Checked In') {
        newRooms = state.rooms.map((r) => r.id === newBooking.roomId ? { ...r, status: 'Occupied' as const } : r);
      } else if (newBooking.status === 'Confirmed') {
        newRooms = state.rooms.map((r) => r.id === newBooking.roomId ? { ...r, status: 'Reserved' as const } : r);
      }
      
      // 3. Update guest spend and count
      const guestIdx = state.guests.findIndex((g) => g.email.toLowerCase() === newBooking.guestEmail.toLowerCase());
      let newGuests = state.guests;
      if (guestIdx !== -1) {
        newGuests = state.guests.map((g, idx) => {
          if (idx === guestIdx) {
            return {
              ...g,
              bookingsCount: g.bookingsCount + 1,
              totalSpend: g.totalSpend + newBooking.totalPrice,
            };
          }
          return g;
        });
      } else {
        // Create new guest
        const newGuest: Guest = {
          id: `g${state.guests.length + 1}`,
          name: newBooking.guestName,
          email: newBooking.guestEmail,
          phone: newBooking.guestPhone,
          loyaltyStatus: 'Silver',
          totalSpend: newBooking.totalPrice,
          bookingsCount: 1,
          avatar: `https://images.unsplash.com/photo-${1500000000000 + (state.guests.length + 1) * 100000}?q=80&w=150&fit=crop`
        };
        newGuests = [...state.guests, newGuest];
      }
      
      const newNotifications = [newNotification, ...state.notifications];
      
      saveToLocalStorage('aurastay_bookings', newBookings);
      saveToLocalStorage('aurastay_rooms', newRooms);
      saveToLocalStorage('aurastay_guests', newGuests);
      saveToLocalStorage('aurastay_notifications', newNotifications);
      
      return {
        bookings: newBookings,
        rooms: newRooms,
        guests: newGuests,
        notifications: newNotifications
      };
    });
    
    return newBooking;
  },
  
  updateBookingStatus: (id, status) => set((state) => {
    const booking = state.bookings.find((b) => b.id === id);
    if (!booking) return {};
    
    // Update booking status
    const newBookings = state.bookings.map((b) => b.id === id ? { ...b, status } : b);
    
    // Manage Room status based on check-in/out
    let newRooms = state.rooms;
    if (status === 'Checked In') {
      newRooms = state.rooms.map((r) => r.id === booking.roomId ? { ...r, status: 'Occupied' as const } : r);
    } else if (status === 'Checked Out') {
      newRooms = state.rooms.map((r) => r.id === booking.roomId ? { ...r, status: 'Available' as const } : r);
    } else if (status === 'Cancelled') {
      newRooms = state.rooms.map((r) => r.id === booking.roomId && (r.status === 'Occupied' || r.status === 'Reserved') ? { ...r, status: 'Available' as const } : r);
    } else if (status === 'Confirmed') {
      newRooms = state.rooms.map((r) => r.id === booking.roomId ? { ...r, status: 'Reserved' as const } : r);
    }
    
    saveToLocalStorage('aurastay_bookings', newBookings);
    saveToLocalStorage('aurastay_rooms', newRooms);
    
    return {
      bookings: newBookings,
      rooms: newRooms
    };
  }),
  
  updatePaymentStatus: (id, paymentStatus) => set((state) => {
    const newBookings = state.bookings.map((b) => b.id === id ? { ...b, paymentStatus } : b);
    saveToLocalStorage('aurastay_bookings', newBookings);
    return { bookings: newBookings };
  }),
  
  // Guest Actions
  addGuest: (guestData) => set((state) => {
    const newId = `g${state.guests.length + 1}`;
    const newGuest: Guest = {
      ...guestData,
      id: newId,
      totalSpend: 0,
      bookingsCount: 0,
      avatar: `https://images.unsplash.com/photo-${1500000000000 + (state.guests.length + 1) * 100000}?q=80&w=150&fit=crop`
    };
    const newGuests = [...state.guests, newGuest];
    saveToLocalStorage('aurastay_guests', newGuests);
    return { guests: newGuests };
  }),

  // Notification Actions
  addNotification: (notificationData) => set((state) => {
    const newNotif: Notification = {
      ...notificationData,
      id: `n${state.notifications.length + 1}`,
      time: 'Just now',
      read: false,
    };
    const newNotifications = [newNotif, ...state.notifications];
    saveToLocalStorage('aurastay_notifications', newNotifications);
    return { notifications: newNotifications };
  }),
  
  markAllNotificationsAsRead: () => set((state) => {
    const newNotifications = state.notifications.map((n) => ({ ...n, read: true }));
    saveToLocalStorage('aurastay_notifications', newNotifications);
    return { notifications: newNotifications };
  }),
  
  toggleNotificationRead: (id) => set((state) => {
    const newNotifications = state.notifications.map((n) => n.id === id ? { ...n, read: !n.read } : n);
    saveToLocalStorage('aurastay_notifications', newNotifications);
    return { notifications: newNotifications };
  })
}));
