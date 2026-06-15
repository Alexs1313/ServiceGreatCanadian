import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {AssistMenuCard} from '../components/assist/AssistMenuCard';
import {ASSIST_MENU} from '../data/assist';
import {useAppNavigation} from '../navigation/NavigationContext';
import {colors, fonts, layout} from '../constants/theme';

export function AssistScreen() {
  const {openAssistScreen} = useAppNavigation();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.AssistScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.AssistScreenScrollContent,
          {paddingTop: insets.top + 17},
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.AssistScreenHeader}>
          <Text style={styles.AssistScreenTitleFiligree}>Assist</Text>
          <Text style={styles.AssistScreenSubtitleFiligree}>
            Find helpful tools, saved plans, and resort support details.
          </Text>
        </View>

        <View style={styles.AssistScreenMenu}>
          {ASSIST_MENU.map(item => (
            <AssistMenuCard
              key={item.id}
              emoji={item.emoji}
              title={item.title}
              description={item.description}
              onPress={() => openAssistScreen(item.screen)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  AssistScreenFacetChassis: {
    backgroundColor: colors.surface,
    flex: 1,
  },
  AssistScreenScrollContent: {
    gap: 14,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  AssistScreenHeader: {
    borderBottomColor: colors.cardBorder,
    borderBottomWidth: 1,
    gap: 5,
    marginBottom: 4,
    marginHorizontal: -layout.screenPadding,
    paddingBottom: 15,
    paddingHorizontal: layout.screenPadding,
  },
  AssistScreenTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifBold,
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: -0.3,
    lineHeight: 28.6,
  },
  AssistScreenSubtitleFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    lineHeight: 18.2,
  },
  AssistScreenMenu: {
    gap: 10,
    paddingTop: 6,
  },
});
