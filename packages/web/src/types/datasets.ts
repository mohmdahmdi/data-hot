export type Column = {
  id: string;
  name: string;
  nullable: boolean;
  data_type: string;
};

export type DatasetStatus = 'Verified' | 'Pending' | 'Draft';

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
