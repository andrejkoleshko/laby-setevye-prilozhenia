import { Injectable, NotFoundException, Inject, forwardRef } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { Project } from './project.entity';
import { CreateProjectInput, UpdateProjectInput } from './project.input';
import { UserService } from '../user/user.service';
import { TaskService } from '../task/task.service';

@Injectable()
export class ProjectService {
  private projects: Map<string, Project> = new Map();

  constructor(
    private userService: UserService,
    @Inject(forwardRef(() => TaskService))
    private taskService: TaskService,
  ) {
    this.createSampleProjects();
  }

  private createSampleProjects() {
    const users = this.userService.getAllUsers();
    if (users.length > 0) {
      const sampleProject: CreateProjectInput = {
        name: 'Разработка платформы совместной работы',
        description: 'Создание веб-приложения для командной работы',
      };
      this.createProject(sampleProject, users[0].id);
    }
  }

  createProject(input: CreateProjectInput, ownerId: string): Project {
    const owner = this.userService.getUserById(ownerId);
    const project: Project = {
      id: uuid(),
      name: input.name,
      description: input.description,
      owner,
      ownerId,
      members: [owner],
      tasks: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.projects.set(project.id, project);
    return project;
  }

  getAllProjects(): Project[] {
    return Array.from(this.projects.values());
  }

  getProjectById(id: string): Project {
    const project = this.projects.get(id);
    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }
    return project;
  }

  updateProject(id: string, input: UpdateProjectInput): Project {
    const project = this.getProjectById(id);
    if (input.name !== undefined) project.name = input.name;
    if (input.description !== undefined) project.description = input.description;
    project.updatedAt = new Date();
    this.projects.set(id, project);
    return project;
  }

  addMember(projectId: string, userId: string): Project {
    const project = this.getProjectById(projectId);
    const user = this.userService.getUserById(userId);
    
    if (!project.members.some(m => m.id === userId)) {
      project.members.push(user);
      project.updatedAt = new Date();
      this.projects.set(projectId, project);
    }
    return project;
  }

  removeMember(projectId: string, userId: string): Project {
    const project = this.getProjectById(projectId);
    if (project.ownerId === userId) {
      throw new Error('Cannot remove project owner');
    }
    project.members = project.members.filter(m => m.id !== userId);
    project.updatedAt = new Date();
    this.projects.set(projectId, project);
    return project;
  }

  deleteProject(id: string): boolean {
    if (!this.projects.has(id)) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }
    this.projects.delete(id);
    return true;
  }
}