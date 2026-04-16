import { Module, forwardRef } from '@nestjs/common';
import { TaskService } from './task.service';
import { TaskResolver } from './task.resolver';
import { ProjectModule } from '../project/project.module';
import { UserModule } from '../user/user.module';

@Module({
  imports: [forwardRef(() => ProjectModule), UserModule],
  providers: [TaskService, TaskResolver],
  exports: [TaskService],
})
export class TaskModule {}