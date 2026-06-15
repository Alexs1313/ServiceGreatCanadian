import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import {formatDiningPrice} from '../../data/dining';
import {colors, fonts} from '../../constants/theme';

type OrderSummaryBarProps = {
  itemCount: number;
  totalPrice: number;
  onReview: () => void;
};

export function OrderSummaryBar({
  itemCount,
  totalPrice,
  onReview,
}: OrderSummaryBarProps) {
  if (itemCount === 0) {
    return null;
  }

  const itemLabel = itemCount === 1 ? '1 item selected' : `${itemCount} items selected`;

  return (
    <View style={styles.OrderSummaryBarFacetChassis}>
      <View style={styles.OrderSummaryBarCountBadge}>
        <Text style={styles.OrderSummaryBarCountFiligree}>{itemCount}</Text>
      </View>
      <View style={styles.OrderSummaryBarDetails}>
        <Text style={styles.OrderSummaryBarItemsFiligree}>{itemLabel}</Text>
        <Text style={styles.OrderSummaryBarTotalFiligree}>
          {formatDiningPrice(totalPrice)}
        </Text>
      </View>
      <Pressable
        onPress={onReview}
        style={({pressed}) => [
          styles.OrderSummaryBarReviewPortico,
          pressed && styles.OrderSummaryBarReviewPressedDim,
        ]}>
        <Text style={styles.OrderSummaryBarReviewFiligree}>Review Order</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  OrderSummaryBarFacetChassis: {
    alignItems: 'center',
    backgroundColor: colors.tabBar,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    flexDirection: 'row',
    gap: 11,
    paddingBottom: 13,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  OrderSummaryBarCountBadge: {
    alignItems: 'center',
    backgroundColor: colors.gold,
    borderRadius: 9,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  OrderSummaryBarCountFiligree: {
    color: colors.buttonText,
    fontFamily: fonts.sansBold,
    fontSize: 13,
    fontWeight: '700',
  },
  OrderSummaryBarDetails: {
    flex: 1,
  },
  OrderSummaryBarItemsFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 11,
  },
  OrderSummaryBarTotalFiligree: {
    color: colors.gold,
    fontFamily: fonts.sansBold,
    fontSize: 15,
    fontWeight: '700',
  },
  OrderSummaryBarReviewPortico: {
    backgroundColor: colors.gold,
    borderRadius: 9,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  OrderSummaryBarReviewPressedDim: {
    opacity: 0.85,
  },
  OrderSummaryBarReviewFiligree: {
    color: colors.buttonText,
    fontFamily: fonts.sansBold,
    fontSize: 12,
    fontWeight: '700',
  },
});
