import { Module } from '@nestjs/common';
import { UsersController } from './controller/users.controller';
import { UserServiceImpl } from './service/impl/UserServiceImpl';
import { UserRepository } from './repository/user.repository';

@Module({
  controllers: [UsersController],
  providers: [UserServiceImpl, UserRepository],
})
export class UsersModule {}
