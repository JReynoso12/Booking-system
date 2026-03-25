import { User, Property, Booking, UserRole, PropertyType, BookingStatus } from "./types";

// Helper to create dates
const daysFromNow = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
};

// Mock Users
export const mockUsers: User[] = [
  {
    id: "admin-1",
    email: "admin@bookingsystem.com",
    name: "System Admin",
    role: "admin",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    phone: "+63 912 345 6789",
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "host-1",
    email: "maria@example.com",
    name: "Maria Santos",
    role: "host",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    phone: "+63 917 123 4567",
    createdAt: new Date("2024-01-15"),
    hostProfile: {
      bio: "Superhost with 5 years of experience. I love meeting travelers from around the world!",
      responseRate: 98,
      responseTime: "within an hour",
      propertiesCount: 3,
    },
  },
  {
    id: "host-2",
    email: "john@example.com",
    name: "John Reyes",
    role: "host",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    phone: "+63 918 987 6543",
    createdAt: new Date("2024-02-01"),
    hostProfile: {
      bio: "Beachfront property owner. Enjoy the sunset every day!",
      responseRate: 95,
      responseTime: "within a few hours",
      propertiesCount: 2,
    },
  },
  {
    id: "guest-1",
    email: "anna@example.com",
    name: "Anna Cruz",
    role: "guest",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    phone: "+63 919 456 7890",
    createdAt: new Date("2024-02-15"),
  },
  {
    id: "guest-2",
    email: "carlos@example.com",
    name: "Carlos Mendoza",
    role: "guest",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    phone: "+63 920 123 7890",
    createdAt: new Date("2024-03-01"),
  },
  {
    id: "guest-3",
    email: "sarah@example.com",
    name: "Sarah Lim",
    role: "guest",
    createdAt: new Date("2024-03-10"),
  },
];

