export enum UserStatus {
  UNVERIFIED = 'UNVERIFIED',
  ACTIVE = 'ACTIVE',
  BLOCKED = 'BLOCKED',
}

export interface User {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
  lastLoginAt: string | null;
  createdAt: string;
}

export const SORT_ORDER_VALUES = ['asc', 'desc'] as const;
export const SORTABLE_USER_FIELDS = [
  'name',
  'email',
  'status',
  'lastLoginAt',
  'createdAt',
] as const;
export type SortOrder = (typeof SORT_ORDER_VALUES)[number];
export type SortableUserField = (typeof SORTABLE_USER_FIELDS)[number];

export interface GetUsersPaginatedRequest {
  page: number;
  limit: number;
  sortBy: SortableUserField;
  sortOrder: SortOrder;
  search?: string;
}

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
};

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface RegisterResponse {
  message: string;
}

export interface BulkIdsRequest {
  ids: string[];
}

export interface BulkResponse {
  success: number;
  failed: number;
}
