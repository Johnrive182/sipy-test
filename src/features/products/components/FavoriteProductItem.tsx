import React, {memo, useCallback} from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Icon} from '../../../shared/components';
import {colors, radius, spacing, typography} from '../../../shared/theme';
import type {Product} from '../../../shared/types';

interface FavoriteProductItemProps {
  item: Product;
  onPress: (productId: number) => void;
}

function FavoriteProductItemComponent({
  item,
  onPress,
}: FavoriteProductItemProps) {
  const handlePress = useCallback(() => onPress(item.id), [item.id, onPress]);

  return (
    <TouchableOpacity
      style={styles.row}
      onPress={handlePress}
      activeOpacity={0.85}>
      <Image
        source={{uri: item.thumbnail}}
        style={styles.thumb}
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.price}>${item.price.toLocaleString()}</Text>
      </View>
      <Icon name="heart" size={20} color="#EF4444" style={{marginLeft: spacing.sm}} />
    </TouchableOpacity>
  );
}

export const FavoriteProductItem = memo(FavoriteProductItemComponent);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.md,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    padding: spacing.sm,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  thumb: {
    width: 52,
    height: 52,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
  },
  info: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  title: {
    ...typography.label,
    color: colors.text,
  },
  price: {
    ...typography.label,
    color: colors.primary,
    fontWeight: '700',
    marginTop: 2,
  },
});
