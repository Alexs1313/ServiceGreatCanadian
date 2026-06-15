import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {useAppNavigation} from '../navigation/NavigationContext';
import {DiningOrderCard} from '../components/assist/DiningOrderCard';
import {SubScreenHeader} from '../components/nav/SubScreenHeader';
import {useDining} from '../context/DiningContext';
import {colors, fonts} from '../constants/theme';

export function DiningOrdersScreen() {
  const {goBack} = useAppNavigation();
  const insets = useSafeAreaInsets();
  const {orders} = useDining();

  return (
    <View style={styles.DiningOrdersScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.DiningOrdersScreenScrollContent,
          {
            paddingTop: insets.top + 16,
            paddingBottom: insets.bottom + 24,
          },
        ]}
        showsVerticalScrollIndicator={false}>
        <SubScreenHeader
          title="Dining Orders"
          onBack={goBack}
          inScroll
        />
        {orders.length === 0 ? (
          <Text style={styles.DiningOrdersScreenEmptyFiligree}>
            No dining orders yet. Place an order from the Dining tab.
          </Text>
        ) : (
          orders.map((order, index) => (
            <DiningOrderCard
              key={order.id}
              order={order}
              orderNumber={orders.length - index}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  DiningOrdersScreenFacetChassis: {
    backgroundColor: colors.surface,
    flex: 1,
  },
  DiningOrdersScreenScrollContent: {
    gap: 10,
    paddingHorizontal: 20,
  },
  DiningOrdersScreenEmptyFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    paddingTop: 24,
    textAlign: 'center',
  },
});
