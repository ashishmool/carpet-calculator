// Dummy data for Carpet Studio (legacy beauty salon demo data retained for UI)
export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
  category: 'nails' | 'lashes' | 'pedicure' | 'facial' | 'massage';
  image: string;
  icon: string; // Icon name for visual representation
  addons: Addon[];
  popular: boolean;
  staffIds: string[]; // Staff members who can perform this service
}

export interface Addon {
  id: string;
  name: string;
  price: number;
  duration: number;
  description: string;
}

export interface Staff {
  id: string;
  name: string;
  role: 'nail_tech' | 'lash_tech' | 'esthetician' | 'manager';
  specialties: string[];
  rating: number;
  experience: string;
  image: string;
  availability: Availability[];
  serviceIds: string[]; // Services this staff member can perform
}

export interface Availability {
  day: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // Added for authentication testing
  phone: string;
  loyaltyPoints: number;
  membership: 'basic' | 'premium' | 'vip';
  favoriteTechs: string[];
  preferences: {
    notifications: boolean;
    darkMode: boolean;
  };
}

export interface Booking {
  id: string;
  userId: string;
  serviceId: string;
  staffId: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  addons: string[];
  totalPrice: number;
  notes: string;
  duration: number; // Service duration in minutes
}

export interface CalendarSlot {
  id: string;
  staffId: string;
  date: string;
  time: string;
  isAvailable: boolean;
  bookingId?: string;
}

export const services: Service[] = [
  {
    id: '1',
    name: 'Classic Manicure',
    description: 'Basic nail care with polish application',
    price: 2500,
    duration: 45,
    category: 'nails',
    image: '/images/manicure.jpg',
    icon: '💅',
    popular: true,
    staffIds: ['1', '3'],
    addons: [
      {
        id: 'a1',
        name: 'Gel Polish',
        price: 1500,
        duration: 20,
        description: 'Long-lasting gel polish application'
      },
      {
        id: 'a2',
        name: 'Nail Art',
        price: 1000,
        duration: 15,
        description: 'Custom nail art design'
      }
    ]
  },
  {
    id: '2',
    name: 'Gel Manicure',
    description: 'Long-lasting gel polish with nail care',
    price: 3500,
    duration: 60,
    category: 'nails',
    image: '/images/gel-manicure.jpg',
    icon: '💅',
    popular: true,
    staffIds: ['1', '3'],
    addons: [
      {
        id: 'a3',
        name: 'Nail Art',
        price: 1000,
        duration: 15,
        description: 'Custom nail art design'
      },
      {
        id: 'a4',
        name: 'Hand Massage',
        price: 800,
        duration: 10,
        description: 'Relaxing hand massage'
      }
    ]
  },
  {
    id: '3',
    name: 'Classic Pedicure',
    description: 'Foot care with polish application',
    price: 3500,
    duration: 60,
    category: 'pedicure',
    image: '/images/pedicure.jpg',
    icon: '🦶',
    popular: false,
    staffIds: ['3'],
    addons: [
      {
        id: 'a5',
        name: 'Gel Polish',
        price: 1500,
        duration: 20,
        description: 'Long-lasting gel polish'
      },
      {
        id: 'a6',
        name: 'Foot Massage',
        price: 1200,
        duration: 15,
        description: 'Relaxing foot massage'
      }
    ]
  },
  {
    id: '4',
    name: 'Lash Extensions',
    description: 'Individual lash extensions for natural look',
    price: 12000,
    duration: 120,
    category: 'lashes',
    image: '/images/lash-extensions.jpg',
    icon: '👁️',
    popular: true,
    staffIds: ['2'],
    addons: [
      {
        id: 'a7',
        name: 'Lash Lift',
        price: 2500,
        duration: 30,
        description: 'Lash lift and tint'
      }
    ]
  },
  {
    id: '5',
    name: 'Lash Lift & Tint',
    description: 'Natural lash enhancement',
    price: 4500,
    duration: 60,
    category: 'lashes',
    image: '/images/lash-lift.jpg',
    icon: '👁️',
    popular: false,
    staffIds: ['2'],
    addons: []
  },
  {
    id: '6',
    name: 'Facial Treatment',
    description: 'Deep cleansing and moisturizing facial',
    price: 6500,
    duration: 75,
    category: 'facial',
    image: '/images/facial.jpg',
    icon: '✨',
    popular: false,
    staffIds: ['3'],
    addons: [
      {
        id: 'a8',
        name: 'Face Mask',
        price: 1500,
        duration: 20,
        description: 'Custom face mask treatment'
      }
    ]
  }
];

