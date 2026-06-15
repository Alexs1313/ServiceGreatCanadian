import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {useAppNavigation} from '../navigation/NavigationContext';
import {GuestTipRow} from '../components/assist/GuestTipRow';
import {SubScreenHeader} from '../components/nav/SubScreenHeader';
import {GUEST_TIPS} from '../data/assist';
import {colors, fonts} from '../constants/theme';

export function GuestTipsScreen() {
  const {goBack} = useAppNavigation();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.GuestTipsScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.GuestTipsScreenScrollContent,
          {
            paddingTop: insets.top + 16,
            paddingBottom: insets.bottom + 24,
          },
        ]}
        showsVerticalScrollIndicator={false}>
        <SubScreenHeader
          title="Guest Tips"
          onBack={goBack}
          inScroll
        />
        <Text style={styles.GuestTipsScreenIntroFiligree}>
          Helpful suggestions for a smoother resort visit.
        </Text>
        {GUEST_TIPS.map((tip, index) => (
          <GuestTipRow key={tip} number={index + 1} text={tip} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  GuestTipsScreenFacetChassis: {
    backgroundColor: colors.surface,
    flex: 1,
  },
  GuestTipsScreenScrollContent: {
    gap: 8,
    paddingHorizontal: 20,
  },
  GuestTipsScreenIntroFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    lineHeight: 18.2,
    marginBottom: 6,
  },
});
