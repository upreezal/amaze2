export interface Product {
  id: string;
  name: string;
  category: 'pria' | 'wanita';
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  material: string;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutForm {
  name: string;
  whatsapp: string;
  address: string;
  notes: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  avatar: string;
}

export interface Benefit {
  title: string;
  description: string;
  iconName: string;
}
