// Agent Dashboard Constants

export const mockListings = [
  {
    id: 1,
    address: "123 Oak Street, Downtown",
    price: 450000,
    status: "Active",
    daysOnMarket: 12,
    leadCount: 8,
    type: "House",
    bedrooms: 3,
    bathrooms: 2,
  },
  {
    id: 2,
    address: "456 Pine Avenue, Suburbs",
    price: 320000,
    status: "Pending",
    daysOnMarket: 25,
    leadCount: 15,
    type: "Condo",
    bedrooms: 2,
    bathrooms: 2,
  },
  {
    id: 3,
    address: "789 Maple Drive, Uptown",
    price: 675000,
    status: "Active",
    daysOnMarket: 5,
    leadCount: 12,
    type: "House",
    bedrooms: 4,
    bathrooms: 3,
  },
  {
    id: 4,
    address: "321 Elm Court, Historic",
    price: 525000,
    status: "Under Contract",
    daysOnMarket: 18,
    leadCount: 6,
    type: "Townhouse",
    bedrooms: 3,
    bathrooms: 2.5,
  },
];

export const statusMap: Record<string, string> = {
  Active: "bg-success-100 text-success",
  Pending: "bg-warning-100 text-warning",
  "Under Contract": "bg-primary-100 text-primary",
  Sold: "bg-secondary-100 text-secondary-600",
};

export const performanceData = [
  { month: "Jan", listings: 12, leads: 45, sales: 5 },
  { month: "Feb", listings: 15, leads: 52, sales: 7 },
  { month: "Mar", listings: 18, leads: 48, sales: 6 },
  { month: "Apr", listings: 20, leads: 62, sales: 9 },
  { month: "May", listings: 24, leads: 68, sales: 8 },
  { month: "Jun", listings: 22, leads: 55, sales: 10 },
];

export const revenueData = [
  { month: "Jan", revenue: 45000 },
  { month: "Feb", revenue: 52000 },
  { month: "Mar", revenue: 48000 },
  { month: "Apr", revenue: 62000 },
  { month: "May", revenue: 68000 },
  { month: "Jun", revenue: 75000 },
];

export const dateRanges = [
  { value: "7", label: "Last 7 days" },
  { value: "30", label: "Last 30 days" },
  { value: "90", label: "Last 3 months" },
  { value: "365", label: "Last year" },
];

export const chartTypes = [
  { id: "performance", label: "Performance", icon: "TrendingUp" },
  { id: "revenue", label: "Revenue", icon: "DollarSign" },
];

export const quickActions = [
  {
    id: "new-listing",
    title: "Add Listing",
    description: "Create a new property listing",
    icon: "Plus",
    color: "primary",
  },
  {
    id: "schedule-showing",
    title: "Schedule Showing",
    description: "Book property viewing appointments",
    icon: "Calendar",
    color: "accent",
  },
  {
    id: "import-leads",
    title: "Import Leads",
    description: "Upload leads from CSV or CRM",
    icon: "Upload",
    color: "success",
  },
  {
    id: "generate-report",
    title: "Generate Report",
    description: "Create performance analytics",
    icon: "FileText",
    color: "warning",
  },
];

export const colorMap = {
  primary: "bg-primary-100 text-primary border-primary-500",
  accent: "bg-accent-100 text-accent-600 border-accent-500",
  success: "bg-success-100 text-success border-success-500",
  warning: "bg-warning-100 text-warning border-warning-500",
};

export const metrics = [
  {
    id: "listings",
    title: "Active Listings",
    value: "24",
    change: "+3",
    changeType: "increase",
    icon: "Home",
    color: "primary",
  },
  {
    id: "leads",
    title: "New Leads",
    value: "18",
    change: "+5",
    changeType: "increase",
    icon: "Users",
    color: "accent",
  },
  {
    id: "closings",
    title: "This Month Closings",
    value: "7",
    change: "+2",
    changeType: "increase",
    icon: "TrendingUp",
    color: "success",
  },
  {
    id: "revenue",
    title: "Total Revenue",
    value: "$142K",
    change: "+$23K",
    changeType: "increase",
    icon: "DollarSign",
    color: "warning",
  },
];

export const defaultActivities = [
  {
    id: 1,
    type: "lead",
    message: "New lead inquiry for 123 Oak Street",
    timestamp: "2 minutes ago",
    icon: "User",
    color: "primary",
  },
  {
    id: 2,
    type: "listing",
    message: "Listing updated: 456 Pine Avenue",
    timestamp: "15 minutes ago",
    icon: "Home",
    color: "accent",
  },
  {
    id: 3,
    type: "showing",
    message: "Showing scheduled for tomorrow at 2:00 PM",
    timestamp: "1 hour ago",
    icon: "Calendar",
    color: "warning",
  },
  {
    id: 4,
    type: "closing",
    message: "Closing completed: 789 Maple Drive",
    timestamp: "3 hours ago",
    icon: "CheckCircle",
    color: "success",
  },
  {
    id: 5,
    type: "lead",
    message: "Lead converted to client: Sarah Johnson",
    timestamp: "1 day ago",
    icon: "UserCheck",
    color: "success",
  },
];

export const leadColumns = [
  {
    id: "new",
    title: "New",
    color: "secondary",
    leads: [
      { id: 1, name: "John Smith", property: "123 Oak Street", score: 85 },
      {
        id: 2,
        name: "Sarah Johnson",
        property: "456 Pine Avenue",
        score: 92,
      },
    ],
  },
  {
    id: "contacted",
    title: "Contacted",
    color: "primary",
    leads: [
      { id: 3, name: "Mike Davis", property: "789 Maple Drive", score: 78 },
      { id: 4, name: "Lisa Chen", property: "321 Elm Court", score: 88 },
    ],
  },
  {
    id: "showing",
    title: "Showing Scheduled",
    color: "warning",
    leads: [
      { id: 5, name: "Robert Brown", property: "555 Cedar Lane", score: 95 },
    ],
  },
  {
    id: "offer",
    title: "Offer Pending",
    color: "success",
    leads: [
      { id: 6, name: "Emily Wilson", property: "777 Birch Road", score: 98 },
    ],
  },
];

export const leadColorMap: Record<string, string> = {
  secondary: "border-secondary-300 bg-secondary-100",
  primary: "border-primary-300 bg-primary-100",
  warning: "border-warning-300 bg-warning-100",
  success: "border-success-300 bg-success-100",
};

export const propertyTypes = [
  "Single Family Home",
  "Condominium",
  "Townhouse",
  "Multi-Family",
  "Land",
  "Commercial",
];

export const showings = [
  {
    id: 1,
    time: "10:00 AM",
    duration: "1 hour",
    property: "123 Oak Street",
    client: "John & Mary Smith",
    status: "confirmed",
    conflict: false,
  },
  {
    id: 2,
    time: "2:00 PM",
    duration: "45 min",
    property: "456 Pine Avenue",
    client: "Sarah Johnson",
    status: "pending",
    conflict: false,
  },
  {
    id: 3,
    time: "4:00 PM",
    duration: "1 hour",
    property: "789 Maple Drive",
    client: "Mike Davis",
    status: "confirmed",
    conflict: true,
  },
];

export const showingStatusMap: Record<string, string> = {
  confirmed: "bg-success-100 text-success",
  pending: "bg-warning-100 text-warning",
  cancelled: "bg-error-100 text-error",
};

export const activityColorMap: Record<string, string> = {
  primary: "bg-primary-100 text-primary",
  accent: "bg-accent-100 text-accent-600",
  success: "bg-success-100 text-success",
  warning: "bg-warning-100 text-warning",
};
