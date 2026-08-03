export type Column = {
  id: string;
  name: string;
  nullable: boolean;
  data_type: string;
};

export type DatasetStatus = 'Verified' | 'Pending' | 'Draft' | 'Archived';

export type Version = string | unknown;

export type MyDataset = {
  id: string;
  creatorId: string;
  title: string;
  description: string;
  license: string | null;
  status: string;
  visibility: string;
  averageRating: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  archivedAt: string | null;
  columns: Column[];
  category: CategoryRoot[] | null;
  versions: Version[];
};

export type MyDatasets = {
  data: MyDataset[];
  total: number;
};

export type License = {
  code: string;
  name: string;
  description: string;
  allowsCommercial: boolean;
  allowsModifications: boolean;
  requiresAttribution: boolean;
  requiresShareAlike: boolean;
  isOpen: boolean;
  url: string;
};

export interface CategoryRoot {
  id: number;
  name: string;
  description: string | null;
  parentId: number | null;
  icon: string | null;
  color: string | null;
  createdAt: string;
}

export interface Visibility {
  code: string;
  visibility: string;
}

export interface Status {
  code: string;
  status: string;
}

export enum DataType {
  STRING = 'string',
  INT = 'int',
  FLOAT = 'float',
  BOOLEAN = 'boolean',
  TEXT = 'text',
}

export interface Schema {
  id: string;
  columnName: string;
  dataType: DataType;
  nullable: boolean;
  description?: string;
}

export type DatasetCreator = {
  id: string;
  username: string;
  email?: string;
};

export type InferredColumn = {
  name: string;
  type: DataType | string;
};

export type DatasetVersion = {
  id: string;
  versionNumber: string;
  changelog: string | null;
  fileUrl: string | null;
  fileSize: number | null;
  totalRecords: number;
  schema: InferredColumn[] | null;
  isCurrent: boolean;
  createdAt: string;
  creator?: DatasetCreator;
};

export type ApiDataset = {
  id: string;
  creatorId: string;
  title: string;
  description: string | null;
  license: string;
  status: string;
  visibility: string;
  averageRating: string | number;
  totalRecords: number;
  totalContributors: number;
  totalDownloads: number;
  totalViews: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  archivedAt: string | null;
  tags: string[] | null;
  columns: Column[];
  category: CategoryRoot | null;
  versions: DatasetVersion[];
  creator?: DatasetCreator;
};

export type DatasetPreview = {
  columns: InferredColumn[];
  rows: Record<string, unknown>[];
};

export type CreateDatasetPayload = {
  title: string;
  description?: string | null;
  status?: string | null;
  categoryId?: number | null;
  visibility?: string | null;
  license?: string | null;
  accessibleUserIds?: string[] | null;
  columns?: { name: string; nullable?: boolean; data_type?: DataType; description?: string }[];
};

export type DatasetFilters = {
  searchValue?: string;
  sortBy?: string;
  datasetLicense?: string;
  minAverageRating?: number;
  maxAverageRating?: number;
  minTotalRecords?: number;
  maxTotalRecords?: number;
  size?: 'sm' | 'md' | 'lg';
  categoryId?: number;
};
