import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Icon } from '../../../shared/components';
import { colors, radius, spacing, typography } from '../../../shared/theme';
import type { ProductReview, RootParamList } from '../../../shared/types';
import { ReviewCard } from '../components';
import { useProductDetail, useProductDetailActions } from '../hooks';
import { BADGE_COLOR, originalPrice } from '../utils';

type Nav = NativeStackNavigationProp<RootParamList>;
type RouteT = RouteProp<RootParamList, 'ProductDetail'>;

const { width: SCREEN_WIDTH } = Dimensions.get('window');

function SectionTitle({ label }: { label: string }) {
  return (
    <View style={sectionTitleStyles.row}>
      <View style={sectionTitleStyles.accent} />
      <Text style={sectionTitleStyles.text}>{label}</Text>
    </View>
  );
}

const sectionTitleStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  accent: {
    width: 3,
    height: 16,
    backgroundColor: colors.primary,
    borderRadius: 2,
    marginRight: spacing.xs,
  },
  text: { fontSize: 15, fontWeight: '700', color: colors.text },
});

export function ProductDetailScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<RouteT>();
  const { productId } = route.params;

  const {
    data: product,
    isLoading,
    isError,
    isRefetching,
    refetch,
  } = useProductDetail(productId);

  const { favorite, handleToggleFavorite, handleShare } =
    useProductDetailActions(product);

  const [activeImage, setActiveImage] = useState(0);
  const listRef = useRef<FlatList<string>>(null);

  const renderImage = useCallback(
    ({ item }: { item: string }) => (
      <Image
        source={{ uri: item }}
        style={styles.galleryImage}
        resizeMode="contain"
      />
    ),
    [],
  );

  const getImageLayout = useCallback(
    (_: ArrayLike<string> | null | undefined, index: number) => ({
      length: SCREEN_WIDTH,
      offset: SCREEN_WIDTH * index,
      index,
    }),
    [],
  );

  const renderReview = useCallback(
    ({ item }: { item: ProductReview }) => <ReviewCard review={item} />,
    [],
  );

  const getReviewLayout = useCallback(
    (_: ArrayLike<ProductReview> | null | undefined, index: number) => ({
      length: 100,
      offset: 100 * index,
      index,
    }),
    [],
  );

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (isError || !product) {
    return (
      <View style={styles.center}>
        <Icon name="warning-outline" size={48} color={colors.textSecondary} />
        <Text style={styles.errorText}>No se pudo cargar el producto</Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => refetch()}>
          <Text style={styles.retryText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const badgeColor = BADGE_COLOR[product.availabilityStatus] ?? '#6B7280';
  const hasDiscount = product.discountPercentage > 0;
  const priceOriginal = hasDiscount
    ? originalPrice(product.price, product.discountPercentage)
    : null;

  const specs = [
    product.sku
      ? { iconName: 'pricetag-outline', label: 'SKU', value: product.sku }
      : null,
    product.weight
      ? {
        iconName: 'barbell-outline',
        label: 'Peso',
        value: `${product.weight} kg`,
      }
      : null,
    product.dimensions
      ? {
        iconName: 'resize-outline',
        label: 'Dimensiones',
        value: `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm`,
      }
      : null,
    product.minimumOrderQuantity
      ? {
        iconName: 'cube-outline',
        label: 'Cant. mínima',
        value: `${product.minimumOrderQuantity} uds.`,
      }
      : null,
  ].filter(Boolean) as { iconName: string; label: string; value: string }[];

  return (
    <View style={styles.root}>
      <View style={styles.toolbar} pointerEvents="box-none">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.toolbarBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Icon name="chevron-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.toolbarActions}>
          <TouchableOpacity
            onPress={handleShare}
            style={styles.toolbarBtn}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Icon name="share-social-outline" size={20} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleToggleFavorite}
            style={[styles.toolbarBtn, favorite && styles.toolbarBtnFav]}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Icon
              name={favorite ? 'heart' : 'heart-outline'}
              size={20}
              color={favorite ? '#EF4444' : colors.text}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces
        style={styles.scroll}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }>
        <View style={styles.galleryContainer}>
          <FlatList
            ref={listRef}
            data={product.images}
            keyExtractor={(_, i) => String(i)}
            renderItem={renderImage}
            getItemLayout={getImageLayout}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={e => {
              const index = Math.round(
                e.nativeEvent.contentOffset.x / SCREEN_WIDTH,
              );
              setActiveImage(index);
            }}
          />
          {product.images.length > 1 && (
            <View style={styles.dotsRow}>
              {product.images.map((_, i) => (
                <View
                  key={i}
                  style={[styles.dot, i === activeImage && styles.dotActive]}
                />
              ))}
            </View>
          )}
        </View>

        <View style={styles.infoCard}>
          <View style={styles.titlePriceRow}>
            <Text style={styles.productTitle} numberOfLines={2}>
              {product.title}
            </Text>
            <View style={styles.priceCol}>
              <Text style={styles.productPrice}>
                ${product.price.toLocaleString()}
              </Text>
              {hasDiscount && priceOriginal !== null && (
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>
                    −{Math.round(product.discountPercentage)}%
                  </Text>
                </View>
              )}
            </View>
          </View>

          <View style={styles.metaRow}>
            <View style={styles.ratingGroup}>
              <Icon name="star" size={13} color="#F59E0B" />
              <Text style={styles.ratingText}>{product.rating.toFixed(1)}</Text>
              {product.reviews && (
                <Text style={styles.reviewCount}>
                  ({product.reviews.length} reseñas)
                </Text>
              )}
            </View>
            <Text style={[styles.stockText, { color: badgeColor }]}>
              {product.availabilityStatus === 'In Stock'
                ? `Stock: ${product.stock} unidades`
                : product.availabilityStatus === 'Low Stock'
                  ? `Poco stock: ${product.stock} uds.`
                  : 'Sin stock'}
            </Text>
          </View>

          {(product.shippingInformation ||
            product.warrantyInformation ||
            product.returnPolicy) && (
              <View style={styles.quickInfoCard}>
                {[
                  product.shippingInformation
                    ? { iconName: 'car-outline', text: product.shippingInformation }
                    : null,
                  product.warrantyInformation
                    ? {
                      iconName: 'shield-checkmark-outline',
                      text: product.warrantyInformation,
                    }
                    : null,
                  product.returnPolicy
                    ? { iconName: 'arrow-undo-outline', text: product.returnPolicy }
                    : null,
                ]
                  .filter(Boolean)
                  .map((row, i, arr) => (
                    <View
                      key={i}
                      style={[
                        styles.quickInfoRow,
                        i < arr.length - 1 && styles.quickInfoRowBorder,
                      ]}>
                      <Icon
                        name={row!.iconName}
                        size={16}
                        color={colors.textSecondary}
                      />
                      <Text style={styles.quickInfoText}>{row!.text}</Text>
                    </View>
                  ))}
              </View>
            )}

          <SectionTitle label="Descripción" />
          <Text style={styles.descText}>{product.description}</Text>

          {specs.length > 0 && (
            <>
              <SectionTitle label="Especificaciones" />
              <View style={styles.specsTable}>
                {specs.map((spec, i) => (
                  <View
                    key={spec.label}
                    style={[
                      styles.specRow,
                      i % 2 === 1 && styles.specRowAlt,
                      i === specs.length - 1 && styles.specRowLast,
                    ]}>
                    <Icon
                      name={spec.iconName}
                      size={15}
                      color={colors.textSecondary}
                    />
                    <Text style={styles.specLabel}>{spec.label}</Text>
                    <Text style={styles.specValue}>{spec.value}</Text>
                  </View>
                ))}
              </View>
            </>
          )}

          {product.tags && product.tags.length > 0 && (
            <View style={styles.tagsRow}>
              {product.tags.map(tag => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText}>#{tag}</Text>
                </View>
              ))}
            </View>
          )}

          {product.reviews && product.reviews.length > 0 && (
            <>
              <View style={styles.reviewsHeader}>
                <SectionTitle label="Reseñas" />
                <View style={styles.avgRatingBadge}>
                  <Icon name="star" size={13} color="#D97706" />
                  <Text style={styles.avgRatingText}>
                    {product.rating.toFixed(1)}
                  </Text>
                </View>
              </View>
              <FlatList
                data={product.reviews}
                keyExtractor={(_, i) => String(i)}
                renderItem={renderReview}
                getItemLayout={getReviewLayout}
                scrollEnabled={false}
              />
            </>
          )}
        </View>

        <View style={styles.bottomPad} />
      </ScrollView>

      <View style={styles.cta}>
        {product.stock > 0 && product.minimumOrderQuantity && (
          <Text style={styles.minQtyText}>
            Pedido mínimo: {product.minimumOrderQuantity} unidades
          </Text>
        )}
        <TouchableOpacity
          style={[
            styles.ctaButton,
            product.availabilityStatus === 'Out of Stock' &&
            styles.ctaButtonDisabled,
          ]}
          activeOpacity={0.85}
          disabled={product.availabilityStatus === 'Out of Stock'}>
          <Text style={styles.ctaText}>
            {product.availabilityStatus === 'Out of Stock'
              ? 'Sin stock'
              : 'Agregar al carrito'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  scroll: { flex: 1 },

  toolbar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.sm,
  },
  toolbarBtn: {
    width: 38,
    height: 38,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 4,
  },
  toolbarBtnFav: { backgroundColor: '#FEE2E2' },
  toolbarActions: { flexDirection: 'row', gap: spacing.sm },

  galleryContainer: { position: 'relative' },
  galleryImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH * 0.88,
    backgroundColor: '#F5F5F7',
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: spacing.sm,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: radius.full,
    backgroundColor: colors.border,
  },
  dotActive: { backgroundColor: colors.primary, width: 18, borderRadius: 3 },

  infoCard: { paddingHorizontal: spacing.lg, paddingTop: spacing.md },

  titlePriceRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  productTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    lineHeight: 25,
  },
  priceCol: { alignItems: 'flex-end', paddingTop: 2 },
  productPrice: { fontSize: 20, fontWeight: '800', color: colors.text },
  discountBadge: {
    backgroundColor: '#DCFCE7',
    borderRadius: radius.full,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    marginTop: 2,
  },
  discountText: { fontSize: 11, fontWeight: '700', color: '#16A34A' },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  ratingGroup: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  ratingText: { fontSize: 13, fontWeight: '600', color: colors.text },
  reviewCount: { fontSize: 12, color: colors.textSecondary },
  stockText: { fontSize: 12, fontWeight: '600' },

  quickInfoCard: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  quickInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    backgroundColor: colors.white,
  },
  quickInfoRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  quickInfoIcon: { width: 22, alignItems: 'center' },
  quickInfoText: {
    ...typography.label,
    color: colors.textSecondary,
    flex: 1,
  },

  descText: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 24,
    fontSize: 14,
  },

  specsTable: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  specRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  specRowAlt: { backgroundColor: colors.background },
  specRowLast: { borderBottomWidth: 0 },
  specIcon: { width: 22, alignItems: 'center', marginRight: spacing.sm },
  specLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSecondary,
    width: 110,
  },
  specValue: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    flex: 1,
  },

  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  tag: {
    backgroundColor: colors.primary + '12',
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  tagText: { fontSize: 12, fontWeight: '600', color: colors.primary },

  reviewsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  avgRatingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#FEF3C7',
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    marginTop: spacing.lg,
  },
  avgRatingText: { fontSize: 13, fontWeight: '800', color: '#92400E' },

  cta: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  minQtyText: {
    ...typography.label,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  ctaButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  ctaButtonDisabled: {
    backgroundColor: colors.border,
    shadowOpacity: 0,
    elevation: 0,
  },
  ctaText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  errorText: {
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

  bottomPad: { height: spacing.xl },
});
