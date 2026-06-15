import React, {useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {PrimaryButton} from '../components/buttons/PrimaryButton';
import {SubScreenHeader} from '../components/nav/SubScreenHeader';
import {FormField} from '../components/services/FormField';
import {SelectedServiceCard} from '../components/services/SelectedServiceCard';
import {useBookings} from '../context/BookingsContext';
import {getServiceById} from '../data/services';
import {useAppNavigation} from '../navigation/NavigationContext';
import {colors} from '../constants/theme';

export function BookingFormScreen() {
  const {bookingServiceId, goBack, showServiceRequestSent} = useAppNavigation();
  const insets = useSafeAreaInsets();

  const service = bookingServiceId
    ? getServiceById(bookingServiceId)
    : undefined;
  const {addBooking} = useBookings();

  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guestsQuantity, setGuestsQuantity] = useState('2 guests');
  const [roomNumber, setRoomNumber] = useState('');
  const [notes, setNotes] = useState('');

  if (!service) {
    return null;
  }

  return (
    <View style={styles.BookingFormScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.BookingFormScreenScrollContent,
          {
            paddingTop: insets.top + 16,
            paddingBottom: insets.bottom + 24,
          },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <SubScreenHeader title="Booking Form" onBack={goBack} inScroll />
        <SelectedServiceCard service={service} />

        <FormField
          label="Date"
          placeholder="Select date"
          value={date}
          onChangeText={setDate}
        />
        <FormField
          label="Time"
          placeholder="Select time"
          value={time}
          onChangeText={setTime}
        />
        <FormField
          label="Number of Guests"
          placeholder="2 guests"
          value={guestsQuantity}
          onChangeText={setGuestsQuantity}
        />
        <FormField
          label="Room Number"
          placeholder="e.g. 214"
          value={roomNumber}
          onChangeText={setRoomNumber}
        />
        <FormField
          label="Special Notes"
          placeholder="Any special requests or details…"
          value={notes}
          onChangeText={setNotes}
          multiline
        />

        <PrimaryButton
          label="Confirm Booking"
          onPress={() => {
            addBooking({
              serviceId: service.id,
              serviceTitle: service.title,
              date,
              time,
              guests: guestsQuantity.replace(/\D/g, ''),
              room: roomNumber,
              notes,
            });
            showServiceRequestSent();
          }}
          fullWidth
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  BookingFormScreenFacetChassis: {
    backgroundColor: colors.surface,
    flex: 1,
  },
  BookingFormScreenScrollContent: {
    gap: 13,
    paddingHorizontal: 20,
  },
});
