import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import type {DiningOrder} from '../../context/DiningContext';
import {formatDiningPrice} from '../../data/dining';
import {colors, fonts} from '../../constants/theme';

type DiningOrderCardProps = {
  order: DiningOrder;
  orderNumber: number;
};

export function DiningOrderCard({order, orderNumber}: DiningOrderCardProps) {
  return (
    <View style={styles.DiningOrderCardFacetChassis}>
      <View style={styles.DiningOrderCardHeader}>
        <Text style={styles.DiningOrderCardTitleFiligree}>
          Dining Order #{orderNumber}
        </Text>
        <View style={styles.DiningOrderCardStatusBadge}>
          <Text style={styles.DiningOrderCardStatusFiligree}>{order.status}</Text>
        </View>
      </View>

      {order.items.map(line => (
        <View key={line.item.id} style={styles.DiningOrderCardItemRow}>
          <Text style={styles.DiningOrderCardItemNameFiligree}>
            {line.item.name} x{line.quantity}
          </Text>
          <Text style={styles.DiningOrderCardItemPriceFiligree}>
            {formatDiningPrice(line.item.price * line.quantity)}
          </Text>
        </View>
      ))}

      <View style={styles.DiningOrderCardDivider} />

      <View style={styles.DiningOrderCardSummaryRow}>
        <Text style={styles.DiningOrderCardSummaryLabelFiligree}>Total</Text>
        <Text style={styles.DiningOrderCardSummaryValueFiligree}>
          {formatDiningPrice(order.totalPrice)}
        </Text>
      </View>
      <View style={styles.DiningOrderCardSummaryRow}>
        <Text style={styles.DiningOrderCardMetaLabel}>Delivery Time</Text>
        <Text style={styles.DiningOrderCardMetaValue}>{order.pickupTime}</Text>
      </View>
      <View style={styles.DiningOrderCardSummaryRow}>
        <Text style={styles.DiningOrderCardMetaLabel}>Room</Text>
        <Text style={styles.DiningOrderCardMetaValue}>{order.roomNumber}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  DiningOrderCardFacetChassis: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 16,
    borderWidth: 1,
    gap: 4,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  DiningOrderCardHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  DiningOrderCardTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifSemiBold,
    fontSize: 15,
    fontWeight: '600',
  },
  DiningOrderCardStatusBadge: {
    borderColor: colors.goldMuted,
    borderRadius: 5,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  DiningOrderCardStatusFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansBold,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  DiningOrderCardItemRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  DiningOrderCardItemNameFiligree: {
    color: colors.cream,
    flex: 1,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    marginRight: 12,
  },
  DiningOrderCardItemPriceFiligree: {
    color: colors.gold,
    fontFamily: fonts.sansSemiBold,
    fontSize: 13,
    fontWeight: '600',
  },
  DiningOrderCardDivider: {
    backgroundColor: colors.border,
    height: 1,
    marginVertical: 8,
  },
  DiningOrderCardSummaryRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 3,
  },
  DiningOrderCardSummaryLabelFiligree: {
    color: colors.cream,
    fontFamily: fonts.sansBold,
    fontSize: 13,
    fontWeight: '700',
  },
  DiningOrderCardSummaryValueFiligree: {
    color: colors.gold,
    fontFamily: fonts.sansBold,
    fontSize: 15,
    fontWeight: '700',
  },
  DiningOrderCardMetaLabel: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
  },
  DiningOrderCardMetaValue: {
    color: colors.cream,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
  },
});
