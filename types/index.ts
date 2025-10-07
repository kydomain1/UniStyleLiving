export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: Category;
  date: string;
  author: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  images: string[];
  products?: Product[];
  tags: string[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  link: string;
  rating: number;
}

export type Category = 
  | 'Fashion & Accessories'
  | 'Health & Beauty'
  | 'Home & Garden'
  | 'Travel & Accommodation'
  | 'Finance & Insurance'
  | 'Food & Beverage';

export const CATEGORIES: Category[] = [
  'Fashion & Accessories',
  'Health & Beauty',
  'Home & Garden',
  'Travel & Accommodation',
  'Finance & Insurance',
  'Food & Beverage',
];

