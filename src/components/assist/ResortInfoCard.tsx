import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import type {ResortInfoSection} from '../../data/assist';
import {colors, fonts} from '../../constants/theme';

type ResortInfoCardProps = {
  section: ResortInfoSection;
};

export function ResortInfoCard({section}: ResortInfoCardProps) {
  return (
    <View style={styles.ResortInfoCardFacetChassis}>
      <Text style={styles.ResortInfoCardEmojiSigil}>{section.emoji}</Text>
      <View style={styles.ResortInfoCardContent}>
        <Text style={styles.ResortInfoCardTitleFiligree}>{section.title}</Text>
        <Text style={styles.ResortInfoCardDescription}>{section.description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ResortInfoCardFacetChassis: {
    alignItems: 'flex-start',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  ResortInfoCardEmojiSigil: {
    fontSize: 20,
    marginTop: 2,
  },
  ResortInfoCardContent: {
    flex: 1,
    gap: 4,
  },
  ResortInfoCardTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifSemiBold,
    fontSize: 14,
    fontWeight: '600',
  },
  ResortInfoCardDescription: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    lineHeight: 19.5,
  },
});
