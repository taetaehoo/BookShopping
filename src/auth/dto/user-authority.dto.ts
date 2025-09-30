import { User } from '../../domain/user.entity';

export class UserAuthorityDto {
  constructor(user: User) {
    this.id = user.id;
    this.username = user.username;
    this.password = user.password;
  }

  id: number;
  username: string;
  password: string;
  authorities: string[];
}
