import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {PrimaryButton} from '../components/buttons/PrimaryButton';
import {useDining} from '../context/DiningContext';
import {useAppNavigation} from '../navigation/NavigationContext';
import {colors, fonts} from '../constants/theme';

export function OrderConfirmationScreen() {
  const {resetDiningToMenu} = useAppNavigation();
  const insets = useSafeAreaInsets();
  const {clearCart} = useDining();

  const handleBackToMenu = () => {
    clearCart();
    resetDiningToMenu();
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{flexGrow: 1}}>
      <View
        style={[
          styles.OrderConfirmationScreenFacetChassis,
          {paddingTop: insets.top + 40, paddingBottom: insets.bottom + 50},
        ]}>
        <View style={styles.OrderConfirmationScreenIconEnclave}>
          <Text style={styles.OrderConfirmationScreenCheckSigil}>✓</Text>
        </View>

        <View style={styles.OrderConfirmationScreenTextEnclave}>
          <Text style={styles.OrderConfirmationScreenTitleFiligree}>
            Dining order sent
          </Text>
          <Text style={styles.OrderConfirmationScreenDescription}>
            Your dining request has been sent to the restaurant team.
          </Text>
        </View>

        <View style={styles.OrderConfirmationScreenStatusCard}>
          <Text style={styles.OrderConfirmationScreenStatusLabelFiligree}>
            Status
          </Text>
          <Text style={styles.OrderConfirmationScreenStatusValueFiligree}>
            Order Sent — Awaiting Preparation
          </Text>
        </View>

        <PrimaryButton
          label="Back to Menu"
          onPress={handleBackToMenu}
          fullWidth
          style={styles.OrderConfirmationScreenAction}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  OrderConfirmationScreenFacetChassis: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    flex: 1,
    gap: 18,
    justifyContent: 'center',
    paddingHorizontal: 32,
  },

  OrderConfirmationScreenIconEnclave: {
    alignItems: 'center',
    backgroundColor: '#0c2016',
    borderColor: '#2c8052',
    borderRadius: 40,
    borderWidth: 1,
    height: 80,
    justifyContent: 'center',
    width: 80,
  },
  OrderConfirmationScreenCheckSigil: {
    color: '#2c8052',
    fontSize: 36,
  },
  OrderConfirmationScreenTextEnclave: {
    alignItems: 'center',
    gap: 9,
  },
  OrderConfirmationScreenTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifBold,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },

  OrderConfirmationScreenDescription: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 22.4,
    textAlign: 'center',
  },
  OrderConfirmationScreenStatusCard: {
    backgroundColor: 'rgba(246, 156, 0, 0.2)',
    borderColor: '#f69c00',
    borderRadius: 14,
    borderWidth: 1,
    gap: 4,
    paddingHorizontal: 21,
    paddingVertical: 15,
    width: '100%',
  },

  OrderConfirmationScreenStatusLabelFiligree: {
    color: '#f69c00',
    fontFamily: fonts.sansSemiBold,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  OrderConfirmationScreenStatusValueFiligree: {
    color: colors.cream,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    textAlign: 'center',
  },
  OrderConfirmationScreenAction: {
    marginTop: 8,
    width: '100%',
  },
});
