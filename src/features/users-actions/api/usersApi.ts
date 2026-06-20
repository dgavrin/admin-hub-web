import {
  BulkIdsRequest,
  BulkResponse,
  GetUsersPaginatedRequest,
  PaginatedResponse,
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
    getUsers: build.infiniteQuery<
      PaginatedResponse<User>,
      Omit<GetUsersPaginatedRequest, 'page'>,
      number
    >({
      infiniteQueryOptions: {
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
          const totalPages = Math.max(
            1,
            Math.ceil(lastPage.total / lastPage.limit),
          );
          return lastPage.page < totalPages ? lastPage.page + 1 : undefined;
        },
        getPreviousPageParam: (firstPage) =>
          firstPage.page > 1 ? firstPage.page - 1 : undefined,
      },
      query: ({ queryArg, pageParam }) => {
        const params: GetUsersPaginatedRequest = {
          ...DEFAULT_USERS_QUERY,
          ...queryArg,
          search: queryArg.search || undefined,
          page: pageParam,
        };

        return {
          url: `${BASE_URL}`,
          method: 'GET',
          params,
        };
      },
      providesTags: (result, _error, queryArg) => {
        const listKey = buildUsersListKey({
          ...DEFAULT_USERS_QUERY,
          ...queryArg,
        });

        if (!result) {
          return [
            {
              type: 'UsersList' as const,
              id: listKey,
            },
            { type: 'UsersList' as const, id: USERS_LIST_FALLBACK_TAG_ID },
          ];
        }

        const pageTags = result.pages.map((page) => ({
          type: 'UsersPage' as const,
          id: `${listKey}:${page.page}`,
        }));

        const userTags = result.pages.flatMap((page) =>
          page.data.map((user) => ({ type: 'User' as const, id: user.id })),
        );

        return [
          { type: 'UsersList' as const, id: listKey },
          { type: 'UsersList' as const, id: USERS_LIST_FALLBACK_TAG_ID },
          ...pageTags,
          ...userTags,
        ];
      },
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
  useGetUsersInfiniteQuery,
  useBlockUsersMutation,
  useUnblockUsersMutation,
  useDeleteUsersMutation,
  useDeleteUnverifiedUsersMutation,
} = usersApi;
