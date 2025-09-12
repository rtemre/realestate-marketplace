// UI Components Constants

// Button component constants
export const iconSizeMap = {
  xs: 12,
  sm: 14,
  default: 16,
  lg: 18,
  xl: 20,
  icon: 16,
};

// Checkbox component constants
export const sizeClasses = {
  sm: "h-4 w-4",
  default: "h-4 w-4",
  lg: "h-5 w-5",
};

// Header component constants
export const navigationItems = [
  {
    label: "Search Properties",
    path: "/property-listings",
    icon: "Search",
    roles: ["all"],
  },
  {
    label: "Dashboard",
    path: "/agent-dashboard",
    icon: "LayoutDashboard",
    roles: ["agent"],
  },
];

export const userMenuItems = [
  {
    label: "Profile & Settings",
    path: "/user-profile-settings",
    icon: "User",
  },
  {
    label: "Saved Properties",
    path: "/saved-properties",
    icon: "Heart",
  },
  {
    label: "Sign Out",
    action: "logout",
    icon: "LogOut",
  },
];

// PropertyActionToolbar component constants
export const shareUrls = {
  facebook: (url: string) =>
    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  twitter: (url: string, title: string) =>
    `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  linkedin: (url: string) =>
    `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  email: (url: string, title: string) =>
    `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${title}\n\n${url}`)}`,
  copy: (url: string) => url,
};

// SearchInterface component constants
export const propertyTypes = [
  { value: "", label: "All Types" },
  { value: "house", label: "House" },
  { value: "apartment", label: "Apartment" },
  { value: "condo", label: "Condo" },
  { value: "townhouse", label: "Townhouse" },
  { value: "commercial", label: "Commercial" },
];

export const priceRanges = [
  { value: "", label: "Any Price" },
  { value: "0-200000", label: "Under $200K" },
  { value: "200000-400000", label: "$200K - $400K" },
  { value: "400000-600000", label: "$400K - $600K" },
  { value: "600000-800000", label: "$600K - $800K" },
  { value: "800000-1000000", label: "$800K - $1M" },
  { value: "1000000+", label: "Over $1M" },
];

export const locationSuggestions = [
  "New York, NY",
  "Los Angeles, CA",
  "Chicago, IL",
  "Houston, TX",
  "Phoenix, AZ",
  "Philadelphia, PA",
  "San Antonio, TX",
  "San Diego, CA",
];

// UserAccountMenu component constants
export const roleMap = {
  buyer: "Property Buyer",
  seller: "Property Seller",
  agent: "Real Estate Agent",
  admin: "Administrator",
};

export const menuItems = [
  {
    label: "Profile & Settings",
    path: "/user-profile-settings",
    icon: "User",
    description: "Manage your account and preferences",
  },
  {
    label: "Saved Properties",
    path: "/saved-properties",
    icon: "Heart",
    description: "View your favorite listings",
  },
  {
    label: "Search History",
    path: "/search-history",
    icon: "Clock",
    description: "Recent searches and alerts",
  },
  {
    type: "divider",
  },
  {
    label: "Help & Support",
    path: "/support",
    icon: "HelpCircle",
    description: "Get help and contact support",
  },
  {
    label: "Sign Out",
    action: "logout",
    icon: "LogOut",
    description: "Sign out of your account",
  },
];

// Input component constants
export const baseInputClasses =
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";
