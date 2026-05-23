import React, {memo, useCallback} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Icon} from '../../../shared/components';
import {colors, radius, spacing, typography} from '../../../shared/theme';
import type {Category} from '../../../shared/types';

interface CategoryItemProps {
  item: Category;
  onPress: (slug: string) => void;
}

function CategoryItemComponent({item, onPress}: CategoryItemProps) {
  const handlePress = useCallback(
    () => onPress(item.slug),
    [item.slug, onPress],
  );

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handlePress}
      activeOpacity={0.8}>
      <View style={styles.icon}>
        <Icon name="pricetag-outline" size={24} color="#1E5AE6" />
      </View>
      <Text style={styles.name} numberOfLines={1}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );
}

export const CategoryItem = memo(CategoryItemComponent);

const styles = StyleSheet.create({
  card: {alignItems: 'center', width: 72},
  icon: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  emoji: {fontSize: 24},
  name: {
    ...typography.error,
    color: colors.text,
    textAlign: 'center',
    textTransform: 'capitalize',
  },
});
