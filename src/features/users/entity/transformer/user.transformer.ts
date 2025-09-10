import { plainToInstance } from 'class-transformer';
import { UserEntity } from '../user.entity';
import { UserResponseDTO } from '../../dto/response/userResponseDTO';
import { Prisma } from '@prisma/client';

export class UserTransformer {
  static toEntity(input: Prisma.UserUncheckedCreateInput): UserEntity {
    return plainToInstance(UserEntity, input, {
      excludeExtraneousValues: false,
    });
  }

  static toResponse(input: any): UserResponseDTO {
    return plainToInstance(UserResponseDTO, input, {
      excludeExtraneousValues: false,
    });
  }
}
