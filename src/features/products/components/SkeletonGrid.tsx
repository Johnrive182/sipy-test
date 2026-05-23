import React from 'react';
import {StyleSheet, View} from 'react-native';
import {spacing} from '../../../shared/theme';
import {ProductCardSkeleton} from './ProductCardSkeleton';

const SKELETON_COUNT = 6;

export function SkeletonGrid() {
  return (
    <View style={styles.grid}>
      {Array.from({length: SKELETON_COUNT}, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    gap: spacing.sm,
  },
});
