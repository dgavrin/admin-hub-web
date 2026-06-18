'use client';

import { useState } from 'react';
import { Container } from 'react-bootstrap';

import { useGetUsersQuery } from '@features/users-actions';
import { Navbar } from '@widgets/navbar';
import { UserTable } from '@widgets/user-table';
import { UserToolbar } from '@widgets/user-toolbar';

export function UsersPage() {
  const [filterValue, setFilterValue] = useState('');

  const {
    data: users,
    isLoading: isUsersLoading,
    isError: isUsersError,
  } = useGetUsersQuery();

  const filteredUsers = users?.filter(
    (user) =>
      user.name.toLowerCase().includes(filterValue.toLocaleLowerCase()) ||
      user.email.toLowerCase().includes(filterValue.toLocaleLowerCase()),
  );

  return (
    <>
      <Navbar />
      <Container fluid className="px-0">
        <UserToolbar
          filterValue={filterValue}
          onFilterChange={setFilterValue}
        />
        {isUsersLoading && (
          <p className="text-muted user-select-none py-4 text-center">
            Loading...
          </p>
        )}
        {isUsersError && (
          <p className="text-danger user-select-none py-4 text-center">
            Failed to load users.
          </p>
        )}
        {!isUsersLoading && !isUsersError && (
          <UserTable users={filteredUsers ?? []} />
        )}
      </Container>
    </>
  );
}
