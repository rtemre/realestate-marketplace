// Property Listings Types and Interfaces
import { Property } from "../../types";

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface MapProperty extends Property {
  coordinates: Coordinates;
}

export interface MapViewProps {
  properties?: MapProperty[];
  selectedProperty?: MapProperty | null;
  onPropertySelect?: (_property: MapProperty) => void;
  isMobile?: boolean;
}

export interface PropertyCardProps {
  property?: Property;
  variant?: "card" | "list";
  onSave?: (_propertyId: string | number, _isSaved: boolean) => void;
  isHighlighted?: boolean;
}

export interface SortDropdownProps {
  value: string;
  onChange: (_value: string) => void;
}

export interface FilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onFilterChange: (_filters: any) => void;
  initialFilters?: Partial<any>;
}
