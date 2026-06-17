import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {PrimaryButton} from '../components/buttons/PrimaryButton';
import {useAppNavigation} from '../navigation/NavigationContext';
import {colors} from '../constants/theme';
import {fonts} from '../constants/theme';

export function ServiceRequestSentScreen() {
  const {returnToServicesTab} = useAppNavigation();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{flexGrow: 1}}>
      <View
        style={[
          styles.ServiceRequestSentScreenFacetChassis,
          {paddingTop: insets.top + 40, paddingBottom: insets.bottom + 40},
        ]}>
        <View style={styles.ServiceRequestSentScreenIconEnclave}>
          <Text style={styles.ServiceRequestSentScreenCheckSigil}>✓</Text>
        </View>

        <View style={styles.ServiceRequestSentScreenTextEnclave}>
          <Text style={styles.ServiceRequestSentScreenTitleFiligree}>
            Service request sent
          </Text>
          <Text style={styles.ServiceRequestSentScreenDescription}>
            Your request has been sent and is waiting for confirmation from the
            resort team.
          </Text>
        </View>

        <View style={styles.ServiceRequestSentScreenStatusCard}>
          <Text style={styles.ServiceRequestSentScreenStatusFiligree}>
            ⏳ Waiting for confirmation
          </Text>
        </View>

        <PrimaryButton
          label="Back to Services"
          onPress={returnToServicesTab}
          fullWidth
          style={styles.ServiceRequestSentScreenAction}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ServiceRequestSentScreenFacetChassis: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    flex: 1,
    gap: 18,
    justifyContent: 'center',
    paddingHorizontal: 32,
  },

  ServiceRequestSentScreenIconEnclave: {
    alignItems: 'center',
    backgroundColor: '#0c2016',
    borderColor: '#00cc65',
    borderRadius: 40,
    borderWidth: 1,
    height: 80,
    justifyContent: 'center',
    width: 80,
  },
  ServiceRequestSentScreenCheckSigil: {
    color: '#00cc65',
    fontSize: 36,
  },
  ServiceRequestSentScreenTextEnclave: {
    alignItems: 'center',
    gap: 9,
  },
  ServiceRequestSentScreenTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifBold,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  ServiceRequestSentScreenDescription: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 22.4,
    textAlign: 'center',
  },
  ServiceRequestSentScreenStatusCard: {
    backgroundColor: '#1a1309',
    borderColor: '#513607',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 21,
    paddingVertical: 15,
    width: '100%',
  },
  ServiceRequestSentScreenStatusFiligree: {
    color: '#f69c00',
    fontFamily: fonts.sansSemiBold,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  ServiceRequestSentScreenAction: {
    marginTop: 8,
    width: '100%',
  },
});