// Mock Properties
export const mockProperties: Property[] = [
  {
    id: "prop-1",
    hostId: "host-1",
    title: "Cozy Modern Studio in Makati CBD",
    description: "Experience urban living at its finest in this beautifully designed studio apartment. Located in the heart of Makati's Central Business District, this space offers modern amenities, stunning city views, and easy access to top restaurants, shopping centers, and nightlife. Perfect for business travelers and tourists alike.",
    type: "entire_place",
    location: {
      address: "123 Ayala Avenue",
      city: "Makati",
      state: "Metro Manila",
      country: "Philippines",
      zipCode: "1226",
    },
    pricePerNight: 2500,
    cleaningFee: 500,
    serviceFee: 300,
    maxGuests: 2,
    bedrooms: 1,
    beds: 1,
    bathrooms: 1,
    amenities: ["WiFi", "Air Conditioning", "Kitchen", "Washer", "TV", "Pool", "Gym", "Elevator", "Doorman"],
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
    ],
    rating: 4.92,
    reviewCount: 127,
    isAvailable: true,
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-03-01"),
    blockedDates: [daysFromNow(5), daysFromNow(6), daysFromNow(15), daysFromNow(16), daysFromNow(17)],
  },
  {
    id: "prop-2",
    hostId: "host-1",
    title: "Luxury Condo with Manila Bay View",
    description: "Wake up to breathtaking views of Manila Bay in this luxurious condominium. Featuring floor-to-ceiling windows, premium finishes, and resort-style amenities. Located in Mall of Asia Complex with direct access to the mall, IMAX theater, and seaside dining.",
    type: "entire_place",
    location: {
      address: "456 Seaside Blvd",
      city: "Pasay",
      state: "Metro Manila",
      country: "Philippines",
      zipCode: "1300",
    },
    pricePerNight: 3500,
    cleaningFee: 600,
    serviceFee: 400,
    maxGuests: 4,
    bedrooms: 2,
    beds: 2,
    bathrooms: 2,
    amenities: ["WiFi", "Air Conditioning", "Kitchen", "TV", "Pool", "Gym", "Parking", "Ocean View", "Balcony"],
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
    ],
    rating: 4.85,
    reviewCount: 89,
    isAvailable: true,
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-03-05"),
    blockedDates: [daysFromNow(8), daysFromNow(9)],
  },
  {
    id: "prop-3",
    hostId: "host-2",
    title: "Beachfront Villa in Boracay",
    description: "Your own private paradise! This stunning beachfront villa offers direct access to Boracay's world-famous White Beach. With traditional Filipino architecture, modern amenities, and a private pool, this is the ultimate tropical getaway.",
    type: "entire_place",
    location: {
      address: "White Beach Path",
      city: "Boracay",
      state: "Aklan",
      country: "Philippines",
      zipCode: "5608",
    },
    pricePerNight: 8000,
    cleaningFee: 1000,
    serviceFee: 800,
    maxGuests: 8,
    bedrooms: 3,
    beds: 4,
    bathrooms: 3,
    amenities: ["WiFi", "Air Conditioning", "Kitchen", "Private Pool", "Beachfront", "BBQ", "Parking", "Garden"],
    images: [
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
    ],
    rating: 4.97,
    reviewCount: 45,
    isAvailable: true,
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-02-20"),
    blockedDates: [daysFromNow(20), daysFromNow(21), daysFromNow(22)],
  },
  {
    id: "prop-4",
    hostId: "host-2",
    title: "Mountain Retreat in Baguio",
    description: "Escape the heat in this charming cabin nestled in the mountains of Baguio. Enjoy cool breezes, pine tree views, and a cozy fireplace. Perfect for couples seeking a romantic getaway or families wanting to experience the City of Pines.",
    type: "entire_place",
    location: {
      address: "789 Camp John Hay",
      city: "Baguio",
      state: "Benguet",
      country: "Philippines",
      zipCode: "2600",
    },
    pricePerNight: 3200,
    cleaningFee: 400,
    serviceFee: 300,
    maxGuests: 6,
    bedrooms: 2,
    beds: 3,
    bathrooms: 1,
    amenities: ["WiFi", "Fireplace", "Kitchen", "Garden", "Parking", "Mountain View", "Heating"],
    images: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800",
      "https://images.unsplash.com/photo-1449158743715-0c3b6b3885f2?w=800",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800",
    ],
    rating: 4.78,
    reviewCount: 62,
    isAvailable: true,
    createdAt: new Date("2024-02-10"),
    updatedAt: new Date("2024-03-08"),
    blockedDates: [],
  },
  {
    id: "prop-5",
    hostId: "host-1",
    title: "Private Room in BGC Townhouse",
    description: "Stay in the trendy Bonifacio Global City! This private room in a modern townhouse offers comfort and convenience. Walking distance to High Street, Mind Museum, and numerous cafes and restaurants. Shared living spaces with friendly host.",
    type: "private_room",
    location: {
      address: "321 9th Avenue",
      city: "Taguig",
      state: "Metro Manila",
      country: "Philippines",
      zipCode: "1634",
    },
    pricePerNight: 1200,
    cleaningFee: 200,
    serviceFee: 150,
    maxGuests: 1,
    bedrooms: 1,
    beds: 1,
    bathrooms: 1,
    amenities: ["WiFi", "Air Conditioning", "Shared Kitchen", "TV", "Workspace"],
    images: [
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800",
    ],
    rating: 4.65,
    reviewCount: 34,
    isAvailable: true,
    createdAt: new Date("2024-02-25"),
    updatedAt: new Date("2024-03-10"),
    blockedDates: [daysFromNow(3), daysFromNow(4)],
  },
  {
    id: "prop-6",
    hostId: "host-2",
    title: "Palawan Island Hopping Base",
    description: "Perfect home base for your Palawan adventure! This charming apartment in Puerto Princesa is minutes from the airport and tour operators. Tour packages available for Underground River and island hopping. Fully equipped for extended stays.",
    type: "entire_place",
    location: {
      address: "456 Rizal Avenue",
      city: "Puerto Princesa",
      state: "Palawan",
      country: "Philippines",
      zipCode: "5300",
    },
    pricePerNight: 1800,
    cleaningFee: 300,
    serviceFee: 200,
    maxGuests: 3,
    bedrooms: 1,
    beds: 2,
    bathrooms: 1,
    amenities: ["WiFi", "Air Conditioning", "Kitchen", "Washer", "Tour Assistance", "Airport Pickup"],
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    ],
    rating: 4.88,
    reviewCount: 56,
    isAvailable: true,
    createdAt: new Date("2024-01-30"),
    updatedAt: new Date("2024-03-12"),
    blockedDates: [],
  },
];

