import { PayloadAction, createSlice } from '@reduxjs/toolkit';

import { LoginResponse, User } from '@entities/user';

interface AuthState {
  accessToken: string | null;
  user: User | null;
  isAuthInitialized: boolean;
}

const initialState: AuthState = {
  accessToken: null,
  user: null,
  isAuthInitialized: false,
};

const ACCESS_TOKEN_STORAGE_KEY = 'accessToken';

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    hydrateAuth: (state, action: PayloadAction<string | null>) => {
      state.accessToken = action.payload;
      state.isAuthInitialized = true;
    },
    setCredentials: (state, action: PayloadAction<LoginResponse>) => {
      state.accessToken = action.payload.accessToken;
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(
          ACCESS_TOKEN_STORAGE_KEY,
          action.payload.accessToken,
        );
      }
      state.user = action.payload.user;
      state.isAuthInitialized = true;
    },
    logout: (state) => {
      state.accessToken = null;
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(ACCESS_TOKEN_STORAGE_KEY);
      }
      state.user = null;
      state.isAuthInitialized = true;
    },
  },
});

export const { hydrateAuth, setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
