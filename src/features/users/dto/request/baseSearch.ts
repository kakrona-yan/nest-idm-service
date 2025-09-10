import { Transform } from 'class-transformer';
import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class BaseSearchDTO {
  @IsInt()
  @Min(0)
  @Transform(({ value }) => parseInt(value, 10))
  pageNumber = 0;

  @IsInt()
  @Min(1)
  @Transform(({ value }) => parseInt(value, 10))
  pageSize = 50;

  @IsOptional()
  @IsString()
  search?: string;
}
