import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { Title } from '../../../common/annotations/title.decorator';
import { UserRequestDTO } from '../dto/request/userRequestDTO';
import { BaseSearchDTO } from '../dto/request/baseSearch';
import { IUserService } from '../service/IUserService';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: IUserService) {}

  @Get()
  @Title('Get user listing')
  async list(@Query() query: BaseSearchDTO) {
    return this.userService.search(query);
  }

  @Get(':id')
  @Title('Get user detail')
  async detail(@Param('id') id: number) {
    return this.userService.findById(Number(id));
  }

  @Post()
  @Title('Create user')
  async create(@Body() body: UserRequestDTO) {
    return this.userService.create(body);
  }

  @Put(':id')
  @Title('Update user')
  async update(@Param('id') id: number, @Body() body: UserRequestDTO) {
    return this.userService.update(Number(id), body);
  }
}
