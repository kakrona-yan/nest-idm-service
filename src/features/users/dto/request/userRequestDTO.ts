import { IsOptional, IsString } from 'class-validator';

export class UserRequestDTO {
  @IsString()
  username!: string;

  @IsOptional()
  @IsString()
  fullName?: string;
}
