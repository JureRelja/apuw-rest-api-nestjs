import { Injectable } from '@nestjs/common';
import { UserDto } from './user.dto';
import { posts, users } from '../data';

@Injectable()
export class UsersService {
  create(createUserDto: UserDto) {
    const newUser = {
      id: users.length + 1,
      name: createUserDto.name,
      role: createUserDto.role,
    } satisfies UserDto;

    users.push(newUser);

    return newUser;
  }

  findAll() {
    return users;
  }

  findOne(id: number) {
    return users.find((user) => user.id === id);
  }

  findPosts(userId: number) {
    return posts.filter((post) => post.authorId === userId);
  }

  update(id: number, updateUserDto: UserDto) {
    const userIndex = users.findIndex((user) => user.id === id);

    if (userIndex === -1) {
      return null;
    }

    users[userIndex] = updateUserDto;

    return users[userIndex];
  }

  remove(id: number) {
    const userIndex = users.findIndex((user) => user.id === id);

    if (userIndex === -1) {
      return null;
    }

    users.splice(userIndex, 1);
  }
}
