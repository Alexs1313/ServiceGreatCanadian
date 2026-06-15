export type ServiceItem = {
  id: string;
  emoji: string;
  title: string;
  hours: string;
  category: string;
  description: string;
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'concierge',
    emoji: '🛎️',
    title: 'Concierge Assistance',
    hours: '8:00 AM – 12:00 AM',
    category: 'CONCIERGE',
    description:
      'Request help with directions, venue information, dining suggestions, transportation notes, or general guest support during your visit.',
  },
  {
    id: 'restaurant',
    emoji: '🍽️',
    title: 'Restaurant Table Request',
    hours: '5:00 PM – 11:30 PM',
    category: 'DINING',
    description:
      'Send a table request for dinner, drinks, or a relaxed meal inside one of the resort dining venues.',
  },
  {
    id: 'parking',
    emoji: '🚗',
    title: 'Parking Access Request',
    hours: '24 Hours',
    category: 'PARKING',
    description:
      'Select a preferred parking time, add vehicle details, and send a request for guest parking access before arrival.',
  },
  {
    id: 'theatre',
    emoji: '🎭',
    title: 'Theatre Visit Support',
    hours: 'Event Days',
    category: 'ENTERTAINMENT',
    description:
      'Get help planning a theatre visit, including arrival timing, seating notes, event reminders, and venue guidance.',
  },
  {
    id: 'hotel',
    emoji: '🏨',
    title: 'Hotel Stay Assistance',
    hours: '7:00 AM – 11:00 PM',
    category: 'HOTEL',
    description:
      'Request visit support related to your stay, including comfort notes, arrival details, room-related questions, or general hotel guidance.',
  },
  {
    id: 'lounge',
    emoji: '🥂',
    title: 'Lounge Seat Request',
    hours: '4:00 PM – 1:00 AM',
    category: 'LOUNGE',
    description:
      'Request a quieter lounge spot for drinks, conversation, or a calm break between dining, events, and resort activities.',
  },
  {
    id: 'celebration',
    emoji: '🎉',
    title: 'Celebration Setup Request',
    hours: 'By Request',
    category: 'CELEBRATION',
    description:
      'Send a request for birthday, anniversary, or special occasion details such as table notes, simple decor, or guest preferences.',
  },
  {
    id: 'guest-info',
    emoji: '🧾',
    title: 'Guest Information Help',
    hours: '9:00 AM – 10:00 PM',
    category: 'GUEST INFO',
    description:
      'Ask for support with resort rules, access notes, guest pass use, ID reminders, app sections, or general visit information.',
  },
  {
    id: 'meeting',
    emoji: '👥',
    title: 'Meeting Room Request',
    hours: 'By Request',
    category: 'PRIVATE EVENT',
    description:
      'Send a request for a small group meeting, private gathering, or hosted visit using available resort event spaces.',
  },
  {
    id: 'grab-go',
    emoji: '☕',
    title: 'Grab & Go Pickup Request',
    hours: '7:00 AM – 10:00 PM',
    category: 'QUICK DINING',
    description:
      'Send a simple pickup request for coffee, snacks, light bites, or quick dining items before continuing your visit.',
  },
  {
    id: 'wayfinding',
    emoji: '🧭',
    title: 'Wayfinding Assistance',
    hours: '8:00 AM – 12:00 AM',
    category: 'WAYFINDING',
    description:
      'Request guidance for finding dining venues, theatre access, parking connections, hotel zones, lounges, or guest service points.',
  },
  {
    id: 'evening-comfort',
    emoji: '🌙',
    title: 'Evening Comfort Request',
    hours: '6:00 PM – 12:00 AM',
    category: 'COMFORT',
    description:
      'Ask for visit support during evening hours, including lounge suggestions, quieter lounges, event timing, or dining recommendations.',
  },
  {
    id: 'spa',
    emoji: '🧖',
    title: 'Spa Relaxation Request',
    hours: '10:00 AM – 9:00 PM',
    category: 'SPA',
    description:
      'Send a relaxation request for a calm wellness break, including preferred time, guest notes, and comfort preferences.',
  },
  {
    id: 'pool',
    emoji: '🏊',
    title: 'Pool Access Support',
    hours: '8:00 AM – 10:00 PM',
    category: 'POOL',
    description:
      'Request information or support for pool access, available time slots, guest rules, towel service, or poolside relaxation guidance.',
  },
  {
    id: 'wellness',
    emoji: '💆',
    title: 'Wellness Appointment Request',
    hours: 'By Request',
    category: 'WELLNESS',
    description:
      'Send a request for a wellness-style appointment, quiet recovery time, or relaxing guest care service during your visit.',
  },
  {
    id: 'relaxation',
    emoji: '🌿',
    title: 'Relaxation Lounge Booking',
    hours: '9:00 AM – 9:00 PM',
    category: 'RELAX',
    description:
      'Request a calm seating spot near wellness, lounge, or pool facilities for a slower and more comfortable resort break.',
  },
];

export function getServiceById(id: string): ServiceItem | undefined {
  return SERVICES.find(service => service.id === id);
}
