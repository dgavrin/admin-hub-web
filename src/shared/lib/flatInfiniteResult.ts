import { InfiniteData } from '@reduxjs/toolkit/query/react';

import { PaginatedResponse } from '@entities/user/model/types';

export function flatInfiniteResults<T>(
  paginatedResponse: InfiniteData<PaginatedResponse<T>, number> | undefined,
): T[] {
  const flattened = paginatedResponse?.pages.flatMap(
    (response) => response.data,
  );
  if (!flattened) {
    return [];
  }

  const seenIds = new Set<string>();
  const uniqueItems: T[] = [];

  for (const item of flattened) {
    if (
      item &&
      typeof item === 'object' &&
      'id' in item &&
      typeof item.id === 'string'
    ) {
      if (seenIds.has(item.id)) {
        continue;
      }
      seenIds.add(item.id);
    }

    uniqueItems.push(item);
  }

  return uniqueItems;
}
