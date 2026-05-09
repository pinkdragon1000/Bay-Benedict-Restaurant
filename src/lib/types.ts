export type HungerLevel = 'Snack' | 'Regular' | 'Hungry';
export type Craving = 'Spicy' | 'Savory' | 'Sweet' | 'Light' | 'Hearty';

export interface MenuItem {
  name: string;
  category: string;
  description: string;
  price: number;
  tags: string[];
  cravings: Craving[];
  hungerLevel: HungerLevel[];
  spiceLevel: number;
  spiceUpgrade?: string;
  pairsWith: string[];
  image?: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface Preferences {
  hungerLevel: HungerLevel | null;
  cravings: Craving[];
  dietary: string[];
}

export type Screen =
  | 'landing'
  | 'preferences'
  | 'recommendations'
  | 'menu'
  | 'itemDetail'
  | 'cart'
  | 'checkout'
  | 'confirmation';

export interface Order {
  id: string;
  items: CartItem[];
  name: string;
  phone: string;
  method: 'Pickup' | 'Delivery';
  address?: string;
  subtotal: number;
  tax: number;
  total: number;
  estimatedTime: string;
}
