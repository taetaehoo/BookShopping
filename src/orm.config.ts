import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Cat } from './domain/cats.entity';
import { User } from './domain/user.entity';
import { UserAuthority } from './domain/user-authority.entity';

function ormConfig(): TypeOrmModuleOptions {
  const commonConf = {
    SYNCRONIZE: false,
    ENTITIES: [__dirname + '/**/*.entity{.ts,.js}'],
    MIGRATIONS: [__dirname + '/migrations/**/*{.ts,.js}'],
    CLI: {
      migrationsDir: 'src/migrations',
    },
    MIGRATIONS_RUN: false,
  };

  const ormConfig: TypeOrmModuleOptions = {
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'mysql',
    database: 'mysql',
    entities: commonConf.ENTITIES,
    synchronize: commonConf.SYNCRONIZE,
    logging: true,
    logger: 'formatted-console',
    migrations: commonConf.MIGRATIONS,
    migrationsRun: commonConf.MIGRATIONS_RUN,
  };

  return ormConfig;
}

export { ormConfig };
