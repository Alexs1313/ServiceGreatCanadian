import React, {useEffect, useRef} from 'react';
import {
  Animated,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {icons} from '../data/assets';
import {useAdaptive} from '../hooks/useAdaptive';
import {colors} from '../constants/theme';
import {fonts} from '../constants/theme';

const LOADER_DURATION_MS = 5000;

type LoaderScreenProps = {
  onComplete: () => void;
};

export function LoaderScreen({onComplete}: LoaderScreenProps) {
  const adaptive = useAdaptive();
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: LOADER_DURATION_MS,
      useNativeDriver: false,
    });

    animation.start(({finished}) => {
      if (finished) {
        onComplete();
      }
    });

    return () => {
      animation.stop();
    };
  }, [onComplete, progress]);

  const fillWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.LoaderScreenFacetChassis}>
      <ImageBackground
        source={icons.loaderBg}
        style={styles.LoaderScreenBackground}
        resizeMode="cover">
        <View style={styles.LoaderScreenOverlayVeil} />

        <View style={styles.LoaderScreenContent}>
          <Image
            source={icons.loaderLogo}
            style={[
              styles.LoaderScreenLogoSigil,
              {
                width: adaptive.loaderLogoSize,
                height: adaptive.loaderLogoSize,
              },
            ]}
            resizeMode="contain"
          />

          <View style={styles.LoaderScreenBrandingFiligree}>
            <Text style={styles.LoaderScreenTitleFiligree}>
              Great Canadian Casino
            </Text>
            <Text style={styles.LoaderScreenSubtitleFiligree}>Service</Text>
          </View>

          <View style={styles.LoaderScreenProgressTrack}>
            <Animated.View
              style={[styles.LoaderScreenProgressFill, {width: fillWidth}]}
            />
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  LoaderScreenFacetChassis: {
    backgroundColor: colors.black,
    flex: 1,
  },
  LoaderScreenBackground: {
    flex: 1,
  },
  LoaderScreenOverlayVeil: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.loaderOverlay,
  },
  LoaderScreenContent: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  LoaderScreenLogoSigil: {
    marginBottom: 48,
  },
  LoaderScreenBrandingFiligree: {
    alignItems: 'center',
    bottom: 120,
    gap: 4,
    position: 'absolute',
  },
  LoaderScreenTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifBold,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
  },
  LoaderScreenSubtitleFiligree: {
    color: colors.goldMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  LoaderScreenProgressTrack: {
    backgroundColor: colors.progressTrack,
    borderRadius: 1,
    bottom: 72,
    height: 2,
    overflow: 'hidden',
    position: 'absolute',
    width: 148,
  },
  LoaderScreenProgressFill: {
    backgroundColor: colors.goldMuted,
    height: 2,
  },
});
