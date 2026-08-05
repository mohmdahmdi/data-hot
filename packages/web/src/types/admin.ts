export type AdminUserRole = 'user' | 'admin';
export type AdminUserStatus = 'active' | 'suspended' | 'banned';

export type AdminUser = {
  id: string;
  email: string;
  username: string;
  role: AdminUserRole;
  status: AdminUserStatus;
  emailVerified: boolean;
  twoFactorEnabled: boolean;
  createdAt: string;
  updatedAt: string;
  lastLoginAt: string | null;
  dailyLoginStreak: number;
};

export type AdminUsersResponse = {
  data: AdminUser[];
  total: number;
};

export type AdminUserFilters = {
  limit?: number;
  offset?: number;
  role?: AdminUserRole;
  status?: AdminUserStatus;
  search?: string;
};

export type AdminUpdateUserPayload = {
  role?: AdminUserRole;
  status?: AdminUserStatus;
};

export type AdminCategory = {
  id: number;
  name: string;
  description: string | null;
  parentId: number | null;
  icon: string | null;
  color: string | null;
  createdAt: string;
  parent?: { id: number; name: string } | null;
};

export type CreateCategoryPayload = {
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  parentId?: number;
};

export type UpdateCategoryPayload = Partial<CreateCategoryPayload>;

export type StatusCounts = {
  details: { status: string; count: number }[];
  total: number;
};

export type AdminOverview = {
  users: { total: number; admins: number; active: number; suspended: number; banned: number };
  datasets: StatusCounts;
  contributions: StatusCounts;
  recentActivity: AuditLogEntry[];
};

export type StorageStats = {
  totalSizeBytes: number;
  versionCount: number;
  totalDatasets: number;
};

export type AllowedInputTypeEntry = {
  dataType: string;
  allowedInputTypes: string[];
};

export type AuditLogEntry = {
  id: string;
  type: string;
  title: { text: string; code?: boolean }[];
  datasetId: string | null;
  userId: string | null;
  metadata: Record<string, unknown> | null;
  createdAt: string;
};

export type AuditLogResponse = {
  data: AuditLogEntry[];
  total: number;
};

export type AuditLogFilters = {
  userId?: string;
  datasetId?: string;
  type?: string;
  startDate?: string;
  endDate?: string;
  limit?: number;
  offset?: number;
};
