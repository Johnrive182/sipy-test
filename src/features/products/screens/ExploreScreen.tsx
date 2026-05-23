import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Icon } from '../../../shared/components';
import { useFavorites } from '../../../shared/contexts/FavoritesContext';
import { colors, radius, spacing, typography } from '../../../shared/theme';
import type {
  Category,
  MainTabParamList,
  Product,
  RootParamList,
  SortBy,
  SortOrder,
} from '../../../shared/types';
import { ProductCard, SkeletonGrid } from '../components';
import { useCategories, useProducts } from '../hooks';
import type { SortConfig } from '../hooks';
import { CARD_ROW_HEIGHT } from '../utils';

type Nav = NativeStackNavigationProp<RootParamList>;

interface SortOption {
  label: string;
  by: SortBy | undefined;
  order: SortOrder | undefined;
}

const SORT_OPTIONS: SortOption[] = [
  { label: 'Relevante', by: undefined, order: undefined },
  { label: 'Precio ↑', by: 'price', order: 'asc' },
  { label: 'Precio ↓', by: 'price', order: 'desc' },
  { label: 'Rating', by: 'rating', order: 'desc' },
  { label: 'Nombre A–Z', by: 'title', order: 'asc' },
];

export function ExploreScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<RouteProp<MainTabParamList, 'ExploreTab'>>();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [searchVisible, setSearchVisible] = useState(false);
  const [filterVisible, setFilterVisible] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSort, setSelectedSort] = useState(0);

  useEffect(() => {
    const cat = route.params?.initialCategory;
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [route.params?.initialCategory]);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchInput.trim()), 500);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const toggleSearch = useCallback(() => {
    setSearchVisible(prev => {
      if (prev) {
        setSearchInput('');
      }
      return !prev;
    });
  }, []);

  const toggleFilter = useCallback(() => {
    setFilterVisible(prev => !prev);
  }, []);

  const sort: SortConfig = useMemo(
    () => ({
      by: SORT_OPTIONS[selectedSort].by,
      order: SORT_OPTIONS[selectedSort].order,
    }),
    [selectedSort],
  );

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    refetch,
  } = useProducts(debouncedSearch, selectedCategory, sort);

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await refetch();
    } finally {
      setRefreshing(false);
    }
  }, [refetch]);

  const { data: categories } = useCategories();

  const products = useMemo(
    () => data?.pages.flatMap(page => page.products) ?? [],
    [data],
  );

  const totalCount = data?.pages[0]?.total ?? 0;

  const headerTitle = useMemo(
    () =>
      selectedCategory
        ? selectedCategory
          .split('-')
          .map(w => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ')
        : 'Explorar',
    [selectedCategory],
  );

  const categoryData: Category[] = useMemo(
    () => [{ slug: '', name: 'Todos', url: '' }, ...(categories ?? [])],
    [categories],
  );

  const goToDetail = useCallback(
    (productId: number) => navigation.navigate('ProductDetail', { productId }),
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: Product }) => (
      <ProductCard
        product={item}
        isFavorite={isFavorite(item.id)}
        onPress={() => goToDetail(item.id)}
        onToggleFavorite={() => toggleFavorite(item)}
      />
    ),
    [isFavorite, goToDetail, toggleFavorite],
  );

  const keyExtractor = useCallback((item: Product) => String(item.id), []);

  const getItemLayout = useCallback(
    (_: ArrayLike<Product> | null | undefined, index: number) => ({
      length: CARD_ROW_HEIGHT,
      offset: CARD_ROW_HEIGHT * Math.floor(index / 2),
      index,
    }),
    [],
  );

  const onEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const ListFooter = useCallback(
    () =>
      isFetchingNextPage ? (
        <ActivityIndicator color={colors.primary} style={styles.footerLoader} />
      ) : null,
    [isFetchingNextPage],
  );

  const ListEmpty = useCallback(
    () =>
      isError ? (
        <View style={styles.center}>
          <Icon name="warning-outline" size={48} color={colors.textSecondary} />
          <Text style={styles.stateText}>
            No se pudieron cargar los productos
          </Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => refetch()}>
            <Text style={styles.retryText}>Reintentar</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.center}>
          <Icon name="search" size={48} color={colors.textSecondary} />
          <Text style={styles.stateText}>Sin resultados</Text>
        </View>
      ),
    [isError, refetch],
  );

  const renderCategoryTab = useCallback(
    ({ item }: { item: Category }) => {
      const slug = item.slug || null;
      const isActive = selectedCategory === slug;
      return (
        <TouchableOpacity
          style={[styles.tab, isActive && styles.tabActive]}
          onPress={() => setSelectedCategory(slug)}>
          <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
            {item.name}
          </Text>
        </TouchableOpacity>
      );
    },
    [selectedCategory],
  );

  const renderSortChip = useCallback(
    ({ item, index }: { item: SortOption; index: number }) => (
      <TouchableOpacity
        style={[
          styles.sortChip,
          selectedSort === index && styles.sortChipActive,
        ]}
        onPress={() => setSelectedSort(index)}>
        <Text
          style={[
            styles.sortChipText,
            selectedSort === index && styles.sortChipTextActive,
          ]}>
          {item.label}
        </Text>
      </TouchableOpacity>
    ),
    [selectedSort],
  );

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <Text style={styles.headerTitle}>{headerTitle}</Text>
            {!isLoading && totalCount > 0 && (
              <Text style={styles.headerCount}>{totalCount} productos</Text>
            )}
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={[styles.iconBtn, searchVisible && styles.iconBtnActive]}
              onPress={toggleSearch}>
              <Icon
                name="search"
                size={18}
                color={searchVisible ? colors.primary : colors.textSecondary}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.iconBtn, filterVisible && styles.iconBtnActive]}
              onPress={toggleFilter}>
              <Icon
                name="options-outline"
                size={18}
                color={filterVisible ? colors.primary : colors.textSecondary}
              />
            </TouchableOpacity>
          </View>
        </View>

        {searchVisible && (
          <View style={styles.searchBar}>
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar productos..."
              placeholderTextColor={colors.placeholder}
              value={searchInput}
              onChangeText={text => {
                setSearchInput(text);
                if (text) {
                  setSelectedCategory(null);
                }
              }}
              returnKeyType="search"
              autoCorrect={false}
              autoFocus
            />
            {searchInput ? (
              <TouchableOpacity onPress={() => setSearchInput('')}>
                <Icon name="close" size={18} color={colors.textSecondary} />
              </TouchableOpacity>
            ) : null}
          </View>
        )}
      </View>

      <View style={styles.tabBar}>
        <FlatList
          data={categoryData}
          keyExtractor={item => item.slug}
          renderItem={renderCategoryTab}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabList}
        />
      </View>

      {filterVisible && (
        <View style={styles.sortRow}>
          <FlatList
            data={SORT_OPTIONS}
            keyExtractor={item => item.label}
            renderItem={renderSortChip}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.sortList}
          />
        </View>
      )}

      {isLoading && products.length === 0 ? (
        <ScrollView
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[colors.primary]}
              tintColor={colors.primary}
            />
          }>
          <SkeletonGrid />
        </ScrollView>
      ) : (
        <FlatList
          data={products}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          getItemLayout={getItemLayout}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
          onEndReached={onEndReached}
          onEndReachedThreshold={0.4}
          ListFooterComponent={ListFooter}
          ListEmptyComponent={ListEmpty}
          refreshing={refreshing}
          onRefresh={onRefresh}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={7}
          removeClippedSubviews
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },

  header: {
    backgroundColor: colors.white,
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: { gap: 2 },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -0.5,
    textTransform: 'capitalize',
  },
  headerCount: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  headerActions: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: radius.full,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnActive: {
    backgroundColor: colors.primary + '15',
  },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.primary + '50',
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    height: 42,
    marginTop: spacing.sm,
  },
  searchInput: { flex: 1, ...typography.body, color: colors.text, fontSize: 14 },

  tabBar: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tabList: {
    paddingHorizontal: spacing.lg,
    gap: 0,
  },
  tab: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: colors.primary,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSecondary,
    textTransform: 'capitalize',
  },
  tabTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },

  sortRow: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: spacing.xs,
  },
  sortList: {
    paddingHorizontal: spacing.lg,
    gap: spacing.xs,
    alignItems: 'center',
  },
  sortChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sortChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  sortChipText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  sortChipTextActive: {
    color: colors.white,
    fontWeight: '700',
  },

  list: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
  },
  row: { justifyContent: 'space-between' },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
  },
  stateText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  retryButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  retryText: { color: colors.white, fontWeight: '700' },
  footerLoader: { paddingVertical: spacing.lg },
});
