import {Dimensions} from 'react-native';
import {spacing} from '../../../shared/theme';

const {width: SCREEN_WIDTH} = Dimensions.get('window');

export const CARD_WIDTH = (SCREEN_WIDTH - spacing.lg * 2 - spacing.sm) / 2;
export const CARD_IMAGE_HEIGHT = Math.round(CARD_WIDTH * 1.05);
export const CARD_INFO_HEIGHT = 88;
export const CARD_HEIGHT = CARD_IMAGE_HEIGHT + CARD_INFO_HEIGHT;
export const CARD_ROW_HEIGHT = CARD_HEIGHT + spacing.md;

export const CATEGORY_ITEM_WIDTH = 72;
export const CATEGORY_ITEM_HEIGHT = 80;
export const FEATURED_ITEM_WIDTH = 130;
export const FAVORITE_ROW_HEIGHT = 68 + spacing.sm;

export const BADGE_COLOR: Record<string, string> = {
  'In Stock': '#10B981',
  'Low Stock': '#F59E0B',
  'Out of Stock': '#EF4444',
};

export function renderStars(rating: number): string {
  return Array.from({length: 5}, (_, i) =>
    i < Math.round(rating) ? '★' : '☆',
  ).join('');
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function originalPrice(price: number, discount: number): number {
  return Math.round((price / (1 - discount / 100)) * 100) / 100;
}
