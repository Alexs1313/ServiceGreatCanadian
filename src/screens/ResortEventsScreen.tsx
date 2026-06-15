import React, {useMemo, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {ResortEventCard} from '../components/events/ResortEventCard';
import {WeekDatePicker} from '../components/events/WeekDatePicker';
import {
  getDefaultSelectedDate,
  getDatesWithEvents,
  getEventsForDate,
} from '../data/events';
import {useAppNavigation} from '../navigation/NavigationContext';
import {colors, fonts, layout} from '../constants/theme';

export function ResortEventsScreen() {
  const {openEventDetail} = useAppNavigation();
  const insets = useSafeAreaInsets();
  const [selectedDateKey, setSelectedDateKey] = useState(
    getDefaultSelectedDate,
  );

  const datesWithEvents = useMemo(() => getDatesWithEvents(), []);
  const events = useMemo(
    () => getEventsForDate(selectedDateKey),
    [selectedDateKey],
  );

  return (
    <View style={styles.ResortEventsScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.ResortEventsScreenListContent,
          {paddingTop: insets.top + 17},
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.ResortEventsScreenHeader}>
          <Text style={styles.ResortEventsScreenTitleFiligree}>
            Resort Events
          </Text>
          <Text style={styles.ResortEventsScreenSubtitleFiligree}>
            Discover events you can visit inside the building.
          </Text>
          <WeekDatePicker
            selectedDateKey={selectedDateKey}
            datesWithEvents={datesWithEvents}
            onSelect={setSelectedDateKey}
          />
        </View>

        {events.length === 0 ? (
          <Text style={styles.ResortEventsScreenEmptyFiligree}>
            No events scheduled for this day.
          </Text>
        ) : (
          events.map(item => (
            <ResortEventCard
              key={item.id}
              event={item}
              onView={() => openEventDetail(item.id)}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  ResortEventsScreenFacetChassis: {
    backgroundColor: colors.surface,
    flex: 1,
  },
  ResortEventsScreenListContent: {
    gap: 10,
    paddingBottom: 34,
    paddingHorizontal: 20,
  },

  ResortEventsScreenHeader: {
    borderBottomColor: colors.cardBorder,
    borderBottomWidth: 1,
    gap: 5,
    marginBottom: 4,
    marginHorizontal: -layout.screenPadding,
    paddingBottom: 15,
    paddingHorizontal: layout.screenPadding,
  },

  ResortEventsScreenTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifBold,
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: -0.3,
    lineHeight: 28.6,
  },
  ResortEventsScreenSubtitleFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    lineHeight: 18.2,
  },
  ResortEventsScreenEmptyFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    paddingTop: 24,
    textAlign: 'center',
  },
});
