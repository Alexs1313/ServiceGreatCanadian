export type ChatMessage = {
  id: string;
  role: 'assistant' | 'user';
  text: string;
};

export const ASSISTANT_GREETING =
  'Hello! I can help with guest pass access, services, parking, dining, events, and resort information during your visit.';

export const INITIAL_CHAT: ChatMessage[] = [
  {id: '1', role: 'assistant', text: ASSISTANT_GREETING},
];

export const QUICK_PROMPTS = [
  "What's happening?",
  'Where can I eat?',
  'Book transport',
];

export const ASSISTANT_REPLIES: Record<string, string> = {
  "What's happening?":
    'Tonight features live entertainment in the main theatre at 8:00 PM and a lounge acoustic set at 9:30 PM.',
  'Where can I eat?':
    'Dining options include the main restaurant, grab-and-go counter, and lounge menu until 11:30 PM.',
  'Book transport':
    'Guest transport can be arranged through concierge. Share your pickup time and destination to send a request.',
  'What events are available tonight?':
    'Tonight you can enjoy theatre programming, lounge music, and late dining service across the resort.',
};
