import { Badge, BadgeProps } from 'react-bootstrap';

import { UserStatus } from '../model/types';

const STATUS_CONFIG: Record<
  UserStatus,
  { bg: BadgeProps['bg']; label: string }
> = {
  [UserStatus.UNVERIFIED]: { bg: 'success', label: 'Unverified' },
  [UserStatus.ACTIVE]: { bg: 'success', label: 'Active' },
  [UserStatus.BLOCKED]: { bg: 'danger', label: 'Blocked' },
};

interface UserStatusBadgeProps {
  status: UserStatus;
}

export function UserStatusBadge({ status }: UserStatusBadgeProps) {
  const { bg, label } = STATUS_CONFIG[status];
  return <Badge bg={bg}>{label}</Badge>;
}
