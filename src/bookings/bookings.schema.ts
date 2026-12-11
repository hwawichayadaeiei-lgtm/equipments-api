import { z } from 'zod';

// ตรวจสอบวันที่จริงในรูปแบบ YYYY-MM-DD รวมถึงวันในเดือนและปีอธิกสุรทิน
const DateSchema = z.string().regex(
  /^\d{4}-\d{2}-\d{2}$/,
  'date ต้องอยู่ในรูปแบบ YYYY-MM-DD',
).refine((value) => {
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value;
}, 'date ไม่ใช่วันที่ที่ถูกต้อง');

const BookingBaseSchema = z.object({
  room: z.enum(['R301', 'R302', 'R401', 'R402']),
  bookedBy: z.string().trim().min(1).max(80),
  date: DateSchema,
  startHour: z.number().int().min(8).max(18),
  hours: z.number().int().min(1).max(4),
}).strict();

export const CreateBookingSchema = BookingBaseSchema;

export const UpdateBookingSchema = BookingBaseSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: 'กรุณาระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 รายการ' },
);

export const QueryBookingsSchema = z.object({
  room: z.enum(['R301', 'R302', 'R401', 'R402']).optional(),
  date: DateSchema.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const SearchBookingsSchema = z.object({
  q: z.string().trim().min(1, 'กรุณาระบุคำค้นหา'),
});

export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsDto = z.infer<typeof SearchBookingsSchema>;
