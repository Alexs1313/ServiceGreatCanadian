import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

import type {
  AppPhase,
  AssistScreen,
  AssistScreenName,
  DiningScreen,
  EventsScreen,
  GuestOverlay,
  GuestTab,
} from './types';

type NavigationContextValue = {
  phase: AppPhase;
  activeTab: GuestTab;
  overlay: GuestOverlay;
  eventsStack: EventsScreen[];
  diningStack: DiningScreen[];
  assistStack: AssistScreen[];
  bookingServiceId: string | null;
  eventDetailId: string | null;
  finishLoader: () => void;
  finishOnboarding: () => void;
  selectTab: (tab: GuestTab) => void;
  goBack: () => void;
  openFullScreenPass: () => void;
  openBookingForm: (serviceId: string) => void;
  showServiceRequestSent: () => void;
  returnToServicesTab: () => void;
  openEventDetail: (eventId: string) => void;
  openDiningScreen: (screen: DiningScreen['name']) => void;
  resetDiningToMenu: () => void;
  openAssistScreen: (screen: AssistScreenName) => void;
};

const NavigationContext = createContext<NavigationContextValue | null>(null);

const INITIAL_EVENTS_STACK: EventsScreen[] = [{name: 'ResortEvents'}];
const INITIAL_DINING_STACK: DiningScreen[] = [{name: 'DiningMenu'}];
const INITIAL_ASSIST_STACK: AssistScreen[] = [{name: 'AssistHome'}];

export function NavigationProvider({children}: {children: React.ReactNode}) {
  const [phase, setPhase] = useState<AppPhase>('Loader');
  const [activeTab, setActiveTab] = useState<GuestTab>('PassTab');
  const [overlay, setOverlay] = useState<GuestOverlay>({type: 'none'});
  const [eventsStack, setEventsStack] =
    useState<EventsScreen[]>(INITIAL_EVENTS_STACK);
  const [diningStack, setDiningStack] =
    useState<DiningScreen[]>(INITIAL_DINING_STACK);
  const [assistStack, setAssistStack] =
    useState<AssistScreen[]>(INITIAL_ASSIST_STACK);

  const finishLoader = useCallback(() => {
    setPhase('Onboarding');
  }, []);

  const finishOnboarding = useCallback(() => {
    setPhase('Main');
  }, []);

  const selectTab = useCallback((tab: GuestTab) => {
    setActiveTab(tab);
  }, []);

  const goBack = useCallback(() => {
    if (overlay.type !== 'none') {
      setOverlay({type: 'none'});
      return;
    }

    if (activeTab === 'EventsTab' && eventsStack.length > 1) {
      setEventsStack(current => current.slice(0, -1));
      return;
    }

    if (activeTab === 'DiningTab' && diningStack.length > 1) {
      setDiningStack(current => current.slice(0, -1));
      return;
    }

    if (activeTab === 'AssistTab' && assistStack.length > 1) {
      setAssistStack(current => current.slice(0, -1));
    }
  }, [activeTab, assistStack.length, diningStack.length, eventsStack.length, overlay.type]);

  const openFullScreenPass = useCallback(() => {
    setOverlay({type: 'FullScreenPass'});
  }, []);

  const openBookingForm = useCallback((serviceId: string) => {
    setOverlay({type: 'BookingForm', serviceId});
  }, []);

  const showServiceRequestSent = useCallback(() => {
    setOverlay({type: 'ServiceRequestSent'});
  }, []);

  const returnToServicesTab = useCallback(() => {
    setOverlay({type: 'none'});
    setActiveTab('ServicesTab');
  }, []);

  const openEventDetail = useCallback((eventId: string) => {
    setEventsStack(current => [...current, {name: 'EventDetail', eventId}]);
  }, []);

  const openDiningScreen = useCallback((screen: DiningScreen['name']) => {
    setDiningStack(current => [...current, {name: screen}]);
  }, []);

  const resetDiningToMenu = useCallback(() => {
    setDiningStack(INITIAL_DINING_STACK);
  }, []);

  const openAssistScreen = useCallback((screen: AssistScreenName) => {
    setAssistStack(current => [...current, {name: screen}]);
  }, []);

  const bookingServiceId =
    overlay.type === 'BookingForm' ? overlay.serviceId : null;

  const topEventsScreen = eventsStack[eventsStack.length - 1];
  const eventDetailId =
    topEventsScreen?.name === 'EventDetail' ? topEventsScreen.eventId : null;

  const value = useMemo(
    () => ({
      phase,
      activeTab,
      overlay,
      eventsStack,
      diningStack,
      assistStack,
      bookingServiceId,
      eventDetailId,
      finishLoader,
      finishOnboarding,
      selectTab,
      goBack,
      openFullScreenPass,
      openBookingForm,
      showServiceRequestSent,
      returnToServicesTab,
      openEventDetail,
      openDiningScreen,
      resetDiningToMenu,
      openAssistScreen,
    }),
    [
      phase,
      activeTab,
      overlay,
      eventsStack,
      diningStack,
      assistStack,
      bookingServiceId,
      eventDetailId,
      finishLoader,
      finishOnboarding,
      selectTab,
      goBack,
      openFullScreenPass,
      openBookingForm,
      showServiceRequestSent,
      returnToServicesTab,
      openEventDetail,
      openDiningScreen,
      resetDiningToMenu,
      openAssistScreen,
    ],
  );

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useAppNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useAppNavigation must be used within NavigationProvider');
  }
  return context;
}
