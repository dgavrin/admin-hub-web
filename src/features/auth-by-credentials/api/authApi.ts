import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  User,
} from '@entities/user';
import { baseApi } from '@shared/api/baseApi';

import { setCredentials } from '../model/authSlice';

const BASE_URL = '/auth';

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<LoginResponse, LoginRequest>({
      queryFn: async (credentials, { dispatch }, _extraOptions, baseQuery) => {
        const result = await baseQuery({
          url: `${BASE_URL}/login`,
          method: 'POST',
          body: credentials,
        });

        if (result.error) {
          return { error: result.error };
        }

        const data = result.data as LoginResponse;
        dispatch(setCredentials(data));
        return { data };
      },
      invalidatesTags: ['Me'],
    }),

    register: build.mutation<RegisterResponse, RegisterRequest>({
      query: (body) => ({
        url: `${BASE_URL}/register`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Users'],
    }),

    getMe: build.query<User, void>({
      query: () => ({
        url: `${BASE_URL}/me`,
        method: 'GET',
      }),
      providesTags: ['Me'],
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation, useGetMeQuery } = authApi;
