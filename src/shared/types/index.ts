export interface AuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  accessToken: string;
  refreshToken: string;
}

export interface LoginFormErrors {
  username?: string;
  password?: string;
}

export interface IAuthRepository {
  login(username: string, password: string): Promise<AuthUser>;
  getMe(accessToken: string): Promise<AuthUser>;
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}

export interface ProductReview {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface ProductDimensions {
  width: number;
  height: number;
  depth: number;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  thumbnail: string;
  images: string[];
  brand?: string;
  availabilityStatus: string;
  sku?: string;
  weight?: number;
  dimensions?: ProductDimensions;
  warrantyInformation?: string;
  shippingInformation?: string;
  returnPolicy?: string;
  minimumOrderQuantity?: number;
  reviews?: ProductReview[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export type SortBy = 'price' | 'rating' | 'title';
export type SortOrder = 'asc' | 'desc';

export type RootParamList = {
  Login: undefined;
  Main: undefined;
  ProductDetail: {productId: number};
};

export type MainTabParamList = {
  HomeTab: undefined;
  ExploreTab: {initialCategory?: string} | undefined;
  FavoritesTab: undefined;
  CartTab: undefined;
  ProfileTab: undefined;
};
