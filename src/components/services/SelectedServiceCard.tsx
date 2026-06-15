import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import type {ServiceItem} from '../../data/services';
import {colors} from '../../constants/theme';
import {fonts} from '../../constants/theme';

type SelectedServiceCardProps = {
  service: ServiceItem;
};

export function SelectedServiceCard({service}: SelectedServiceCardProps) {
  return (
    <View style={styles.SelectedServiceCardFacetChassis}>
      <View style={styles.SelectedServiceCardContentMantle}>
        <Text style={styles.SelectedServiceCardEmojiSigil}>{service.emoji}</Text>
        <View>
          <Text style={styles.SelectedServiceCardBadgeFiligree}>
            Selected Service
          </Text>
          <Text style={styles.SelectedServiceCardTitleFiligree}>
            {service.title}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  SelectedServiceCardFacetChassis: {
    backgroundColor: 'rgba(201, 164, 48, 0.2)',
    borderColor: colors.goldMuted,
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
  },
  SelectedServiceCardContentMantle: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 17,
    paddingVertical: 13,
  },
  SelectedServiceCardEmojiSigil: {
    fontSize: 20,
  },
  SelectedServiceCardBadgeFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansBold,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  SelectedServiceCardTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifSemiBold,
    fontSize: 15,
    fontWeight: '600',
    marginTop: 2,
  },
});
