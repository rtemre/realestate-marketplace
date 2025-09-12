// Common types used across the real estate marketplace application

export interface Agent {
  name?: string;
  avatar?: string;
  phone?: string;
  rating?: number;
  reviewsCount?: number;
}

export interface Property {
  id?: string | number;
  title?: string;
  address?: string;
  price?: number;
  bedrooms?: number;
  bathrooms?: number;
  sqft?: number;
  images?: string[];
  isSaved?: boolean;
  daysOnMarket?: number;
  agent?: Agent;
  propertyType?: string;
  yearBuilt?: number;
  lotSize?: number;
  parkingSpaces?: number;
  mls?: string;
}

export interface User {
  id?: string | number;
  name?: string;
  email?: string;
  avatar?: string;
  phone?: string;
  role?: "buyer" | "seller" | "agent" | "admin";
  isVerified?: boolean;
}

export interface Filters {
  query: string;
  location: string;
  propertyType: string;
  minPrice: string;
  maxPrice: string;
  bedrooms: string;
  bathrooms: string;
  minSqft: string;
  maxSqft: string;
  amenities: string[];
}

export interface PriceRange {
  min: string;
  max: string;
  label: string;
}

export interface Photo {
  id: number;
  url?: string;
  file?: File;
  preview?: string;
}

export interface PropertyFormData {
  title: string;
  description: string;
  price: string;
  location: string;
  propertyType: string;
  bedrooms: string;
  bathrooms: string;
  sqft: string;
  amenities: string[];
  images: Photo[];
}

export interface ListingFormData {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  price: string;
  propertyType: string;
  bedrooms: string;
  bathrooms: string;
  squareFootage: string;
  description: string;
  mlsIntegration: boolean;
}

export interface BusinessData {
  licenseNumber: string;
  licenseState: string;
  licenseExpiry: string;
  brokerageName: string;
  brokerageAddress: string;
  brokeragePhone: string;
  brokerageWebsite: string;
  yearsExperience: string;
  languages: string[];
  certifications: string[];
  specializations: string[];
  serviceAreas: string[];
  commission: string;
  availability: string;
}

export interface PasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface EmailPreferences {
  listingAlerts: boolean;
  priceDrops: boolean;
  newListings: boolean;
  marketReports: boolean;
  promotions: boolean;
}

export interface NotificationSettings {
  showingConfirmations: boolean;
  messageNotifications: boolean;
  leadAlerts: boolean;
  marketingEmails: boolean;
  smsNotifications: boolean;
}
