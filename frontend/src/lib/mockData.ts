export interface Room {
  id: string;
  roomNumber: string;
  type: 'Deluxe Room' | 'Executive Suite' | 'Family Suite' | 'Presidential Suite' | 'Luxury Villa';
  pricePerNight: number;
  capacity: number;
  features: string[];
  status: 'Available' | 'Occupied' | 'Maintenance' | 'Reserved';
  image: string;
  description: string;
}

export interface Booking {
  id: string; // Internal UUID
  bookingId: string; // Public AURA-YYYY-XXXX
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  roomId: string;
  roomNumber: string;
  roomType: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  guestsCount: number;
  totalPrice: number;
  status: 'Confirmed' | 'Pending' | 'Checked In' | 'Checked Out' | 'Cancelled';
  paymentStatus: 'Paid' | 'Pending' | 'Refunded';
  paymentMethod: 'Credit Card' | 'Cash' | 'Bank Transfer';
  specialRequests?: string;
  createdAt: string;
}

export interface Guest {
  id: string;
  name: string;
  email: string;
  phone: string;
  loyaltyStatus: 'Silver' | 'Gold' | 'Platinum';
  totalSpend: number;
  bookingsCount: number;
  avatar: string;
}

export const ROOM_TYPES_INFO = {
  'Deluxe Room': {
    price: 8500,
    capacity: 2,
    features: ['Ocean View balcony', 'King Bed', 'Rain Shower', 'Espresso Machine', 'High-speed Wi-Fi', 'Luxury Linens'],
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=800',
    description: 'An elegant sanctuary featuring contemporary design blended with traditional comforts, offering breathtaking garden or courtyard views.'
  },
  'Executive Suite': {
    price: 18000,
    capacity: 3,
    features: ['Separate living lounge', 'Ocean View', 'Private Bar', 'Walk-in Closet', 'Plunge Bath', '24/7 Butler Service'],
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800',
    description: 'A spacious, sophisticated layout tailored for business leaders or discerning travelers seeking separate living and working quarters.'
  },
  'Family Suite': {
    price: 26000,
    capacity: 4,
    features: ['Two interconnected bedrooms', 'Kitchenette', 'Private Patio', 'Kid-friendly amenities', 'Smart TV entertainment', 'Mini-bar'],
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800',
    description: 'Generously proportioned space offering premium privacy for family getaways, featuring custom kids layouts and grand view balconies.'
  },
  'Presidential Suite': {
    price: 55000,
    capacity: 4,
    features: ['Panoramic sea views', 'Jacuzzi terrace', 'Dining salon for 6', 'Private study office', 'Exclusive Club Access', 'Airport limousine transfer'],
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=800',
    description: 'The pinnacle of luxury. Host to dignitaries and celebrities, this suite offers magnificent panoramic vistas, refined artworks, and unrivaled grandeur.'
  },
  'Luxury Villa': {
    price: 75000,
    capacity: 6,
    features: ['Private Infinity Pool', 'Direct beach access', 'Personal Chef on request', 'Outdoor dining pavilion', 'Spa massage room', 'Fully loaded kitchen'],
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800',
    description: 'A secluded sanctuary surrounded by tropical gardens, offering a private infinity pool and direct access to white sandy beaches.'
  }
};

