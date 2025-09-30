import { UserAuthority } from '../../domain/user-authority.entity';

export interface Payload {
  id: number;
  username: string;
  authorities: UserAuthority[] | string[];
}
