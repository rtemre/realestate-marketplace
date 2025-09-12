import { PriceRange } from "../../types";

export const propertyTypes: { value: string; label: string }[] = [
  { value: "", label: "All Types" },
  { value: "house", label: "House" },
  { value: "apartment", label: "Apartment" },
  { value: "condo", label: "Condo" },
  { value: "townhouse", label: "Townhouse" },
  { value: "loft", label: "Loft" },
  { value: "penthouse", label: "Penthouse" },
];

export const priceRanges: PriceRange[] = [
  { min: "", max: "", label: "Any Price" },
  { min: "0", max: "200000", label: "Under $200K" },
  { min: "200000", max: "400000", label: "$200K - $400K" },
  { min: "400000", max: "600000", label: "$400K - $600K" },
  { min: "600000", max: "800000", label: "$600K - $800K" },
  { min: "800000", max: "1000000", label: "$800K - $1M" },
  { min: "1000000", max: "", label: "Over $1M" },
];

export const amenitiesList: string[] = [
  "Parking",
  "Pool",
  "Gym",
  "Pet Friendly",
  "Balcony",
  "Garden",
  "Fireplace",
  "Air Conditioning",
  "Heating",
  "Laundry",
  "Dishwasher",
  "Elevator",
  "Concierge",
  "Security",
  "Storage",
  "Terrace",
];

export const sortOptions: { value: string; label: string; icon: string }[] = [
  { value: "relevance", label: "Best Match", icon: "Star" },
  { value: "price-low", label: "Price: Low to High", icon: "TrendingUp" },
  { value: "price-high", label: "Price: High to Low", icon: "TrendingDown" },
  { value: "newest", label: "Newest First", icon: "Clock" },
  { value: "oldest", label: "Oldest First", icon: "History" },
  { value: "size", label: "Largest First", icon: "Maximize" },
];

export const updatedImages: string[] = [
  "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
  "https://images.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg",
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
  "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
  "https://images.pixabay.com/photo/2017/04/10/22/28/residence-2219972_1280.jpg",
  "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop",
];

export const outdatedImagePatterns: string[] = [
  "photo-1545324418-cc1a3fa10c00",
  "photo-1396122",
  "photo-1438832",
  "kitchen-1336160",
  "very-old-image-urls",
];

