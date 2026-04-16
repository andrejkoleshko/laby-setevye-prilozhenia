import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { User } from '../user/user.entity';
import { Project } from '../project/project.entity';

export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

export enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  REVIEW = 'REVIEW',
  DONE = 'DONE',
}

registerEnumType(TaskPriority, { name: 'TaskPriority' });
registerEnumType(TaskStatus, { name: 'TaskStatus' });

@ObjectType()
export class Task {
  @Field(() => ID)
  id: string;

  @Field()
  title: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => TaskStatus)
  status: TaskStatus;

  @Field(() => TaskPriority)
  priority: TaskPriority;

  @Field(() => User, { nullable: true })
  assignee?: User;

  @Field({ nullable: true })
  assigneeId?: string;

  @Field(() => Project)
  project: Project;

  @Field()
  projectId: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field({ nullable: true })
  dueDate?: Date;
}

// Тип для статистики по статусам
@ObjectType()
export class StatusStat {
  @Field()
  status: string;

  @Field()
  count: number;
}

// Тип для статистики по приоритетам
@ObjectType()
export class PriorityStat {
  @Field()
  priority: string;

  @Field()
  count: number;
}

@ObjectType()
export class TaskStats {
  @Field()
  total: number;

  @Field(() => [StatusStat])
  byStatus: StatusStat[];

  @Field(() => [PriorityStat])
  byPriority: PriorityStat[];
}