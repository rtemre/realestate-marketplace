// Agent Dashboard Types and Interfaces

export interface Notification {
  id: number;
  type: string;
  message: string;
  timestamp: Date | string;
  icon: string;
  color: string;
}

export interface Listing {
  id: number;
  address: string;
  price: number;
  status: "Active" | "Pending" | "Under Contract" | "Sold";
  daysOnMarket: number;
  leadCount: number;
  type: string;
  bedrooms: number;
  bathrooms: number;
}

export interface Metric {
  id: string;
  label: string;
  value: number;
  change: number;
  changeType?: "increase" | "decrease";
  icon: string;
  color: string;
  format?: string;
  title?: string;
}

export interface Activity {
  id: number;
  type: string;
  title: string;
  description: string;
  message?: string;
  timestamp: Date;
  icon: string;
  color: string;
}

export interface Lead {
  id: number;
  name: string;
  property: string;
  score: number;
  status: string;
  lastContact: string;
}

export interface Column {
  key: string;
  label: string;
  sortable: boolean;
}

export interface KanbanColumn {
  id: string;
  title: string;
  color: string;
  leads: Lead[];
}

export interface Showing {
  id: number;
  property: string;
  client: string;
  date: string;
  time: string;
  status: string;
  duration?: string;
  conflict?: boolean;
}

export type ColorVariant = "primary" | "accent" | "success" | "warning";

export interface QuickActionsProps {
  onQuickListing: () => void;
}

export interface ActiveListingsProps {
  selectedListings?: number[];
  onSelectionChange?: (_selectedIds: number[]) => void;
  onBulkAction?: (_action: string, _selectedIds: number[]) => void;
}

export interface QuickListingFormProps {
  onClose: () => void;
  onSubmit: (_data: any) => void;
}
