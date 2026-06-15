import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import {useAdaptive} from '../../hooks/useAdaptive';
import type {GuestTab} from '../../navigation/types';
import {colors} from '../../constants/theme';
import {fonts} from '../../constants/theme';

const TAB_LABELS: Record<GuestTab, string> = {
  PassTab: 'Pass',
  ServicesTab: 'Services',
  EventsTab: 'Events',
  DiningTab: 'Dining',
  AssistTab: 'Assist',
};

const TAB_EMOJIS: Record<GuestTab, string> = {
  PassTab: '🪪',
  ServicesTab: '🕐',
  EventsTab: '📅',
  DiningTab: '🍽️',
  AssistTab: '❓',
};

const TAB_ORDER: GuestTab[] = [
  'PassTab',
  'ServicesTab',
  'EventsTab',
  'DiningTab',
  'AssistTab',
];

type TabBarProps = {
  activeTab: GuestTab;
  onSelectTab: (tab: GuestTab) => void;
};

export function TabBar({activeTab, onSelectTab}: TabBarProps) {
  const adaptive = useAdaptive();

  return (
    <View
      style={[
        styles.TabBarFacetChassis,
        {
          paddingTop: adaptive.tabPaddingTop,
          paddingBottom: adaptive.tabPaddingBottom,
        },
      ]}>
      {TAB_ORDER.map(tabName => {
        const isFocused = tabName === activeTab;

        return (
          <Pressable
            key={tabName}
            onPress={() => onSelectTab(tabName)}
            style={styles.TabBarTab}>
            <Text
              style={[
                styles.TabBarEmojiSigil,
                {fontSize: adaptive.tabIconSize},
                !isFocused && styles.TabBarEmojiInactive,
              ]}>
              {TAB_EMOJIS[tabName]}
            </Text>
            <Text
              style={[
                styles.TabBarLabelFiligree,
                isFocused && styles.TabBarLabelActiveFiligree,
              ]}>
              {TAB_LABELS[tabName]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  TabBarFacetChassis: {
    backgroundColor: colors.tabBar,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    flexDirection: 'row',
    paddingHorizontal: 4,
  },
  TabBarTab: {
    alignItems: 'center',
    flex: 1,
    gap: 4,
    paddingBottom: 10,
    paddingTop: 8,
  },
  TabBarEmojiSigil: {
    lineHeight: 26,
  },
  TabBarEmojiInactive: {
    opacity: 0.45,
  },
  TabBarLabelFiligree: {
    color: colors.label,
    fontFamily: fonts.sansSemiBold,
    fontSize: 10,
    fontWeight: '600',
  },
  TabBarLabelActiveFiligree: {
    color: colors.goldMuted,
  },
});
