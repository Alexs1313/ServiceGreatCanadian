import React, {useState} from 'react';
import {
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {
  PrimaryButton,
  SecondaryButton,
} from '../components/buttons/PrimaryButton';
import {PaginationDots} from '../components/nav/PaginationDots';
import {ONBOARDING_STEPS} from '../data/onboarding';
import {useAdaptive} from '../hooks/useAdaptive';
import {colors} from '../constants/theme';
import {fonts} from '../constants/theme';

type OnboardingScreenProps = {
  onComplete: () => void;
};

export function OnboardingScreen({onComplete}: OnboardingScreenProps) {
  const adaptive = useAdaptive();
  const insets = useSafeAreaInsets();
  const [stepIndex, setStepIndex] = useState(0);

  const step = ONBOARDING_STEPS[stepIndex];
  const isLastStep = stepIndex === ONBOARDING_STEPS.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
      return;
    }
    setStepIndex(prev => prev + 1);
  };

  return (
    <ImageBackground
      source={step.image}
      style={styles.OnboardingScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        showsVerticalScrollIndicator={false}>
        <Pressable
          onPress={onComplete}
          style={[
            styles.OnboardingScreenTopSkip,
            {top: insets.top + adaptive.verticalScale(16)},
          ]}
          hitSlop={12}>
          <Text style={styles.OnboardingScreenTopSkipFiligree}>Skip</Text>
        </Pressable>

        <View
          style={[
            styles.OnboardingScreenFooter,
            {paddingBottom: insets.bottom + adaptive.verticalScale(40)},
          ]}>
          <PaginationDots
            total={ONBOARDING_STEPS.length}
            activeIndex={stepIndex}
          />

          <Text style={styles.OnboardingScreenTitleFiligree}>{step.title}</Text>
          <Text style={styles.OnboardingScreenDescription}>
            {step.description}
          </Text>

          {isLastStep ? (
            <PrimaryButton
              label={step.buttonLabel}
              onPress={handleNext}
              fullWidth
              style={styles.OnboardingScreenPrimaryAction}
            />
          ) : (
            <View style={styles.OnboardingScreenActionsLintel}>
              <SecondaryButton label="Skip" onPress={onComplete} />
              <PrimaryButton label={step.buttonLabel} onPress={handleNext} />
            </View>
          )}
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  OnboardingScreenFacetChassis: {
    flex: 1,
  },
  OnboardingScreenHeroGradientVeil: {
    ...StyleSheet.absoluteFillObject,
  },
  OnboardingScreenTopSkip: {
    position: 'absolute',
    right: 28,
    zIndex: 2,
  },
  OnboardingScreenTopSkipFiligree: {
    color: colors.cream,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
  },
  OnboardingScreenFooter: {
    flex: 1,
    gap: 9,
    justifyContent: 'flex-end',
    paddingHorizontal: 28,
  },
  OnboardingScreenTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifBold,
    fontSize: 26,
    fontWeight: '700',
    lineHeight: 31.2,
    marginTop: 7,
  },
  OnboardingScreenDescription: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 22.4,
    marginBottom: 8,
  },
  OnboardingScreenActionsLintel: {
    flexDirection: 'row',
    gap: 9,
  },
  OnboardingScreenPrimaryAction: {
    marginTop: 4,
  },
});
