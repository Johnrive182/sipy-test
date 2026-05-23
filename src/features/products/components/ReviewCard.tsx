import React, {memo} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Icon} from '../../../shared/components';
import {colors, radius, spacing, typography} from '../../../shared/theme';
import type {ProductReview} from '../../../shared/types';
import {formatDate} from '../utils';

interface ReviewCardProps {
  review: ProductReview;
}

function ReviewCardComponent({review}: ReviewCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {review.reviewerName.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View style={styles.meta}>
          <Text style={styles.name}>{review.reviewerName}</Text>
          <Text style={styles.date}>{formatDate(review.date)}</Text>
        </View>
        <View style={styles.starsRow}>
          {Array.from({length: 5}, (_, i) => (
            <Icon
              key={i}
              name={i < review.rating ? 'star' : 'star-outline'}
              size={12}
              color="#F59E0B"
            />
          ))}
        </View>
      </View>
      <Text style={styles.comment}>{review.comment}</Text>
    </View>
  );
}

export const ReviewCard = memo(ReviewCardComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {color: colors.white, fontWeight: '700', fontSize: 14},
  meta: {flex: 1},
  name: {...typography.label, color: colors.text, fontWeight: '600'},
  date: {fontSize: 10, color: colors.textSecondary, marginTop: 1},
  starsRow: {flexDirection: 'row', gap: 2},
  comment: {...typography.body, color: colors.textSecondary, lineHeight: 20},
});
