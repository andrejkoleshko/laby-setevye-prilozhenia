import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { GatewayService } from './gateway.service';
import { SendEmailDto } from '../common/dto/send-email.dto';
import { SendSmsDto } from '../common/dto/send-sms.dto';

@Controller('api/notifications')
export class GatewayController {
  constructor(private readonly gatewayService: GatewayService) {}

  @Post('email')
  @HttpCode(HttpStatus.ACCEPTED)
  async sendEmail(@Body() emailDto: SendEmailDto) {
    await this.gatewayService.sendEmail(emailDto);
    return { message: 'Email notification queued for processing' };
  }

  @Post('sms')
  @HttpCode(HttpStatus.ACCEPTED)
  async sendSms(@Body() smsDto: SendSmsDto) {
    await this.gatewayService.sendSms(smsDto);
    return { message: 'SMS notification queued for processing' };
  }

  @Post('broadcast')
  @HttpCode(HttpStatus.ACCEPTED)
  async broadcast(@Body() data: any) {
    this.gatewayService.broadcast(data);
    return { message: 'Broadcast message sent' };
  }

  @Post('urgent/:type')
  @HttpCode(HttpStatus.ACCEPTED)
  async sendUrgent(@Body() data: any) {
    await this.gatewayService.sendWithTopic('urgent.notification', data);
    return { message: 'Urgent notification sent' };
  }
}