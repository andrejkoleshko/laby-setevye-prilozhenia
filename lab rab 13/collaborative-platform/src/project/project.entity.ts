import { ObjectType, Field, ID } from '@nestjs/graphql';
import { User } from '../user/user.entity';
import { Task } from '../task/task.entity';

@ObjectType()
export class Project {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => User)
  owner: User;

  @Field()
  ownerId: string;

  @Field(() => [User])
  members: User[];

  @Field(() => [Task])
  tasks: Task[];

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}