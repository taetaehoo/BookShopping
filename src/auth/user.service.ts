import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserRepository } from './repository/user.repository';
import { FindOneOptions } from 'typeorm';
import { UserDto } from './dto/user.dto';
import { User } from '../domain/user.entity';
import * as bcrypt from 'bcrypt';
import { UserAuthorityRepository } from './repository/user-authority.repository';
import { UserAuthority } from '../domain/user-authority.entity';
import { RoleType } from './role-type';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserRepository)
    private userRepository: UserRepository,
    @InjectRepository(UserAuthorityRepository)
    private userAuthorityRepository: UserAuthorityRepository,
  ) {}

  async findByFields(options: FindOneOptions<UserDto>): Promise<User | null> {
    return await this.userRepository.findOne(options);
  }

  async findById(options: FindOneOptions<User>): Promise<User | null> {
    return await this.userRepository.findOne(options);
  }

  async save(userDTO: UserDto): Promise<User | undefined> {
    await this.transformPassword(userDTO);
    const user = await this.userRepository.save(userDTO);
    await this.saveRole(user);
    return user;
  }

  async saveRole(user: User): Promise<void> {
    const userAuthority = new UserAuthority();
    userAuthority.userId = user.id;
    userAuthority.authorityName = RoleType.USER;
    await this.userAuthorityRepository.save(userAuthority);
  }

  async transformPassword(user: UserDto): Promise<void> {
    user.password = await bcrypt.hash(user.password, 10);
    return Promise.resolve();
  }
}
