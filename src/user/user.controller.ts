import { Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Get(':id')
  getUser(@Param('id') params: string) {
    return this.userService.getUser(params);
  }

  @Post()
  addUser(@Body() body: any) {
    console.log(body, 123123);
    return this.userService.addUser();
  }
}
