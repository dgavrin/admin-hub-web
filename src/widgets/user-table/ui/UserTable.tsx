'use client';

import { useEffect, useRef } from 'react';
import { Form, Table } from 'react-bootstrap';

import { User } from '@entities/user';
import {
  selectIsAllSelected,
  selectSomeSelected,
  toggleAllIds,
} from '@features/user-selection';
import { useAppDispatch, useAppSelector } from '@shared/store/hooks';

import { UserRow } from './UserRow';

interface UserTableProps {
  users: User[];
}

export function UserTable({ users }: UserTableProps) {
  const dispatch = useAppDispatch();
  const headerCheckboxRef = useRef<HTMLInputElement>(null);

  const allIds = users.map((user) => user.id);
  const isAllSelected = useAppSelector((state) =>
    selectIsAllSelected(state, allIds),
  );
  const someSelected = useAppSelector((state) =>
    selectSomeSelected(state, allIds),
  );

  const handleSelectAll = () => {
    dispatch(toggleAllIds(allIds));
  };

  useEffect(() => {
    if (headerCheckboxRef.current) {
      headerCheckboxRef.current.indeterminate = someSelected;
    }
  }, [someSelected]);

  return (
    <Table striped hover responsive className="mb-0">
      <thead>
        <tr>
          <th>
            <Form.Check
              ref={headerCheckboxRef}
              aria-label="Select all users"
              type="checkbox"
              checked={isAllSelected}
              onChange={handleSelectAll}
            />
          </th>
          <th>Name</th>
          <th>Email</th>
          <th>Status</th>
          <th>Last Login At</th>
          <th>Created At</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <UserRow key={user.id} user={user} />
        ))}
      </tbody>
    </Table>
  );
}
