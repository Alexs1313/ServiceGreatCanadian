import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {useAppNavigation} from '../navigation/NavigationContext';
import {BookingCard} from '../components/assist/BookingCard';
import {SubScreenHeader} from '../components/nav/SubScreenHeader';
import {useBookings} from '../context/BookingsContext';
import {colors, fonts} from '../constants/theme';

export function MyBookingsScreen() {
  const {goBack} = useAppNavigation();
  const insets = useSafeAreaInsets();
  const {bookings} = useBookings();

  return (
    <View style={styles.MyBookingsScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.MyBookingsScreenScrollContent,
          {
            paddingTop: insets.top + 16,
            paddingBottom: insets.bottom + 24,
          },
        ]}
        showsVerticalScrollIndicator={false}>
        <SubScreenHeader title="My Bookings" onBack={goBack} inScroll />
        {bookings.length === 0 ? (
          <Text style={styles.MyBookingsScreenEmptyFiligree}>
            No booking requests yet. Book a service from the Services tab.
          </Text>
        ) : (
          bookings.map(booking => (
            <BookingCard key={booking.id} booking={booking} />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  MyBookingsScreenFacetChassis: {
    backgroundColor: colors.surface,
    flex: 1,
  },
  MyBookingsScreenScrollContent: {
    gap: 10,
    paddingHorizontal: 20,
  },

  MyBookingsScreenEmptyFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    paddingTop: 24,
    textAlign: 'center',
  },
});
