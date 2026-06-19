import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { RootState } from '@shared/store/store';

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
  prepareHeaders: (headers, { getState }) => {
    const accessToken = (getState() as RootState).auth.accessToken;
    if (accessToken) {
      headers.set('Authorization', 'Bearer ' + accessToken);
    }

    return headers;
  },
});

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: async (args, api, extra) => {
    const result = await baseQuery(args, api, extra);
    if (result.error?.status === 401) {
      api.dispatch({ type: 'auth/logout' });
    }
    return result;
  },
  endpoints: () => ({}),
  tagTypes: ['Users', 'Me', 'User', 'UsersList', 'UsersPage'],
});
