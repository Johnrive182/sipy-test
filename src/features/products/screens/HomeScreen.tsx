import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { CompositeNavigationProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useState } from 'react';
import {
  FlatList,
  Image,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Icon } from '../../../shared/components';
import { useAuth } from '../../../shared/contexts';
import { useFavorites } from '../../../shared/contexts/FavoritesContext';
import { colors, radius, spacing, typography } from '../../../shared/theme';
import type {
  Category,
  MainTabParamList,
  Product,
  RootParamList,
} from '../../../shared/types';
import {
  CategoryItem,
  FavoriteProductItem,
  FeaturedProductItem,
} from '../components';
import { useCategories, useFeaturedProducts } from '../hooks';
import {
  CATEGORY_ITEM_WIDTH,
  FAVORITE_ROW_HEIGHT,
  FEATURED_ITEM_WIDTH,
} from '../utils';

const CATEGORY_GAP = spacing.sm;
const FEATURED_GAP = spacing.sm;

type HomeNav = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'HomeTab'>,
  NativeStackNavigationProp<RootParamList>
>;

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) {
    return 'Buenos días';
  }
  if (hour < 18) {
    return 'Buenas tardes';
  }
  return 'Buenas noches';
}

export function HomeScreen() {
  const navigation = useNavigation<HomeNav>();
  const { user } = useAuth();
  const { favorites } = useFavorites();
  const [refreshing, setRefreshing] = useState(false);

  const {
    data: categories,
    refetch: refetchCategories,
  } = useCategories();
  const {
    data: featured,
    refetch: refetchFeatured,
  } = useFeaturedProducts();

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await Promise.all([refetchCategories(), refetchFeatured()]);
    } finally {
      setRefreshing(false);
    }
  }, [refetchCategories, refetchFeatured]);

  const goToDetail = useCallback(
    (productId: number) => {
      navigation.navigate('ProductDetail', { productId });
    },
    [navigation],
  );

  const goToExplore = useCallback(
    (initialCategory?: string) => {
      navigation.navigate(
        'ExploreTab',
        initialCategory ? { initialCategory } : undefined,
      );
    },
    [navigation],
  );

  const renderCategory = useCallback(
    ({ item }: { item: Category }) => (
      <CategoryItem item={item} onPress={goToExplore} />
    ),
    [goToExplore],
  );

  const renderFeatured = useCallback(
    ({ item }: { item: Product }) => (
      <FeaturedProductItem item={item} onPress={goToDetail} />
    ),
    [goToDetail],
  );

  const renderFavorite = useCallback(
    ({ item }: { item: Product }) => (
      <FavoriteProductItem item={item} onPress={goToDetail} />
    ),
    [goToDetail],
  );

  const getCategoryItemLayout = useCallback(
    (_: ArrayLike<Category> | null | undefined, index: number) => ({
      length: CATEGORY_ITEM_WIDTH,
      offset: (CATEGORY_ITEM_WIDTH + CATEGORY_GAP) * index,
      index,
    }),
    [],
  );

  const getFeaturedItemLayout = useCallback(
    (_: ArrayLike<Product> | null | undefined, index: number) => ({
      length: FEATURED_ITEM_WIDTH,
      offset: (FEATURED_ITEM_WIDTH + FEATURED_GAP) * index,
      index,
    }),
    [],
  );

  const getFavoriteItemLayout = useCallback(
    (_: ArrayLike<Product> | null | undefined, index: number) => ({
      length: FAVORITE_ROW_HEIGHT,
      offset: FAVORITE_ROW_HEIGHT * index,
      index,
    }),
    [],
  );

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>
            {getGreeting()}, {user?.firstName ?? 'Usuario'} 👋
          </Text>
          <Text style={styles.subGreeting}>Bienvenido a SIPY</Text>
        </View>
        {user?.image ? (
          <Image source={{ uri: user.image }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarInitial}>
              {user?.firstName?.[0] ?? 'U'}
            </Text>
          </View>
        )}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scroll}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }>
        <View style={styles.banner}>
          <View style={styles.bannerText}>
            <Text style={styles.bannerSmall}>Hoy tenemos</Text>
            <Text style={styles.bannerBig}>Envío gratis</Text>
            <Text style={styles.bannerSmall}>en compras desde $50.000</Text>
          </View>
          <Icon name="cube-outline" size={48} color="rgba(255,255,255,0.9)" />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categorías</Text>
            <TouchableOpacity onPress={() => goToExplore()}>
              <Text style={styles.seeAll}>Ver todas</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={categories?.slice(0, 8)}
            keyExtractor={item => item.slug}
            renderItem={renderCategory}
            getItemLayout={getCategoryItemLayout}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Productos destacados</Text>
            <TouchableOpacity onPress={() => goToExplore()}>
              <Text style={styles.seeAll}>Ver todos</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={featured}
            keyExtractor={item => String(item.id)}
            renderItem={renderFeatured}
            getItemLayout={getFeaturedItemLayout}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredList}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Mis favoritos</Text>
          </View>
          {favorites.length === 0 ? (
            <View style={styles.emptyFavorites}>
              <Icon
                name="heart-outline"
                size={40}
                color={colors.textSecondary}
              />
              <Text style={styles.emptyText}>
                Aún no tienes productos favoritos
              </Text>
              <Text style={styles.emptySubText}>
                Explora el catálogo y marca los que te gusten
              </Text>
            </View>
          ) : (
            <FlatList
              data={favorites.slice(0, 4)}
              keyExtractor={item => String(item.id)}
              renderItem={renderFavorite}
              getItemLayout={getFavoriteItemLayout}
              scrollEnabled={false}
            />
          )}
        </View>

        <View style={styles.bottomPad} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },

  header: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  greeting: { ...typography.title, color: colors.white, fontSize: 18 },
  subGreeting: {
    ...typography.subtitle,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: radius.full,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  avatarPlaceholder: {
    width: 42,
    height: 42,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: { color: colors.white, fontSize: 18, fontWeight: '700' },

  banner: {
    margin: spacing.lg,
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bannerText: { flex: 1 },
  bannerSmall: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },
  bannerBig: {
    color: colors.white,
    fontSize: 22,
    fontWeight: '800',
    marginVertical: 2,
  },

  section: { marginBottom: spacing.lg },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  seeAll: {
    ...typography.label,
    color: colors.primary,
  },

  categoryList: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  featuredList: { paddingHorizontal: spacing.lg, gap: spacing.sm },

  emptyFavorites: {
    alignItems: 'center',
    backgroundColor: colors.white,
    marginHorizontal: spacing.lg,
    borderRadius: radius.lg,
    padding: spacing.xl,
  },
  emptyText: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  emptySubText: {
    ...typography.subtitle,
    color: colors.textSecondary,
    textAlign: 'center',
  },

  bottomPad: { height: spacing.xl },
});