// Generate 25 Rooms (numbered 101 to 105, 201 to 205, etc. up to 505)
export const initialRooms: Room[] = [
  // 1st Floor - Deluxe Rooms
  { id: 'r1', roomNumber: '101', type: 'Deluxe Room', pricePerNight: 8500, capacity: 2, features: ROOM_TYPES_INFO['Deluxe Room'].features, status: 'Available', image: ROOM_TYPES_INFO['Deluxe Room'].image, description: ROOM_TYPES_INFO['Deluxe Room'].description },
  { id: 'r2', roomNumber: '102', type: 'Deluxe Room', pricePerNight: 8500, capacity: 2, features: ROOM_TYPES_INFO['Deluxe Room'].features, status: 'Occupied', image: ROOM_TYPES_INFO['Deluxe Room'].image, description: ROOM_TYPES_INFO['Deluxe Room'].description },
  { id: 'r3', roomNumber: '103', type: 'Deluxe Room', pricePerNight: 8500, capacity: 2, features: ROOM_TYPES_INFO['Deluxe Room'].features, status: 'Available', image: ROOM_TYPES_INFO['Deluxe Room'].image, description: ROOM_TYPES_INFO['Deluxe Room'].description },
  { id: 'r4', roomNumber: '104', type: 'Deluxe Room', pricePerNight: 8500, capacity: 2, features: ROOM_TYPES_INFO['Deluxe Room'].features, status: 'Maintenance', image: ROOM_TYPES_INFO['Deluxe Room'].image, description: ROOM_TYPES_INFO['Deluxe Room'].description },
  { id: 'r5', roomNumber: '105', type: 'Deluxe Room', pricePerNight: 8500, capacity: 2, features: ROOM_TYPES_INFO['Deluxe Room'].features, status: 'Available', image: ROOM_TYPES_INFO['Deluxe Room'].image, description: ROOM_TYPES_INFO['Deluxe Room'].description },
  
  // 2nd Floor - Deluxe Rooms & Executive Suites
  { id: 'r6', roomNumber: '201', type: 'Deluxe Room', pricePerNight: 8500, capacity: 2, features: ROOM_TYPES_INFO['Deluxe Room'].features, status: 'Available', image: ROOM_TYPES_INFO['Deluxe Room'].image, description: ROOM_TYPES_INFO['Deluxe Room'].description },
  { id: 'r7', roomNumber: '202', type: 'Deluxe Room', pricePerNight: 8500, capacity: 2, features: ROOM_TYPES_INFO['Deluxe Room'].features, status: 'Occupied', image: ROOM_TYPES_INFO['Deluxe Room'].image, description: ROOM_TYPES_INFO['Deluxe Room'].description },
  { id: 'r8', roomNumber: '203', type: 'Executive Suite', pricePerNight: 18000, capacity: 3, features: ROOM_TYPES_INFO['Executive Suite'].features, status: 'Available', image: ROOM_TYPES_INFO['Executive Suite'].image, description: ROOM_TYPES_INFO['Executive Suite'].description },
  { id: 'r9', roomNumber: '204', type: 'Executive Suite', pricePerNight: 18000, capacity: 3, features: ROOM_TYPES_INFO['Executive Suite'].features, status: 'Occupied', image: ROOM_TYPES_INFO['Executive Suite'].image, description: ROOM_TYPES_INFO['Executive Suite'].description },
  { id: 'r10', roomNumber: '205', type: 'Executive Suite', pricePerNight: 18000, capacity: 3, features: ROOM_TYPES_INFO['Executive Suite'].features, status: 'Available', image: ROOM_TYPES_INFO['Executive Suite'].image, description: ROOM_TYPES_INFO['Executive Suite'].description },

  // 3rd Floor - Executive Suites & Family Suites
  { id: 'r11', roomNumber: '301', type: 'Executive Suite', pricePerNight: 18000, capacity: 3, features: ROOM_TYPES_INFO['Executive Suite'].features, status: 'Available', image: ROOM_TYPES_INFO['Executive Suite'].image, description: ROOM_TYPES_INFO['Executive Suite'].description },
  { id: 'r12', roomNumber: '302', type: 'Executive Suite', pricePerNight: 18000, capacity: 3, features: ROOM_TYPES_INFO['Executive Suite'].features, status: 'Occupied', image: ROOM_TYPES_INFO['Executive Suite'].image, description: ROOM_TYPES_INFO['Executive Suite'].description },
  { id: 'r13', roomNumber: '303', type: 'Family Suite', pricePerNight: 26000, capacity: 4, features: ROOM_TYPES_INFO['Family Suite'].features, status: 'Available', image: ROOM_TYPES_INFO['Family Suite'].image, description: ROOM_TYPES_INFO['Family Suite'].description },
  { id: 'r14', roomNumber: '304', type: 'Family Suite', pricePerNight: 26000, capacity: 4, features: ROOM_TYPES_INFO['Family Suite'].features, status: 'Occupied', image: ROOM_TYPES_INFO['Family Suite'].image, description: ROOM_TYPES_INFO['Family Suite'].description },
  { id: 'r15', roomNumber: '305', type: 'Family Suite', pricePerNight: 26000, capacity: 4, features: ROOM_TYPES_INFO['Family Suite'].features, status: 'Available', image: ROOM_TYPES_INFO['Family Suite'].image, description: ROOM_TYPES_INFO['Family Suite'].description },

  // 4th Floor - Family Suites & Presidential Suites
  { id: 'r16', roomNumber: '401', type: 'Family Suite', pricePerNight: 26000, capacity: 4, features: ROOM_TYPES_INFO['Family Suite'].features, status: 'Available', image: ROOM_TYPES_INFO['Family Suite'].image, description: ROOM_TYPES_INFO['Family Suite'].description },
  { id: 'r17', roomNumber: '402', type: 'Family Suite', pricePerNight: 26000, capacity: 4, features: ROOM_TYPES_INFO['Family Suite'].features, status: 'Occupied', image: ROOM_TYPES_INFO['Family Suite'].image, description: ROOM_TYPES_INFO['Family Suite'].description },
  { id: 'r18', roomNumber: '403', type: 'Presidential Suite', pricePerNight: 55000, capacity: 4, features: ROOM_TYPES_INFO['Presidential Suite'].features, status: 'Available', image: ROOM_TYPES_INFO['Presidential Suite'].image, description: ROOM_TYPES_INFO['Presidential Suite'].description },
  { id: 'r19', roomNumber: '404', type: 'Presidential Suite', pricePerNight: 55000, capacity: 4, features: ROOM_TYPES_INFO['Presidential Suite'].features, status: 'Occupied', image: ROOM_TYPES_INFO['Presidential Suite'].image, description: ROOM_TYPES_INFO['Presidential Suite'].description },
  { id: 'r20', roomNumber: '405', type: 'Presidential Suite', pricePerNight: 55000, capacity: 4, features: ROOM_TYPES_INFO['Presidential Suite'].features, status: 'Maintenance', image: ROOM_TYPES_INFO['Presidential Suite'].image, description: ROOM_TYPES_INFO['Presidential Suite'].description },

  // 5th Floor - Luxury Villas (Exclusive Beachfront)
  { id: 'r21', roomNumber: '501', type: 'Luxury Villa', pricePerNight: 75000, capacity: 6, features: ROOM_TYPES_INFO['Luxury Villa'].features, status: 'Available', image: ROOM_TYPES_INFO['Luxury Villa'].image, description: ROOM_TYPES_INFO['Luxury Villa'].description },
  { id: 'r22', roomNumber: '502', type: 'Luxury Villa', pricePerNight: 75000, capacity: 6, features: ROOM_TYPES_INFO['Luxury Villa'].features, status: 'Occupied', image: ROOM_TYPES_INFO['Luxury Villa'].image, description: ROOM_TYPES_INFO['Luxury Villa'].description },
  { id: 'r23', roomNumber: '503', type: 'Luxury Villa', pricePerNight: 75000, capacity: 6, features: ROOM_TYPES_INFO['Luxury Villa'].features, status: 'Available', image: ROOM_TYPES_INFO['Luxury Villa'].image, description: ROOM_TYPES_INFO['Luxury Villa'].description },
  { id: 'r24', roomNumber: '504', type: 'Luxury Villa', pricePerNight: 75000, capacity: 6, features: ROOM_TYPES_INFO['Luxury Villa'].features, status: 'Available', image: ROOM_TYPES_INFO['Luxury Villa'].image, description: ROOM_TYPES_INFO['Luxury Villa'].description },
  { id: 'r25', roomNumber: '505', type: 'Luxury Villa', pricePerNight: 75000, capacity: 6, features: ROOM_TYPES_INFO['Luxury Villa'].features, status: 'Occupied', image: ROOM_TYPES_INFO['Luxury Villa'].image, description: ROOM_TYPES_INFO['Luxury Villa'].description }
];

