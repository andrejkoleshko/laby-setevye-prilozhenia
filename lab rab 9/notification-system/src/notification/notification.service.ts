import { Injectable, Logger } from '@nestjs/common';
import { SendEmailDto } from '../common/dto/send-email.dto';
import { SendSmsDto } from '../common/dto/send-sms.dto';

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  async processEmail(data: SendEmailDto) {
    process.stdout.write('\n########## EMAIL PROCESSING ##########\n');
    process.stdout.write('DATA: ' + JSON.stringify(data) + '\n');
    process.stdout.write('#######################################\n\n');
    
    this.logger.log(`Processing email for: ${data.to}`);
    await this.simulateEmailSending(data);
    return {
      success: true,
      message: `Email sent to ${data.to}`,
      timestamp: new Date()
    };
  }

  async processSms(data: SendSmsDto) {
    process.stdout.write('\n########## SMS PROCESSING ##########\n');
    process.stdout.write('DATA: ' + JSON.stringify(data) + '\n');
    process.stdout.write('####################################\n\n');
    
    this.logger.log(`Processing SMS for: ${data.phone}`);
    await this.simulateSmsSending(data);
    return {
      success: true,
      message: `SMS sent to ${data.phone}`,
      timestamp: new Date()
    };
  }

  async processBroadcast(data: any) {
    process.stdout.write('\n########## BROADCAST PROCESSING ##########\n');
    process.stdout.write('DATA: ' + JSON.stringify(data) + '\n');
    process.stdout.write('###########################################\n\n');
    
    this.logger.log('Processing broadcast notification');
    this.logger.log(`Broadcast data: ${JSON.stringify(data)}`);
    return {
      success: true,
      message: 'Broadcast processed',
      processedAt: new Date()
    };
  }

  async processUrgent(data: any) {
    process.stdout.write('\n########## URGENT PROCESSING ##########\n');
    process.stdout.write('DATA: ' + JSON.stringify(data) + '\n');
    process.stdout.write('########################################\n\n');
    
    this.logger.warn('URGENT notification received');
    this.logger.warn(`Urgent data: ${JSON.stringify(data)}`);
    return {
      success: true,
      message: 'Urgent notification processed with high priority',
      priority: 'high',
      processedAt: new Date()
    };
  }

  private async simulateEmailSending(data: SendEmailDto): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.logger.log(`Email sent: Subject "${data.subject}" To "${data.to}"`);
        resolve();
      }, 100);
    });
  }

  private async simulateSmsSending(data: SendSmsDto): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.logger.log(`SMS sent: "${data.message}" To "${data.phone}"`);
        resolve();
      }, 50);
    });
  }
}