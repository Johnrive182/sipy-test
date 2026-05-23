import React, {memo, useCallback} from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {colors, radius, spacing, typography} from '../../../shared/theme';
import type {Product} from '../../../shared/types';

interface FeaturedProductItemProps {
  item: Product;
  onPress: (productId: number) => void;
}

function FeaturedProductItemComponent({
  item,
  onPress,
}: FeaturedProductItemProps) {
  const handlePress = useCallback(() => onPress(item.id), [item.id, onPress]);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handlePress}
      activeOpacity={0.85}>
      <Image
        source={{uri: item.thumbnail}}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.price}>${item.price.toLocaleString()}</Text>
      </View>
    </TouchableOpacity>
  );
}

export const FeaturedProductItem = memo(FeaturedProductItemComponent);

const styles = StyleSheet.create({
  card: {
    width: 130,
    backgroundColor: colors.white,
    borderRadius: radius.md,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {width: '100%', height: 100},
  info: {padding: spacing.sm},
  title: {
    ...typography.error,
    color: colors.text,
    fontWeight: '600',
    marginBottom: 2,
  },
  price: {
    ...typography.label,
    color: colors.primary,
    fontWeight: '700',
  },
});
