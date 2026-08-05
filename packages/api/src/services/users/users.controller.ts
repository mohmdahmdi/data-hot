import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { FindUsersDto } from './dto/query-users.dto';
import { AdminUpdateUserDto } from './dto/admin-update-user.dto';
import { ApiQuery } from '@nestjs/swagger';
import { UsersKpisService } from './users-kpis.service';
import { JwtAuthGuard } from 'src/shared/guards/jwt-auth.guard';
import { RolesGuard } from 'src/shared/guards/roles.guard';
import { Roles } from 'src/shared/decorators/roles.decorator';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import type { CurrentUserType } from 'src/shared/decorators/current-user.decorator';
import { UserRole } from 'src/shared/enums/users/users.enum';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly userKpisService: UsersKpisService,
  ) {}

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  findAll(@Query() query: FindUsersDto) {
    return this.usersService.findAllForAdmin(query);
  }

  @Get('kpis')
  @UseGuards(JwtAuthGuard)
  getKpisByUserId(@CurrentUser() currentUser: CurrentUserType) {
    return this.userKpisService.getKpisByUserId(currentUser.userId);
  }

  @ApiQuery({
    name: 'search',
    required: false,
    description: 'Search term for username',
    example: 'john',
  })
  @Get('username')
  findByUsername(@Query('search') search?: string) {
    return this.usersService.findByUsername(search);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  update(
    @Param('id') id: string,
    @Body() updateUserDto: AdminUpdateUserDto,
    @CurrentUser() currentUser: CurrentUserType,
  ) {
    return this.usersService.update(id, updateUserDto, currentUser.userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
