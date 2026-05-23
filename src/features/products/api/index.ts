import httpClient from '../../../infrastructure/http';
import type {
  Category,
  Product,
  ProductsResponse,
  SortBy,
  SortOrder,
} from '../../../shared/types';
import type {CategoryDTO, ProductDTO, ProductsResponseDTO} from './dto';
import {toCategory, toProduct, toProductsResponse} from './dto';

const PAGE_SIZE = 20;

function buildSortParams(sortBy?: SortBy, order?: SortOrder): string {
  const params = new URLSearchParams();
  if (sortBy) {
    params.append('sortBy', sortBy);
  }
  if (order) {
    params.append('order', order);
  }
  const qs = params.toString();
  return qs ? `&${qs}` : '';
}

export const productsApi = {
  getProducts: async (
    skip: number,
    sortBy?: SortBy,
    order?: SortOrder,
  ): Promise<ProductsResponse> => {
    const sort = buildSortParams(sortBy, order);
    const {data} = await httpClient.get<ProductsResponseDTO>(
      `/products?limit=${PAGE_SIZE}&skip=${skip}${sort}`,
    );
    return toProductsResponse(data);
  },

  searchProducts: async (
    q: string,
    skip: number,
  ): Promise<ProductsResponse> => {
    const {data} = await httpClient.get<ProductsResponseDTO>(
      `/products/search?q=${encodeURIComponent(
        q,
      )}&limit=${PAGE_SIZE}&skip=${skip}`,
    );
    return toProductsResponse(data);
  },

  getProductById: async (id: number): Promise<Product> => {
    const {data} = await httpClient.get<ProductDTO>(`/products/${id}`);
    return toProduct(data);
  },

  getCategories: async (): Promise<Category[]> => {
    const {data} = await httpClient.get<CategoryDTO[]>('/products/categories');
    return data.map(toCategory);
  },

  getProductsByCategory: async (
    category: string,
    skip: number,
    sortBy?: SortBy,
    order?: SortOrder,
  ): Promise<ProductsResponse> => {
    const sort = buildSortParams(sortBy, order);
    const {data} = await httpClient.get<ProductsResponseDTO>(
      `/products/category/${encodeURIComponent(
        category,
      )}?limit=${PAGE_SIZE}&skip=${skip}${sort}`,
    );
    return toProductsResponse(data);
  },
};
