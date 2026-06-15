import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import type {ServiceBooking} from '../../context/BookingsContext';
import {colors, fonts} from '../../constants/theme';

type BookingCardProps = {
  booking: ServiceBooking;
};

type DetailRowProps = {
  label: string;
  value: string;
  isLast?: boolean;
};

function DetailRow({label, value, isLast = false}: DetailRowProps) {
  return (
    <View
      style={[
        styles.BookingCardDetailRow,
        !isLast && styles.BookingCardDetailRowBorder,
      ]}>
      <Text style={styles.BookingCardDetailLabel}>{label}</Text>
      <Text style={styles.BookingCardDetailValue}>{value}</Text>
    </View>
  );
}

export function BookingCard({booking}: BookingCardProps) {
  return (
    <View style={styles.BookingCardFacetChassis}>
      <View style={styles.BookingCardHeader}>
        <Text style={styles.BookingCardTitleFiligree}>{booking.serviceTitle}</Text>
        <View style={styles.BookingCardStatusBadge}>
          <Text style={styles.BookingCardStatusFiligree}>{booking.status}</Text>
        </View>
      </View>
      <DetailRow label="Date" value={booking.date} />
      <DetailRow label="Time" value={booking.time} />
      <DetailRow label="Guests" value={booking.guests.replace(/\D/g, '') || booking.guests} />
      <DetailRow label="Guest Name" value={booking.guestName} />
      <DetailRow label="Room" value={booking.room} isLast />
    </View>
  );
}

const styles = StyleSheet.create({
  BookingCardFacetChassis: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  BookingCardHeader: {
    alignItems: 'center',
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  BookingCardTitleFiligree: {
    color: colors.cream,
    flex: 1,
    fontFamily: fonts.serifSemiBold,
    fontSize: 15,
    fontWeight: '600',
  },
  BookingCardStatusBadge: {
    borderColor: colors.goldMuted,
    borderRadius: 5,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  BookingCardStatusFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansBold,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  BookingCardDetailRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  BookingCardDetailRowBorder: {
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
  },
  BookingCardDetailLabel: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
  },
  BookingCardDetailValue: {
    color: colors.cream,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
    textAlign: 'right',
  },
});
