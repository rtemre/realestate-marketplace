// UI Components Types and Interfaces

import React from "react";

// Button component types - Note: buttonVariants is defined in Button.tsx
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  loading?: boolean;
  iconName?: string | null;
  iconPosition?: "left" | "right";
  iconSize?: number | null;
  fullWidth?: boolean;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link"
    | "success"
    | "warning"
    | "danger";
  size?: "default" | "sm" | "lg" | "icon" | "xs" | "xl";
}

// Input component types
export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
  error?: string;
  required?: boolean;
  id?: string;
}

// Select component types
export interface Option {
  value: string | number;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface SelectProps {
  options?: Option[];
  value?: string | number | (string | number)[];
  placeholder?: string;
  multiple?: boolean;
  disabled?: boolean;
  required?: boolean;
  label?: string;
  description?: string;
  error?: string;
  searchable?: boolean;
  clearable?: boolean;
  loading?: boolean;
  id?: string;
  name?: string;
  className?: string;
  onChange?: (_value: string | number | (string | number)[]) => void;
  onOpenChange?: (_open: boolean) => void;
}

// Checkbox component types
export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  indeterminate?: boolean;
  label?: string;
  description?: string;
  error?: string;
  size?: "sm" | "default" | "lg";
}

export interface CheckboxGroupProps
  extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
  label?: string;
  description?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

// Header component types
export interface User {
  isAuthenticated: boolean;
  role: string;
  name: string;
  avatar: string;
}

export interface NavigationItem {
  label: string;
  path: string;
  icon: string;
  roles: string[];
}

export interface UserMenuItem {
  label: string;
  path?: string;
  action?: string;
  icon: string;
}

// PropertyActionToolbar component types
export interface Property {
  id: string | number;
  title?: string;
  isSaved?: boolean;
  views?: number;
  saves?: number;
  daysOnMarket?: number;
}

export interface PropertyActionToolbarProps {
  property?: Property;
  variant?: "card" | "detail" | "floating";
  user?: any; // Keeping as any since it's unused
  onSave?: (
    _propertyId: string | number,
    _isSaved: boolean
  ) => Promise<void> | void;
  onShare?: (_platform: string, _propertyId: string | number) => void;
  onContact?: (_propertyId: string | number) => void;
  onScheduleTour?: (_propertyId: string | number) => void;
  className?: string;
}

// SearchInterface component types
export interface SearchFilters {
  query?: string;
  location?: string;
  propertyType?: string;
  priceRange?: string;
}

export interface SearchInterfaceProps {
  variant?: "hero" | "compact";
  onSearch?: (_filters: SearchFilters) => void;
  initialFilters?: SearchFilters;
}

// UserAccountMenu component types
export interface UserAccountMenuUser {
  name?: string;
  role?: string;
  avatar?: string;
  email?: string;
  isAuthenticated?: boolean;
}

export type MenuItem =
  | {
      label: string;
      path?: string;
      icon: string;
      description: string;
      action?: string;
    }
  | {
      type: "divider";
    };

export interface UserAccountMenuProps {
  user?: UserAccountMenuUser;
  onLogout?: () => void;
}
