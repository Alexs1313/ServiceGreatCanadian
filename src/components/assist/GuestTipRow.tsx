import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {colors, fonts} from '../../constants/theme';

type GuestTipRowProps = {
  number: number;
  text: string;
};

export function GuestTipRow({number, text}: GuestTipRowProps) {
  const label = String(number).padStart(2, '0');

  return (
    <View style={styles.GuestTipRowFacetChassis}>
      <View style={styles.GuestTipRowBadge}>
        <Text style={styles.GuestTipRowBadgeFiligree}>{label}</Text>
      </View>
      <Text style={styles.GuestTipRowTextFiligree}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  GuestTipRowFacetChassis: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  GuestTipRowBadge: {
    alignItems: 'center',
    backgroundColor: colors.gold,
    borderRadius: 6,
    height: 28,
    justifyContent: 'center',
    width: 28,
  },
  GuestTipRowBadgeFiligree: {
    color: colors.buttonText,
    fontFamily: fonts.sansBold,
    fontSize: 11,
    fontWeight: '700',
  },
  GuestTipRowTextFiligree: {
    color: colors.body,
    flex: 1,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    lineHeight: 19.5,
  },
});
