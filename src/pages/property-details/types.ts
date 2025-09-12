// Property Details Types and Interfaces
import { Property, Agent } from "../../types";

export interface PropertyHistory {
  event: string;
  date: string;
  price?: number;
  description: string;
}

export interface NearbyPlace {
  name: string;
  type: string;
  distance: string;
  rating?: number;
}

export interface Neighborhood {
  walkScore: number;
  transitScore: number;
  bikeScore: number;
  crimeRate: string;
  schoolRating: number;
  nearbyPlaces: NearbyPlace[];
}

export interface School {
  name: string;
  type: string;
  rating: number;
  distance: string;
  grades: string;
  enrollment: number;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface PropertyDetails {
  description?: string;
  history: PropertyHistory[];
  neighborhood: Neighborhood;
  schools: School[];
  coordinates: Coordinates;
  yearBuilt?: number;
  lotSize?: number;
  parkingSpaces?: number;
  mls?: string;
}

export interface SimilarPropertiesProps {
  properties?: Property[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
  contactMethod: string;
  preferredTime: string;
}

export interface ContactFormProps {
  property?: Property;
  agent?: Agent;
  onClose?: () => void;
  onSubmit?: (_data: ContactFormData) => Promise<void>;
}
