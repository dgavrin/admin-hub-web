'use client';

import { ReactNode, useEffect, useRef } from 'react';
import { Provider } from 'react-redux';

import { setAccessToken } from '@features/auth-by-credentials';
import { AppStore, makeStore } from '@shared/store/store';

export function StoreProvider({ children }: { children: ReactNode }) {
  const storeRef = useRef<AppStore>(undefined);
  // eslint-disable-next-line react-hooks/refs
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  useEffect(() => {
    const accessToken = localStorage.getItem('accessToken');
    if (accessToken && storeRef.current) {
      storeRef.current.dispatch(setAccessToken(accessToken));
    }
  }, []);

  // eslint-disable-next-line react-hooks/refs
  return <Provider store={storeRef.current}>{children}</Provider>;
}
