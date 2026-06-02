export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "chicken" | "spaghetti" | "burgers" | "sides" | "dessert" | "meals";
  rating: number;
  emoji: string;
  tag?: string;
  image?: string;
}

export interface Deal {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  emoji: string;
  tag: string;
  expiresInSeconds?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  stars: number;
  quote: string;
  avatarEmoji: string;
}

export interface CartItem {
  id: string; // Dynamic ID representing item + custom options combined
  menuItem: MenuItem;
  quantity: number;
  selectedSize: "Regular" | "Large" | "BFF Size" | "Family Size";
  customNotes?: string;
}

export interface JollibeeStore {
  id: string;
  name: string;
  address: string;
  distance: string;
  phone: string;
  hours: string;
  type: string[]; // "Drive-Thru", "24 Hours", "Delivery", "Dine-In"
}
