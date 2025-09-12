// User Profile Settings Types and Interfaces
import { User } from "../../types";

export interface FavoriteProperty {
  id: string;
  title: string;
  address: string;
  price: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  dateAdded: string;
  status: string;
  listingAgent: string;
  lastPriceChange: string | null;
}

export interface FavoritePropertiesProps {
  user?: User;
  onDataChange?: () => void;
}

export interface BillingAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface PaymentMethod {
  id: string;
  type: string;
  cardType: string;
  lastFour: string;
  expiryMonth: number;
  expiryYear: number;
  isDefault: boolean;
  billingAddress: BillingAddress;
}

export interface Subscription {
  id: string;
  plan: string;
  status: string;
  amount: number;
  currency: string;
  interval: string;
  nextBillingDate: string;
  features: string[];
}

export interface BillingHistoryItem {
  id: string;
  date: string;
  description: string;
  amount: number;
  currency: string;
  status: string;
  invoiceUrl?: string;
}

export interface NewCard {
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  cardholderName: string;
  billingAddress: BillingAddress;
}

export interface PaymentMethodsProps {
  user?: User;
}

export interface Search {
  id: string;
  name: string;
  query: string;
  location: string;
  filters: Record<string, any>;
  createdAt: string;
  lastUsed: string;
  notificationEnabled: boolean;
}

export interface SavedSearchesProps {
  user?: User;
}

export interface BusinessProfileProps {
  user?: User;
}

export interface ProfileInformationProps {
  user?: User;
}

export interface BlockedUser {
  id: string;
  name: string;
  email: string;
  reason: string;
  blockedAt: string;
}

export interface PrivacySettings {
  profileVisibility: "public" | "private" | "agents_only";
  showEmail: boolean;
  showPhone: boolean;
  allowMessages: boolean;
  showActivity: boolean;
  dataSharing: boolean;
  marketingEmails: boolean;
  analyticsTracking: boolean;
}

export interface PrivacyControlsProps {
  user?: User;
}

export interface ActivityItem {
  id: string;
  type: string;
  title: string;
  description: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface ActivityHistoryProps {
  user?: User;
}

export interface AccountSettingsProps {
  user?: User;
}
