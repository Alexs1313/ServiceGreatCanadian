import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {useAppNavigation} from '../navigation/NavigationContext';
import {SavedEventCard} from '../components/assist/SavedEventCard';
import {SubScreenHeader} from '../components/nav/SubScreenHeader';
import {useEvents} from '../context/EventsContext';
import {colors, fonts} from '../constants/theme';

export function SavedEventsScreen() {
  const {goBack} = useAppNavigation();
  const insets = useSafeAreaInsets();
  const {getSavedEvents} = useEvents();
  const savedEvents = getSavedEvents();

  return (
    <View style={styles.SavedEventsScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.SavedEventsScreenScrollContent,
          {
            paddingTop: insets.top + 16,
            paddingBottom: insets.bottom + 24,
          },
        ]}
        showsVerticalScrollIndicator={false}>
        <SubScreenHeader title="Saved Events" onBack={goBack} inScroll />
        {savedEvents.length === 0 ? (
          <Text style={styles.SavedEventsScreenEmptyFiligree}>
            No saved events yet. Save events from the Resort Events tab.
          </Text>
        ) : (
          savedEvents.map(event => (
            <SavedEventCard key={event.id} event={event} />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  SavedEventsScreenFacetChassis: {
    backgroundColor: colors.surface,
    flex: 1,
  },

  SavedEventsScreenScrollContent: {
    gap: 10,
    paddingHorizontal: 20,
  },
  SavedEventsScreenEmptyFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    paddingTop: 24,
    textAlign: 'center',
  },
});
