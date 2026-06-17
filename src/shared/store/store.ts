import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';

import authReducer from '@features/auth-by-credentials/model/authSlice';
import { selectionReducer } from '@features/user-selection';
import { baseApi } from '@shared/api/baseApi';

export const makeStore = () => {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      selection: selectionReducer,
      [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(baseApi.middleware),
  });
  setupListeners(store.dispatch);
  return store;
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