export const mockProperties = [
  {
    id: 1,
    title: "Modern Downtown Apartment",
    price: 450000,
    address: "123 Main Street, Downtown, NY 10001",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1200,
    propertyType: "apartment",
    images: [
      "https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    ],
    agent: {
      name: "Sarah Johnson",
      phone: "(555) 123-4567",
      avatar: "https://randomuser.me/api/portraits/women/32.jpg",
    },
    coordinates: { lat: 40.7128, lng: -74.006 },
    isSaved: false,
    daysOnMarket: 15,
    amenities: ["Gym", "Pool", "Parking", "Pet Friendly"],
    description: `Beautiful modern apartment in the heart of downtown with stunning city views and premium amenities. This spacious 2-bedroom, 2-bathroom unit features floor-to-ceiling windows, hardwood floors, and a gourmet kitchen with stainless steel appliances.

The building offers world-class amenities including a fitness center, rooftop pool, and 24-hour concierge service. Located within walking distance of restaurants, shopping, and public transportation.`,
  },
  {
    id: 2,
    title: "Luxury Suburban House",
    price: 750000,
    address: "456 Oak Avenue, Westfield, NJ 07090",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2800,
    propertyType: "house",
    images: [
      "https://images.pixabay.com/photo/2017/04/10/22/28/residence-2219972_1280.jpg",
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
    ],
    agent: {
      name: "Michael Chen",
      phone: "(555) 987-6543",
      avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    coordinates: { lat: 40.6501, lng: -74.3496 },
    isSaved: true,
    daysOnMarket: 8,
    amenities: ["Garage", "Garden", "Fireplace", "Basement"],
    description: `Stunning 4-bedroom colonial home in prestigious Westfield neighborhood. This meticulously maintained property features an open floor plan, gourmet kitchen with granite countertops, and a master suite with walk-in closet.

The beautifully landscaped yard includes a deck perfect for entertaining and a two-car garage. Located in top-rated school district with easy access to NYC transportation.`,
  },
  {
    id: 3,
    title: "Cozy Studio Loft",
    price: 280000,
    address: "789 Industrial Blvd, Brooklyn, NY 11201",
    bedrooms: 1,
    bathrooms: 1,
    sqft: 650,
    propertyType: "loft",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
      "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    ],
    agent: {
      name: "Emily Rodriguez",
      phone: "(555) 456-7890",
      avatar: "https://randomuser.me/api/portraits/women/28.jpg",
    },
    coordinates: { lat: 40.6892, lng: -73.9442 },
    isSaved: false,
    daysOnMarket: 22,
    amenities: ["Exposed Brick", "High Ceilings", "Hardwood Floors"],
    description: `Charming studio loft in trendy Brooklyn neighborhood featuring exposed brick walls, soaring ceilings, and original hardwood floors. This unique space offers an open layout perfect for modern living.

Located in a converted warehouse building with easy access to Manhattan via subway. The area is known for its vibrant arts scene, cafes, and restaurants.`,
  },
  {
    id: 4,
    title: "Waterfront Condo",
    price: 920000,
    address: "321 Harbor View, Jersey City, NJ 07302",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1800,
    propertyType: "condo",
    images: [
      "https://images.pixabay.com/photo/2016/11/22/23/38/apartment-1851201_1280.jpg",
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    ],
    agent: {
      name: "David Park",
      phone: "(555) 321-0987",
      avatar: "https://randomuser.me/api/portraits/men/35.jpg",
    },
    coordinates: { lat: 40.7178, lng: -74.0431 },
    isSaved: false,
    daysOnMarket: 5,
    amenities: ["Water View", "Balcony", "Concierge", "Gym"],
    description: `Spectacular waterfront condo with breathtaking Manhattan skyline views. This luxury 3-bedroom unit features floor-to-ceiling windows, premium finishes, and a private balcony overlooking the Hudson River.

Building amenities include 24-hour doorman, fitness center, and rooftop deck. Prime location with ferry service to Manhattan and PATH train access.`,
  },
  {
    id: 5,
    title: "Historic Townhouse",
    price: 1200000,
    address: "567 Brownstone Row, Brooklyn, NY 11215",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3200,
    propertyType: "townhouse",
    images: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop",
      "https://images.pixabay.com/photo/2017/03/22/17/39/kitchen-2165756_1280.jpg",
    ],
    agent: {
      name: "Lisa Thompson",
      phone: "(555) 654-3210",
      avatar: "https://randomuser.me/api/portraits/women/42.jpg",
    },
    coordinates: { lat: 40.6782, lng: -73.9442 },
    isSaved: true,
    daysOnMarket: 12,
    amenities: ["Historic Details", "Private Garden", "Parking", "Renovated"],
    description: `Beautifully restored 19th-century brownstone townhouse in Park Slope. This elegant 4-bedroom home combines historic charm with modern amenities, featuring original moldings, hardwood floors, and updated kitchen and baths.

The property includes a private garden, finished basement, and parking space. Located on a tree-lined street near Prospect Park and excellent restaurants.`,
  },
  {
    id: 6,
    title: "Modern Penthouse",
    price: 1850000,
    address: "890 Sky Tower, Manhattan, NY 10019",
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2200,
    propertyType: "penthouse",
    images: [
      "https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      "https://images.pixabay.com/photo/2016/12/30/07/59/kitchen-1940174_1280.jpg",
    ],
    agent: {
      name: "Robert Kim",
      phone: "(555) 789-0123",
      avatar: "https://randomuser.me/api/portraits/men/38.jpg",
    },
    coordinates: { lat: 40.7589, lng: -73.9851 },
    isSaved: false,
    daysOnMarket: 3,
    amenities: ["Terrace", "City Views", "Luxury Finishes", "Doorman"],
    description: `Extraordinary penthouse with panoramic city views and private terrace. This sophisticated 3-bedroom residence features the finest finishes, custom millwork, and a gourmet kitchen with top-of-the-line appliances.

The wraparound terrace offers stunning views of Central Park and the Manhattan skyline. Building amenities include full-service concierge, fitness center, and valet parking.`,
  },
];
