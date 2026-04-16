import { Injectable, NotFoundException, Inject, forwardRef } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { Task, TaskPriority, TaskStatus, TaskStats, StatusStat, PriorityStat } from './task.entity';
import { CreateTaskInput, UpdateTaskInput } from './task.input';
import { ProjectService } from '../project/project.service';
import { UserService } from '../user/user.service';

@Injectable()
export class TaskService {
  private tasks: Map<string, Task> = new Map();

  constructor(
    @Inject(forwardRef(() => ProjectService))
    private projectService: ProjectService,
    private userService: UserService,
  ) {}

  createTask(input: CreateTaskInput): Task {
    const project = this.projectService.getProjectById(input.projectId);
    const task: Task = {
      id: uuid(),
      title: input.title,
      description: input.description,
      status: TaskStatus.TODO,
      priority: input.priority || TaskPriority.MEDIUM,
      project,
      projectId: input.projectId,
      createdAt: new Date(),
      updatedAt: new Date(),
      dueDate: input.dueDate,
    };
    
    if (input.assigneeId) {
      const assignee = this.userService.getUserById(input.assigneeId);
      task.assignee = assignee;
      task.assigneeId = input.assigneeId;
    }
    
    this.tasks.set(task.id, task);
    return task;
  }

  getAllTasks(): Task[] {
    return Array.from(this.tasks.values());
  }

  getTaskById(id: string): Task {
    const task = this.tasks.get(id);
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return task;
  }

  getTasksByProject(projectId: string): Task[] {
    return Array.from(this.tasks.values()).filter(t => t.projectId === projectId);
  }

  getTasksByAssignee(assigneeId: string): Task[] {
    return Array.from(this.tasks.values()).filter(t => t.assigneeId === assigneeId);
  }

  updateTask(id: string, input: UpdateTaskInput): Task {
    const task = this.getTaskById(id);
    
    if (input.title !== undefined) task.title = input.title;
    if (input.description !== undefined) task.description = input.description;
    if (input.status !== undefined) task.status = input.status;
    if (input.priority !== undefined) task.priority = input.priority;
    if (input.dueDate !== undefined) task.dueDate = input.dueDate;
    
    if (input.assigneeId !== undefined) {
      if (input.assigneeId) {
        const assignee = this.userService.getUserById(input.assigneeId);
        task.assignee = assignee;
        task.assigneeId = input.assigneeId;
      } else {
        task.assignee = undefined;
        task.assigneeId = undefined;
      }
    }
    
    task.updatedAt = new Date();
    this.tasks.set(id, task);
    return task;
  }

  deleteTask(id: string): boolean {
    if (!this.tasks.has(id)) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    this.tasks.delete(id);
    return true;
  }

  getTaskStats(): TaskStats {
    const tasks = Array.from(this.tasks.values());
    const byStatusMap: Map<string, number> = new Map();
    const byPriorityMap: Map<string, number> = new Map();
    
    tasks.forEach(task => {
      byStatusMap.set(task.status, (byStatusMap.get(task.status) || 0) + 1);
      byPriorityMap.set(task.priority, (byPriorityMap.get(task.priority) || 0) + 1);
    });
    
    const byStatus: StatusStat[] = Array.from(byStatusMap.entries()).map(([status, count]) => ({
      status,
      count,
    }));
    
    const byPriority: PriorityStat[] = Array.from(byPriorityMap.entries()).map(([priority, count]) => ({
      priority,
      count,
    }));
    
    return {
      total: tasks.length,
      byStatus,
      byPriority,
    };
  }
}