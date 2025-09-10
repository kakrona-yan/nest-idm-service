import { UserRequestDTO } from '../dto/request/userRequestDTO';
import { BaseSearchDTO } from '../dto/request/baseSearch';

export abstract class IUserService {
  abstract findById(id: number): Promise<any>;
  abstract create(dto: UserRequestDTO): Promise<any>;
  abstract update(id: number, dto: UserRequestDTO): Promise<any>;
  abstract search(query: BaseSearchDTO): Promise<any>;
}
