import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';

import {EVENT_WEEK_DATES} from '../../data/events';
import {colors, fonts} from '../../constants/theme';

type WeekDatePickerProps = {
  selectedDateKey: string;
  datesWithEvents: Set<string>;
  onSelect: (dateKey: string) => void;
};

export function WeekDatePicker({
  selectedDateKey,
  datesWithEvents,
  onSelect,
}: WeekDatePickerProps) {
  return (
    <View style={styles.WeekDatePickerFacetChassis}>
      <Text style={styles.WeekDatePickerSectionFiligree}>This Week</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.WeekDatePickerRow}>
        {EVENT_WEEK_DATES.map(day => {
          const isSelected = day.dateKey === selectedDateKey;
          const hasEvents = datesWithEvents.has(day.dateKey);

          return (
            <Pressable
              key={day.dateKey}
              onPress={() => onSelect(day.dateKey)}
              style={[
                styles.WeekDatePickerDayPortico,
                isSelected && styles.WeekDatePickerDaySelected,
              ]}>
              <Text
                style={[
                  styles.WeekDatePickerDayLabel,
                  isSelected && styles.WeekDatePickerDayLabelSelected,
                ]}>
                {day.dayLabel}
              </Text>
              <Text
                style={[
                  styles.WeekDatePickerDayNum,
                  isSelected && styles.WeekDatePickerDayNumSelected,
                ]}>
                {day.dateNum}
              </Text>
              <View
                style={[
                  styles.WeekDatePickerDot,
                  hasEvents && styles.WeekDatePickerDotActive,
                  isSelected && hasEvents && styles.WeekDatePickerDotSelected,
                ]}
              />
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  WeekDatePickerFacetChassis: {
    gap: 10,
    paddingTop: 16,
  },
  WeekDatePickerSectionFiligree: {
    color: colors.bodyMuted,
    fontFamily: fonts.serifSemiBold,
    fontSize: 14,
    fontWeight: '600',
  },
  WeekDatePickerRow: {
    gap: 5,
    paddingBottom: 4,
  },
  WeekDatePickerDayPortico: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderRadius: 12,
    borderWidth: 1,
    gap: 4,
    justifyContent: 'center',
    minHeight: 64,
    minWidth: 46,
    paddingHorizontal: 5,
    paddingVertical: 9,
  },
  WeekDatePickerDaySelected: {
    backgroundColor: colors.gold,
    borderColor: colors.gold,
  },
  WeekDatePickerDayLabel: {
    color: colors.body,
    fontFamily: fonts.sansSemiBold,
    fontSize: 10,
    fontWeight: '600',
  },
  WeekDatePickerDayLabelSelected: {
    color: colors.surface,
  },
  WeekDatePickerDayNum: {
    color: colors.cream,
    fontFamily: fonts.sansBold,
    fontSize: 17,
    fontWeight: '700',
  },
  WeekDatePickerDayNumSelected: {
    color: colors.surface,
  },
  WeekDatePickerDot: {
    borderRadius: 2.5,
    height: 5,
    width: 5,
  },
  WeekDatePickerDotActive: {
    backgroundColor: colors.gold,
  },
  WeekDatePickerDotSelected: {
    backgroundColor: colors.surface,
  },
});
