export type Product = {
  featured: boolean;
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
};

export const products: Product[] = [
  {
    id: 1,
    title: "Black Bike",
    price: 59.99,
    description: "High-quality wireless headphones with noise cancellation.",
    image: "black.jpeg",
    category: "Electronics",
    featured: false
  },
  {
    id: 2,
    title: "Blue Bike",
    price: 89.99,
    description: "Track your fitness and notifications on the go.",
    image: "blue.jpeg",
    category: "Electronics",
    featured: false
  },
  {
    id: 3,
    title: "Classic Leather Wallet",
    price: 24.99,
    description: "Premium leather wallet with multiple compartments.",
    image: "car 2.jpg",
    category: "Accessories",
    featured: false
  },
  {
    id: 4,
    title: "Running Shoes",
    price: 74.99,
    description: "Comfortable and lightweight running shoes for daily wear.",
    image: "car 3.jpg",
    category: "Footwear",
    featured: false
  },
  {
    id: 5,
    title: "Bluetooth Speaker",
    price: 39.99,
    description: "Portable Bluetooth speaker with deep bass and clear sound.",
    image: "car 4.jpg",
    category: "Electronics",
    featured: false
  },
  {
    id: 6,
    title: "Men’s Jacket",
    price: 99.99,
    description: "Stylish winter jacket made from durable material.",
    image: "jeans.jpeg",
    category: "Clothing",
    featured: false
  },
  {
    id: 7,
    title: "Office Chair",
    price: 129.99,
    description: "Ergonomic office chair with lumbar support.",
    image: "prpject10.jpeg",
    category: "Furniture",
    featured: false
  },
  {
    id: 8,
    title: "Backpack",
    price: 49.99,
    description: "Durable and water-resistant backpack for everyday use.",
    image: "sneaker.jpeg",
    category: "Accessories",
    featured: false
  },
  {
    id: 9,
    title: "Sunglasses",
    price: 29.99,
    description: "UV-protected stylish sunglasses for men and women.",
    image: "t-shirt.jpeg",
    category: "Accessories",
    featured: false
  },
  {
    id: 10,
    title: "Gaming Mouse",
    price: 44.99,
    description: "High-precision gaming mouse with RGB lighting.",
    image: "white.jpeg",
    category: "Electronics",
    featured: false
  },
];

