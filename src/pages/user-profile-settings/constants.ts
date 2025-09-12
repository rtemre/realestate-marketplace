// User Profile Settings Constants

export const mockUser = {
  id: "123",
  role: "agent", // 'buyer', 'seller', 'agent'
  name: "John Smith",
  email: "john.smith@example.com",
  phone: "+1 (555) 123-4567",
  avatar: "/assets/images/profile_default.png",
  bio: "Experienced real estate agent with 10+ years in luxury properties.",
  isVerified: true,
};

export const tabs = [
  {
    id: "profile",
    label: "Profile",
    icon: "User",
    component: "ProfileInformation",
    roles: ["all"],
  },
  {
    id: "account",
    label: "Account Settings",
    icon: "Settings",
    component: "AccountSettings",
    roles: ["all"],
  },
  {
    id: "searches",
    label: "Saved Searches",
    icon: "Search",
    component: "SavedSearches",
    roles: ["buyer"],
  },
  {
    id: "favorites",
    label: "Favorite Properties",
    icon: "Heart",
    component: "FavoriteProperties",
    roles: ["buyer", "seller"],
  },
  {
    id: "business",
    label: "Business Profile",
    icon: "Building2",
    component: "BusinessProfile",
    roles: ["agent"],
  },
  {
    id: "privacy",
    label: "Privacy",
    icon: "Shield",
    component: "PrivacyControls",
    roles: ["all"],
  },
  {
    id: "payments",
    label: "Payment Methods",
    icon: "CreditCard",
    component: "PaymentMethods",
    roles: ["agent"],
  },
  {
    id: "activity",
    label: "Activity History",
    icon: "Clock",
    component: "ActivityHistory",
    roles: ["all"],
  },
];

export const mockSavedSearches = [
  {
    id: 1,
    name: "Downtown Luxury Apartments",
    filters: {
      location: "Downtown",
      propertyType: "apartment",
      minPrice: "500000",
      maxPrice: "2000000",
      bedrooms: "2",
    },
    createdAt: new Date("2024-01-15"),
    lastUsed: new Date("2024-01-20"),
    notificationEnabled: true,
  },
  {
    id: 2,
    name: "Suburban Family Homes",
    filters: {
      location: "Suburbs",
      propertyType: "house",
      minPrice: "300000",
      maxPrice: "800000",
      bedrooms: "3",
      bathrooms: "2",
    },
    createdAt: new Date("2024-01-10"),
    lastUsed: new Date("2024-01-18"),
    notificationEnabled: false,
  },
];

export const mockFavoriteProperties = [
  {
    id: 1,
    title: "Modern Downtown Apartment",
    price: 450000,
    address: "123 Main Street, Downtown",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1200,
    images: [
      "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    addedDate: new Date("2024-01-15"),
    notes: "Perfect location, great amenities",
  },
  {
    id: 2,
    title: "Luxury Suburban House",
    price: 750000,
    address: "456 Oak Avenue, Westfield",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2800,
    images: [
      "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    addedDate: new Date("2024-01-12"),
    notes: "Spacious family home",
  },
];

export const mockBusinessProfile = {
  licenseNumber: "RE123456789",
  licenseState: "NY",
  licenseExpiry: new Date("2025-12-31"),
  brokerageName: "Premier Realty Group",
  brokerageAddress: "789 Business Ave, New York, NY 10001",
  brokeragePhone: "(555) 987-6543",
  brokerageWebsite: "https://premierrealty.com",
  yearsExperience: "10",
  languages: ["English", "Spanish"],
  certifications: ["CRS", "GRI", "SFR"],
  specializations: ["Luxury Homes", "Commercial", "Investment Properties"],
  serviceAreas: ["Manhattan", "Brooklyn", "Queens"],
  commission: "3-5%",
  availability: "Mon-Fri 9AM-6PM",
};

export const mockPrivacySettings = {
  profileVisibility: "public",
  contactInfoVisibility: "agents-only",
  propertyViewsVisibility: "private",
  searchHistoryVisibility: "private",
  marketingEmails: true,
  smsNotifications: false,
  pushNotifications: true,
};

export const mockPaymentMethods = [
  {
    id: 1,
    type: "credit_card",
    last4: "4242",
    brand: "Visa",
    expiryMonth: 12,
    expiryYear: 2025,
    isDefault: true,
  },
  {
    id: 2,
    type: "bank_account",
    last4: "1234",
    bankName: "Chase Bank",
    accountType: "checking",
    isDefault: false,
  },
];

export const mockActivityHistory = [
  {
    id: 1,
    type: "property_view",
    title: "Viewed property",
    description: "123 Main Street, Downtown - 2 bed, 2 bath",
    timestamp: new Date("2024-01-20T10:30:00"),
    icon: "Eye",
  },
  {
    id: 2,
    type: "search",
    title: "Performed search",
    description: "Luxury apartments in Downtown",
    timestamp: new Date("2024-01-20T09:15:00"),
    icon: "Search",
  },
  {
    id: 3,
    type: "contact",
    title: "Contacted agent",
    description: "Sarah Johnson regarding 456 Oak Avenue",
    timestamp: new Date("2024-01-19T14:45:00"),
    icon: "MessageCircle",
  },
  {
    id: 4,
    type: "favorite",
    title: "Added to favorites",
    description: "789 Maple Drive, Uptown",
    timestamp: new Date("2024-01-18T16:20:00"),
    icon: "Heart",
  },
];

export const emailPreferenceLabels = {
  listingAlerts: "New listings matching my searches",
  priceDrops: "Price reductions on saved properties",
  newListings: "New listings in my area",
  marketReports: "Weekly market reports",
  promotions: "Promotional offers and updates",
};

export const notificationSettingLabels = {
  showingConfirmations: "Showing appointment confirmations",
  messageNotifications: "New messages from agents",
  leadAlerts: "New leads and inquiries",
  marketingEmails: "Marketing and promotional emails",
  smsNotifications: "SMS notifications",
};
