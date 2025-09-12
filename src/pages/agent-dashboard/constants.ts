// Agent Dashboard Constants

export const mockNotifications = [
  "New lead inquiry for 123 Oak Street",
  "Price reduction approved for 456 Pine Ave",
  "Showing scheduled for tomorrow at 2 PM",
];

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

export const statusMap = {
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
  primary:
    "bg-primary-100 text-primary hover:bg-primary-200 border-primary-500",
  accent: "bg-accent-100 text-accent-600 hover:bg-accent-200 border-accent-500",
  success:
    "bg-success-100 text-success hover:bg-success-200 border-success-500",
  warning:
    "bg-warning-100 text-warning hover:bg-warning-200 border-warning-500",
};

export const metrics = [
  {
    id: "total-listings",
    label: "Total Listings",
    value: 24,
    change: 12,
    icon: "Building",
    color: "primary",
  },
  {
    id: "active-leads",
    label: "Active Leads",
    value: 18,
    change: 8,
    icon: "Users",
    color: "accent",
  },
  {
    id: "monthly-sales",
    label: "Monthly Sales",
    value: 8,
    change: -2,
    icon: "TrendingUp",
    color: "success",
  },
  {
    id: "avg-price",
    label: "Avg. Price",
    value: 485000,
    change: 5,
    icon: "DollarSign",
    color: "warning",
    format: "currency",
  },
];

export const defaultActivities = [
  {
    id: 1,
    type: "listing",
    title: "New listing added",
    description: "123 Oak Street, Downtown - $450,000",
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    icon: "Plus",
    color: "success",
  },
  {
    id: 2,
    type: "lead",
    title: "New lead inquiry",
    description: "John Smith interested in 456 Pine Ave",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    icon: "User",
    color: "primary",
  },
  {
    id: 3,
    type: "showing",
    title: "Showing scheduled",
    description: "789 Maple Drive - Tomorrow 2:00 PM",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
    icon: "Calendar",
    color: "accent",
  },
];

export const activityColorMap = {
  success: "bg-success-100 text-success",
  primary: "bg-primary-100 text-primary",
  accent: "bg-accent-100 text-accent",
  warning: "bg-warning-100 text-warning",
};

export const leadColumns = [
  { key: "name", label: "Name", sortable: true },
  { key: "property", label: "Property", sortable: true },
  { key: "score", label: "Score", sortable: true },
  { key: "status", label: "Status", sortable: false },
  { key: "lastContact", label: "Last Contact", sortable: true },
  { key: "actions", label: "Actions", sortable: false },
];

export const kanbanColumns = [
  {
    id: "hot",
    title: "Hot Leads",
    color: "hot",
    leads: [
      {
        id: 1,
        name: "John Smith",
        property: "123 Oak Street",
        score: 95,
        status: "hot",
        lastContact: "2024-01-10",
      },
      {
        id: 2,
        name: "Sarah Johnson",
        property: "456 Pine Ave",
        score: 92,
        status: "hot",
        lastContact: "2024-01-09",
      },
    ],
  },
  {
    id: "warm",
    title: "Warm Leads",
    color: "warm",
    leads: [
      {
        id: 3,
        name: "Mike Chen",
        property: "789 Maple Drive",
        score: 80,
        status: "warm",
        lastContact: "2024-01-08",
      },
    ],
  },
  {
    id: "cold",
    title: "Cold Leads",
    color: "cold",
    leads: [
      {
        id: 4,
        name: "Emily Davis",
        property: "321 Elm Court",
        score: 60,
        status: "cold",
        lastContact: "2024-01-05",
      },
    ],
  },
];

export const leadColorMap = {
  hot: "bg-error-100 text-error",
  warm: "bg-warning-100 text-warning",
  cold: "bg-secondary-100 text-secondary-600",
};

export const showings = [
  {
    id: 1,
    property: "123 Oak Street",
    client: "John Smith",
    date: "2024-01-15",
    time: "2:00 PM",
    status: "confirmed",
  },
  {
    id: 2,
    property: "456 Pine Avenue",
    client: "Sarah Johnson",
    date: "2024-01-15",
    time: "4:00 PM",
    status: "pending",
  },
  {
    id: 3,
    property: "789 Maple Drive",
    client: "Mike Chen",
    date: "2024-01-16",
    time: "10:00 AM",
    status: "confirmed",
  },
];

export const showingStatusMap = {
  confirmed: "bg-success-100 text-success",
  pending: "bg-warning-100 text-warning",
  cancelled: "bg-error-100 text-error",
};

export const propertyTypes = [
  { value: "house", label: "House" },
  { value: "apartment", label: "Apartment" },
  { value: "condo", label: "Condo" },
  { value: "townhouse", label: "Townhouse" },
  { value: "commercial", label: "Commercial" },
];
