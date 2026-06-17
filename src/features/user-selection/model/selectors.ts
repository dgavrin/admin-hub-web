import { createSelector } from '@reduxjs/toolkit';

import { RootState } from '@shared/store/store';

const selectSelectedIdsSet = (state: RootState) => state.selection.selectedIds;

export const selectSelectedCount = createSelector(
  selectSelectedIdsSet,
  (selectedIds) => selectedIds.length,
);

export const selectHasSelection = createSelector(
  selectSelectedIdsSet,
  (selectedIds) => selectedIds.length > 0,
);

export const selectIsUserSelected = createSelector(
  [selectSelectedIdsSet, (_state: RootState, userId: string) => userId],
  (selectedIds, userId) => selectedIds.includes(userId),
);

export const selectIsAllSelected = createSelector(
  [selectSelectedIdsSet, (_state: RootState, allIds: string[]) => allIds],
  (selectedIds, allIds) =>
    allIds.length > 0 && allIds.every((id) => selectedIds.includes(id)),
);

export const selectSomeSelected = createSelector(
  [selectSelectedIdsSet, (_state: RootState, allIds: string[]) => allIds],
  (selectedIds, allIds) => {
    if (allIds.length === 0) return false;
    const selectedOnPage = allIds.filter((id) =>
      selectedIds.includes(id),
    ).length;
    return selectedOnPage > 0 && selectedOnPage < allIds.length;
  },
);
