import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import {
  formatEventSubtitle,
  type ResortEvent,
} from '../../data/events';
import {colors, fonts} from '../../constants/theme';

type ResortEventCardProps = {
  event: ResortEvent;
  onView: () => void;
};

export function ResortEventCard({event, onView}: ResortEventCardProps) {
  return (
    <View style={styles.ResortEventCardFacetChassis}>
      <View style={styles.ResortEventCardTopRow}>
        <View style={styles.ResortEventCardTag}>
          <Text style={styles.ResortEventCardTagFiligree}>{event.category}</Text>
        </View>
        <Text style={styles.ResortEventCardTimeFiligree}>{event.time}</Text>
      </View>

      <Text style={styles.ResortEventCardTitleFiligree}>{event.title}</Text>
      <Text style={styles.ResortEventCardSubtitleFiligree}>
        {formatEventSubtitle(event)}
      </Text>
      <Text style={styles.ResortEventCardDescription}>{event.description}</Text>

      <Pressable
        onPress={onView}
        style={({pressed}) => [
          styles.ResortEventCardViewPortico,
          pressed && styles.ResortEventCardViewPressedDim,
        ]}>
        <Text style={styles.ResortEventCardViewFiligree}>View Event</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ResortEventCardFacetChassis: {
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderRadius: 16,
    borderWidth: 1,
    gap: 4,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  ResortEventCardTopRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ResortEventCardTag: {
    backgroundColor: '#1e1e1e',
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  ResortEventCardTagFiligree: {
    color: colors.gold,
    fontFamily: fonts.sansBold,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  ResortEventCardTimeFiligree: {
    color: colors.gold,
    fontFamily: fonts.sansSemiBold,
    fontSize: 12,
    fontWeight: '600',
  },
  ResortEventCardTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifBold,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 19.5,
    paddingTop: 3,
  },
  ResortEventCardSubtitleFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
  },
  ResortEventCardDescription: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
    lineHeight: 18,
    paddingBottom: 6,
    paddingTop: 4,
  },
  ResortEventCardViewPortico: {
    alignItems: 'center',
    backgroundColor: '#1e1e1e',
    borderColor: colors.cardBorder,
    borderRadius: 10,
    borderWidth: 1,
    padding: 11,
  },
  ResortEventCardViewPressedDim: {
    opacity: 0.85,
  },
  ResortEventCardViewFiligree: {
    color: colors.gold,
    fontFamily: fonts.sansSemiBold,
    fontSize: 13,
    fontWeight: '600',
  },
});
