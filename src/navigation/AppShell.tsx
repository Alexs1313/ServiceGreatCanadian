import React from 'react';
import {StyleSheet, View} from 'react-native';

import {TabBar} from '../components/nav/TabBar';
import {AppInfoScreen} from '../screens/AppInfoScreen';
import {AssistScreen} from '../screens/AssistScreen';
import {BookingFormScreen} from '../screens/BookingFormScreen';
import {DiningMenuScreen} from '../screens/DiningMenuScreen';
import {DiningOrdersScreen} from '../screens/DiningOrdersScreen';
import {EventDetailScreen} from '../screens/EventDetailScreen';
import {FullScreenPassScreen} from '../screens/FullScreenPassScreen';
import {GuestTipsScreen} from '../screens/GuestTipsScreen';
import {LoaderScreen} from '../screens/LoaderScreen';
import {MyBookingsScreen} from '../screens/MyBookingsScreen';
import {OnboardingScreen} from '../screens/OnboardingScreen';
import {OrderConfirmationScreen} from '../screens/OrderConfirmationScreen';
import {OrderReviewScreen} from '../screens/OrderReviewScreen';
import {PassScreen} from '../screens/PassScreen';
import {ResortEventsScreen} from '../screens/ResortEventsScreen';
import {ResortInfoScreen} from '../screens/ResortInfoScreen';
import {SavedEventsScreen} from '../screens/SavedEventsScreen';
import {ServiceRequestSentScreen} from '../screens/ServiceRequestSentScreen';
import {ServicesScreen} from '../screens/ServicesScreen';
import {useAppNavigation} from './NavigationContext';
import {colors} from '../constants/theme';

function TabContent() {
  const {activeTab, eventsStack, diningStack, assistStack} = useAppNavigation();

  switch (activeTab) {
    case 'PassTab':
      return <PassScreen />;
    case 'ServicesTab':
      return <ServicesScreen />;
    case 'EventsTab': {
      const top = eventsStack[eventsStack.length - 1];
      if (top.name === 'EventDetail') {
        return <EventDetailScreen />;
      }
      return <ResortEventsScreen />;
    }
    case 'DiningTab': {
      const top = diningStack[diningStack.length - 1];
      switch (top.name) {
        case 'OrderReview':
          return <OrderReviewScreen />;
        case 'OrderConfirmation':
          return <OrderConfirmationScreen />;
        default:
          return <DiningMenuScreen />;
      }
    }
    case 'AssistTab': {
      const top = assistStack[assistStack.length - 1];
      switch (top.name) {
        case 'SavedEvents':
          return <SavedEventsScreen />;
        case 'MyBookings':
          return <MyBookingsScreen />;
        case 'DiningOrders':
          return <DiningOrdersScreen />;
        case 'GuestTips':
          return <GuestTipsScreen />;
        case 'ResortInfo':
          return <ResortInfoScreen />;
        case 'AppInfo':
          return <AppInfoScreen />;
        default:
          return <AssistScreen />;
      }
    }
    default:
      return <PassScreen />;
  }
}

function OverlayContent() {
  const {overlay} = useAppNavigation();

  switch (overlay.type) {
    case 'FullScreenPass':
      return <FullScreenPassScreen />;
    case 'BookingForm':
      return <BookingFormScreen />;
    case 'ServiceRequestSent':
      return <ServiceRequestSentScreen />;
    default:
      return null;
  }
}

function MainShell() {
  const {overlay, activeTab, selectTab} = useAppNavigation();
  const showTabBar = overlay.type === 'none';

  return (
    <View style={styles.AppShellFacetChassis}>
      <View style={styles.AppShellContent}>
        <TabContent />
      </View>
      {overlay.type !== 'none' && (
        <View style={styles.AppShellOverlay}>
          <OverlayContent />
        </View>
      )}
      {showTabBar && (
        <TabBar activeTab={activeTab} onSelectTab={selectTab} />
      )}
    </View>
  );
}

export function AppShell() {
  const {phase, finishLoader, finishOnboarding} = useAppNavigation();

  if (phase === 'Loader') {
    return <LoaderScreen onComplete={finishLoader} />;
  }

  if (phase === 'Onboarding') {
    return <OnboardingScreen onComplete={finishOnboarding} />;
  }

  return <MainShell />;
}

const styles = StyleSheet.create({
  AppShellFacetChassis: {
    backgroundColor: colors.surface,
    flex: 1,
  },
  AppShellContent: {
    flex: 1,
  },
  AppShellOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.surface,
  },
});
