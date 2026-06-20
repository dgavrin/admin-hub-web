import {
  BulkIdsRequest,
  BulkResponse,
  GetUsersPaginatedRequest,
  User,
} from '@entities/user';
import { baseApi } from '@shared/api/baseApi';

import { createMutationHandler } from '../lib/createMutationHandler';

const BASE_URL = '/users';
const USERS_LIST_FALLBACK_TAG_ID = 'ALL';
const DEFAULT_USERS_QUERY: Omit<GetUsersPaginatedRequest, 'page'> = {
  limit: 20,
  sortBy: 'lastLoginAt',
  sortOrder: 'desc',
  search: '',
};

const buildUsersListKey = (
  args: Omit<GetUsersPaginatedRequest, 'page'> | GetUsersPaginatedRequest,
) => {
  const normalizedSearch = (args.search ?? '').trim().toLowerCase();
  return `${args.sortBy}:${args.sortOrder}:${args.limit}:search:${normalizedSearch}`;
};

export const usersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUsers: build.query<User[], void>({
      query: () => '/users',
      providesTags: [{ type: 'UsersList', id: USERS_LIST_FALLBACK_TAG_ID }],
    }),
    blockUsers: build.mutation<BulkResponse, BulkIdsRequest>({
      query: (body) => ({
        url: `${BASE_URL}/block`,
        method: 'POST',
        body,
      }),
      invalidatesTags: (_result, _error, arg) => [
        { type: 'UsersList', id: USERS_LIST_FALLBACK_TAG_ID },
        ...arg.ids.map((id) => ({ type: 'User' as const, id })),
      ],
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
      invalidatesTags: (_result, _error, arg) => [
        { type: 'UsersList', id: USERS_LIST_FALLBACK_TAG_ID },
        ...arg.ids.map((id) => ({ type: 'User' as const, id })),
      ],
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
      invalidatesTags: (_result, _error, arg) => [
        { type: 'UsersList', id: USERS_LIST_FALLBACK_TAG_ID },
        ...arg.ids.map((id) => ({ type: 'User' as const, id })),
      ],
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
      invalidatesTags: [{ type: 'UsersList', id: USERS_LIST_FALLBACK_TAG_ID }],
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
