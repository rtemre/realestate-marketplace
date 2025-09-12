// Property Details Constants

export const mockProperty = {
  id: 1,
  title: "Modern Downtown Apartment",
  price: 450000,
  address: "123 Main Street, Downtown, NY 10001",
  bedrooms: 2,
  bathrooms: 2,
  sqft: 1200,
  propertyType: "apartment",
  yearBuilt: 2019,
  lotSize: null,
  parkingSpaces: 1,
  images: [
    "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pixabay.com/photo/2017/03/28/12/13/chairs-2181968_1280.jpg?auto=compress&cs=tinysrgb&w=800",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
    "https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pixabay.com/photo/2016/12/30/07/59/kitchen-1940174_1280.jpg?auto=compress&cs=tinysrgb&w=800",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
  ],
  agent: {
    name: "Sarah Johnson",
    phone: "(555) 123-4567",
    email: "sarah.johnson@estatehub.com",
    avatar: "https://randomuser.me/api/portraits/women/32.jpg",
    rating: 4.8,
    reviewsCount: 127,
    bio: "Sarah is a dedicated real estate professional with over 10 years of experience in the downtown market. She specializes in luxury apartments and condominiums.",
  },
  coordinates: { lat: 40.7128, lng: -74.006 },
  daysOnMarket: 15,
  mls: "MLS-2024-001234",
  description: `Beautiful modern apartment in the heart of downtown with stunning city views and premium amenities. This spacious 2-bedroom, 2-bathroom unit features floor-to-ceiling windows, hardwood floors, and a gourmet kitchen with stainless steel appliances.

The open floor plan creates a seamless flow between the living, dining, and kitchen areas, perfect for entertaining. The master bedroom includes a walk-in closet and ensuite bathroom with marble finishes.

Building amenities include a fitness center, rooftop pool, 24-hour concierge service, and valet parking. Located within walking distance of restaurants, shopping, and public transportation with easy access to major highways.`,
  amenities: [
    "24-Hour Concierge",
    "Fitness Center",
    "Rooftop Pool",
    "Valet Parking",
    "Pet Friendly",
    "In-Unit Laundry",
    "Balcony",
    "Central Air",
    "Hardwood Floors",
    "Stainless Steel Appliances",
  ],
  schools: [
    {
      name: "Downtown Elementary School",
      type: "Elementary",
      rating: 8,
      distance: "0.3 miles",
    },
    {
      name: "Central Middle School",
      type: "Middle School",
      rating: 7,
      distance: "0.5 miles",
    },
    {
      name: "Metropolitan High School",
      type: "High School",
      rating: 9,
      distance: "0.7 miles",
    },
  ],
  neighborhood: {
    walkScore: 92,
    transitScore: 85,
    bikeScore: 78,
    nearbyPlaces: [
      { name: "Central Park", type: "Park", distance: "0.2 miles" },
      {
        name: "Downtown Shopping Center",
        type: "Shopping",
        distance: "0.1 miles",
      },
      { name: "Metro Station", type: "Transit", distance: "0.3 miles" },
      { name: "Whole Foods Market", type: "Grocery", distance: "0.4 miles" },
    ],
  },
  propertyHistory: [
    { date: "2024-01-15", event: "Listed for Sale", price: 450000 },
    { date: "2023-12-01", event: "Price Reduction", price: 465000 },
    { date: "2023-10-20", event: "Listed for Sale", price: 475000 },
  ],
  virtualTour: "https://example.com/virtual-tour",
  video: "https://example.com/property-video",
};

export const similarProperties = [
  {
    id: 2,
    title: "Luxury Suburban House",
    price: 750000,
    address: "456 Oak Avenue, Westfield, NJ 07090",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2800,
    images: [
      "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
  },
  {
    id: 3,
    title: "Cozy Studio Loft",
    price: 280000,
    address: "789 Industrial Blvd, Brooklyn, NY 11201",
    bedrooms: 1,
    bathrooms: 1,
    sqft: 650,
    images: [
      "https://images.pixabay.com/photo/2016/11/18/17/20/living-room-1835923_1280.jpg?auto=compress&cs=tinysrgb&w=800",
    ],
  },
  {
    id: 4,
    title: "Waterfront Condo",
    price: 920000,
    address: "321 Harbor View, Jersey City, NJ 07302",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1800,
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
    ],
  },
];

export const propertyTabs = [
  { id: "description", label: "Description", icon: "FileText" },
  { id: "details", label: "Property Details", icon: "Home" },
  { id: "amenities", label: "Amenities", icon: "CheckCircle" },
  { id: "schools", label: "Schools", icon: "GraduationCap" },
  { id: "neighborhood", label: "Neighborhood", icon: "MapPin" },
  { id: "history", label: "Property History", icon: "Clock" },
];

export const walkScoreLabels = {
  0: "Car Dependent",
  25: "Somewhat Walkable",
  50: "Somewhat Walkable",
  70: "Very Walkable",
  90: "Walker's Paradise",
  carDependent: "Car Dependent",
  somewhatWalkable: "Somewhat Walkable",
  veryWalkable: "Very Walkable",
  paradise: "Walker's Paradise",
};

export const transitScoreLabels = {
  0: "Minimal Transit",
  25: "Some Transit",
  50: "Good Transit",
  70: "Excellent Transit",
  90: "Rider's Paradise",
  some: "Some Transit",
  good: "Good Transit",
  great: "Excellent Transit",
  excellent: "Excellent Transit",
};

export const bikeScoreLabels = {
  0: "Minimal Bike Infrastructure",
  25: "Some Bike Infrastructure",
  50: "Good Bike Infrastructure",
  70: "Very Bikeable",
  90: "Biker's Paradise",
  somewhatBikeable: "Some Bike Infrastructure",
  bikeable: "Good Bike Infrastructure",
  veryBikeable: "Very Bikeable",
  paradise: "Biker's Paradise",
};

export const nearbyPlaceIcons = {
  Park: "TreePine",
  Shopping: "ShoppingBag",
  Transit: "Train",
  Grocery: "ShoppingCart",
  Restaurant: "UtensilsCrossed",
  School: "School",
  Hospital: "Heart",
  Bank: "Building",
  default: "MapPin",
};

export const updatedImages = [
  "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
  "https://images.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg",
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
  "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
  "https://images.pixabay.com/photo/2017/04/10/22/28/residence-2219972_1280.jpg",
  "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop",
];
