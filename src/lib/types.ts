export interface Product {
  id: number;
  slug: string;
  title: string;
  description: string;
  price: number;
  image: string;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
