import { Injectable, NotFoundException } from '@nestjs/common';
import { IUserService } from '../IUserService';
import { UserRequestDTO } from '../../dto/request/userRequestDTO';
import { BaseSearchDTO } from '../../dto/request/baseSearch';
import { UserRepository } from '../../repository/user.repository';
import { parseSearch, toPrismaWhere } from '../../../../filter/spec/search.criteria';

@Injectable()
export class UserServiceImpl extends IUserService {
  private readonly qKeys = ['username', 'fullName'];

  constructor(private readonly repo: UserRepository) {
    super();
  }

  async findById(id: number) {
    const user = await this.repo.findById(id);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async create(dto: UserRequestDTO) {
    const user = await this.repo.create({
      username: dto.username,
      fullName: dto.fullName ?? null,
    });
    return user;
  }

  async update(id: number, dto: UserRequestDTO) {
    await this.findById(id);
    const user = await this.repo.update(id, {
      username: dto.username,
      fullName: dto.fullName ?? null,
    });
    return user;
  }

  async search(query: BaseSearchDTO) {
    const { pageNumber = 0, pageSize = 50, search } = query;
    const parsed = parseSearch(search);
    const where = parsed ? toPrismaWhere(parsed, this.qKeys) : {};
    const skip = pageNumber * pageSize;
    const take = pageSize;
    const { items, total } = await this.repo.search(where as any, skip, take);
    const totalPages = Math.ceil(total / pageSize);
    return {
      page: { pageSize, pageNumber, totalPages, totalElements: total },
      content: items,
    };
  }
}
