import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { BlogsService } from './blogs.service';
import { QueryBlogsDto } from './dto/query-blogs.dto';

@ApiTags('blogs')
@Controller('blogs')
export class BlogsController {
  constructor(private readonly blogs: BlogsService) {}

  @Get()
  list(@Query() query: QueryBlogsDto) {
    return this.blogs.listPublic(query);
  }

  @Get(':slug')
  getBySlug(@Param('slug') slug: string) {
    return this.blogs.getPublishedBySlug(slug);
  }
}
