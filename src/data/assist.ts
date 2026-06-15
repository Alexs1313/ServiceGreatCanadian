import {APP_DISPLAY_NAME} from '../constants/brand';

export const GUEST_TIPS: string[] = [
  'Keep your guest pass ready.',
  'Check event times before arrival.',
  'Book resort services in advance.',
  'Review the dining menu before placing an order.',
  'Add notes for special requests.',
  'Ask staff for resort-specific assistance.',
  'Keep your phone charged during your visit.',
  'Save events you want to attend.',
  'Use the Assist tab to review your requests.',
];

export const RESORT_INFO_INTRO =
  `${APP_DISPLAY_NAME} helps guests organize access, services, events, dining requests, and useful resort information during their visit.`;

export type ResortInfoSection = {
  id: string;
  emoji: string;
  title: string;
  description: string;
};

export const RESORT_INFO_SECTIONS: ResortInfoSection[] = [
  {
    id: 'guest-access',
    emoji: '🪪',
    title: 'Guest Access',
    description: 'Use your pass code when access or verification is requested.',
  },
  {
    id: 'services',
    emoji: '🛎️',
    title: 'Services',
    description: 'Send service requests before or during your stay.',
  },
  {
    id: 'events',
    emoji: '📅',
    title: 'Events',
    description: 'Browse upcoming resort events and save the ones you want to visit.',
  },
  {
    id: 'dining',
    emoji: '🍽️',
    title: 'Dining',
    description: 'Choose dining items and submit your resort order.',
  },
];

export const APP_INFO_DESCRIPTION =
  `${APP_DISPLAY_NAME} is a guest information and planning app for pass access, concierge service booking, resort events, dining menu orders, guest tips, and visit organization.`;

export type AssistMenuItem = {
  id: string;
  emoji: string;
  title: string;
  description: string;
  screen:
    | 'SavedEvents'
    | 'MyBookings'
    | 'DiningOrders'
    | 'GuestTips'
    | 'ResortInfo'
    | 'AppInfo';
};

export const ASSIST_MENU: AssistMenuItem[] = [
  {
    id: 'saved-events',
    emoji: '🔖',
    title: 'Saved Events',
    description: 'View events you saved from the Resort Events screen.',
    screen: 'SavedEvents',
  },
  {
    id: 'my-bookings',
    emoji: '📋',
    title: 'My Bookings',
    description: 'Review your resort service booking requests.',
    screen: 'MyBookings',
  },
  {
    id: 'dining-orders',
    emoji: '🍽️',
    title: 'Dining Orders',
    description: 'Check dining orders submitted from the resort menu.',
    screen: 'DiningOrders',
  },
  {
    id: 'guest-tips',
    emoji: '💡',
    title: 'Guest Tips',
    description: 'Read useful tips for a smoother resort visit.',
    screen: 'GuestTips',
  },
  {
    id: 'resort-info',
    emoji: 'ℹ️',
    title: 'Resort Info',
    description: 'View a simple overview of the resort tools inside the app.',
    screen: 'ResortInfo',
  },
  {
    id: 'app-info',
    emoji: '📱',
    title: 'App Info',
    description: 'Learn what this guest app is designed to help with.',
    screen: 'AppInfo',
  },
];
