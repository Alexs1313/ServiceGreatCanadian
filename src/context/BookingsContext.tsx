import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

export type ServiceBooking = {
  id: string;
  serviceId: string;
  serviceTitle: string;
  date: string;
  time: string;
  guests: string;
  guestName: string;
  room: string;
  notes: string;
  status: 'REQUEST SENT';
};

type AddBookingInput = {
  serviceId: string;
  serviceTitle: string;
  date: string;
  time: string;
  guests: string;
  room: string;
  notes: string;
};

type BookingsContextValue = {
  bookings: ServiceBooking[];
  addBooking: (input: AddBookingInput) => void;
};

const BookingsContext = createContext<BookingsContextValue | null>(null);

const DEFAULT_GUEST_NAME = 'Alex Martin';

export function BookingsProvider({children}: {children: React.ReactNode}) {
  const [bookings, setBookings] = useState<ServiceBooking[]>([]);

  const addBooking = useCallback((input: AddBookingInput) => {
    const booking: ServiceBooking = {
      id: `${Date.now()}`,
      serviceId: input.serviceId,
      serviceTitle: input.serviceTitle,
      date: input.date || 'June 6, 2026',
      time: input.time || '10:00 AM',
      guests: input.guests || '2',
      guestName: DEFAULT_GUEST_NAME,
      room: input.room || '214',
      notes: input.notes,
      status: 'REQUEST SENT',
    };
    setBookings(current => [booking, ...current]);
  }, []);

  const value = useMemo(
    () => ({
      bookings,
      addBooking,
    }),
    [bookings, addBooking],
  );

  return (
    <BookingsContext.Provider value={value}>{children}</BookingsContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingsContext);
  if (!context) {
    throw new Error('useBookings must be used within BookingsProvider');
  }
  return context;
}
