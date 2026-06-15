import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import type {ServiceItem} from '../../data/services';
import {colors} from '../../constants/theme';
import {fonts} from '../../constants/theme';

type ServiceCardProps = {
  service: ServiceItem;
  onBook: () => void;
};

export function ServiceCard({service, onBook}: ServiceCardProps) {
  return (
    <View style={styles.ServiceCardFacetChassis}>
      <View style={styles.ServiceCardHeaderLintel}>
        <View style={styles.ServiceCardIconEnclave}>
          <Text style={styles.ServiceCardEmojiSigil}>{service.emoji}</Text>
        </View>
        <View style={styles.ServiceCardTitleWrap}>
          <View style={styles.ServiceCardTitleRow}>
            <Text style={styles.ServiceCardTitleFiligree}>{service.title}</Text>
            <View style={styles.ServiceCardCategoryBadge}>
              <Text style={styles.ServiceCardCategoryFiligree}>
                {service.category}
              </Text>
            </View>
          </View>
          <Text style={styles.ServiceCardHoursFiligree}>{service.hours}</Text>
        </View>
      </View>

      <Text style={styles.ServiceCardDescription}>{service.description}</Text>

      <Pressable
        onPress={onBook}
        style={({pressed}) => [
          styles.ServiceCardBookPortico,
          pressed && styles.ServiceCardBookPressedDim,
        ]}>
        <Text style={styles.ServiceCardBookFiligree}>Book Now</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ServiceCardFacetChassis: {
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderRadius: 16,
    borderWidth: 1,
    gap: 9,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  ServiceCardHeaderLintel: {
    flexDirection: 'row',
    gap: 12,
  },
  ServiceCardIconEnclave: {
    alignItems: 'center',
    backgroundColor: '#1e1e1e',
    borderRadius: 12,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  ServiceCardEmojiSigil: {
    fontSize: 20,
  },
  ServiceCardTitleWrap: {
    flex: 1,
    gap: 4,
  },
  ServiceCardTitleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  ServiceCardTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifSemiBold,
    fontSize: 14,
    fontWeight: '600',
  },
  ServiceCardCategoryBadge: {
    backgroundColor: '#1e1e1e',
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  ServiceCardCategoryFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansBold,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  ServiceCardHoursFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 11,
  },
  ServiceCardDescription: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    lineHeight: 19.5,
  },
  ServiceCardBookPortico: {
    alignItems: 'center',
    backgroundColor: '#1e1e1e',
    borderColor: colors.border,
    borderRadius: 10,
    borderWidth: 1,
    paddingVertical: 12,
  },
  ServiceCardBookPressedDim: {
    opacity: 0.85,
  },
  ServiceCardBookFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansSemiBold,
    fontSize: 13,
    fontWeight: '600',
  },
});
