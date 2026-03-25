// User Types
export type UserRole = "guest" | "host" | "admin";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  image?: string;
  phone?: string;
  createdAt: Date;
  // Host-specific
  hostProfile?: {
    bio: string;
    responseRate: number;
    responseTime: string;
    propertiesCount: number;
  };
}

// Property Types
export type PropertyType = "entire_place" | "private_room" | "shared_room";

export interface Property {
  id: string;
  hostId: string;
  title: string;
  description: string;
  type: PropertyType;
  location: {
    address: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  pricePerNight: number;
  cleaningFee: number;
  serviceFee: number;
  maxGuests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  amenities: string[];
  images: string[];
  rating: number;
  reviewCount: number;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
  // Availability calendar - dates that are booked
  blockedDates: Date[];
}

// Booking Types
export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";
export type PaymentStatus = "pending" | "paid" | "refunded" | "failed";
export type PaymentMethod = "gcash" | "paypal" | "maya" | "credit_card" | "otc";

export interface Booking {
  id: string;
  propertyId: string;
  guestId: string;
  hostId: string;
  checkIn: Date;
  checkOut: Date;
  guests: {
    adults: number;
    children: number;
    infants: number;
  };
  nights: number;
  pricePerNight: number;
  cleaningFee: number;
  serviceFee: number;
  totalPrice: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  paymentMethod?: PaymentMethod;
  guestMessage?: string;
  createdAt: Date;
  updatedAt: Date;
  // Populated references
  property?: Property;
  guest?: User;
  host?: User;
}

// Review Types
export interface Review {
  id: string;
  propertyId: string;
  bookingId: string;
  guestId: string;
  hostId: string;
  rating: number;
  comment: string;
  hostReply?: string;
  createdAt: Date;
}

// Wishlist Types
export interface Wishlist {
  id: string;
  userId: string;
  name: string;
  properties: string[];
  createdAt: Date;
}

// Search Filters
export interface SearchFilters {
  location?: string;
  checkIn?: Date;
  checkOut?: Date;
  guests?: number;
  minPrice?: number;
  maxPrice?: number;
  propertyType?: PropertyType;
  amenities?: string[];
}
