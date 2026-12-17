import {
  Controller,
  Post,
  Body,
  ValidationPipe,
} from '@nestjs/common';

import { ValidationTestDto } from './validation-test.dto.js';

@Controller('validation-test')
export class ValidationTestController {
  @Post()
  test(
    @Body(
      new ValidationPipe({
        whitelist: true,
        transform: true,
      }),
    )
    dto: ValidationTestDto,
  ) {
    return {
      message: 'ValidationPipe ทำงานสำเร็จ',
      data: dto,
    };
  }
}