export const staff: Staff[] = [
  {
    id: '1',
    name: 'Ashmita Bishwakarma',
    role: 'nail_tech',
    specialties: ['Gel Manicure', 'Nail Art', 'Classic Manicure'],
    rating: 4.8,
    experience: '5 years',
    image: '/images/staff-priya.jpg',
    serviceIds: ['1', '2'],
    availability: [
      { day: 'monday', startTime: '09:00', endTime: '17:00', isAvailable: true },
      { day: 'tuesday', startTime: '09:00', endTime: '17:00', isAvailable: true },
      { day: 'wednesday', startTime: '09:00', endTime: '17:00', isAvailable: true },
      { day: 'thursday', startTime: '09:00', endTime: '17:00', isAvailable: true },
      { day: 'friday', startTime: '09:00', endTime: '17:00', isAvailable: true },
      { day: 'saturday', startTime: '10:00', endTime: '18:00', isAvailable: true },
      { day: 'sunday', startTime: '10:00', endTime: '16:00', isAvailable: false }
    ]
  },
  {
    id: '2',
    name: 'Shona Bishwakarma',
    role: 'lash_tech',
    specialties: ['Lash Extensions', 'Lash Lift', 'Lash Tinting'],
    rating: 4.9,
    experience: '3 years',
    image: '/images/staff-anjali.jpg',
    serviceIds: ['4', '5'],
    availability: [
      { day: 'monday', startTime: '10:00', endTime: '18:00', isAvailable: true },
      { day: 'tuesday', startTime: '10:00', endTime: '18:00', isAvailable: true },
      { day: 'wednesday', startTime: '10:00', endTime: '18:00', isAvailable: true },
      { day: 'thursday', startTime: '10:00', endTime: '18:00', isAvailable: true },
      { day: 'friday', startTime: '10:00', endTime: '18:00', isAvailable: true },
      { day: 'saturday', startTime: '09:00', endTime: '17:00', isAvailable: true },
      { day: 'sunday', startTime: '10:00', endTime: '16:00', isAvailable: false }
    ]
  },
  {
    id: '3',
    name: 'Sita Thapa',
    role: 'esthetician',
    specialties: ['Facial Treatment', 'Pedicure', 'Massage'],
    rating: 4.7,
    experience: '4 years',
    image: '/images/staff-sita.jpg',
    serviceIds: ['1', '2', '3', '6'],
    availability: [
      { day: 'monday', startTime: '09:00', endTime: '17:00', isAvailable: true },
      { day: 'tuesday', startTime: '09:00', endTime: '17:00', isAvailable: true },
      { day: 'wednesday', startTime: '09:00', endTime: '17:00', isAvailable: true },
      { day: 'thursday', startTime: '09:00', endTime: '17:00', isAvailable: true },
      { day: 'friday', startTime: '09:00', endTime: '17:00', isAvailable: true },
      { day: 'saturday', startTime: '10:00', endTime: '18:00', isAvailable: true },
      { day: 'sunday', startTime: '10:00', endTime: '16:00', isAvailable: false }
    ]
  }
];

export const users: User[] = [
  {
    id: '1',
    name: 'Sushmita Bishwakarma',
    email: 'sushmita@gmail.com',
    password: 'password123', // Added for authentication testing
    phone: '+977-9841234567',
    loyaltyPoints: 450,
    membership: 'premium',
    favoriteTechs: ['1', '2'],
    preferences: {
      notifications: true,
      darkMode: false
    }
  },
  {
    id: '2',
    name: 'Emma Davis',
    email: 'emma@example.com',
    password: 'password456', // Added for authentication testing
    phone: '+977-9847654321',
    loyaltyPoints: 120,
    membership: 'basic',
    favoriteTechs: ['3'],
    preferences: {
      notifications: true,
      darkMode: true
    }
  }
];

// Generate dates for the next week
const generateNextWeekDates = () => {
  const dates = [];
  const today = new Date();
  for (let i = 1; i <= 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    dates.push(date.toISOString().split('T')[0]);
  }
  return dates;
};

const nextWeekDates = generateNextWeekDates();

