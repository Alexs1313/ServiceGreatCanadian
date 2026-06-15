import React, {createContext, useContext, useMemo, useState} from 'react';

import {generatePassCode} from '../utils/generatePassCode';

type AppContextValue = {
  passCode: string;
};

const AppContext = createContext<AppContextValue | null>(null);

type AppProviderProps = {
  children: React.ReactNode;
};

export function AppProvider({children}: AppProviderProps) {
  const [passCode] = useState(() => generatePassCode());

  const value = useMemo(
    () => ({
      passCode,
    }),
    [passCode],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
