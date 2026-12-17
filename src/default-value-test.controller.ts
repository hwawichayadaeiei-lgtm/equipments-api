import {
  Controller,
  Get,
  Query,
  DefaultValuePipe,
  ParseIntPipe,
} from '@nestjs/common';

@Controller('default-test')
export class DefaultValueTestController {
  @Get()
  test(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe)
    page: number,
  ) {
    return {
      message: 'DefaultValuePipe ทำงานสำเร็จ',
      page,
      type: typeof page,
    };
  }
}
