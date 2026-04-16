import { Controller, Logger } from '@nestjs/common';
import { MessagePattern, Payload, RpcException } from '@nestjs/microservices';
import { NotificationService } from './notification.service';
import { SendEmailDto } from '../common/dto/send-email.dto';
import { SendSmsDto } from '../common/dto/send-sms.dto';

@Controller()
export class NotificationController {
  private readonly logger = new Logger(NotificationController.name);

  constructor(private readonly notificationService: NotificationService) {}

  @MessagePattern('send_email')
  async handleSendEmail(@Payload() data: SendEmailDto) {
    process.stdout.write('\n========== EMAIL RECEIVED ==========\n');
    process.stdout.write('DATA: ' + JSON.stringify(data) + '\n');
    process.stdout.write('=====================================\n\n');
    
    try {
      this.logger.log('Email message pattern triggered');
      return await this.notificationService.processEmail(data);
    } catch (error) {
      this.logger.error(`Error processing email: ${error.message}`);
      throw new RpcException(error.message);
    }
  }

  @MessagePattern('send_sms')
  async handleSendSms(@Payload() data: SendSmsDto) {
    process.stdout.write('\n========== SMS RECEIVED ==========\n');
    process.stdout.write('DATA: ' + JSON.stringify(data) + '\n');
    process.stdout.write('==================================\n\n');
    
    try {
      this.logger.log('SMS message pattern triggered');
      return await this.notificationService.processSms(data);
    } catch (error) {
      this.logger.error(`Error processing SMS: ${error.message}`);
      throw new RpcException(error.message);
    }
  }

  @MessagePattern('broadcast_notification')
  async handleBroadcast(@Payload() data: any) {
    process.stdout.write('\n========== BROADCAST RECEIVED ==========\n');
    process.stdout.write('DATA: ' + JSON.stringify(data) + '\n');
    process.stdout.write('=========================================\n\n');
    
    try {
      this.logger.log('Broadcast message pattern triggered');
      return await this.notificationService.processBroadcast(data);
    } catch (error) {
      this.logger.error(`Error processing broadcast: ${error.message}`);
      throw new RpcException(error.message);
    }
  }

  @MessagePattern('urgent.notification')
  async handleUrgent(@Payload() data: any) {
    process.stdout.write('\n========== URGENT RECEIVED ==========\n');
    process.stdout.write('DATA: ' + JSON.stringify(data) + '\n');
    process.stdout.write('======================================\n\n');
    
    try {
      this.logger.warn('Urgent message pattern triggered');
      return await this.notificationService.processUrgent(data);
    } catch (error) {
      this.logger.error(`Error processing urgent: ${error.message}`);
      throw new RpcException(error.message);
    }
  }
}