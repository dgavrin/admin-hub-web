'use client';

import { useState } from 'react';
import { Container } from 'react-bootstrap';

import { useGetUsersQuery } from '@features/users-actions';
import { Navbar } from '@widgets/navbar';
import { UserTable } from '@widgets/user-table';
import { UserToolbar } from '@widgets/user-toolbar';

export function UsersPage() {
  const [searchValue, setSearchValue] = useState('');

  const { data = [], isLoading, isError } = useGetUsersQuery();

  const users = data?.filter((user) =>
    user.name.toLowerCase().includes(searchValue.toLowerCase()),
  );

  return (
    <>
      <Navbar />
      <Container fluid className="px-0">
        <UserToolbar
          filterValue={searchValue}
          onFilterChange={setSearchValue}
          isUsersLoading={isLoading}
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
        {!isLoading && !isError && <UserTable users={users} />}
      </Container>
    </>
  );
}
