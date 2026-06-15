import type {ImageSourcePropType} from 'react-native';

import {onboardingArt} from './assets';

export type OnboardingStep = {
  image: ImageSourcePropType;
  title: string;
  description: string;
  buttonLabel: string;
};

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    image: onboardingArt.step1,
    title: 'Your Resort Access',
    description:
      'Keep your digital pass ready and open helpful resort tools from one elegant mobile guide.',
    buttonLabel: 'Next',
  },
  {
    image: onboardingArt.step2,
    title: 'Services & Parking',
    description:
      'Request guest services, reserve parking access, and organize your visit with simple guided forms.',
    buttonLabel: 'Next',
  },
  {
    image: onboardingArt.step3,
    title: 'Events, Dining & Help',
    description:
      'Explore events, place dining orders, save plans, and use helpful assistant-style support during your visit.',
    buttonLabel: 'Get Started',
  },
];
