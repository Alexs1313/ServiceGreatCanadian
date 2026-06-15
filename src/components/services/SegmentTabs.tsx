import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import {colors} from '../../constants/theme';
import {fonts} from '../../constants/theme';

export type ServicesSegment = 'services' | 'parking' | 'assistant';

type SegmentTabsProps = {
  active: ServicesSegment;
  onChange: (segment: ServicesSegment) => void;
};

const SEGMENTS: {id: ServicesSegment; label: string}[] = [
  {id: 'services', label: 'Services'},
  {id: 'parking', label: 'Parking'},
  {id: 'assistant', label: 'Assistant'},
];

export function SegmentTabs({active, onChange}: SegmentTabsProps) {
  return (
    <View style={styles.SegmentTabsFacetChassis}>
      {SEGMENTS.map(segment => {
        const isActive = active === segment.id;
        return (
          <Pressable
            key={segment.id}
            onPress={() => onChange(segment.id)}
            style={[
              styles.SegmentTabsTab,
              isActive && styles.SegmentTabsTabActive,
            ]}>
            <Text
              style={[
                styles.SegmentTabsLabelFiligree,
                isActive && styles.SegmentTabsLabelActiveFiligree,
              ]}>
              {segment.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  SegmentTabsFacetChassis: {
    flexDirection: 'row',
    gap: 4,
    paddingVertical: 14,
  },
  SegmentTabsTab: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderRadius: 10,
    borderWidth: 1,
    flex: 1,
    paddingVertical: 10,
  },
  SegmentTabsTabActive: {
    backgroundColor: colors.gold,
    borderColor: colors.gold,
  },
  SegmentTabsLabelFiligree: {
    color: colors.body,
    fontFamily: fonts.sansMedium,
    fontSize: 12,
    fontWeight: '500',
  },
  SegmentTabsLabelActiveFiligree: {
    color: colors.buttonText,
    fontFamily: fonts.sansBold,
    fontWeight: '700',
  },
});
