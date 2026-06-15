export type ResortEvent = {
  id: string;
  title: string;
  category: string;
  time: string;
  dateKey: string;
  dateLabel: string;
  dayShort: string;
  location: string;
  type: string;
  guestInfo: string;
  dressMood: string;
  description: string;
  tip?: string;
};

type ResortEventTemplate = Omit<
  ResortEvent,
  'dateKey' | 'dateLabel' | 'dayShort'
> & {
  weekdayIndex: number;
};

const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;

const WEEKDAY_NAMES = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

function getWeekStart(date: Date = new Date()): Date {
  const weekStart = new Date(date);
  const day = weekStart.getDay();
  const daysFromMonday = day === 0 ? -6 : 1 - day;

  weekStart.setDate(weekStart.getDate() + daysFromMonday);
  weekStart.setHours(0, 0, 0, 0);

  return weekStart;
}

function addDays(date: Date, days: number): Date {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + days);
  return nextDate;
}

function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function formatDateLabel(date: Date, weekdayIndex: number): string {
  return `${WEEKDAY_NAMES[weekdayIndex]}, ${MONTH_NAMES[date.getMonth()]} ${date.getDate()}`;
}

const EVENT_WEEK_START_DATE = getWeekStart();

export const EVENT_WEEK_START = formatDateKey(EVENT_WEEK_START_DATE);

export const EVENT_WEEK_DATES: {
  dateKey: string;
  dayLabel: string;
  dateNum: number;
}[] = WEEKDAY_LABELS.map((dayLabel, weekdayIndex) => {
  const date = addDays(EVENT_WEEK_START_DATE, weekdayIndex);

  return {
    dateKey: formatDateKey(date),
    dayLabel,
    dateNum: date.getDate(),
  };
});

const RESORT_EVENT_TEMPLATES: ResortEventTemplate[] = [
  {
    id: 'meeting-room-open-house',
    title: 'Meeting Room Open House',
    category: 'GUEST INFO',
    time: '3:00 PM',
    weekdayIndex: 2,
    location: 'Meeting Room A',
    type: 'Venue Tour',
    guestInfo: 'Guided visit',
    dressMood: 'Business casual',
    description:
      'A short guided look at meeting room options for workshops, private gatherings, corporate visits, small receptions, and organized group events.',
    tip: 'Check in at guest reception before the guided visit begins.',
  },
  {
    id: 'casual-gastropub-mixer',
    title: 'Casual Gastropub Guest Mixer',
    category: 'GUEST SOCIAL',
    time: '7:15 PM',
    weekdayIndex: 3,
    location: 'Casual',
    type: 'Guest Mixer',
    guestInfo: 'Open seating',
    dressMood: 'Relaxed casual',
    description:
      'A friendly guest gathering with local craft beer atmosphere, casual plates, comfortable conversation spaces, and an easy evening mood inside the resort.',
    tip: 'Arrive early to secure your preferred seating position.',
  },
  {
    id: 'theatre-live-music',
    title: 'Theatre Live Music Night',
    category: 'MUSIC EVENING',
    time: '8:00 PM',
    weekdayIndex: 4,
    location: 'The Theatre',
    type: 'Live Music',
    guestInfo: 'Ticketed seating',
    dressMood: 'Smart casual',
    description:
      'A premium live music evening inside The Theatre with polished sound, bright stage lighting, comfortable seating, and a full resort entertainment atmosphere.',
    tip: 'Arrive early to secure your preferred seating position.',
  },
  {
    id: 'northern-lights-cocktail',
    title: 'Northern Lights Cocktail Social',
    category: 'LOUNGE EVENING',
    time: '9:00 PM',
    weekdayIndex: 4,
    location: 'Northern Lights Bar',
    type: 'Social Evening',
    guestInfo: 'Open seating',
    dressMood: 'Evening casual',
    description:
      'A sleek bar-style social evening with cocktails, elevated bites, soft lighting, and a comfortable space for guests to pause between dining, events, and resort activities.',
    tip: 'Arrive early to secure your preferred seating position.',
  },
  {
    id: 'resort-welcome-walk',
    title: 'Resort Welcome Walk',
    category: 'GUIDED EXPERIENCE',
    time: '2:00 PM',
    weekdayIndex: 4,
    location: 'Guest Reception',
    type: 'Resort Tour',
    guestInfo: 'Short guided walk',
    dressMood: 'Casual',
    description:
      'A simple introduction to key guest spaces, dining zones, theatre access, parking connections, lounges, and useful resort support points.',
    tip: 'Meet at guest reception a few minutes before the walk begins.',
  },
  {
    id: 'copperhorn-dinner-preview',
    title: 'Copperhorn Steakhouse Dinner Preview',
    category: 'DINING EVENT',
    time: '6:30 PM',
    weekdayIndex: 5,
    location: 'Copperhorn',
    type: 'Fine Dining',
    guestInfo: 'Reservation recommended',
    dressMood: 'Elegant casual',
    description:
      'A refined dinner-focused evening inspired by steakhouse dining, warm service, premium plates, and a relaxed setting for guests who want a more elevated meal.',
    tip: 'Reservations are recommended for the best seating availability.',
  },
  {
    id: 'chopsticks-taste-hour',
    title: 'Chopsticks Noodlehouse Taste Hour',
    category: 'FOOD EXPERIENCE',
    time: '1:30 PM',
    weekdayIndex: 5,
    location: 'Chopsticks Noodlehouse',
    type: 'Asian Dining',
    guestInfo: 'Walk-in friendly',
    dressMood: 'Casual',
    description:
      'A casual food discovery moment focused on soups, rice, noodle dishes, and warm Asian-inspired comfort plates in a relaxed resort dining setting.',
  },
  {
    id: 'parking-arrival-help',
    title: 'Parking & Arrival Help Session',
    category: 'GUEST SUPPORT',
    time: '12:00 PM',
    weekdayIndex: 5,
    location: 'Parking Access',
    type: 'Arrival Support',
    guestInfo: 'Drop-in help',
    dressMood: 'Casual',
    description:
      'A practical guest support session with tips for arrival, covered parking access, valet notes, direct casino entry, and smoother movement around the resort.',
  },
  {
    id: 'lobster-legend-dinner',
    title: 'Lobster Legend Coastal Dinner',
    category: 'DINING EVENING',
    time: '7:00 PM',
    weekdayIndex: 5,
    location: 'Lobster Legend Noodle Bar',
    type: 'Seafood Dining',
    guestInfo: 'Limited tables',
    dressMood: 'Smart casual',
    description:
      'A stylish dinner experience inspired by traditional Teochew cuisine, seafood flavours, Western classics, and a polished coastal dining atmosphere.',
    tip: 'Tables are limited — arrive early or ask guest services about availability.',
  },
  {
    id: 'theatre-comedy',
    title: 'Theatre Comedy Evening',
    category: 'COMEDY NIGHT',
    time: '8:30 PM',
    weekdayIndex: 5,
    location: 'The Theatre',
    type: 'Comedy Show',
    guestInfo: 'Ticketed seating',
    dressMood: 'Smart casual',
    description:
      'A lively comedy night in a large theatre setting with professional staging, strong sound, bright lighting, and a relaxed entertainment-focused crowd.',
    tip: 'Arrive early to secure your preferred seating position.',
  },
  {
    id: 'lobby-bar-grab-go',
    title: 'Lobby Bar Morning Grab & Go',
    category: 'MORNING BITES',
    time: '9:00 AM',
    weekdayIndex: 6,
    location: 'Lobby Bar Grab & Go',
    type: 'Quick Dining',
    guestInfo: 'Open to all guests',
    dressMood: 'Day casual',
    description:
      'A simple morning stop with fresh bites, sandwiches, drinks, and easy lobby service for guests starting their day or getting ready for travel.',
  },
  {
    id: 'private-room-preview',
    title: 'Private Room Celebration Preview',
    category: 'DECOR PREVIEW',
    time: '5:30 PM',
    weekdayIndex: 6,
    location: 'Copperhorn Private Room',
    type: 'Private Event',
    guestInfo: 'Small groups',
    dressMood: 'Elegant casual',
    description:
      'A visual preview of intimate private dining, small celebration layouts, table settings, lighting ideas, and comfortable group gathering details.',
    tip: 'Ideal for guests planning a small celebration or private gathering.',
  },
];

