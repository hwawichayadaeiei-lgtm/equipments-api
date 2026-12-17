import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { bookings, Booking } from './bookings.data.js';

import {
  CreateBookingSchema,
} from './bookings.schema.js';

import type {
  CreateBookingDto,
  UpdateBookingDto,
  QueryBookingsDto,
} from './bookings.schema.js';

@Injectable()
export class BookingsService {
  // GET /v2/bookings
  // กรองห้องและวันที่ พร้อมแบ่งหน้า
  findAll(query: QueryBookingsDto) {
    let result = [...bookings];

    if (query.room !== undefined) {
      const room = query.room;

      result = result.filter(
        (booking) => booking.room === room,
      );
    }

    if (query.date !== undefined) {
      const date = query.date;

      result = result.filter(
        (booking) => booking.date === date,
      );
    }

    const total = result.length;
    const start = (query.page - 1) * query.limit;
    const data = result.slice(start, start + query.limit);

    return {
      data,
      meta: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages: Math.ceil(total / query.limit),
      },
    };
  }

  // GET /v2/bookings/search?q=
  search(keyword: string) {
    const q = keyword.toLowerCase();

    return bookings.filter(
      (booking) => booking.bookedBy.toLowerCase().includes(q),
    );
  }

  // GET /v2/bookings/:id
  findOne(id: number): Booking {
    const booking = bookings.find((item) => item.id === id);

    if (!booking) {
      throw new NotFoundException(`ไม่พบรายการจอง ID ${id}`);
    }

    return booking;
  }

  // POST /v2/bookings
  create(data: CreateBookingDto): Booking {
    const nextId = Math.max(0, ...bookings.map((item) => item.id)) + 1;

    const newBooking: Booking = {
      id: nextId,
      ...data,
    };

    bookings.push(newBooking);

    return newBooking;
  }

  // PATCH /v2/bookings/:id
  // ตรวจสอบข้อมูลหลังรวมข้อมูลใหม่กับข้อมูลเดิม
  update(id: number, data: UpdateBookingDto): Booking {
    const booking = this.findOne(id);

    // เลือกเฉพาะข้อมูลการจอง ไม่รวม id
    const bookingData = {
      room: booking.room,
      bookedBy: booking.bookedBy,
      date: booking.date,
      startHour: booking.startHour,
      hours: booking.hours,
    };

    // รวมข้อมูลเดิมกับข้อมูลใหม่ แล้วตรวจสอบด้วย Zod
    const result = CreateBookingSchema.safeParse({
      ...bookingData,
      ...data,
    });

    if (!result.success) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join('.') || 'body',
          message: issue.message,
        })),
      });
    }

    // อัปเดตข้อมูล โดยคง id เดิมไว้
    Object.assign(booking, result.data);

    return booking;
  }

  // DELETE /v2/bookings/:id
  remove(id: number): void {
    const index = bookings.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new NotFoundException(`ไม่พบรายการจอง ID ${id}`);
    }

    bookings.splice(index, 1);
  }
}
