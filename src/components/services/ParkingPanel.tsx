import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import {
  OCCUPIED_SPOTS,
  PARKING_COLS,
  PARKING_DURATIONS,
  PARKING_ROWS,
  type ParkingDuration,
  type ParkingSpotId,
  formatSpotLabel,
} from '../../data/parking';
import {PrimaryButton} from '../buttons/PrimaryButton';
import {colors} from '../../constants/theme';
import {fonts} from '../../constants/theme';

type ParkingPanelProps = {
  selectedSpot: ParkingSpotId;
  duration: ParkingDuration;
  onSelectSpot: (spot: ParkingSpotId) => void;
  onSelectDuration: (duration: ParkingDuration) => void;
  onReserve: () => void;
};

export function ParkingPanel({
  selectedSpot,
  duration,
  onSelectSpot,
  onSelectDuration,
  onReserve,
}: ParkingPanelProps) {
  return (
    <View style={styles.ParkingPanelFacetChassis}>
      <Text style={styles.ParkingPanelTitleFiligree}>Parking Request</Text>
      <Text style={styles.ParkingPanelDescription}>
        Choose an available parking space and send a request for guest parking
        access.
      </Text>

      <View style={styles.ParkingPanelSelectionCard}>
        <View style={styles.ParkingPanelSelectionLeft}>
          <Text style={styles.ParkingPanelPinSigil}>📍</Text>
          <View>
            <Text style={styles.ParkingPanelSpotFiligree}>
              {formatSpotLabel(selectedSpot)}
            </Text>
            <Text style={styles.ParkingPanelLevelFiligree}>
              Guest Parking · Level 1
            </Text>
          </View>
        </View>
        <View style={styles.ParkingPanelAvailableBadge}>
          <Text style={styles.ParkingPanelAvailableFiligree}>Available</Text>
        </View>
      </View>

      <View style={styles.ParkingPanelLegendLintel}>
        <LegendItem color={colors.label} label="Available" />
        <LegendItem color={colors.surfaceDeep} label="Occupied" />
        <LegendItem color={colors.gold} label="Selected" />
      </View>

      <View style={styles.ParkingPanelGrid}>
        <View style={styles.ParkingPanelGridHeader}>
          <View style={styles.ParkingPanelRowLabelSpacer} />
          {PARKING_COLS.map(col => (
            <Text key={col} style={styles.ParkingPanelColLabel}>
              {col}
            </Text>
          ))}
        </View>

        {PARKING_ROWS.map((row, rowIndex) => (
          <React.Fragment key={row}>
            {rowIndex === 2 && (
              <View style={styles.ParkingPanelLaneLintel}>
                <DashedDivider />
                <Text style={styles.ParkingPanelLaneFiligree}>← LANE →</Text>
              </View>
            )}
            <View style={styles.ParkingPanelGridRow}>
              <Text style={styles.ParkingPanelRowLabel}>{row}</Text>
              {PARKING_COLS.map(col => {
                const spot = `${row}${col}` as ParkingSpotId;
                const isOccupied = OCCUPIED_SPOTS.includes(spot);
                const isSelected = selectedSpot === spot;

                return (
                  <Pressable
                    key={spot}
                    disabled={isOccupied}
                    onPress={() => onSelectSpot(spot)}
                    style={[
                      styles.ParkingPanelSpotCell,
                      isOccupied && styles.ParkingPanelSpotOccupied,
                      isSelected && styles.ParkingPanelSpotSelected,
                    ]}>
                    <Text
                      style={[
                        styles.ParkingPanelSpotLabel,
                        isSelected && styles.ParkingPanelSpotLabelSelected,
                      ]}>
                      {isOccupied ? '—' : spot}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </React.Fragment>
        ))}
      </View>

      <View style={styles.ParkingPanelDurationEnclave}>
        <Text style={styles.ParkingPanelDurationLabel}>🕐 DURATION</Text>
        <View style={styles.ParkingPanelDurationRow}>
          {PARKING_DURATIONS.map(option => {
            const isActive = duration === option;
            return (
              <Pressable
                key={option}
                onPress={() => onSelectDuration(option)}
                style={[
                  styles.ParkingPanelDurationChip,
                  isActive && styles.ParkingPanelDurationChipActive,
                ]}>
                <Text
                  style={[
                    styles.ParkingPanelDurationChipLabel,
                    isActive && styles.ParkingPanelDurationChipLabelActive,
                  ]}>
                  {option}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <PrimaryButton label="✈️ Reserve Spot" onPress={onReserve} fullWidth />
    </View>
  );
}

const DASH_COUNT = 28;

function DashedDivider() {
  return (
    <View style={styles.ParkingPanelDashedDivider}>
      {Array.from({length: DASH_COUNT}, (_, index) => (
        <View key={index} style={styles.ParkingPanelDashSegment} />
      ))}
    </View>
  );
}

function LegendItem({color, label}: {color: string; label: string}) {
  return (
    <View style={styles.ParkingPanelLegendItem}>
      <View style={[styles.ParkingPanelLegendSwatch, {backgroundColor: color}]} />
      <Text style={styles.ParkingPanelLegendLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ParkingPanelFacetChassis: {
    gap: 14,
  },
  ParkingPanelTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifBold,
    fontSize: 18,
    fontWeight: '700',
  },
  ParkingPanelDescription: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 22,
  },
  ParkingPanelSelectionCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 14,
  },
  ParkingPanelSelectionLeft: {
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
    gap: 10,
  },
  ParkingPanelPinSigil: {
    fontSize: 18,
  },
  ParkingPanelSpotFiligree: {
    color: colors.cream,
    fontFamily: fonts.sansSemiBold,
    fontSize: 14,
    fontWeight: '600',
  },
  ParkingPanelLevelFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
    marginTop: 2,
  },
  ParkingPanelAvailableBadge: {
    backgroundColor: colors.surface,
    borderColor: colors.goldBorder,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  ParkingPanelAvailableFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansSemiBold,
    fontSize: 10,
    fontWeight: '600',
  },
  ParkingPanelLegendLintel: {
    flexDirection: 'row',
    gap: 16,
  },
  ParkingPanelLegendItem: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  ParkingPanelLegendSwatch: {
    borderRadius: 4,
    height: 12,
    width: 12,
  },
  ParkingPanelLegendLabel: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 11,
  },
  ParkingPanelGrid: {
    gap: 6,
  },
  ParkingPanelGridHeader: {
    flexDirection: 'row',
    gap: 4,
    paddingLeft: 20,
  },
  ParkingPanelRowLabelSpacer: {
    width: 16,
  },
  ParkingPanelColLabel: {
    color: colors.body,
    flex: 1,
    fontFamily: fonts.sansRegular,
    fontSize: 10,
    textAlign: 'center',
  },
  ParkingPanelLaneLintel: {
    alignItems: 'center',
    gap: 6,
    marginVertical: 4,
    paddingVertical: 2,
  },
  ParkingPanelDashedDivider: {
    flexDirection: 'row',
    gap: 5,
    justifyContent: 'center',
    overflow: 'hidden',
    width: '100%',
  },
  ParkingPanelDashSegment: {
    backgroundColor: colors.border,
    height: 1,
    width: 10,
  },
  ParkingPanelLaneFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 10,
    letterSpacing: 2,
  },
  ParkingPanelGridRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 4,
  },
  ParkingPanelRowLabel: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 10,
    width: 16,
  },
  ParkingPanelSpotCell: {
    alignItems: 'center',
    backgroundColor: colors.label,
    borderRadius: 6,
    flex: 1,
    height: 32,
    justifyContent: 'center',
  },
  ParkingPanelSpotOccupied: {
    backgroundColor: colors.surfaceDeep,
  },
  ParkingPanelSpotSelected: {
    backgroundColor: colors.gold,
  },
  ParkingPanelSpotLabel: {
    color: colors.cream,
    fontFamily: fonts.sansSemiBold,
    fontSize: 9,
    fontWeight: '600',
  },
  ParkingPanelSpotLabelSelected: {
    color: colors.buttonText,
  },
  ParkingPanelDurationEnclave: {
    gap: 8,
  },
  ParkingPanelDurationLabel: {
    color: colors.goldMuted,
    fontFamily: fonts.sansSemiBold,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
  },
  ParkingPanelDurationRow: {
    flexDirection: 'row',
    gap: 8,
  },
  ParkingPanelDurationChip: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    paddingVertical: 10,
  },
  ParkingPanelDurationChipActive: {
    backgroundColor: colors.gold,
    borderColor: colors.gold,
  },
  ParkingPanelDurationChipLabel: {
    color: colors.body,
    fontFamily: fonts.sansMedium,
    fontSize: 12,
    fontWeight: '500',
  },
  ParkingPanelDurationChipLabelActive: {
    color: colors.buttonText,
    fontFamily: fonts.sansBold,
    fontWeight: '700',
  },
});
