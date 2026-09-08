export type BlogStatus = 'draft' | 'published' | 'archived';

export type BlogAuthor = {
  id: string;
  username: string;
};

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content?: string;
  coverUrl: string | null;
  status: BlogStatus;
  featured: boolean;
  tags: string[];
  author: BlogAuthor;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type BlogListResponse = {
  data: BlogPost[];
  total: number;
  limit: number;
  offset: number;
};

export type BlogPayload = {
  title: string;
  slug?: string;
  excerpt?: string;
  content: string;
  status?: BlogStatus;
  featured?: boolean;
  tags?: string[];
  coverPath?: string;
};

export type AdminBlogFilters = {
  search?: string;
  status?: BlogStatus;
  featured?: boolean;
  limit?: number;
  offset?: number;
};
