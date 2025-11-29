export type Role = 'user' | 'admin';

export interface User {
  id?: string;
  _id?: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  bio?: string;
  location?: string;
  token?: string;
  favoriteBlogs?: string[];
}

export interface Place {
  _id?: string;
  name: string;
  slug: string;
  summary: string;
  description: string;
  category: string;
  district?: string;
  address?: string;
  openHours?: string;
  ticketPrice?: string;
  bestTime?: string;
  heroImage?: string;
  gallery?: string[];
  mapEmbed?: string;
  geo?: {
    lat: number;
    lng: number;
  };
  amenities?: string[];
  experiences?: string[];
  contact?: Record<string, string>;
}

export interface Blog {
  _id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string[];
  thumbnail?: string;
  heroImage?: string;
  status: string;
  featured?: boolean;
  publishedAt?: string;
  readingTime?: number;
  author?: Pick<User, 'name' | 'avatar' | 'role'>;
  seo?: {
    title?: string;
    description?: string;
  };
}

export interface Comment {
  _id?: string;
  blog: string;
  content: string;
  createdAt?: string;
  user?: Pick<User, 'name' | 'avatar' | '_id'>;
}

export interface Food {
  _id?: string;
  name: string;
  slug: string;
  description: string;
  summary: string;
  category: string;
  priceRange?: string;
  location?: string;
  specialty?: string;
  image?: string;
  heroImage?: string;
  gallery?: string[];
  ingredients?: string[];
  cookingMethod?: string;
  servingSize?: string;
  nutritionInfo?: {
    calories?: number;
    protein?: number;
    carbs?: number;
    fat?: number;
  };
  tags?: string[];
  featured?: boolean;
  region?: string;
}

export interface FoodSpot {
  name: string;
  description: string;
  image: string;
  priceRange: string;
  location: string;
  specialty: string;
}

export interface AuthContextValue {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: { name: string; email: string; password: string }) => Promise<void>;
  logout: () => void;
}
