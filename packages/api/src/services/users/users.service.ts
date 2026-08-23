import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { FindUsersDto } from './dto/query-users.dto';
import { AdminUpdateUserDto } from './dto/admin-update-user.dto';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, ILike, Repository } from 'typeorm';
import { UserRole, UserStatus } from 'src/shared/enums/users/users.enum';
import { ActivityService } from '../activities/activity.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private activityService: ActivityService,
  ) {}

  findAll() {
    return this.userRepository.find({});
  }

  async findAllForAdmin(query: FindUsersDto) {
    const { limit = 20, offset = 0, role, status, search } = query;

    const where: FindOptionsWhere<User> = {};
    if (role) where.role = role;
    if (status) where.status = status;
    if (search && search.trim()) where.username = ILike(`%${search.trim()}%`);

    const [data, total] = await this.userRepository.findAndCount({
      where,
      order: { createdAt: 'DESC' },
      take: limit,
      skip: offset,
    });

    return { data, total };
  }

  async getUserStats() {
    const [total, admins, active, suspended, banned] = await Promise.all([
      this.userRepository.count(),
      this.userRepository.count({ where: { role: UserRole.ADMIN } }),
      this.userRepository.count({ where: { status: UserStatus.ACTIVE } }),
      this.userRepository.count({ where: { status: UserStatus.SUSPENDED } }),
      this.userRepository.count({ where: { status: UserStatus.BANNED } }),
    ]);

    return { total, admins, active, suspended, banned };
  }

  async findByUsername(search?: string) {
    if (search && search.trim()) {
      const users = await this.userRepository.find({
        where: {
          username: ILike(`%${search}%`),
        },
        select: ['id', 'username'],
        take: 20,
        order: { username: 'ASC' },
      });
      return users;
    }

    // Return all usernames (limited)
    const users = await this.userRepository.find({
      select: ['id', 'username'],
      take: 50,
      order: { username: 'ASC' },
    });
    return users;
  }

  async dailyLoginStreakIncrement(userId: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    const now = new Date();

    if (!user.lastLoginAt) {
      user.dailyLoginStreak = 1;
      return this.userRepository.save(user);
    }

    const lastLogin = new Date(user.lastLoginAt);

    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const lastDay = new Date(lastLogin.getFullYear(), lastLogin.getMonth(), lastLogin.getDate());

    const diffDays = Math.floor((today.getTime() - lastDay.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return user;
    }

    if (diffDays === 1) {
      user.dailyLoginStreak += 1;
    } else {
      user.dailyLoginStreak = 1;
    }

    return this.userRepository.save(user);
  }

  async getDailyLoginStreak(userId: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    return { dailyLoginStreakCount: user.dailyLoginStreak };
  }
  async findOne(id: string) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async update(id: string, updateUserDto: AdminUpdateUserDto, currentUserId: string) {
    const user = await this.findOne(id);

    const isSelf = id === currentUserId;
    const demotesSelf = isSelf && updateUserDto.role && updateUserDto.role !== UserRole.ADMIN;
    const deactivatesSelf =
      isSelf && updateUserDto.status && updateUserDto.status !== UserStatus.ACTIVE;
    if (demotesSelf || deactivatesSelf) {
      throw new BadRequestException('Admins cannot change their own role or status');
    }

    const roleChanged = updateUserDto.role !== undefined && updateUserDto.role !== user.role;
    const statusChanged =
      updateUserDto.status !== undefined && updateUserDto.status !== user.status;

    if (updateUserDto.role !== undefined) user.role = updateUserDto.role;
    if (updateUserDto.status !== undefined) user.status = updateUserDto.status;

    const saved = await this.userRepository.save(user);

    if (
      statusChanged &&
      (saved.status === UserStatus.SUSPENDED || saved.status === UserStatus.BANNED)
    ) {
      await this.activityService.logSecurityActivity(
        `User ${saved.username} ${saved.status === UserStatus.BANNED ? 'banned' : 'suspended'}`,
        { user: saved },
      );
    } else if (roleChanged) {
      await this.activityService.logSecurityActivity(
        `User ${saved.username} role changed to ${saved.role}`,
        { user: saved },
      );
    }

    return saved;
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.userRepository.softDelete(id);
  }
}