// Mock Bookings
export const mockBookings: Booking[] = [
  {
    id: "booking-1",
    propertyId: "prop-1",
    guestId: "guest-1",
    hostId: "host-1",
    checkIn: daysFromNow(-5),
    checkOut: daysFromNow(-2),
    guests: { adults: 2, children: 0, infants: 0 },
    nights: 3,
    pricePerNight: 2500,
    cleaningFee: 500,
    serviceFee: 300,
    totalPrice: 8800,
    status: "completed",
    paymentStatus: "paid",
    paymentMethod: "gcash",
    guestMessage: "Looking forward to our stay!",
    createdAt: daysFromNow(-10),
    updatedAt: daysFromNow(-5),
  },
  {
    id: "booking-2",
    propertyId: "prop-3",
    guestId: "guest-1",
    hostId: "host-2",
    checkIn: daysFromNow(10),
    checkOut: daysFromNow(15),
    guests: { adults: 4, children: 2, infants: 0 },
    nights: 5,
    pricePerNight: 8000,
    cleaningFee: 1000,
    serviceFee: 800,
    totalPrice: 42800,
    status: "confirmed",
    paymentStatus: "paid",
    paymentMethod: "credit_card",
    guestMessage: "Celebrating our anniversary!",
    createdAt: daysFromNow(-3),
    updatedAt: daysFromNow(-3),
  },
  {
    id: "booking-3",
    propertyId: "prop-2",
    guestId: "guest-2",
    hostId: "host-1",
    checkIn: daysFromNow(7),
    checkOut: daysFromNow(9),
    guests: { adults: 2, children: 0, infants: 0 },
    nights: 2,
    pricePerNight: 3500,
    cleaningFee: 600,
    serviceFee: 400,
    totalPrice: 8000,
    status: "confirmed",
    paymentStatus: "pending",
    guestMessage: "Business trip accommodation",
    createdAt: daysFromNow(-2),
    updatedAt: daysFromNow(-2),
  },
  {
    id: "booking-4",
    propertyId: "prop-5",
    guestId: "guest-3",
    hostId: "host-1",
    checkIn: daysFromNow(3),
    checkOut: daysFromNow(5),
    guests: { adults: 1, children: 0, infants: 0 },
    nights: 2,
    pricePerNight: 1200,
    cleaningFee: 200,
    serviceFee: 150,
    totalPrice: 2750,
    status: "pending",
    paymentStatus: "pending",
    createdAt: daysFromNow(-1),
    updatedAt: daysFromNow(-1),
  },
  {
    id: "booking-5",
    propertyId: "prop-4",
    guestId: "guest-2",
    hostId: "host-2",
    checkIn: daysFromNow(-15),
    checkOut: daysFromNow(-10),
    guests: { adults: 4, children: 2, infants: 0 },
    nights: 5,
    pricePerNight: 3200,
    cleaningFee: 400,
    serviceFee: 300,
    totalPrice: 17100,
    status: "cancelled",
    paymentStatus: "refunded",
    paymentMethod: "paypal",
    guestMessage: "Family vacation",
    createdAt: daysFromNow(-30),
    updatedAt: daysFromNow(-20),
  },
];

// Data Access Functions
export const getUserById = (id: string): User | undefined => {
  return mockUsers.find((user) => user.id === id);
};

export const getUserByEmail = (email: string): User | undefined => {
  return mockUsers.find((user) => user.email === email);
};

