import { Injectable } from '@nestjs/common';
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
