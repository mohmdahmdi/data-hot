export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CurrentUserType {
  userId: string;
  email: string;
  username: string;
  role: string;
}
