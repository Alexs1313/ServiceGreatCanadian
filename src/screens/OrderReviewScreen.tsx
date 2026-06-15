import React, {useState} from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {PrimaryButton} from '../components/buttons/PrimaryButton';
import {SubScreenHeader} from '../components/nav/SubScreenHeader';
import {useDining} from '../context/DiningContext';
import {formatDiningPrice, getDiningItemImage} from '../data/dining';
import {useAppNavigation} from '../navigation/NavigationContext';
import {colors, fonts} from '../constants/theme';

export function OrderReviewScreen() {
  const {goBack, openDiningScreen} = useAppNavigation();
  const insets = useSafeAreaInsets();
  const {cart, totalPrice, placeOrder} = useDining();

  const [pickupTime, setPickupTime] = useState('9:00 AM');
  const [roomNumber, setRoomNumber] = useState('214');
  const [notes, setNotes] = useState('');

  const handlePlaceOrder = () => {
    placeOrder({pickupTime, roomNumber, notes});
    openDiningScreen('OrderConfirmation');
  };

  return (
    <View style={styles.OrderReviewScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.OrderReviewScreenScrollContent,
          {
            paddingTop: insets.top + 16,
            paddingBottom: insets.bottom + 24,
          },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <SubScreenHeader title="Order Review" onBack={goBack} inScroll />
        <View style={styles.OrderReviewScreenItemsCard}>
          <View style={styles.OrderReviewScreenItemsHeader}>
            <Text style={styles.OrderReviewScreenItemsTitleFiligree}>
              Selected Items
            </Text>
          </View>

          {cart.map((entry, index) => (
            <View
              key={entry.item.id}
              style={[
                styles.OrderReviewScreenItemRow,
                index < cart.length - 1 &&
                  styles.OrderReviewScreenItemRowBorder,
              ]}>
              <View style={styles.OrderReviewScreenItemLeft}>
                <Image
                  source={getDiningItemImage(entry.item)}
                  style={styles.OrderReviewScreenItemThumb}
                />
                <View>
                  <Text style={styles.OrderReviewScreenItemNameFiligree}>
                    {entry.item.name}
                  </Text>
                  <Text style={styles.OrderReviewScreenItemQtyFiligree}>
                    x{entry.quantity}
                  </Text>
                </View>
              </View>
              <Text style={styles.OrderReviewScreenItemPriceFiligree}>
                {formatDiningPrice(entry.item.price * entry.quantity)}
              </Text>
            </View>
          ))}

          <View style={styles.OrderReviewScreenTotalRow}>
            <Text style={styles.OrderReviewScreenTotalLabelFiligree}>
              Total
            </Text>
            <Text style={styles.OrderReviewScreenTotalValueFiligree}>
              {formatDiningPrice(totalPrice)}
            </Text>
          </View>
        </View>

        <View style={styles.OrderReviewScreenField}>
          <Text style={styles.OrderReviewScreenFieldLabelFiligree}>
            Pickup / Delivery Time
          </Text>
          <TextInput
            style={styles.OrderReviewScreenInput}
            value={pickupTime}
            onChangeText={setPickupTime}
            placeholder="9:00 AM"
            placeholderTextColor="#3a3838"
          />
        </View>

        <View style={styles.OrderReviewScreenField}>
          <Text style={styles.OrderReviewScreenFieldLabelFiligree}>
            Room Number
          </Text>
          <TextInput
            style={styles.OrderReviewScreenInput}
            value={roomNumber}
            onChangeText={setRoomNumber}
            placeholder="214"
            placeholderTextColor="#3a3838"
            keyboardType="number-pad"
          />
        </View>

        <View style={styles.OrderReviewScreenField}>
          <Text style={styles.OrderReviewScreenFieldLabelFiligree}>Notes</Text>
          <TextInput
            style={[
              styles.OrderReviewScreenInput,
              styles.OrderReviewScreenNotesInput,
            ]}
            value={notes}
            onChangeText={setNotes}
            placeholder="Allergies, preferences, or other notes…"
            placeholderTextColor="#3a3838"
            multiline
            textAlignVertical="top"
          />
        </View>

        <PrimaryButton
          label="Place Dining Order"
          onPress={handlePlaceOrder}
          fullWidth
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  OrderReviewScreenFacetChassis: {
    backgroundColor: colors.surface,
    flex: 1,
  },
  OrderReviewScreenScrollContent: {
    gap: 13,
    paddingHorizontal: 20,
  },
  OrderReviewScreenItemsCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
  },
  OrderReviewScreenItemsHeader: {
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    paddingHorizontal: 18,
    paddingVertical: 13,
  },
  OrderReviewScreenItemsTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifSemiBold,
    fontSize: 15,
    fontWeight: '600',
  },
  OrderReviewScreenItemRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 11,
  },
  OrderReviewScreenItemRowBorder: {
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
  },
  OrderReviewScreenItemLeft: {
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
    gap: 10,
    marginRight: 12,
  },
  OrderReviewScreenItemThumb: {
    borderRadius: 6,
    height: 28,
    width: 28,
  },
  OrderReviewScreenItemNameFiligree: {
    color: colors.cream,
    fontFamily: fonts.sansMedium,
    fontSize: 13,
    fontWeight: '500',
  },
  OrderReviewScreenItemQtyFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 11,
  },
  OrderReviewScreenItemPriceFiligree: {
    color: colors.gold,
    fontFamily: fonts.sansSemiBold,
    fontSize: 13,
    fontWeight: '600',
  },
  OrderReviewScreenTotalRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 11,
  },
  OrderReviewScreenTotalLabelFiligree: {
    color: colors.cream,
    fontFamily: fonts.sansBold,
    fontSize: 13,
    fontWeight: '700',
  },
  OrderReviewScreenTotalValueFiligree: {
    color: colors.gold,
    fontFamily: fonts.sansBold,
    fontSize: 15,
    fontWeight: '700',
  },

  OrderReviewScreenField: {
    gap: 5,
  },
  OrderReviewScreenFieldLabelFiligree: {
    color: colors.body,
    fontFamily: fonts.sansSemiBold,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },

  OrderReviewScreenInput: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 10,
    borderWidth: 1,
    color: colors.cream,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  OrderReviewScreenNotesInput: {
    minHeight: 88,
    paddingTop: 12,
  },
});