export const bookings: Booking[] = [
  // Existing bookings for testing availability
  {
    id: '1',
    userId: '1',
    serviceId: '2',
    staffId: '1',
    date: nextWeekDates[0], // Tomorrow
    time: '14:00',
    status: 'confirmed',
    addons: ['a3'],
    totalPrice: 4500,
    notes: 'Prefer light pink color',
    duration: 60
  },
  {
    id: '2',
    userId: '1',
    serviceId: '4',
    staffId: '2',
    date: nextWeekDates[1], // Day after tomorrow
    time: '10:00',
    status: 'confirmed',
    addons: [],
    totalPrice: 12000,
    notes: 'First time getting lash extensions',
    duration: 120
  },
  {
    id: '3',
    userId: '2',
    serviceId: '3',
    staffId: '3',
    date: nextWeekDates[2],
    time: '16:00',
    status: 'confirmed',
    addons: ['a5'],
    totalPrice: 5000,
    notes: '',
    duration: 60
  },
  {
    id: '4',
    userId: '1',
    serviceId: '1',
    staffId: '1',
    date: nextWeekDates[0],
    time: '10:00',
    status: 'confirmed',
    addons: [],
    totalPrice: 2500,
    notes: 'Classic red polish',
    duration: 45
  },
  {
    id: '5',
    userId: '2',
    serviceId: '5',
    staffId: '2',
    date: nextWeekDates[3],
    time: '14:00',
    status: 'confirmed',
    addons: [],
    totalPrice: 4500,
    notes: '',
    duration: 60
  },
  {
    id: '6',
    userId: '2',
    serviceId: '2',
    staffId: '1',
    date: nextWeekDates[4],
    time: '11:00',
    status: 'confirmed',
    addons: ['a3'],
    totalPrice: 4500,
    notes: 'Glitter accent nails',
    duration: 60
  },
  {
    id: '7',
    userId: '1',
    serviceId: '4',
    staffId: '2',
    date: nextWeekDates[4],
    time: '15:00',
    status: 'confirmed',
    addons: [],
    totalPrice: 12000,
    notes: '',
    duration: 120
  },
  {
    id: '8',
    userId: '2',
    serviceId: '1',
    staffId: '1',
    date: nextWeekDates[5],
    time: '09:00',
    status: 'confirmed',
    addons: [],
    totalPrice: 2500,
    notes: '',
    duration: 45
  },
  {
    id: '9',
    userId: '1',
    serviceId: '5',
    staffId: '2',
    date: nextWeekDates[5],
    time: '11:00',
    status: 'confirmed',
    addons: [],
    totalPrice: 4500,
    notes: '',
    duration: 60
  }
];

export const calendarSlots: CalendarSlot[] = [
  // Monday slots
  { id: '1', staffId: '1', date: nextWeekDates[0], time: '09:00', isAvailable: true },
  { id: '2', staffId: '1', date: nextWeekDates[0], time: '10:00', isAvailable: false, bookingId: '4' },
  { id: '3', staffId: '1', date: nextWeekDates[0], time: '11:00', isAvailable: true },
  { id: '4', staffId: '1', date: nextWeekDates[0], time: '12:00', isAvailable: true },
  { id: '5', staffId: '1', date: nextWeekDates[0], time: '13:00', isAvailable: true },
  { id: '6', staffId: '1', date: nextWeekDates[0], time: '14:00', isAvailable: false, bookingId: '1' },
  { id: '7', staffId: '1', date: nextWeekDates[0], time: '15:00', isAvailable: true },
  { id: '8', staffId: '1', date: nextWeekDates[0], time: '16:00', isAvailable: true },
  
  // Tuesday slots
  { id: '9', staffId: '2', date: nextWeekDates[1], time: '09:00', isAvailable: true },
  { id: '10', staffId: '2', date: nextWeekDates[1], time: '10:00', isAvailable: false, bookingId: '2' },
  { id: '11', staffId: '2', date: nextWeekDates[1], time: '11:00', isAvailable: true },
  { id: '12', staffId: '2', date: nextWeekDates[1], time: '12:00', isAvailable: true },
  { id: '13', staffId: '2', date: nextWeekDates[1], time: '13:00', isAvailable: true },
  { id: '14', staffId: '2', date: nextWeekDates[1], time: '14:00', isAvailable: true },
  { id: '15', staffId: '2', date: nextWeekDates[1], time: '15:00', isAvailable: true },
  { id: '16', staffId: '2', date: nextWeekDates[1], time: '16:00', isAvailable: true },
];

export const testimonials = [
  {
    id: '1',
    name: 'Priya Sharma',
    rating: 5,
    comment: 'Amazing service! The nail art was exactly what I wanted. Highly recommend!',
    date: '2024-01-10'
  },
  {
    id: '2',
    name: 'Anjali Patel',
    rating: 5,
    comment: 'Best lash extensions I\'ve ever had. Very professional and clean salon.',
    date: '2024-01-08'
  },
  {
    id: '3',
    name: 'Sita Thapa',
    rating: 4,
    comment: 'Great pedicure service. The staff is very friendly and the salon is beautiful.',
    date: '2024-01-05'
  }
];

