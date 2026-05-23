import {useInfiniteQuery, useQuery} from '@tanstack/react-query';
import type {InfiniteData} from '@tanstack/react-query';
import type {ProductsResponse, SortBy, SortOrder} from '../../../shared/types';
import {productsApi} from '../api';

export interface SortConfig {
  by: SortBy | undefined;
  order: SortOrder | undefined;
}

export function useProducts(
  search: string,
  category: string | null,
  sort: SortConfig,
) {
  return useInfiniteQuery<
    ProductsResponse,
    Error,
    InfiniteData<ProductsResponse>,
    readonly [string, string, string, SortConfig],
    number
  >({
    queryKey: ['products', search, category ?? '', sort] as const,
    queryFn: ({pageParam}) => {
      if (search) {
        return productsApi.searchProducts(search, pageParam);
      }
      if (category) {
        return productsApi.getProductsByCategory(
          category,
          pageParam,
          sort.by,
          sort.order,
        );
      }
      return productsApi.getProducts(pageParam, sort.by, sort.order);
    },
    initialPageParam: 0,
    getNextPageParam: lastPage => {
      const next = lastPage.skip + lastPage.limit;
      return next < lastPage.total ? next : undefined;
    },
    retry: 2,
    staleTime: 2 * 60 * 1000,
  });
}

export function useProductDetail(id: number) {
  return useQuery({
    queryKey: ['products', id] as const,
    queryFn: () => productsApi.getProductById(id),
    enabled: id > 0,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ['products', 'categories'] as const,
    queryFn: productsApi.getCategories,
    staleTime: 10 * 60 * 1000,
  });
}

export function useFeaturedProducts() {
  return useQuery({
    queryKey: ['products', 'featured'] as const,
    queryFn: () => productsApi.getProducts(0),
    staleTime: 5 * 60 * 1000,
    select: data => data.products.slice(0, 8),
  });
}

export {useProductDetailActions} from './useProductDetailActions';
