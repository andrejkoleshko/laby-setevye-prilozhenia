import { Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';
import configuration from './configuration';
import { configSchema } from './config.schema';

@Module({
  imports: [
    NestConfigModule.forRoot({
      load: [configuration],
      validationSchema: configSchema,
      validationOptions: { allowUnknown: true, abortEarly: false },
      isGlobal: true,
    }),
  ],
})
export class ConfigurationModule {}