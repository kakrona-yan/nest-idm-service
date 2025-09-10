import { Module } from '@nestjs/common';
import { UsersModule } from './features/users/users.module';
import { PrismaModule } from './providers/prisma/prisma.module';

@Module({
  imports: [PrismaModule, UsersModule],
})
export class AppModule {}
