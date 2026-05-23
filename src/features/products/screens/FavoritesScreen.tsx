import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFavorites } from '../../../shared/contexts/FavoritesContext';
import { Icon } from '../../../shared/components';
import { colors, radius, spacing, typography } from '../../../shared/theme';
import type { Product, RootParamList } from '../../../shared/types';

type Nav = NativeStackNavigationProp<RootParamList>;

export function FavoritesScreen() {
  const navigation = useNavigation<Nav>();
  const { favorites, toggleFavorite } = useFavorites();

  const goToDetail = useCallback(
    (productId: number) => navigation.navigate('ProductDetail', { productId }),
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: Product }) => (
      <TouchableOpacity
        style={styles.row}
        onPress={() => goToDetail(item.id)}
        activeOpacity={0.85}>
        <Image
          source={{ uri: item.thumbnail }}
          style={styles.thumb}
          resizeMode="cover"
        />
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.price}>${item.price.toLocaleString()}</Text>
          <Text style={styles.rating}>★ {item.rating.toFixed(1)}</Text>
        </View>
        <TouchableOpacity
          onPress={() => toggleFavorite(item)}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Icon name="heart" size={22} color="#EF4444" />
        </TouchableOpacity>
      </TouchableOpacity>
    ),
    [goToDetail, toggleFavorite],
  );

  return (
    <View style={styles.root}>

      <View style={styles.glowCircleTop} />
      <View style={styles.glowCircleBottom} />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mis favoritos</Text>
        <Text style={styles.headerCount}>{favorites.length} productos</Text>
      </View>

      <FlatList
        data={favorites}
        keyExtractor={item => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={
          favorites.length === 0 ? styles.emptyContainer : styles.list
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Icon
              name="heart-dislike-outline"
              size={56}
              color="rgba(255, 255, 255, 0.4)"
              style={{ marginBottom: spacing.md }}
            />
            <Text style={styles.emptyTitle}>Sin favoritos aún</Text>
            <Text style={styles.emptySubtitle}>
              Explora el catálogo y toca el corazón para guardar productos
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },

  header: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: colors.text },
  headerCount: {
    ...typography.label,
    color: colors.textSecondary,
    marginTop: 2,
  },

  list: { padding: spacing.lg, gap: spacing.sm },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
  },
  info: { flex: 1, marginHorizontal: spacing.sm },
  title: { ...typography.label, color: colors.text, marginBottom: 4 },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 2,
  },
  rating: { fontSize: 12, color: '#F59E0B' },
  heart: { fontSize: 22, color: '#EF4444' },

  emptyContainer: { flex: 1 },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxl,
  },
  emptyEmoji: { fontSize: 56, marginBottom: spacing.md },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});
