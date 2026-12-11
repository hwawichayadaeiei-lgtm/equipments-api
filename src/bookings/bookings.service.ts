import { Injectable, NotFoundException } from '@nestjs/common';
import { bookings, Booking } from './bookings.data.js';
import {
  CreateBookingDto,
  UpdateBookingDto,
  QueryBookingsDto,
} from './bookings.schema.js';

@Injectable()
export class BookingsService {
  // แสดงรายการจองและกรองห้องกับวันที่พร้อมกันได้
  findAll(query: QueryBookingsDto) {
    let result = [...bookings];

    if (query.room) {
      result = result.filter((booking) => booking.room === query.room);
    }

    if (query.date) {
      result = result.filter((booking) => booking.date === query.date);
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

  // ค้นหาชื่อผู้จองโดยไม่สนตัวพิมพ์เล็กและใหญ่
  search(keyword: string) {
    const q = keyword.toLowerCase();

    return bookings.filter((booking) =>
      booking.bookedBy.toLowerCase().includes(q),
    );
  }

  // ค้นหารายการจองตาม ID
  findOne(id: number): Booking {
    const booking = bookings.find((item) => item.id === id);

    if (!booking) {
      throw new NotFoundException(`ไม่พบรายการจอง ID ${id}`);
    }

    return booking;
  }

  // เพิ่มรายการจองใหม่และสร้าง ID อัตโนมัติ
  create(data: CreateBookingDto): Booking {
    const nextId = Math.max(0, ...bookings.map((item) => item.id)) + 1;

    const newBooking: Booking = {
      id: nextId,
      ...data,
    };

    bookings.push(newBooking);
    return newBooking;
  }

  // แก้ไขรายการจองตาม ID
  update(id: number, data: UpdateBookingDto): Booking {
    const booking = this.findOne(id);
    Object.assign(booking, data);
    return booking;
  }

  // ลบรายการจองตาม ID
  remove(id: number): void {
    const index = bookings.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new NotFoundException(`ไม่พบรายการจอง ID ${id}`);
    }

    bookings.splice(index, 1);
  }
}
