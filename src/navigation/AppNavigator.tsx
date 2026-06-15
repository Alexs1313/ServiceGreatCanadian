import React from 'react';

import {AppProvider} from '../context/AppContext';
import {BookingsProvider} from '../context/BookingsContext';
import {DiningProvider} from '../context/DiningContext';
import {EventsProvider} from '../context/EventsContext';
import {AppShell} from './AppShell';
import {NavigationProvider} from './NavigationContext';

export function AppNavigator() {
  return (
    <AppProvider>
      <EventsProvider>
        <BookingsProvider>
          <DiningProvider>
            <NavigationProvider>
              <AppShell />
            </NavigationProvider>
          </DiningProvider>
        </BookingsProvider>
      </EventsProvider>
    </AppProvider>
  );
}
