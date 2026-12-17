import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

@Controller('pipe-test')
export class ParseIntTestController {
  @Get(':id')
  test(@Param('id', ParseIntPipe) id: number) {
    return {
      message: 'ParseIntPipe ทำงานสำเร็จ',
      id,
      type: typeof id,
    };
  }
}
