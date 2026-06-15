import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import type {ResortEvent} from '../../data/events';
import {colors, fonts} from '../../constants/theme';

type SavedEventCardProps = {
  event: ResortEvent;
};

export function SavedEventCard({event}: SavedEventCardProps) {
  return (
    <View style={styles.SavedEventCardFacetChassis}>
      <View style={styles.SavedEventCardTopRow}>
        <View style={styles.SavedEventCardCategoryBadge}>
          <Text style={styles.SavedEventCardCategoryFiligree}>
            {event.category}
          </Text>
        </View>
        <View style={styles.SavedEventCardSavedBadge}>
          <Text style={styles.SavedEventCardSavedFiligree}>SAVED</Text>
        </View>
      </View>
      <Text style={styles.SavedEventCardTitleFiligree}>{event.title}</Text>
      <Text style={styles.SavedEventCardLocationFiligree}>{event.location}</Text>
      <Text style={styles.SavedEventCardScheduleFiligree}>
        {event.dayShort} · {event.time}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  SavedEventCardFacetChassis: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 16,
    borderWidth: 1,
    gap: 6,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  SavedEventCardTopRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  SavedEventCardCategoryBadge: {
    backgroundColor: '#513607',
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  SavedEventCardCategoryFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansBold,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  SavedEventCardSavedBadge: {
    borderColor: '#2c8052',
    borderRadius: 5,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  SavedEventCardSavedFiligree: {
    color: '#2c8052',
    fontFamily: fonts.sansBold,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  SavedEventCardTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifSemiBold,
    fontSize: 15,
    fontWeight: '600',
    paddingTop: 2,
  },
  SavedEventCardLocationFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
  },
  SavedEventCardScheduleFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
  },
});
