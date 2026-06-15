import React, {createContext, useCallback, useContext, useMemo, useState} from 'react';

import {getEventById, type ResortEvent} from '../data/events';

type EventsContextValue = {
  savedEventIds: string[];
  isSaved: (eventId: string) => boolean;
  toggleSaved: (eventId: string) => void;
  getSavedEvents: () => ResortEvent[];
};

const EventsContext = createContext<EventsContextValue | null>(null);

type EventsProviderProps = {
  children: React.ReactNode;
};

export function EventsProvider({children}: EventsProviderProps) {
  const [savedEventIds, setSavedEventIds] = useState<string[]>([]);

  const isSaved = useCallback(
    (eventId: string) => savedEventIds.includes(eventId),
    [savedEventIds],
  );

  const toggleSaved = useCallback((eventId: string) => {
    setSavedEventIds(current =>
      current.includes(eventId)
        ? current.filter(id => id !== eventId)
        : [...current, eventId],
    );
  }, []);

  const getSavedEvents = useCallback(
    () =>
      savedEventIds
        .map(id => getEventById(id))
        .filter((event): event is ResortEvent => event !== undefined),
    [savedEventIds],
  );

  const value = useMemo(
    () => ({
      savedEventIds,
      isSaved,
      toggleSaved,
      getSavedEvents,
    }),
    [savedEventIds, isSaved, toggleSaved, getSavedEvents],
  );

  return (
    <EventsContext.Provider value={value}>{children}</EventsContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventsContext);
  if (!context) {
    throw new Error('useEvents must be used within EventsProvider');
  }
  return context;
}
