import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type {Product} from '../types';

const FAVORITES_KEY = '@sipy/favorites';

interface FavoritesContextValue {
  favorites: Product[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (product: Product) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(
  undefined,
);

export function FavoritesProvider({children}: {children: ReactNode}) {
  const [favorites, setFavorites] = useState<Product[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(FAVORITES_KEY).then(raw => {
      if (raw) {
        setFavorites(JSON.parse(raw) as Product[]);
      }
    });
  }, []);

  const persist = useCallback((items: Product[]) => {
    AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(items));
  }, []);

  const toggleFavorite = useCallback(
    (product: Product) => {
      setFavorites(prev => {
        const exists = prev.some(p => p.id === product.id);
        const next = exists
          ? prev.filter(p => p.id !== product.id)
          : [...prev, product];
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const isFavorite = useCallback(
    (id: number) => favorites.some(p => p.id === id),
    [favorites],
  );

  return (
    <FavoritesContext.Provider value={{favorites, isFavorite, toggleFavorite}}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites(): FavoritesContextValue {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error('useFavorites must be used inside <FavoritesProvider>');
  }
  return ctx;
}
