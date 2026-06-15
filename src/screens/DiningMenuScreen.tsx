import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {DiningMenuItemCard} from '../components/dining/DiningMenuItemCard';
import {OrderSummaryBar} from '../components/dining/OrderSummaryBar';
import {useDining} from '../context/DiningContext';
import {DINING_MENU} from '../data/dining';
import {useAppNavigation} from '../navigation/NavigationContext';
import {colors, fonts, layout} from '../constants/theme';

export function DiningMenuScreen() {
  const {openDiningScreen} = useAppNavigation();
  const insets = useSafeAreaInsets();
  const {addItem, totalItems, totalPrice} = useDining();

  return (
    <View style={styles.DiningMenuScreenFacetChassis}>
      <ScrollView
        style={styles.DiningMenuScreenScroll}
        contentContainerStyle={[
          styles.DiningMenuScreenListContent,
          {paddingTop: insets.top + 17},
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.DiningMenuScreenHeader}>
          <Text style={styles.DiningMenuScreenTitleFiligree}>Dining Menu</Text>
          <Text style={styles.DiningMenuScreenSubtitleFiligree}>
            Choose dining items and submit your resort order.
          </Text>
        </View>

        {DINING_MENU.map(item => (
          <DiningMenuItemCard
            key={item.id}
            item={item}
            onAdd={() => addItem(item.id)}
          />
        ))}
      </ScrollView>

      <OrderSummaryBar
        itemCount={totalItems}
        totalPrice={totalPrice}
        onReview={() => {
          if (totalItems > 0) {
            openDiningScreen('OrderReview');
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  DiningMenuScreenFacetChassis: {
    backgroundColor: colors.surface,
    flex: 1,
  },
  DiningMenuScreenScroll: {
    flex: 1,
  },
  DiningMenuScreenListContent: {
    gap: 9,
    paddingBottom: 25,
    paddingHorizontal: 20,
  },
  DiningMenuScreenHeader: {
    borderBottomColor: colors.cardBorder,
    borderBottomWidth: 1,
    gap: 5,
    marginBottom: 20,
    marginHorizontal: -layout.screenPadding,
    paddingBottom: 15,
    paddingHorizontal: layout.screenPadding,
  },
  DiningMenuScreenTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifBold,
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: -0.3,
    lineHeight: 28.6,
  },
  DiningMenuScreenSubtitleFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    lineHeight: 18.2,
  },
});