export const getPropertyById = (id: string): Property | undefined => {
  return mockProperties.find((prop) => prop.id === id);
};

export const getPropertiesByHostId = (hostId: string): Property[] => {
  return mockProperties.filter((prop) => prop.hostId === hostId);
};

export const getAllProperties = (): Property[] => {
  return mockProperties.filter((prop) => prop.isAvailable);
};

export const getBookingById = (id: string): Booking | undefined => {
  const booking = mockBookings.find((b) => b.id === id);
  if (booking) {
    booking.property = getPropertyById(booking.propertyId);
    booking.guest = getUserById(booking.guestId);
    booking.host = getUserById(booking.hostId);
  }
  return booking;
};

export const getBookingsByGuestId = (guestId: string): Booking[] => {
  return mockBookings
    .filter((b) => b.guestId === guestId)
    .map((b) => ({
      ...b,
      property: getPropertyById(b.propertyId),
      host: getUserById(b.hostId),
    }));
};

export const getBookingsByHostId = (hostId: string): Booking[] => {
  return mockBookings
    .filter((b) => b.hostId === hostId)
    .map((b) => ({
      ...b,
      property: getPropertyById(b.propertyId),
      guest: getUserById(b.guestId),
    }));
};

export const getBookingsByPropertyId = (propertyId: string): Booking[] => {
  return mockBookings.filter((b) => b.propertyId === propertyId);
};

// Search properties
export const searchProperties = (
  location?: string,
  minPrice?: number,
  maxPrice?: number,
  guests?: number
): Property[] => {
  return mockProperties.filter((prop) => {
    if (!prop.isAvailable) return false;
    if (location && !prop.location.city.toLowerCase().includes(location.toLowerCase())) return false;
    if (minPrice !== undefined && prop.pricePerNight < minPrice) return false;
    if (maxPrice !== undefined && prop.pricePerNight > maxPrice) return false;
    if (guests !== undefined && prop.maxGuests < guests) return false;
    return true;
  });
};

// Simulate creating a booking
export const createBooking = (bookingData: Omit<Booking, "id" | "createdAt" | "updatedAt">): Booking => {
  const newBooking: Booking = {
    ...bookingData,
    id: `booking-${Date.now()}`,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  mockBookings.push(newBooking);
  return newBooking;
};

// Simulate updating a booking
export const updateBookingStatus = (bookingId: string, status: BookingStatus): Booking | undefined => {
  const booking = mockBookings.find((b) => b.id === bookingId);
  if (booking) {
    booking.status = status;
    booking.updatedAt = new Date();
  }
  return booking;
};

// Simulate creating a property
export const createProperty = (propertyData: Omit<Property, "id" | "createdAt" | "updatedAt" | "rating" | "reviewCount">): Property => {
  const newProperty: Property = {
    ...propertyData,
    id: `prop-${Date.now()}`,
    rating: 0,
    reviewCount: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  mockProperties.push(newProperty);
  return newProperty;
};

// Simulate updating a property
export const updateProperty = (propertyId: string, updates: Partial<Property>): Property | undefined => {
  const property = mockProperties.find((p) => p.id === propertyId);
  if (property) {
    Object.assign(property, updates, { updatedAt: new Date() });
  }
  return property;
};

// Simulate deleting a property
export const deleteProperty = (propertyId: string): boolean => {
  const index = mockProperties.findIndex((p) => p.id === propertyId);
  if (index > -1) {
    mockProperties[index].isAvailable = false;
    return true;
  }
  return false;
};

// Check date availability for a property
export const isDateAvailable = (propertyId: string, date: Date): boolean => {
  const property = getPropertyById(propertyId);
  if (!property) return false;
  
  return !property.blockedDates.some(
    (blocked) => blocked.toDateString() === date.toDateString()
  );
};

// Calculate total price
export const calculateBookingPrice = (
  pricePerNight: number,
  nights: number,
  cleaningFee: number,
  serviceFee: number
): number => {
  return pricePerNight * nights + cleaningFee + serviceFee;
};
