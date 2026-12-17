import { z } from 'zod';

// ตรวจสอบวันที่จริงในรูปแบบ YYYY-MM-DD
const DateSchema = z.string()
  .regex(
    /^\d{4}-\d{2}-\d{2}$/,
    'date ต้องอยู่ในรูปแบบ YYYY-MM-DD',
  )
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);

    return (
      !Number.isNaN(date.getTime()) &&
      date.toISOString().slice(0, 10) === value
    );
  }, 'date ไม่ใช่วันที่ที่ถูกต้อง');

// Schema พื้นฐานสำหรับรายการจอง
const BookingBaseSchema = z.object({
  room: z.enum(
    ['R301', 'R302', 'R401', 'R402'],
    { error: 'หมายเลขห้องไม่ถูกต้อง' },
  ),

  bookedBy: z.string()
    .trim()
    .min(1, 'กรุณาระบุชื่อผู้จอง')
    .max(80, 'ชื่อผู้จองต้องไม่เกิน 80 ตัวอักษร'),

  date: DateSchema,

  startHour: z.number()
    .int('เวลาเริ่มต้นต้องเป็นจำนวนเต็ม')
    .min(8, 'เวลาเริ่มต้นต้องไม่น้อยกว่า 8')
    .max(18, 'เวลาเริ่มต้นต้องไม่เกิน 18'),

  hours: z.number()
    .int('จำนวนชั่วโมงต้องเป็นจำนวนเต็ม')
    .min(1, 'จำนวนชั่วโมงต้องไม่น้อยกว่า 1')
    .max(4, 'จำนวนชั่วโมงต้องไม่เกิน 4'),
}).strict();

// กฎข้ามเขตข้อมูล:
// เวลาเริ่มต้น + จำนวนชั่วโมง ต้องไม่เกิน 20
const BookingRules = (data: {
  startHour: number;
  hours: number;
}) => data.startHour + data.hours <= 20;

// POST: สร้างรายการจอง
export const CreateBookingSchema = BookingBaseSchema.refine(
  BookingRules,
  {
    message: 'เวลาสิ้นสุดการจองต้องไม่เกิน 20:00 น.',
    path: ['hours'],
  },
);

// PATCH: แก้ไขรายการจอง
export const UpdateBookingSchema = BookingBaseSchema
  .partial()
  .strict()
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: 'กรุณาระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 รายการ',
    },
  )
  .refine(
    (data) =>
      data.startHour === undefined ||
      data.hours === undefined ||
      data.startHour + data.hours <= 20,
    {
      message: 'เวลาสิ้นสุดการจองต้องไม่เกิน 20:00 น.',
      path: ['hours'],
    },
  );

// GET: กรองรายการจองและแบ่งหน้า
export const QueryBookingsSchema = z.object({
  room: z.enum(
    ['R301', 'R302', 'R401', 'R402'],
    { error: 'หมายเลขห้องไม่ถูกต้อง' },
  ).optional(),

  date: DateSchema.optional(),

  page: z.coerce.number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องไม่น้อยกว่า 1')
    .default(1),

  limit: z.coerce.number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องไม่น้อยกว่า 1')
    .max(50, 'limit ต้องอยู่ระหว่าง 1 ถึง 50')
    .default(10),
}).strict();

// GET /search: ค้นหาชื่อผู้จอง
export const SearchBookingsSchema = z.object({
  q: z.string()
    .trim()
    .min(1, 'กรุณาระบุคำค้นหา q'),
}).strict();

// Types
export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsDto = z.infer<typeof SearchBookingsSchema>;


