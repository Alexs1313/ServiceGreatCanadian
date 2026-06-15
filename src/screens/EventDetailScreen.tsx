import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {PrimaryButton} from '../components/buttons/PrimaryButton';
import {SubScreenHeader} from '../components/nav/SubScreenHeader';
import {useEvents} from '../context/EventsContext';
import {formatEventSchedule, getEventById} from '../data/events';
import {useAppNavigation} from '../navigation/NavigationContext';
import {colors, fonts} from '../constants/theme';

type DetailRowProps = {
  label: string;
  value: string;
  isLast?: boolean;
};

function DetailRow({label, value, isLast = false}: DetailRowProps) {
  return (
    <View
      style={[
        styles.EventDetailScreenDetailRow,
        !isLast && styles.EventDetailScreenDetailRowBorder,
      ]}>
      <Text style={styles.EventDetailScreenDetailLabel}>{label}</Text>
      <Text style={styles.EventDetailScreenDetailValue}>{value}</Text>
    </View>
  );
}

export function EventDetailScreen() {
  const {eventDetailId, goBack} = useAppNavigation();
  const insets = useSafeAreaInsets();
  const {isSaved, toggleSaved} = useEvents();

  const eventID = eventDetailId ? getEventById(eventDetailId) : undefined;

  if (!eventID) {
    return null;
  }

  const saved = isSaved(eventID.id);

  return (
    <View style={styles.EventDetailScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.EventDetailScreenScrollContent,
          {
            paddingTop: insets.top + 16,
            paddingBottom: insets.bottom + 24,
          },
        ]}
        showsVerticalScrollIndicator={false}>
        <SubScreenHeader title="Event Details" onBack={goBack} inScroll />
        <View style={styles.EventDetailScreenSummaryCard}>
          <View style={styles.EventDetailScreenTag}>
            <Text style={styles.EventDetailScreenTagFiligree}>
              {eventID.category}
            </Text>
          </View>
          <Text style={styles.EventDetailScreenTitleFiligree}>
            {eventID.title}
          </Text>
          <Text style={styles.EventDetailScreenScheduleFiligree}>
            {formatEventSchedule(eventID)}
          </Text>
        </View>

        <View style={styles.EventDetailScreenDetailsCard}>
          <DetailRow label="Location" value={eventID.location} />
          <DetailRow label="Date" value={eventID.dateLabel} />
          <DetailRow label="Time" value={eventID.time} />
          <DetailRow label="Type" value={eventID.type} />
          <DetailRow label="Guest Info" value={eventID.guestInfo} />
          <DetailRow label="Dress Mood" value={eventID.dressMood} isLast />
        </View>

        <View style={styles.EventDetailScreenAboutCard}>
          <Text style={styles.EventDetailScreenAboutTitleFiligree}>
            About This Event
          </Text>
          <Text style={styles.EventDetailScreenAboutBody}>
            {eventID.description}
          </Text>
        </View>

        {eventID.tip ? (
          <View style={styles.EventDetailScreenTipCard}>
            <Text style={styles.EventDetailScreenTipFiligree}>
              {eventID.tip}
            </Text>
          </View>
        ) : null}

        <PrimaryButton
          label={saved ? 'Event Saved' : 'Save Event'}
          onPress={() => toggleSaved(eventID.id)}
          fullWidth
          style={styles.EventDetailScreenSavePortico}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  EventDetailScreenFacetChassis: {
    backgroundColor: colors.surface,
    flex: 1,
  },
  EventDetailScreenScrollContent: {
    gap: 14,
    paddingHorizontal: 20,
  },
  EventDetailScreenSummaryCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 18,
    borderWidth: 1,
    gap: 6,
    padding: 21,
  },
  EventDetailScreenTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#513607',
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  EventDetailScreenTagFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansBold,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  EventDetailScreenTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifBold,
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 26.4,
    paddingTop: 4,
  },
  EventDetailScreenScheduleFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
  },
  EventDetailScreenDetailsCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
    paddingTop: 3,
  },
  EventDetailScreenDetailRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  EventDetailScreenDetailRowBorder: {
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    paddingBottom: 11,
  },
  EventDetailScreenDetailLabel: {
    color: colors.body,
    fontFamily: fonts.sansSemiBold,
    fontSize: 12,
    fontWeight: '600',
  },
  EventDetailScreenDetailValue: {
    color: colors.cream,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
    textAlign: 'right',
  },
  EventDetailScreenAboutCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 14,
    borderWidth: 1,
    gap: 7.4,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  EventDetailScreenAboutTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifSemiBold,
    fontSize: 14,
    fontWeight: '600',
  },
  EventDetailScreenAboutBody: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    lineHeight: 20.8,
  },
  EventDetailScreenTipCard: {
    backgroundColor: '#1a1309',
    borderColor: '#513607',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 21,
    paddingVertical: 15,
  },
  EventDetailScreenTipFiligree: {
    color: '#f69c00',
    fontFamily: fonts.sansSemiBold,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  EventDetailScreenSavePortico: {
    marginTop: 4,
  },
});
