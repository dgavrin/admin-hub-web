import { BulkIdsRequest, BulkResponse, User } from '@entities/user';
import { baseApi } from '@shared/api/baseApi';

const BASE_URL = '/users';

export const usersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUsers: build.query<User[], void>({
      query: () => ({
        url: `${BASE_URL}`,
        method: 'GET',
      }),
      providesTags: ['Users'],
    }),
    blockUsers: build.mutation<BulkResponse, BulkIdsRequest>({
      query: (body) => ({
        url: `${BASE_URL}/block`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Users'],
    }),
    unblockUsers: build.mutation<BulkResponse, BulkIdsRequest>({
      query: (body) => ({
        url: `${BASE_URL}/unblock`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Users'],
    }),
    deleteUsers: build.mutation<BulkResponse, BulkIdsRequest>({
      query: (body) => ({
        url: `${BASE_URL}`,
        method: 'DELETE',
        body,
      }),
      invalidatesTags: ['Users'],
    }),
    deleteUnverifiedUsers: build.mutation<Pick<BulkResponse, 'success'>, void>({
      query: () => ({
        url: `${BASE_URL}/unverified`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Users'],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useBlockUsersMutation,
  useUnblockUsersMutation,
  useDeleteUsersMutation,
  useDeleteUnverifiedUsersMutation,
} = usersApi;
