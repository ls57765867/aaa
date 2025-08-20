import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  getUser(params: string) {
    return params;
  }
  addUser() {
    return {
      data: 1,
    };
  }
}