function resolveEvent(template: ResortEventTemplate): ResortEvent {
  const date = addDays(EVENT_WEEK_START_DATE, template.weekdayIndex);
  const {weekdayIndex, ...event} = template;

  return {
    ...event,
    dateKey: formatDateKey(date),
    dateLabel: formatDateLabel(date, weekdayIndex),
    dayShort: WEEKDAY_NAMES[weekdayIndex],
  };
}

export const RESORT_EVENTS: ResortEvent[] =
  RESORT_EVENT_TEMPLATES.map(resolveEvent);

export function getDefaultSelectedDate(): string {
  const todayKey = formatDateKey(new Date());
  const datesWithEvents = getDatesWithEvents();

  if (datesWithEvents.has(todayKey)) {
    return todayKey;
  }

  for (const day of EVENT_WEEK_DATES) {
    if (day.dateKey >= todayKey && datesWithEvents.has(day.dateKey)) {
      return day.dateKey;
    }
  }

  for (let index = EVENT_WEEK_DATES.length - 1; index >= 0; index -= 1) {
    const day = EVENT_WEEK_DATES[index];
    if (datesWithEvents.has(day.dateKey)) {
      return day.dateKey;
    }
  }

  return todayKey;
}

export function getEventById(id: string): ResortEvent | undefined {
  return RESORT_EVENTS.find(event => event.id === id);
}

export function getEventsForDate(dateKey: string): ResortEvent[] {
  return RESORT_EVENTS.filter(event => event.dateKey === dateKey).sort(
    compareByTime,
  );
}

export function getDatesWithEvents(): Set<string> {
  return new Set(RESORT_EVENTS.map(event => event.dateKey));
}

function compareByTime(a: ResortEvent, b: ResortEvent): number {
  return parseTime(a.time) - parseTime(b.time);
}

function parseTime(time: string): number {
  const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) {
    return 0;
  }

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3].toUpperCase();

  if (period === 'PM' && hours !== 12) {
    hours += 12;
  }
  if (period === 'AM' && hours === 12) {
    hours = 0;
  }

  return hours * 60 + minutes;
}

export function formatEventSubtitle(event: ResortEvent): string {
  return `${event.location} · ${event.dayShort}`;
}

export function formatEventSchedule(event: ResortEvent): string {
  return `${event.time} · ${event.dateLabel}`;
}
