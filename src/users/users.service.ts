// users/users.service.ts
import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  private users: {
    id: number;
    name: string;
    email: string;
    password: string;
  }[] = []; // In-memory storage (for demo only)

  create(createUserDto: CreateUserDto) {
    const newUser = {
      id: Date.now(),
      ...createUserDto,
    };
    this.users.push(newUser);
    return newUser;
  }

  findAll() {
    return this.users;
  }
}