export const blogPosts = [
  {
    id: '1',
    title: 'How to Care for Your Gel Manicure',
    excerpt: 'Learn the best practices for maintaining your gel manicure at home...',
    content: 'Full article content here...',
    author: 'Carpet Studio Team',
    date: '2024-01-12',
    image: '/assets/images/ns-1.jpg',
    tags: ['nail care', 'gel manicure', 'tips']
  },
  {
    id: '2',
    title: 'Lash Extension Aftercare Guide',
    excerpt: 'Everything you need to know about caring for your lash extensions...',
    content: 'Full article content here...',
    author: 'Carpet Studio Team',
    date: '2024-01-10',
    image: '/assets/images/ns-2.jpg',
    tags: ['lash extensions', 'aftercare', 'tips']
  },
  {
    id: '3',
    title: 'Top Nail Trends of 2025 You Can Try Now',
    excerpt: 'From chrome finishes to micro-French tips, see what’s trending this season...',
    content: 'Full article content here about seasonal nail trends, color palettes and finishes that last.',
    author: 'Carpet Studio Team',
    date: '2024-12-05',
    image: '/assets/images/ns-3.jpg',
    tags: ['nails', 'trends', 'inspiration']
  },
  {
    id: '4',
    title: 'Classic Vs. Hybrid Lashes: Which Is Best For You?',
    excerpt: 'We compare classic, hybrid, and volume lashes so you can pick your perfect set...',
    content: 'Full article content here comparing lash types, retention, styling and maintenance.',
    author: 'Carpet Studio Team',
    date: '2024-11-18',
    image: '/assets/images/ns-4.jpg',
    tags: ['lashes', 'guide', 'styling']
  },
  {
    id: '5',
    title: 'Cuticle Care 101: Healthier Nails Between Appointments',
    excerpt: 'Small daily habits that keep your nails strong and your manicure fresher for longer...',
    content: 'Full article content with cuticle oil routines, filing tips and product suggestions.',
    author: 'Carpet Studio Team',
    date: '2024-10-02',
    image: '/assets/images/ns-5.jpg',
    tags: ['nail care', 'home care', 'tips']
  },
  {
    id: '6',
    title: 'How To Make Lash Extensions Last Longer',
    excerpt: 'Pro aftercare and sleeping tips to extend your lash fill cycle...',
    content: 'Full article content on cleansing, makeup choices and pillowcase tips for retention.',
    author: 'Carpet Studio Team',
    date: '2024-09-15',
    image: '/assets/images/ns-6.jpg',
    tags: ['lash extensions', 'aftercare', 'retention']
  },
  {
    id: '7',
    title: 'The Ultimate Pre-Appointment Checklist',
    excerpt: 'Arrive prepared for flawless nails and lashes with this quick checklist...',
    content: 'Full article content covering preparation, what to avoid, and timing tips.',
    author: 'Carpet Studio Team',
    date: '2024-08-20',
    image: '/assets/images/ns-hero1.jpg',
    tags: ['checklist', 'nails', 'lashes']
  }
];

export const membershipPlans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 0,
    benefits: ['5% discount on services', 'Birthday special', 'Newsletter access'],
    color: 'bg-pink-100'
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 99,
    benefits: ['15% discount on services', 'Free add-ons', 'Priority booking', 'Monthly gift'],
    color: 'bg-pink-200'
  },
  {
    id: 'vip',
    name: 'VIP',
    price: 199,
    benefits: ['25% discount on services', 'All add-ons included', 'Exclusive events', 'Personal stylist'],
    color: 'bg-pink-300'
  }
];

// Helper functions for booking system
export const getAvailableStaffForService = (serviceId: string): Staff[] => {
  const service = services.find(s => s.id === serviceId);
  if (!service) return [];
  return staff.filter(s => service.staffIds.includes(s.id));
};

export const getServiceById = (serviceId: string): Service | undefined => {
  return services.find(s => s.id === serviceId);
};

export const getStaffById = (staffId: string): Staff | undefined => {
  return staff.find(s => s.id === staffId);
};

export const isStaffAvailable = (staffId: string, date: string, time: string, duration: number): boolean => {
  // Check if staff has any conflicting bookings
  const conflictingBookings = bookings.filter(booking => {
    if (booking.staffId !== staffId || booking.date !== date) return false;
    
    const bookingStart = new Date(`${date}T${booking.time}`);
    const bookingEnd = new Date(bookingStart.getTime() + (booking.duration + 15) * 60000); // +15 min break
    
    const requestedStart = new Date(`${date}T${time}`);
    const requestedEnd = new Date(requestedStart.getTime() + (duration + 15) * 60000); // +15 min break
    
    return bookingStart < requestedEnd && bookingEnd > requestedStart;
  });
  
  return conflictingBookings.length === 0;
};

// Debug: Log exports to verify they're working
console.log('dummyData.ts loaded, exports available:', { 
  users: typeof users, 
  services: typeof services,
  servicesLength: services.length,
  popularServices: services.filter(s => s.popular).length
}); 