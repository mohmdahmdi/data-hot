import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Blog } from './entities/blog.entity';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { QueryBlogsDto } from './dto/query-blogs.dto';
import { BlogStatus } from 'src/shared/enums/blogs/blog-status.enum';
import { StorageService } from '../storage/storage.service';

export type BlogAuthorView = {
  id: string;
  username: string;
};

export type BlogView = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  coverUrl: string | null;
  status: BlogStatus;
  featured: boolean;
  tags: string[];
  author: BlogAuthorView;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export type BlogListView = Omit<BlogView, 'content'>;

const COVER_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);

function slugify(input: string) {
  const slug = input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 180);
  return slug || 'post';
}

function publicCoverPath(path?: string | null) {
  if (!path?.trim()) return null;
  const value = path.trim();
  if (!value.startsWith('/images/')) {
    throw new BadRequestException('coverPath must start with /images/');
  }
  return value;
}

@Injectable()
export class BlogsService {
  constructor(
    @InjectRepository(Blog)
    private readonly blogs: Repository<Blog>,
    private readonly storage: StorageService,
  ) {}

  async listPublic(query: QueryBlogsDto) {
    const limit = query.limit ?? 12;
    const offset = query.offset ?? 0;
    const where: Record<string, unknown> = { status: BlogStatus.PUBLISHED };
    if (query.featured === true) where.featured = true;
    if (query.search?.trim()) where.title = ILike(`%${query.search.trim()}%`);

    const [rows, total] = await this.blogs.findAndCount({
      where,
      relations: ['author'],
      order: { publishedAt: 'DESC', createdAt: 'DESC' },
      take: limit,
      skip: offset,
    });

    return {
      data: await Promise.all(rows.map((row) => this.toListView(row))),
      total,
      limit,
      offset,
    };
  }

  async getPublishedBySlug(slug: string) {
    const blog = await this.blogs.findOne({
      where: { slug, status: BlogStatus.PUBLISHED },
      relations: ['author'],
    });
    if (!blog) throw new NotFoundException('Post not found');
    return this.toView(blog);
  }

  async listAdmin(query: QueryBlogsDto) {
    const limit = query.limit ?? 50;
    const offset = query.offset ?? 0;
    const qb = this.blogs
      .createQueryBuilder('blog')
      .leftJoinAndSelect('blog.author', 'author')
      .orderBy('blog.updatedAt', 'DESC')
      .take(limit)
      .skip(offset);

    if (query.status) qb.andWhere('blog.status = :status', { status: query.status });
    if (query.featured === true) qb.andWhere('blog.featured = true');
    if (query.search?.trim()) {
      qb.andWhere('(blog.title ILIKE :q OR blog.slug ILIKE :q)', {
        q: `%${query.search.trim()}%`,
      });
    }

    const [rows, total] = await qb.getManyAndCount();
    return {
      data: await Promise.all(rows.map((row) => this.toListView(row))),
      total,
      limit,
      offset,
    };
  }

  async getAdminById(id: string) {
    const blog = await this.findOrFail(id);
    return this.toView(blog);
  }

  async create(authorId: string, dto: CreateBlogDto) {
    const status = dto.status ?? BlogStatus.DRAFT;
    const slug = await this.uniqueSlug(dto.slug?.trim() || slugify(dto.title));
    const blog = this.blogs.create({
      title: dto.title.trim(),
      slug,
      excerpt: dto.excerpt?.trim() || null,
      content: dto.content,
      status,
      featured: dto.featured ?? false,
      tags: (dto.tags ?? []).map((t) => t.trim()).filter(Boolean),
      authorId,
      publishedAt: status === BlogStatus.PUBLISHED ? new Date() : null,
      coverObjectName: publicCoverPath(dto.coverPath),
    });
    const saved = await this.blogs.save(blog);
    return this.getAdminById(saved.id);
  }

  async update(id: string, dto: UpdateBlogDto) {
    const blog = await this.findOrFail(id);
    if (dto.title !== undefined) blog.title = dto.title.trim();
    if (dto.excerpt !== undefined) blog.excerpt = dto.excerpt.trim() || null;
    if (dto.content !== undefined) blog.content = dto.content;
    if (dto.featured !== undefined) blog.featured = dto.featured;
    if (dto.tags !== undefined) blog.tags = dto.tags.map((t) => t.trim()).filter(Boolean);
    if (dto.coverPath !== undefined) blog.coverObjectName = publicCoverPath(dto.coverPath);
    if (dto.slug !== undefined && dto.slug.trim() && dto.slug.trim() !== blog.slug) {
      blog.slug = await this.uniqueSlug(dto.slug.trim(), blog.id);
    }
    if (dto.status !== undefined) {
      blog.status = dto.status;
      if (dto.status === BlogStatus.PUBLISHED && !blog.publishedAt) {
        blog.publishedAt = new Date();
      }
      if (dto.status !== BlogStatus.PUBLISHED) {
        blog.featured = dto.featured ?? false;
      }
    }
    await this.blogs.save(blog);
    return this.getAdminById(id);
  }

  async remove(id: string) {
    const blog = await this.findOrFail(id);
    if (blog.coverObjectName) {
      await this.storage.deleteFile(blog.coverObjectName).catch(() => undefined);
    }
    await this.blogs.remove(blog);
  }

  async uploadCover(id: string, file: Express.Multer.File) {
    if (!file) throw new BadRequestException('A cover image is required');
    if (!COVER_TYPES.has(file.mimetype)) {
      throw new BadRequestException('Cover must be a JPEG, PNG, WebP, or GIF');
    }
    const blog = await this.findOrFail(id);
    if (blog.coverObjectName) {
      await this.storage.deleteFile(blog.coverObjectName).catch(() => undefined);
    }
    const uploaded = await this.storage.uploadFile(
      file.buffer,
      file.originalname,
      file.mimetype,
      'blogs/covers',
    );
    blog.coverObjectName = uploaded.objectName;
    await this.blogs.save(blog);
    return this.getAdminById(id);
  }

  private async findOrFail(id: string) {
    const blog = await this.blogs.findOne({ where: { id }, relations: ['author'] });
    if (!blog) throw new NotFoundException('Post not found');
    return blog;
  }

  private async uniqueSlug(base: string, ignoreId?: string) {
    let slug = slugify(base);
    let n = 2;
    for (;;) {
      const existing = await this.blogs.findOne({ where: { slug } });
      if (!existing || existing.id === ignoreId) return slug;
      slug = `${slugify(base)}-${n}`;
      n += 1;
      if (n > 50) throw new ConflictException('Could not allocate a unique slug');
    }
  }

  private async resolveCover(objectName: string | null) {
    if (!objectName) return null;
    if (objectName.startsWith('/') || objectName.startsWith('http')) return objectName;
    return this.storage.getPresignedUrl(objectName, 60 * 60 * 24);
  }

  private async toView(blog: Blog): Promise<BlogView> {
    return {
      ...(await this.toListView(blog)),
      content: blog.content,
    };
  }

  private async toListView(blog: Blog): Promise<BlogListView> {
    return {
      id: blog.id,
      title: blog.title,
      slug: blog.slug,
      excerpt: blog.excerpt,
      coverUrl: await this.resolveCover(blog.coverObjectName),
      status: blog.status,
      featured: blog.featured,
      tags: blog.tags ?? [],
      author: {
        id: blog.author?.id ?? blog.authorId,
        username: blog.author?.username ?? 'admin',
      },
      publishedAt: blog.publishedAt,
      createdAt: blog.createdAt,
      updatedAt: blog.updatedAt,
    };
  }
}
