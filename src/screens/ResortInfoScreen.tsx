import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {useAppNavigation} from '../navigation/NavigationContext';
import {ResortInfoCard} from '../components/assist/ResortInfoCard';
import {SubScreenHeader} from '../components/nav/SubScreenHeader';
import {RESORT_INFO_INTRO, RESORT_INFO_SECTIONS} from '../data/assist';
import {colors, fonts} from '../constants/theme';

export function ResortInfoScreen() {
  const {goBack} = useAppNavigation();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.ResortInfoScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.ResortInfoScreenScrollContent,
          {
            paddingTop: insets.top + 16,
            paddingBottom: insets.bottom + 24,
          },
        ]}
        showsVerticalScrollIndicator={false}>
        <SubScreenHeader title="Resort Info" onBack={goBack} inScroll />
        <View style={styles.ResortInfoScreenIntroCard}>
          <Text style={styles.ResortInfoScreenIntroFiligree}>
            {RESORT_INFO_INTRO}
          </Text>
        </View>
        {RESORT_INFO_SECTIONS.map(section => (
          <ResortInfoCard key={section.id} section={section} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  ResortInfoScreenFacetChassis: {
    backgroundColor: colors.surface,
    flex: 1,
  },
  ResortInfoScreenScrollContent: {
    gap: 10,
    paddingHorizontal: 20,
  },
  ResortInfoScreenIntroCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },

  ResortInfoScreenIntroFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    lineHeight: 19.5,
  },
});
