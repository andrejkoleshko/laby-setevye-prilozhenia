import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { SendEmailDto } from '../common/dto/send-email.dto';
import { SendSmsDto } from '../common/dto/send-sms.dto';

@Injectable()
export class GatewayService {
  constructor(
    @Inject('NOTIFICATION_SERVICE') private client: ClientProxy
  ) {}

  async sendEmail(emailDto: SendEmailDto) {
    process.stdout.write('\n>>> GATEWAY SENDING EMAIL <<<\n');
    process.stdout.write('Data: ' + JSON.stringify(emailDto) + '\n\n');
    
    const result = this.client.send('send_email', emailDto);
    result.subscribe({
      next: (response) => console.log('✅ Email response:', response),
      error: (err) => console.error('❌ Email error:', err)
    });
    
    return result.toPromise();
  }

  async sendSms(smsDto: SendSmsDto) {
    process.stdout.write('\n>>> GATEWAY SENDING SMS <<<\n');
    process.stdout.write('Data: ' + JSON.stringify(smsDto) + '\n\n');
    
    const result = this.client.send('send_sms', smsDto);
    result.subscribe({
      next: (response) => console.log('✅ SMS response:', response),
      error: (err) => console.error('❌ SMS error:', err)
    });
    
    return result.toPromise();
  }

  async broadcast(message: any) {
    process.stdout.write('\n>>> GATEWAY SENDING BROADCAST <<<\n');
    process.stdout.write('Message: ' + JSON.stringify(message) + '\n\n');
    
    const result = this.client.send('broadcast_notification', message);
    result.subscribe({
      next: (response) => {
        console.log('✅ BROADCAST response from microservice:', response);
        process.stdout.write('\n*** BROADCAST RESPONSE RECEIVED ***\n');
        process.stdout.write(JSON.stringify(response) + '\n\n');
      },
      error: (err) => {
        console.error('❌ BROADCAST error:', err);
        process.stdout.write('\n*** BROADCAST ERROR ***\n');
        process.stdout.write(err.message + '\n\n');
      }
    });
    
    return result;
  }

  async sendWithTopic(pattern: string, data: any) {
    process.stdout.write('\n>>> GATEWAY SENDING TOPIC <<<\n');
    process.stdout.write('Pattern: ' + pattern + '\n');
    process.stdout.write('Data: ' + JSON.stringify(data) + '\n\n');
    
    const result = this.client.send(pattern, data);
    result.subscribe({
      next: (response) => console.log(`✅ ${pattern} response:`, response),
      error: (err) => console.error(`❌ ${pattern} error:`, err)
    });
    
    return result.toPromise();
  }
}