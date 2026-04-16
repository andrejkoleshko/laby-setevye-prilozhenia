import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Task, TaskStats } from './task.entity';
import { TaskService } from './task.service';
import { CreateTaskInput, UpdateTaskInput } from './task.input';

@Resolver(() => Task)
export class TaskResolver {
  constructor(private readonly taskService: TaskService) {}

  @Query(() => [Task])
  getTasks(): Task[] {
    return this.taskService.getAllTasks();
  }

  @Query(() => Task)
  getTask(@Args('id') id: string): Task {
    return this.taskService.getTaskById(id);
  }

  @Query(() => [Task])
  getTasksByProject(@Args('projectId') projectId: string): Task[] {
    return this.taskService.getTasksByProject(projectId);
  }

  @Query(() => [Task])
  getTasksByAssignee(@Args('assigneeId') assigneeId: string): Task[] {
    return this.taskService.getTasksByAssignee(assigneeId);
  }

  @Query(() => TaskStats)
  getTaskStats(): TaskStats {
    return this.taskService.getTaskStats();
  }

  @Mutation(() => Task)
  createTask(@Args('input') input: CreateTaskInput): Task {
    return this.taskService.createTask(input);
  }

  @Mutation(() => Task)
  updateTask(@Args('id') id: string, @Args('input') input: UpdateTaskInput): Task {
    return this.taskService.updateTask(id, input);
  }

  @Mutation(() => Boolean)
  deleteTask(@Args('id') id: string): boolean {
    return this.taskService.deleteTask(id);
  }
}