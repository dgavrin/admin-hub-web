import { BulkIdsRequest, BulkResponse, User } from '@entities/user';
import { baseApi } from '@shared/api/baseApi';

import { createMutationHandler } from '../lib/createMutationHandler';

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
      onQueryStarted: createMutationHandler({
        successMessage: 'Users blocked successfully',
        errorMessage: 'Failed to block users',
      }),
    }),
    unblockUsers: build.mutation<BulkResponse, BulkIdsRequest>({
      query: (body) => ({
        url: `${BASE_URL}/unblock`,
        method: 'POST',
        body,
      }),
      onQueryStarted: createMutationHandler({
        successMessage: 'Users unblocked successfully',
        errorMessage: 'Failed to unblock users',
      }),
      invalidatesTags: ['Users'],
    }),
    deleteUsers: build.mutation<BulkResponse, BulkIdsRequest>({
      query: (body) => ({
        url: `${BASE_URL}`,
        method: 'DELETE',
        body,
      }),
      onQueryStarted: createMutationHandler({
        successMessage: 'Users deleted successfully',
        errorMessage: 'Failed to delete users',
      }),
      invalidatesTags: ['Users'],
    }),
    deleteUnverifiedUsers: build.mutation<Pick<BulkResponse, 'success'>, void>({
      query: () => ({
        url: `${BASE_URL}/unverified`,
        method: 'DELETE',
      }),
      onQueryStarted: createMutationHandler({
        successMessage: 'Unverified users deleted successfully',
        errorMessage: 'Failed to delete unverified users',
        clearUserSelection: false,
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
