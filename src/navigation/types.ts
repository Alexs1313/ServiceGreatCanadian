export type AppPhase = 'Loader' | 'Onboarding' | 'Main';

export type GuestTab =
  | 'PassTab'
  | 'ServicesTab'
  | 'EventsTab'
  | 'DiningTab'
  | 'AssistTab';

export type GuestOverlay =
  | {type: 'none'}
  | {type: 'FullScreenPass'}
  | {type: 'BookingForm'; serviceId: string}
  | {type: 'ServiceRequestSent'};

export type EventsScreen =
  | {name: 'ResortEvents'}
  | {name: 'EventDetail'; eventId: string};

export type DiningScreen =
  | {name: 'DiningMenu'}
  | {name: 'OrderReview'}
  | {name: 'OrderConfirmation'};

export type AssistScreenName =
  | 'AssistHome'
  | 'SavedEvents'
  | 'MyBookings'
  | 'DiningOrders'
  | 'GuestTips'
  | 'ResortInfo'
  | 'AppInfo';

export type AssistScreen = {name: AssistScreenName};
