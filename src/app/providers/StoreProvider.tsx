'use client';

import { ReactNode, useEffect, useState } from 'react';
import { Provider } from 'react-redux';

import { hydrateAuth } from '@features/auth-by-credentials';
import { AppStore, makeStore } from '@shared/store/store';

export function StoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState<AppStore>(() => makeStore());

  useEffect(() => {
    const accessToken = window.localStorage.getItem('accessToken');
    store.dispatch(hydrateAuth(accessToken));
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
