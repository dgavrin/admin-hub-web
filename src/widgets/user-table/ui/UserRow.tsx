import { Form } from 'react-bootstrap';

import { User, UserStatus, UserStatusBadge } from '@entities/user';
import { selectIsUserSelected, toggleId } from '@features/user-selection';
import { formatDate } from '@shared/lib';
import { useAppDispatch, useAppSelector } from '@shared/store/hooks';

interface UserRowProps {
  user: User;
}

export function UserRow({ user }: UserRowProps) {
  const isSelected = useAppSelector((state) =>
    selectIsUserSelected(state, user.id),
  );
  const dispatch = useAppDispatch();

  const lastLoginAt = user.lastLoginAt
    ? formatDate(new Date(user.lastLoginAt).toISOString())
    : '-';
  const createdAt = formatDate(new Date(user.createdAt).toISOString());

  const handleSelect = () => {
    dispatch(toggleId(user.id));
  };

  return (
    <tr>
      <td>
        <Form.Check
          type="checkbox"
          aria-label={`Select user ${user.name}`}
          checked={isSelected}
          onChange={handleSelect}
        />
      </td>
      <td
        style={
          user.status === UserStatus.BLOCKED
            ? { textDecoration: 'line-through' }
            : {}
        }
      >
        {user.name}
      </td>
      <td>{user.email}</td>
      <td>
        <UserStatusBadge status={user.status} />
      </td>
      <td>{lastLoginAt}</td>
      <td>{createdAt}</td>
    </tr>
  );
}
