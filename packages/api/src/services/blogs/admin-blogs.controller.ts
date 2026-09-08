import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiBearerAuth, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { BlogsService } from './blogs.service';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { QueryBlogsDto } from './dto/query-blogs.dto';
import { JwtAuthGuard } from 'src/shared/guards/jwt-auth.guard';
import { RolesGuard } from 'src/shared/guards/roles.guard';
import { Roles } from 'src/shared/decorators/roles.decorator';
import { UserRole } from 'src/shared/enums/users/users.enum';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import type { CurrentUserType } from 'src/shared/decorators/current-user.decorator';

@ApiTags('admin-blogs')
@ApiBearerAuth('JWT-auth')
@Controller('admin/blogs')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class AdminBlogsController {
  constructor(private readonly blogs: BlogsService) {}

  @Get()
  list(@Query() query: QueryBlogsDto) {
    return this.blogs.listAdmin(query);
  }

  @Get(':id')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.blogs.getAdminById(id);
  }

  @Post()
  async create(@CurrentUser() user: CurrentUserType, @Body() dto: CreateBlogDto) {
    const data = await this.blogs.create(user.userId, dto);
    return { statusCode: HttpStatus.CREATED, data };
  }

  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateBlogDto) {
    return this.blogs.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    await this.blogs.remove(id);
    return { statusCode: 200, message: 'Post deleted' };
  }

  @Post(':id/cover')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 8 * 1024 * 1024 } }))
  uploadCover(
    @Param('id', ParseUUIDPipe) id: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) throw new BadRequestException('A cover image is required');
    return this.blogs.uploadCover(id, file);
  }
}
