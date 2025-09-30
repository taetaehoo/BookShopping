import {
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UserDto } from './dto/user.dto';
import { User } from '../domain/user.entity';
import * as bcrypt from 'bcrypt';
import { Payload } from './security/payload.interface';
import { JwtService } from '@nestjs/jwt';
import { UserAuthorityDto } from './dto/user-authority.dto';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async registerUser(newUser: UserDto): Promise<User> {
    const userFind: UserDto | null = await this.userService.findByFields({
      where: { username: newUser.username },
    });
    if (userFind) {
      throw new HttpException('Username already used', HttpStatus.BAD_REQUEST);
    }

    return (await this.userService.save(newUser))!;
  }

  async validateUser(userDto: UserDto): Promise<{ accessToken: string }> {
    const userFind: User | null = await this.userService.findByFields({
      where: {
        username: userDto.username,
      },
    });
    const validatePassword = await bcrypt.compare(
      userDto.password,
      userFind!.password,
    );
    if (!userFind || !validatePassword) {
      throw new UnauthorizedException();
    }

    const userFindFlattedDto: UserAuthorityDto | undefined =
      this.convertInAuthorities(userFind);

    const payload: Payload = {
      id: userFind.id,
      username: userFind.username,
      authorities: userFindFlattedDto!.authorities,
    };

    return {
      accessToken: this.jwtService.sign(payload),
    };
  }

  async tokenValidateUser(
    payload: Payload,
  ): Promise<UserAuthorityDto | undefined> {
    const userFind = await this.userService.findById({
      where: { id: payload.id },
    });
    return this.convertInAuthorities(userFind!);
  }

  private convertInAuthorities(user: User): UserAuthorityDto | undefined {
    if (user && user.authorities) {
      const authorities: string[] = [];
      user.authorities.forEach((authority) => {
        authorities.push(authority.authorityName);
      });

      const userAuthorityDto: UserAuthorityDto = new UserAuthorityDto(user);
      userAuthorityDto.authorities = authorities;
      return userAuthorityDto;
    }
  }
}
