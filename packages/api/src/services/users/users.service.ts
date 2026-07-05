import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  findAll() {
    return this.userRepository.find({});
  }

  async findByUsername(search?: string) {
    if (search && search.trim()) {
      const users = await this.userRepository.find({
        where: {
          username: Like(`%${search}%`),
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
      user.lastLoginAt = now;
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

    user.lastLoginAt = now;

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
  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
