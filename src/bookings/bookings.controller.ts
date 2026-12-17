
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { BookingsService } from './bookings.service.js';

import {
  CreateBookingSchema,
  UpdateBookingSchema,
  QueryBookingsSchema,
  SearchBookingsSchema,
} from './bookings.schema.js';

import type {
  CreateBookingDto,
  UpdateBookingDto,
  QueryBookingsDto,
  SearchBookingsDto,
} from './bookings.schema.js';

@Controller({ path: 'bookings', version: '2' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  // GET /v2/bookings แสดงรายการจอง กรองข้อมูล และแบ่งหน้า
  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryBookingsSchema))
    query: QueryBookingsDto,
  ) {
    return this.bookingsService.findAll(query);
  }

  // GET /v2/bookings/search?q= ค้นหาจากชื่อผู้จอง
  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchBookingsSchema))
    query: SearchBookingsDto,
  ) {
    return this.bookingsService.search(query.q);
  }

  // GET /v2/bookings/:id ค้นหารายการจองตาม ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  // POST /v2/bookings เพิ่มรายการจอง
  @Post()
  create(
    @Body(new ZodValidationPipe(CreateBookingSchema))
    body: CreateBookingDto,
  ) {
    return this.bookingsService.create(body);
  }

  // PATCH /v2/bookings/:id แก้ไขรายการจอง
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateBookingSchema))
    body: UpdateBookingDto,
  ) {
    return this.bookingsService.update(id, body);
  }

  // DELETE /v2/bookings/:id ลบรายการจองและตอบกลับ 204
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number) {
    this.bookingsService.remove(id);
  }
}
