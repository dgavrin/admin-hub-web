import { Button, Form, Stack } from 'react-bootstrap';
import { BsLock, BsPersonX, BsTrash, BsUnlock } from 'react-icons/bs';

import {
  BulkIdsRequest,
  SORTABLE_USER_FIELDS,
  SortOrder,
  SortableUserField,
} from '@entities/user';
import { selectHasSelection } from '@features/user-selection';
import {
  useBlockUsersMutation,
  useDeleteUnverifiedUsersMutation,
  useDeleteUsersMutation,
  useUnblockUsersMutation,
} from '@features/users-actions';
import { useAppSelector } from '@shared/store/hooks';
import { IconButton } from '@shared/ui/iconButton';

interface UserToolbarProps {
  filterValue: string;
  isUsersLoading: boolean;
  sortBy: SortableUserField;
  sortOrder: SortOrder;
  onFilterChange: (value: string) => void;
  onSortByChange: (value: SortableUserField) => void;
  onSortOrderToggle: () => void;
}

export function UserToolbar({
  filterValue = '',
  isUsersLoading = false,
  sortBy = 'lastLoginAt',
  sortOrder = 'desc',
  onFilterChange,
  onSortByChange,
  onSortOrderToggle,
}: UserToolbarProps) {
  const selectedIds = useAppSelector((state) => state.selection.selectedIds);
  const hasSelection = useAppSelector(selectHasSelection);

  const [blockUsers, { isLoading: isBlockLoading }] = useBlockUsersMutation();
  const [deleteUsers, { isLoading: isDeleteLoading }] =
    useDeleteUsersMutation();
  const [deleteUnverifiedUsers, { isLoading: isDeleteUnverifiedLoading }] =
    useDeleteUnverifiedUsersMutation();
  const [unblockUsers, { isLoading: isUnblockLoading }] =
    useUnblockUsersMutation();

  const isAnyLoading =
    isUsersLoading ||
    isBlockLoading ||
    isDeleteLoading ||
    isDeleteUnverifiedLoading ||
    isUnblockLoading;
  const actionDisabled = isAnyLoading || !hasSelection;

  const handleAction =
    (action: (body: BulkIdsRequest) => Promise<unknown>) => async () => {
      await action({ ids: selectedIds });
    };
  const handleDeleteUnverified = async () => {
    await deleteUnverifiedUsers();
  };

  return (
    <Stack
      direction="horizontal"
      gap={2}
      className="border-bottom sticky top-0 flex-wrap bg-white p-2"
    >
      <Button
        variant="primary"
        size="sm"
        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        onClick={handleAction(blockUsers)}
        disabled={actionDisabled}
      >
        <BsLock />
        Block
      </Button>
      <IconButton
        icon={<BsUnlock />}
        tooltip="Unblock selected users"
        disabled={actionDisabled}
        onClick={handleAction(unblockUsers)}
        variant="outline-primary"
      />
      <IconButton
        icon={<BsTrash />}
        tooltip="Delete selected users"
        disabled={actionDisabled}
        onClick={handleAction(deleteUsers)}
        variant="outline-danger"
      />
      <IconButton
        icon={<BsPersonX />}
        tooltip="Delete unverified users"
        disabled={isAnyLoading}
        onClick={handleDeleteUnverified}
        variant="outline-danger"
      />
      <Form.Select
        size="sm"
        className="ms-auto"
        style={{ maxWidth: '220px' }}
        value={sortBy}
        onChange={(e) => onSortByChange(e.target.value as SortableUserField)}
        disabled={isAnyLoading}
      >
        {SORTABLE_USER_FIELDS.map((field) => (
          <option key={field} value={field}>
            Sort by {field}
          </option>
        ))}
      </Form.Select>
      <Button
        size="sm"
        variant="outline-secondary"
        onClick={onSortOrderToggle}
        disabled={isAnyLoading}
      >
        {sortOrder === 'asc' ? 'ASC' : 'DESC'}
      </Button>
      <Form.Control
        type="text"
        style={{ maxWidth: '320px' }}
        placeholder="Search by name or email"
        value={filterValue}
        onChange={(e) => onFilterChange(e.target.value)}
      />
    </Stack>
  );
}
