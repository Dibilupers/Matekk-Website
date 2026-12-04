import { Module } from '@nestjs/common';
import { InquiresController } from './inquires.controller.js';
import { InquiresService } from './inquires.service.js';
import { UsersModule } from '../users/users.module.js';
import { CaptchaModule } from '../captcha/captcha.module.js';
import { EmailModule } from '../email/email.module.js';

@Module({
  imports: [UsersModule, CaptchaModule, EmailModule],
  controllers: [InquiresController],
  providers: [InquiresService]
})
export class InquiresModule { }
