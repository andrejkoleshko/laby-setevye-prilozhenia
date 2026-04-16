import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { User } from './user.entity';
import { CreateUserInput, UpdateUserInput } from './user.input';

@Injectable()
export class UserService {
  private users: Map<string, User> = new Map();

  constructor() {
    this.createSampleUsers();
  }

  private createSampleUsers() {
    const sampleUsers: CreateUserInput[] = [
      { username: 'Алексей', email: 'alex@example.com' },
      { username: 'Мария', email: 'maria@example.com' },
      { username: 'Дмитрий', email: 'dmitry@example.com' },
    ];
    sampleUsers.forEach(user => this.createUser(user));
  }

  createUser(input: CreateUserInput): User {
    const user: User = {
      id: uuid(),
      username: input.username,
      email: input.email,
      avatar: input.avatar,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  getAllUsers(): User[] {
    return Array.from(this.users.values());
  }

  getUserById(id: string): User {
    const user = this.users.get(id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  updateUser(id: string, input: UpdateUserInput): User {
    const user = this.getUserById(id);
    if (input.username !== undefined) user.username = input.username;
    if (input.avatar !== undefined) user.avatar = input.avatar;
    user.updatedAt = new Date();
    this.users.set(id, user);
    return user;
  }

  deleteUser(id: string): boolean {
    if (!this.users.has(id)) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    this.users.delete(id);
    return true;
  }
}