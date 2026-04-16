import { InputType, Field, registerEnumType } from '@nestjs/graphql';
import { TaskPriority, TaskStatus } from './task.entity';

registerEnumType(TaskPriority, { name: 'TaskPriority' });
registerEnumType(TaskStatus, { name: 'TaskStatus' });

@InputType()
export class CreateTaskInput {
  @Field()
  title: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => TaskPriority, { nullable: true })
  priority?: TaskPriority;

  @Field({ nullable: true })
  assigneeId?: string;

  @Field()
  projectId: string;

  @Field({ nullable: true })
  dueDate?: Date;
}

@InputType()
export class UpdateTaskInput {
  @Field({ nullable: true })
  title?: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => TaskStatus, { nullable: true })
  status?: TaskStatus;

  @Field(() => TaskPriority, { nullable: true })
  priority?: TaskPriority;

  @Field({ nullable: true })
  assigneeId?: string;

  @Field({ nullable: true })
  dueDate?: Date;
}