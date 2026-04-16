import { Logger } from '@nestjs/common';
import { Job } from 'bull';

export abstract class BaseProcessor {
  protected logger: Logger;

  constructor(processorName: string) {
    this.logger = new Logger(processorName);
  }

  protected logJobStart(job: Job) {
    this.logger.log(`▶️ Starting job #${job.id}: ${JSON.stringify(job.data)}`);
  }

  protected logJobProgress(job: Job, progress: number) {
    this.logger.log(`📊 Job #${job.id} progress: ${progress}%`);
  }

  protected logJobComplete(job: Job, result: any) {
    this.logger.log(`✅ Job #${job.id} completed: ${JSON.stringify(result)}`);
  }

  protected logJobError(job: Job, error: Error) {
    this.logger.error(
      `❌ Job #${job.id} error (attempt ${job.attemptsMade}/${job.opts.attempts}): ${error.message}`
    );
  }
}