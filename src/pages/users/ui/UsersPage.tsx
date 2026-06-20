'use client';

import { useState } from 'react';
import { Button, Container } from 'react-bootstrap';

import { GetUsersPaginatedRequest } from '@entities/user';
import { useGetUsersInfiniteQuery } from '@features/users-actions';
import { useDebounce } from '@shared/hooks';
import { flatInfiniteResults } from '@shared/lib';
import { Navbar } from '@widgets/navbar';
import { UserTable } from '@widgets/user-table';
import { UserToolbar } from '@widgets/user-toolbar';

const DEFAULT_LIMIT = 15;

export function UsersPage() {
  const [searchValue, setSearchValue] = useState('');
  const [sortBy, setSortBy] =
    useState<GetUsersPaginatedRequest['sortBy']>('lastLoginAt');
  const [sortOrder, setSortOrder] =
    useState<GetUsersPaginatedRequest['sortOrder']>('desc');
  const debouncedSearchValue = useDebounce({ value: searchValue, delay: 300 });

  const queryArg: Omit<GetUsersPaginatedRequest, 'page'> = {
    limit: DEFAULT_LIMIT,
    sortBy,
    sortOrder,
    search: debouncedSearchValue,
  };

  const {
    data,
    isLoading,
    isFetching,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useGetUsersInfiniteQuery(queryArg);

  const users = flatInfiniteResults(data);

  const handleLoadMore = () => {
    if (hasNextPage) {
      fetchNextPage();
    }
  };

  return (
    <>
      <Navbar />
      <Container fluid className="px-0">
        <UserToolbar
          filterValue={searchValue}
          onFilterChange={setSearchValue}
          isUsersLoading={isLoading || isFetching || isFetchingNextPage}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSortByChange={setSortBy}
          onSortOrderToggle={() =>
            setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))
          }
        />
        {isLoading && (
          <p className="text-muted user-select-none py-4 text-center">
            Loading...
          </p>
        )}
        {isError && (
          <p className="text-danger user-select-none py-4 text-center">
            Failed to load users.
          </p>
        )}
        {!isLoading && !isError && (
          <div className="flex-column mb-4 flex gap-2">
            <UserTable users={users} />
            {hasNextPage && (
              <Button
                disabled={isFetchingNextPage || isFetching}
                style={{ alignSelf: 'center' }}
                onClick={handleLoadMore}
              >
                Load more
              </Button>
            )}
          </div>
        )}
      </Container>
    </>
  );
}
