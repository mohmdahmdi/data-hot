export type Column = {
  id: string;
  name: string;
  nullable: boolean;
  data_type: string;
};

export type Category = string | unknown;

export type Version = string | unknown;

export type MyDataset = {
  id: string;
  creatorId: string;
  title: string;
  description: string;
  licenseId: number;
  status: string;
  visibility: string;
  averageRating: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  archivedAt: string | null;
  columns: Column[];
  category: Category;
  versions: Version[];
};

export type MyDatasets = {
  data: MyDataset[];
  total: number;
};
