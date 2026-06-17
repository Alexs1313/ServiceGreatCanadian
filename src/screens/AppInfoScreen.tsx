import React from 'react';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {useAppNavigation} from '../navigation/NavigationContext';
import {SubScreenHeader} from '../components/nav/SubScreenHeader';
import {icons} from '../data/assets';
import {APP_INFO_DESCRIPTION} from '../data/assist';
import {APP_DISPLAY_NAME} from '../constants/brand';
import {colors, fonts} from '../constants/theme';

export function AppInfoScreen() {
  const {goBack} = useAppNavigation();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.AppInfoScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.AppInfoScreenScrollContent,
          {
            paddingTop: insets.top + 16,
            paddingBottom: insets.bottom + 24,
          },
        ]}
        showsVerticalScrollIndicator={false}>
        <SubScreenHeader title="App Info" onBack={goBack} inScroll />
        <View style={styles.AppInfoScreenBrandRow}>
          <Image
            source={icons.logoSmall}
            style={styles.AppInfoScreenLogoSigil}
          />
          <View>
            <Text style={styles.AppInfoScreenBrandFiligree}>
              {APP_DISPLAY_NAME}
            </Text>
          </View>
        </View>

        <View style={styles.AppInfoScreenAboutCard}>
          <Text style={styles.AppInfoScreenAboutTitleFiligree}>
            About This App
          </Text>
          <Text style={styles.AppInfoScreenAboutBody}>
            {APP_INFO_DESCRIPTION}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  AppInfoScreenFacetChassis: {
    backgroundColor: colors.surface,
    flex: 1,
  },
  AppInfoScreenScrollContent: {
    gap: 16,
    paddingHorizontal: 20,
  },
  AppInfoScreenBrandRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 8,
  },
  AppInfoScreenLogoSigil: {
    height: 48,
    width: 48,
    borderRadius: 10,
  },
  AppInfoScreenBrandFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifSemiBold,
    fontSize: 16,
    fontWeight: '600',
  },
  AppInfoScreenAboutCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 14,
    borderWidth: 1,
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  AppInfoScreenAboutTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifSemiBold,
    fontSize: 14,
    fontWeight: '600',
  },
  AppInfoScreenAboutBody: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    lineHeight: 20.8,
  },
});
