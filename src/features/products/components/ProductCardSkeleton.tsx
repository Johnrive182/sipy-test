import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Skeleton} from '../../../shared/components/Skeleton';
import {colors, spacing} from '../../../shared/theme';
import {CARD_WIDTH} from '../utils';

const IMAGE_HEIGHT = Math.round(CARD_WIDTH * 1.05);

export function ProductCardSkeleton() {
  return (
    <View style={styles.card}>
      <Skeleton height={IMAGE_HEIGHT} borderRadius={0} />
      <View style={styles.body}>
        <Skeleton height={13} width="85%" style={styles.row} />
        <Skeleton height={13} width="60%" style={styles.row} />
        <Skeleton height={15} width="45%" style={styles.row} />
        <Skeleton height={12} width="30%" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: colors.white,
    borderRadius: 14,
    marginBottom: spacing.md,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  body: {
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
    gap: 6,
  },
  row: {marginBottom: 2},
});
