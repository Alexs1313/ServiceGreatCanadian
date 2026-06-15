import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {colors, fonts, layout, topInset} from '../../constants/theme';

type SubScreenHeaderProps = {
  title: string;
  onBack: () => void;
  inScroll?: boolean;
};

export function SubScreenHeader({
  title,
  onBack,
  inScroll = false,
}: SubScreenHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.SubScreenHeaderFacetChassis,
        inScroll && styles.SubScreenHeaderInScroll,
        !inScroll && {paddingTop: topInset(insets.top + 16)},
      ]}>
      <Pressable
        onPress={onBack}
        hitSlop={8}
        style={({pressed}) => [
          styles.SubScreenHeaderBackPortico,
          pressed && styles.SubScreenHeaderBackPressedDim,
        ]}>
        <Text style={styles.SubScreenHeaderBackFiligree}>‹</Text>
      </Pressable>
      <Text style={styles.SubScreenHeaderTitleFiligree}>{title}</Text>
      <View style={styles.SubScreenHeaderSpacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  SubScreenHeaderFacetChassis: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderBottomColor: colors.cardBorder,
    borderBottomWidth: 1,
    flexDirection: 'row',
    paddingBottom: 13,
    paddingHorizontal: 20,
  },
  SubScreenHeaderInScroll: {
    backgroundColor: 'transparent',
    borderBottomColor: colors.cardBorder,
    borderBottomWidth: 1,
    marginBottom: 4,
    marginHorizontal: -layout.screenPadding,
    paddingBottom: 14,
    paddingHorizontal: layout.screenPadding,
    paddingTop: 0,
  },
  SubScreenHeaderBackPortico: {
    marginRight: 8,
  },
  SubScreenHeaderBackPressedDim: {
    opacity: 0.7,
  },
  SubScreenHeaderBackFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 22,
    lineHeight: 22,
  },
  SubScreenHeaderTitleFiligree: {
    color: colors.cream,
    flex: 1,
    fontFamily: fonts.serifSemiBold,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  SubScreenHeaderSpacer: {
    width: 30,
  },
});
