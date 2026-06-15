import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import {APP_DISPLAY_NAME} from '../../constants/brand';
import {icons} from '../../data/assets';
import {colors} from '../../constants/theme';
import {fonts} from '../../constants/theme';

type GuestPassCardProps = {
  passCode: string;
  onPress?: () => void;
};

export function GuestPassCard({passCode, onPress}: GuestPassCardProps) {
  return (
    <Pressable onPress={onPress} disabled={!onPress}>
      <LinearGradient
        colors={['#171613', '#1b1500', '#0f0d00']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={styles.GuestPassCardFacetChassis}>
        <View style={styles.GuestPassCardContentMantle}>
          <View style={styles.GuestPassCardHeaderLintel}>
            <View>
              <Text style={styles.GuestPassCardBadgeFiligree}>
                Guest Access
              </Text>
              <Text style={styles.GuestPassCardTitleFiligree}>
                {APP_DISPLAY_NAME}
              </Text>
            </View>
            <Image
              source={icons.logoSmall}
              style={styles.GuestPassCardLogoSigil}
              resizeMode="cover"
            />
          </View>

          <View style={styles.GuestPassCardDivider} />

          <View style={styles.GuestPassCardCodeEnclave}>
            <Text style={styles.GuestPassCardCodeLabelFiligree}>Pass Code</Text>
            <Text style={styles.GuestPassCardCodeFiligree}>{passCode}</Text>
          </View>

          <View style={styles.GuestPassCardFooterLintel}>
            <View style={styles.GuestPassCardValidBadge}>
              <Text style={styles.GuestPassCardValidFiligree}>Valid Today</Text>
            </View>
            <Text style={styles.GuestPassCardHintFiligree}>
              Tap to Brighten
            </Text>
          </View>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  GuestPassCardFacetChassis: {
    borderColor: colors.cardBorder,
    borderRadius: 22,
    borderWidth: 1,
    overflow: 'hidden',
  },
  GuestPassCardContentMantle: {
    paddingHorizontal: 25,
    paddingVertical: 23,
  },
  GuestPassCardGlowVeil: {
    backgroundColor: 'rgba(201, 164, 48, 0.07)',
    borderRadius: 80,
    height: 160,
    position: 'absolute',
    right: -40,
    top: -40,
    width: 160,
  },
  GuestPassCardHeaderLintel: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  GuestPassCardBadgeFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansBold,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  GuestPassCardTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifBold,
    fontSize: 17,
    fontWeight: '700',
    marginTop: 4,
  },
  GuestPassCardLogoSigil: {
    borderRadius: 12,
    height: 50,
    width: 50,
  },
  GuestPassCardDivider: {
    backgroundColor: colors.goldDivider,
    height: 1,
    marginVertical: 18,
  },
  GuestPassCardCodeEnclave: {
    gap: 6,
  },
  GuestPassCardCodeLabelFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 9,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  GuestPassCardCodeFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.monoBold,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: 6,
  },
  GuestPassCardFooterLintel: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
  },
  GuestPassCardValidBadge: {
    backgroundColor: colors.label,
    borderColor: colors.goldBorder,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 13,
    paddingVertical: 6,
  },
  GuestPassCardValidFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansSemiBold,
    fontSize: 10,
    fontWeight: '600',
  },
  GuestPassCardHintFiligree: {
    color: colors.bodyMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 11,
  },
});
