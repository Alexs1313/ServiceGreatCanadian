import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';

import {icons} from '../data/assets';
import {useApp} from '../context/AppContext';
import {useAppNavigation} from '../navigation/NavigationContext';
import {colors} from '../constants/theme';
import {fonts} from '../constants/theme';

export function FullScreenPassScreen() {
  const {goBack} = useAppNavigation();
  const {passCode} = useApp();

  return (
    <View style={styles.FullScreenPassScreenFacetChassis}>
      <Pressable
        onPress={goBack}
        style={[styles.FullScreenPassScreenClosePortico, {top: 55}]}>
        <Text style={styles.FullScreenPassScreenCloseFiligree}>Close</Text>
      </Pressable>

      <View style={styles.FullScreenPassScreenContent}>
        <Image
          source={icons.logo}
          style={styles.FullScreenPassScreenLogoSigil}
          resizeMode="contain"
        />

        <View style={styles.FullScreenPassScreenCodeEnclave}>
          <Text style={styles.FullScreenPassScreenLabelFiligree}>
            Guest Pass Code
          </Text>
          <Text style={styles.FullScreenPassScreenCodeFiligree}>
            {passCode}
          </Text>
        </View>

        <View style={styles.FullScreenPassScreenHintCard}>
          <Text style={styles.FullScreenPassScreenHintFiligree}>
            Present this code when requested.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  FullScreenPassScreenFacetChassis: {
    backgroundColor: colors.surface,
    flex: 1,
  },
  FullScreenPassScreenGlowVeil: {
    alignSelf: 'center',
    backgroundColor: 'rgba(201, 164, 48, 0.09)',
    borderRadius: 150,
    height: 300,
    position: 'absolute',
    width: 300,
  },
  FullScreenPassScreenClosePortico: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 17,
    paddingVertical: 9,
    position: 'absolute',
    right: 20,
    zIndex: 2,
  },
  FullScreenPassScreenCloseFiligree: {
    color: colors.cream,
    fontFamily: fonts.sansSemiBold,
    fontSize: 13,
    fontWeight: '600',
  },
  FullScreenPassScreenContent: {
    alignItems: 'center',
    flex: 1,
    gap: 28,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  FullScreenPassScreenLogoSigil: {
    height: 132,
    opacity: 0.85,
    width: 129,
    borderRadius: 30,
  },
  FullScreenPassScreenCodeEnclave: {
    alignItems: 'center',
    gap: 14,
  },

  FullScreenPassScreenLabelFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 11,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  FullScreenPassScreenCodeFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.monoBold,
    fontSize: 46,
    fontWeight: '700',
    letterSpacing: 8,
    textAlign: 'center',
    textShadowColor: 'rgba(201, 164, 48, 0.5)',
    textShadowOffset: {width: 0, height: 0},
    textShadowRadius: 40,
  },
  FullScreenPassScreenHintCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 25,
    paddingVertical: 13,
  },
  FullScreenPassScreenHintFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
  },
});
