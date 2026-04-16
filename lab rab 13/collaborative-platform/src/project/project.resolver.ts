import { Resolver, Query, Mutation, Args, ResolveField, Parent } from '@nestjs/graphql';
import { Project } from './project.entity';
import { ProjectService } from './project.service';
import { CreateProjectInput, UpdateProjectInput, AddMemberInput } from './project.input';
import { TaskService } from '../task/task.service';
import { Task } from '../task/task.entity';

@Resolver(() => Project)
export class ProjectResolver {
  constructor(
    private readonly projectService: ProjectService,
    private readonly taskService: TaskService,
  ) {}

  @Query(() => [Project])
  getProjects(): Project[] {
    return this.projectService.getAllProjects();
  }

  @Query(() => Project)
  getProject(@Args('id') id: string): Project {
    return this.projectService.getProjectById(id);
  }

  @ResolveField(() => [Task])
  tasks(@Parent() project: Project): Task[] {
    return this.taskService.getTasksByProject(project.id);
  }

  @Mutation(() => Project)
  createProject(
    @Args('input') input: CreateProjectInput,
    @Args('ownerId') ownerId: string,
  ): Project {
    return this.projectService.createProject(input, ownerId);
  }

  @Mutation(() => Project)
  updateProject(
    @Args('id') id: string,
    @Args('input') input: UpdateProjectInput,
  ): Project {
    return this.projectService.updateProject(id, input);
  }

  @Mutation(() => Project)
  addMember(@Args('input') input: AddMemberInput): Project {
    return this.projectService.addMember(input.projectId, input.userId);
  }

  @Mutation(() => Project)
  removeMember(@Args('projectId') projectId: string, @Args('userId') userId: string): Project {
    return this.projectService.removeMember(projectId, userId);
  }

  @Mutation(() => Boolean)
  deleteProject(@Args('id') id: string): boolean {
    return this.projectService.deleteProject(id);
  }
}