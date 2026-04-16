import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { User } from './user.entity';
import { UserService } from './user.service';
import { CreateUserInput, UpdateUserInput } from './user.input';

@Resolver(() => User)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Query(() => [User])
  getUsers(): User[] {
    return this.userService.getAllUsers();
  }

  @Query(() => User)
  getUser(@Args('id') id: string): User {
    return this.userService.getUserById(id);
  }

  @Mutation(() => User)
  createUser(@Args('input') input: CreateUserInput): User {
    return this.userService.createUser(input);
  }

  @Mutation(() => User)
  updateUser(@Args('id') id: string, @Args('input') input: UpdateUserInput): User {
    return this.userService.updateUser(id, input);
  }

  @Mutation(() => Boolean)
  deleteUser(@Args('id') id: string): boolean {
    return this.userService.deleteUser(id);
  }
}