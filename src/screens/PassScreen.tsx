import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {PrimaryButton} from '../components/buttons/PrimaryButton';
import {GuestPassCard} from '../components/pass/GuestPassCard';
import {PassNotes} from '../components/pass/PassNotes';
import {useApp} from '../context/AppContext';
import {useAppNavigation} from '../navigation/NavigationContext';
import {colors, layout} from '../constants/theme';
import {fonts} from '../constants/theme';

export function PassScreen() {
  const {openFullScreenPass} = useAppNavigation();
  const insets = useSafeAreaInsets();
  const {passCode} = useApp();

  return (
    <View style={styles.PassScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.PassScreenScrollContent,
          {paddingTop: insets.top + 16},
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.PassScreenHeader}>
          <Text style={styles.PassScreenTitleFiligree}>Guest Pass</Text>
          <Text style={styles.PassScreenSubtitleFiligree}>
            Your digital casino resort access pass for guest services and visit
            support.
          </Text>
        </View>

        <GuestPassCard passCode={passCode} onPress={openFullScreenPass} />

        <PrimaryButton
          label="Show Full Screen Pass"
          onPress={openFullScreenPass}
          fullWidth
        />

        <PassNotes />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  PassScreenFacetChassis: {
    backgroundColor: colors.surface,
    flex: 1,
  },
  PassScreenScrollContent: {
    gap: 14,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },

  PassScreenHeader: {
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    gap: 5,
    marginBottom: 4,
    marginHorizontal: -layout.screenPadding,
    paddingBottom: 15,
    paddingHorizontal: layout.screenPadding,
  },

  PassScreenTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifBold,
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: -0.3,
    lineHeight: 28.6,
  },
  PassScreenSubtitleFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    lineHeight: 18.2,
  },
});
