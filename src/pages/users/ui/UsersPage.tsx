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
        {!isUsersLoading && !isUsersError && (
          <UserTable users={filteredUsers ?? []} />
        )}
      </Container>
    </>
  );
}