// 50 Guests with profiles
export const mockGuests: Guest[] = [
  { id: 'g1', name: 'Vikram Aditya Birla', email: 'vikram.birla@corporate.in', phone: '+91 98765 43210', loyaltyStatus: 'Platinum', totalSpend: 545000, bookingsCount: 8, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150' },
  { id: 'g2', name: 'Aishwarya Sen', email: 'aishwarya.sen@luxurytravel.com', phone: '+91 99123 45678', loyaltyStatus: 'Gold', totalSpend: 310000, bookingsCount: 5, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150' },
  { id: 'g3', name: 'Charles Montgomery', email: 'c.montgomery@windsor.uk', phone: '+44 7911 123456', loyaltyStatus: 'Platinum', totalSpend: 820000, bookingsCount: 4, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150' },
  { id: 'g4', name: 'Priya Nair', email: 'priya.nair@techventures.co', phone: '+91 98888 77777', loyaltyStatus: 'Silver', totalSpend: 95000, bookingsCount: 3, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150' },
  { id: 'g5', name: 'Rajesh Malhotra', email: 'malhotra.rajesh@steelcorp.in', phone: '+91 91234 98765', loyaltyStatus: 'Gold', totalSpend: 240000, bookingsCount: 6, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150' },
  { id: 'g6', name: 'Elena Rostova', email: 'elena.ros@artgallery.eu', phone: '+33 6 1234 5678', loyaltyStatus: 'Silver', totalSpend: 75000, bookingsCount: 2, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150' },
  { id: 'g7', name: 'Ananya Deshmukh', email: 'ananya.d@creativemedia.com', phone: '+91 96543 21098', loyaltyStatus: 'Gold', totalSpend: 154000, bookingsCount: 4, avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150' },
  { id: 'g8', name: 'David Lee', email: 'david.lee@venturecapital.sg', phone: '+65 9123 4567', loyaltyStatus: 'Platinum', totalSpend: 620000, bookingsCount: 5, avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150' },
  { id: 'g9', name: 'Devendra Jhajharia', email: 'dev.jhajharia@sports.in', phone: '+91 97777 66666', loyaltyStatus: 'Silver', totalSpend: 51000, bookingsCount: 2, avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=150' },
  { id: 'g10', name: 'Sameer Kapoor', email: 'sameer@kapoorfilms.com', phone: '+91 98200 12345', loyaltyStatus: 'Platinum', totalSpend: 470000, bookingsCount: 7, avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=150' }
];

// Add 40 remaining generic guests to reach 50
for (let i = 11; i <= 50; i++) {
  const names = [
    'Rohan Gupta', 'Karan Johar', 'Neha Sharma', 'Kabir Bedi', 'Siddharth Roy',
    'Tara Sutaria', 'Kiara Advani', 'Varun Dhawan', 'Alia Bhatt', 'Ranbir Kapoor',
    'Ishaan Khatter', 'Janhavi Kapoor', 'Kriti Sanon', 'Aditya Roy', 'Shraddha Kapoor',
    'John Smith', 'Sarah Jenkins', 'Takashi Miike', 'Yuki Tanaka', 'Fatima Al Sayed',
    'Michael Chang', 'Robert Downey', 'Scarlett Johansson', 'Chris Hemsworth', 'Emma Watson',
    'Daniel Radcliffe', 'Rupert Grint', 'Tom Riddle', 'Harry Potter', 'Hermione Granger',
    'Arthur Pendragon', 'Guinevere Le Fay', 'Lancelot du Lac', 'Gawain Orkney', 'Merlin Ambrosius',
    'Bruce Wayne', 'Clark Kent', 'Diana Prince', 'Barry Allen', 'Hal Jordan'
  ];
  const emailDomains = ['gmail.com', 'outlook.com', 'yahoo.com', 'icloud.com', 'resort.com'];
  const name = names[i - 11] || `Guest User ${i}`;
  const email = `${name.toLowerCase().replace(/\s+/g, '.')}@${emailDomains[i % emailDomains.length]}`;
  const phone = `+91 9${Math.floor(100000000 + Math.random() * 900000000)}`;
  const statuses: ('Silver' | 'Gold' | 'Platinum')[] = ['Silver', 'Gold', 'Platinum'];
  const loyaltyStatus = statuses[i % 3];
  const bookingsCount = Math.floor(1 + Math.random() * 6);
  const totalSpend = bookingsCount * (8000 + Math.floor(Math.random() * 20000));
  
  mockGuests.push({
    id: `g${i}`,
    name,
    email,
    phone,
    loyaltyStatus,
    totalSpend,
    bookingsCount,
    avatar: `https://images.unsplash.com/photo-${1500000000000 + i * 100000}?q=80&w=150&fit=crop`
  });
}

// Generate 100 bookings distributed across May (Checked Out), June (Checked In/Confirmed), July (Confirmed/Pending)
export const initialBookings: Booking[] = [];

// Helper to format dates relative to 2026-06-12 (Current mock time)
const getDateOffset = (days: number): string => {
  const base = new Date('2026-06-12');
  base.setDate(base.getDate() + days);
  return base.toISOString().split('T')[0];
};

// 1. May Bookings (Checked Out - 35 bookings)
for (let i = 1; i <= 35; i++) {
  const guest = mockGuests[(i - 1) % mockGuests.length];
  const room = initialRooms[(i + 2) % initialRooms.length];
  const checkInOffset = -45 + (i * 1.2);
  const duration = Math.floor(2 + (i % 4));
  const checkIn = getDateOffset(checkInOffset);
  const checkOut = getDateOffset(checkInOffset + duration);
  const total = room.pricePerNight * duration;
  const bookingId = `AURA-2026-${1000 + i}`;
  
  initialBookings.push({
    id: `b${i}`,
    bookingId,
    guestName: guest.name,
    guestEmail: guest.email,
    guestPhone: guest.phone,
    roomId: room.id,
    roomNumber: room.roomNumber,
    roomType: room.type,
    checkIn,
    checkOut,
    guestsCount: Math.floor(1 + (i % room.capacity)),
    totalPrice: total,
    status: 'Checked Out',
    paymentStatus: 'Paid',
    paymentMethod: i % 3 === 0 ? 'Bank Transfer' : i % 2 === 0 ? 'Cash' : 'Credit Card',
    createdAt: getDateOffset(checkInOffset - 5),
    specialRequests: i % 5 === 0 ? 'Require allergen-free pillows.' : undefined
  });
}

// 2. June Bookings - Past to Present (Checked In - 16 bookings)
// Active guests currently in rooms
for (let i = 36; i <= 51; i++) {
  const guest = mockGuests[(i - 1) % mockGuests.length];
  const room = initialRooms[(i - 36) % initialRooms.length]; // Distribute directly to rooms
  const checkInOffset = -3 - (i % 3);
  const checkOutOffset = 2 + (i % 4);
  const checkIn = getDateOffset(checkInOffset);
  const checkOut = getDateOffset(checkOutOffset);
  const duration = Math.floor((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24));
  const total = room.pricePerNight * duration;
  const bookingId = `AURA-2026-${1000 + i}`;
  
  initialBookings.push({
    id: `b${i}`,
    bookingId,
    guestName: guest.name,
    guestEmail: guest.email,
    guestPhone: guest.phone,
    roomId: room.id,
    roomNumber: room.roomNumber,
    roomType: room.type,
    checkIn,
    checkOut,
    guestsCount: Math.min(room.capacity, Math.floor(1 + (i % 3))),
    totalPrice: total,
    status: 'Checked In',
    paymentStatus: i % 4 === 0 ? 'Pending' : 'Paid',
    paymentMethod: i % 2 === 0 ? 'Credit Card' : 'Cash',
    createdAt: getDateOffset(checkInOffset - 10)
  });
  
  // Set room status to Occupied in the room array to match
  const rIdx = initialRooms.findIndex(r => r.id === room.id);
  if (rIdx !== -1) {
    initialRooms[rIdx].status = 'Occupied';
  }
}

// 3. June Bookings - Future (Confirmed - 20 bookings)
for (let i = 61; i <= 80; i++) {
  const guest = mockGuests[(i - 1) % mockGuests.length];
  // Assign to available rooms
  const room = initialRooms.find(r => r.status === 'Available' || r.id === initialRooms[i % initialRooms.length].id) || initialRooms[0];
  const checkInOffset = 1 + (i % 12);
  const duration = Math.floor(2 + (i % 3));
  const checkIn = getDateOffset(checkInOffset);
  const checkOut = getDateOffset(checkInOffset + duration);
  const total = room.pricePerNight * duration;
  const bookingId = `AURA-2026-${1000 + i}`;
  
  initialBookings.push({
    id: `b${i}`,
    bookingId,
    guestName: guest.name,
    guestEmail: guest.email,
    guestPhone: guest.phone,
    roomId: room.id,
    roomNumber: room.roomNumber,
    roomType: room.type,
    checkIn,
    checkOut,
    guestsCount: Math.min(room.capacity, Math.floor(1 + (i % 2))),
    totalPrice: total,
    status: 'Confirmed',
    paymentStatus: i % 3 === 0 ? 'Pending' : 'Paid',
    paymentMethod: 'Credit Card',
    createdAt: getDateOffset(-5)
  });
}

// 4. July Bookings (Pending & Cancelled & Confirmed - 20 bookings)
for (let i = 81; i <= 100; i++) {
  const guest = mockGuests[(i - 1) % mockGuests.length];
  const room = initialRooms[(i - 81) % initialRooms.length];
  const checkInOffset = 20 + ((i - 81) * 1.5);
  const duration = Math.floor(1 + (i % 5));
  const checkIn = getDateOffset(checkInOffset);
  const checkOut = getDateOffset(checkInOffset + duration);
  const total = room.pricePerNight * duration;
  const bookingId = `AURA-2026-${1000 + i}`;
  
  let status: Booking['status'] = 'Confirmed';
  let paymentStatus: Booking['paymentStatus'] = 'Paid';
  
  if (i % 4 === 0) {
    status = 'Cancelled';
    paymentStatus = 'Refunded';
  } else if (i % 3 === 0) {
    status = 'Pending';
    paymentStatus = 'Pending';
  }
  
  initialBookings.push({
    id: `b${i}`,
    bookingId,
    guestName: guest.name,
    guestEmail: guest.email,
    guestPhone: guest.phone,
    roomId: room.id,
    roomNumber: room.roomNumber,
    roomType: room.type,
    checkIn,
    checkOut,
    guestsCount: Math.min(room.capacity, Math.floor(2)),
    totalPrice: total,
    status,
    paymentStatus,
    paymentMethod: i % 2 === 0 ? 'Credit Card' : 'Bank Transfer',
    createdAt: getDateOffset(-3)
  });
}

// Ensure at least some rooms remain Available or Maintenance for visual display
initialRooms[3].status = 'Maintenance';
initialRooms[19].status = 'Maintenance';

// Testimonials data
export const testimonials = [
  {
    id: 1,
    name: 'Rajiv & Meera Sethi',
    role: 'Leisure Guests',
    rating: 5,
    comment: 'Our stay at AuraStay was nothing short of magical. The Luxury Villa beachfront pool offered stunning sunsets that rivaled the Maldives. Exceptional, personalized butler service.',
    location: 'Mumbai, India'
  },
  {
    id: 2,
    name: 'Sarah Peterson',
    role: 'Travel Journalist',
    rating: 5,
    comment: 'The attention to detail, premium glassmorphism architecture, and fine-dining experiences at the resort are world-class. AuraStay has set a new benchmark for boutique hospitality.',
    location: 'New York, USA'
  },
  {
    id: 3,
    name: 'Aditya & Neha Goel',
    role: 'Honeymooners',
    rating: 5,
    comment: 'We booked the Presidential Suite for our honeymoon. The terrace jacuzzi, 360-degree sea views, and candlelit beach dinners arranged by the concierge were unforgettable. Will return!',
    location: 'New Delhi, India'
  }
];

// Gallery Images
export const galleryImages = [
  { url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800', title: 'Luxury Ocean Villa' },
  { url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=800', title: 'Infinity Pool Bar' },
  { url: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=800', title: 'Soma Spa Center' },
  { url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800', title: 'Lumiere Fine Dining' },
  { url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=800', title: 'Aura Grand Lobby' },
  { url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800', title: 'Sunset Deck Pavilion' }
];

// Monthly Revenue Analytics (Last 12 Months)
export const monthlyRevenueData = [
  { month: 'Jul 25', revenue: 4200000, bookings: 140, occupancy: 72 },
  { month: 'Aug 25', revenue: 3800000, bookings: 125, occupancy: 65 },
  { month: 'Sep 25', revenue: 4500000, bookings: 150, occupancy: 78 },
  { month: 'Oct 25', revenue: 5800000, bookings: 190, occupancy: 85 },
  { month: 'Nov 25', revenue: 7200000, bookings: 220, occupancy: 90 },
  { month: 'Dec 25', revenue: 9800000, bookings: 290, occupancy: 96 },
  { month: 'Jan 26', revenue: 8500000, bookings: 250, occupancy: 92 },
  { month: 'Feb 26', revenue: 7900000, bookings: 230, occupancy: 88 },
  { month: 'Mar 26', revenue: 6400000, bookings: 180, occupancy: 80 },
  { month: 'Apr 26', revenue: 5200000, bookings: 160, occupancy: 74 },
  { month: 'May 26', revenue: 6900000, bookings: 205, occupancy: 82 },
  { month: 'Jun 26', revenue: 8935000, bookings: 260, occupancy: 89 }
];

// Booking Source Data
export const bookingSourceData = [
  { name: 'Direct Website', value: 45, fill: '#D4AF37' },
  { name: 'OTAs (Booking/Agoda)', value: 25, fill: '#8D9FB1' },
  { name: 'Travel Agents', value: 18, fill: '#4E6985' },
  { name: 'Walk-ins', value: 12, fill: '#293D52' }
];

// Room Popularity
export const roomPopularityData = [
  { name: 'Deluxe Room', value: 42 },
  { name: 'Executive Suite', value: 28 },
  { name: 'Family Suite', value: 15 },
  { name: 'Presidential Suite', value: 7 },
  { name: 'Luxury Villa', value: 8 }
];
