import {useCallback} from 'react';
import {Linking, Share} from 'react-native';
import {useFavorites} from '../../../shared/contexts/FavoritesContext';
import type {Product} from '../../../shared/types';

interface ProductDetailActions {
  favorite: boolean;
  handleToggleFavorite: () => void;
  handleShare: () => Promise<void>;
}

export function useProductDetailActions(
  product: Product | undefined,
): ProductDetailActions {
  const {isFavorite, toggleFavorite} = useFavorites();

  const favorite = product ? isFavorite(product.id) : false;

  const handleToggleFavorite = useCallback(() => {
    if (product) {
      toggleFavorite(product);
    }
  }, [product, toggleFavorite]);

  const handleShare = useCallback(async () => {
    if (!product) {
      return;
    }
    const message = `¡Mira este producto en SIPY!\n\n${
      product.title
    }\n$${product.price.toLocaleString()}\n${product.description}\n\n${
      product.thumbnail
    }`;
    const waUrl = `whatsapp://send?text=${encodeURIComponent(message)}`;
    const canOpen = await Linking.canOpenURL(waUrl);
    if (canOpen) {
      Linking.openURL(waUrl);
    } else {
      Share.share({message});
    }
  }, [product]);

  return {favorite, handleToggleFavorite, handleShare};
}
