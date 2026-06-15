import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import {colors, fonts} from '../../constants/theme';

type AssistMenuCardProps = {
  emoji: string;
  title: string;
  description: string;
  onPress: () => void;
};

export function AssistMenuCard({
  emoji,
  title,
  description,
  onPress,
}: AssistMenuCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.AssistMenuCardFacetChassis,
        pressed && styles.AssistMenuCardPressedDim,
      ]}>
      <View style={styles.AssistMenuCardIconEnclave}>
        <Text style={styles.AssistMenuCardEmojiSigil}>{emoji}</Text>
      </View>
      <View style={styles.AssistMenuCardContent}>
        <Text style={styles.AssistMenuCardTitleFiligree}>{title}</Text>
        <Text style={styles.AssistMenuCardDescription}>{description}</Text>
      </View>
      <Text style={styles.AssistMenuCardChevronFiligree}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  AssistMenuCardFacetChassis: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 13,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  AssistMenuCardPressedDim: {
    opacity: 0.85,
  },
  AssistMenuCardIconEnclave: {
    alignItems: 'center',
    backgroundColor: colors.border,
    borderColor: colors.label,
    borderRadius: 13,
    borderWidth: 1,
    height: 46,
    justifyContent: 'center',
    width: 46,
  },
  AssistMenuCardEmojiSigil: {
    fontSize: 21,
  },
  AssistMenuCardContent: {
    flex: 1,
    gap: 2,
  },
  AssistMenuCardTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifSemiBold,
    fontSize: 15,
    fontWeight: '600',
  },
  AssistMenuCardDescription: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
    lineHeight: 16.8,
  },
  AssistMenuCardChevronFiligree: {
    color: colors.cream,
    fontFamily: fonts.sansRegular,
    fontSize: 20,
    fontWeight: '300',
  },
});
