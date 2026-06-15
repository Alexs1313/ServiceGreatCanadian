import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';

import {
  formatDiningPrice,
  getDiningItemImage,
  type DiningMenuItem,
} from '../../data/dining';
import {colors, fonts} from '../../constants/theme';

type DiningMenuItemCardProps = {
  item: DiningMenuItem;
  onAdd: () => void;
};

export function DiningMenuItemCard({item, onAdd}: DiningMenuItemCardProps) {
  return (
    <View style={styles.DiningMenuItemCardFacetChassis}>
      <View style={styles.DiningMenuItemCardRow}>
        <Image
          source={getDiningItemImage(item)}
          style={styles.DiningMenuItemCardThumb}
        />
        <View style={styles.DiningMenuItemCardContent}>
          <View style={styles.DiningMenuItemCardTitleRow}>
            <Text style={styles.DiningMenuItemCardTitleFiligree} numberOfLines={2}>
              {item.name}
            </Text>
            <Text style={styles.DiningMenuItemCardPriceFiligree}>
              {formatDiningPrice(item.price)}
            </Text>
          </View>
          <Text style={styles.DiningMenuItemCardCategoryFiligree}>
            {item.category}
          </Text>
          <Text style={styles.DiningMenuItemCardDescription}>{item.description}</Text>
          <Pressable
            onPress={onAdd}
            style={({pressed}) => [
              styles.DiningMenuItemCardAddPortico,
              pressed && styles.DiningMenuItemCardAddPressedDim,
            ]}>
            <Text style={styles.DiningMenuItemCardAddFiligree}>Add</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  DiningMenuItemCardFacetChassis: {
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderRadius: 13,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  DiningMenuItemCardRow: {
    flexDirection: 'row',
    gap: 11,
  },
  DiningMenuItemCardThumb: {
    borderRadius: 11,
    height: 44,
    width: 44,
  },
  DiningMenuItemCardContent: {
    flex: 1,
    gap: 2,
  },
  DiningMenuItemCardTitleRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'space-between',
  },
  DiningMenuItemCardTitleFiligree: {
    color: colors.cream,
    flex: 1,
    fontFamily: fonts.serifSemiBold,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 16.9,
  },
  DiningMenuItemCardPriceFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansBold,
    fontSize: 14,
    fontWeight: '700',
  },
  DiningMenuItemCardCategoryFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 9,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  DiningMenuItemCardDescription: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 11,
    lineHeight: 15.4,
    marginBottom: 6,
  },
  DiningMenuItemCardAddPortico: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(201, 164, 48, 0.05)',
    borderColor: colors.goldMuted,
    borderRadius: 7,
    borderWidth: 1,
    paddingHorizontal: 15,
    paddingVertical: 7,
  },
  DiningMenuItemCardAddPressedDim: {
    opacity: 0.85,
  },
  DiningMenuItemCardAddFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansSemiBold,
    fontSize: 11,
    fontWeight: '600',
  },
});
