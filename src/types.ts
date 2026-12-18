export const LANGUAGES = ['ar', 'fr', 'en', 'tr'] as const;
export type Lang = (typeof LANGUAGES)[number];
export type LocalText = Record<Lang, string>;

export type CategoryId =
  | 'turkish'
  | 'burgers'
  | 'tacos'
  | 'fajitas'
  | 'tenders'
  | 'plats'
  | 'sandwiches'
  | 'salads'
  | 'hot'
  | 'drinks'
  | 'desserts';

export interface MenuItem {
  id: string;
  category: CategoryId;
  name: LocalText;
  price: number;
  description?: LocalText;
  image?: string;
  featured?: boolean;
  popular?: boolean;
  spicy?: boolean;
  vegetarian?: boolean;
  isNew?: boolean;
}

export type ReservationStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  notes: string;
  status: ReservationStatus;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  visits: number;
  spent: number;
  lastVisit: string;
  segment: 'vip' | 'regular' | 'new';
}

export interface Sale {
  id: string;
  date: string;
  customer: string;
  items: string;
  total: number;
  payment: 'cash' | 'card';
  status: 'paid' | 'pending';
}

export interface InventoryItem {
  id: string;
  name: LocalText;
  category: LocalText;
  stock: number;
  min: number;
  unit: LocalText;
}

export interface ReservationInput {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  notes: string;
}
