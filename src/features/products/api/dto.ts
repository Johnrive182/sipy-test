import type {
  Category,
  Product,
  ProductDimensions,
  ProductReview,
  ProductsResponse,
} from '../../../shared/types';

interface ProductDimensionsDTO {
  width: number;
  height: number;
  depth: number;
}

interface ProductReviewDTO {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

interface ProductMetaDTO {
  createdAt: string;
  updatedAt: string;
  barcode: string;
  qrCode: string;
}

export interface ProductDTO {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand?: string;
  sku: string;
  weight: number;
  dimensions: ProductDimensionsDTO;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: ProductReviewDTO[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: ProductMetaDTO;
  images: string[];
  thumbnail: string;
}

export interface ProductsResponseDTO {
  products: ProductDTO[];
  total: number;
  skip: number;
  limit: number;
}

export interface CategoryDTO {
  slug: string;
  name: string;
  url: string;
}

function toDimensions(dto: ProductDimensionsDTO): ProductDimensions {
  return {width: dto.width, height: dto.height, depth: dto.depth};
}

function toReview(dto: ProductReviewDTO): ProductReview {
  return {
    rating: dto.rating,
    comment: dto.comment,
    date: dto.date,
    reviewerName: dto.reviewerName,
    reviewerEmail: dto.reviewerEmail,
  };
}

export function toProduct(dto: ProductDTO): Product {
  return {
    id: dto.id,
    title: dto.title,
    description: dto.description,
    category: dto.category,
    price: dto.price,
    discountPercentage: dto.discountPercentage,
    rating: dto.rating,
    stock: dto.stock,
    tags: dto.tags,
    thumbnail: dto.thumbnail,
    images: dto.images,
    brand: dto.brand,
    availabilityStatus: dto.availabilityStatus,
    sku: dto.sku,
    weight: dto.weight,
    dimensions: toDimensions(dto.dimensions),
    warrantyInformation: dto.warrantyInformation,
    shippingInformation: dto.shippingInformation,
    returnPolicy: dto.returnPolicy,
    minimumOrderQuantity: dto.minimumOrderQuantity,
    reviews: dto.reviews.map(toReview),
  };
}

export function toProductsResponse(dto: ProductsResponseDTO): ProductsResponse {
  return {
    products: dto.products.map(toProduct),
    total: dto.total,
    skip: dto.skip,
    limit: dto.limit,
  };
}

export function toCategory(dto: CategoryDTO): Category {
  return {slug: dto.slug, name: dto.name, url: dto.url};
}
