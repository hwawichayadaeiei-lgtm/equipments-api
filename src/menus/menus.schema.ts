
import { z } from 'zod';

// Schema พื้นฐานสำหรับเมนูอาหาร
const MenuBaseSchema = z.object({
  name: z.string()
    .trim()
    .min(1, 'กรุณาระบุชื่อเมนู')
    .max(120, 'ชื่อเมนูต้องไม่เกิน 120 ตัวอักษร'),

  shop: z.string()
    .trim()
    .min(1, 'กรุณาระบุชื่อร้าน')
    .max(60, 'ชื่อร้านต้องไม่เกิน 60 ตัวอักษร'),

  category: z.enum(
    ['rice', 'noodle', 'drink', 'dessert'],
    { error: 'ประเภทอาหารไม่ถูกต้อง' },
  ),

  price: z.number()
    .int('ราคาต้องเป็นจำนวนเต็ม')
    .min(10, 'ราคาต้องไม่น้อยกว่า 10')
    .max(500, 'ราคาต้องไม่เกิน 500'),

  spicyLevel: z.number()
    .int('ระดับความเผ็ดต้องเป็นจำนวนเต็ม')
    .min(0, 'ระดับความเผ็ดต้องไม่น้อยกว่า 0')
    .max(5, 'ระดับความเผ็ดต้องไม่เกิน 5'),
}).strict();

// POST: สร้างเมนูใหม่
export const CreateMenuSchema = MenuBaseSchema.refine(
  (data) =>
    (data.category !== 'drink' && data.category !== 'dessert') ||
    data.spicyLevel === 0,
  {
    message: 'เครื่องดื่มและของหวานต้องมี spicyLevel เท่ากับ 0',
    path: ['spicyLevel'],
  },
);

// PATCH: แก้ไขเมนู
export const UpdateMenuSchema = MenuBaseSchema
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
      data.category === undefined ||
      (data.category !== 'drink' && data.category !== 'dessert') ||
      data.spicyLevel === undefined ||
      data.spicyLevel === 0,
    {
      message: 'เครื่องดื่มและของหวานต้องมี spicyLevel เท่ากับ 0',
      path: ['spicyLevel'],
    },
  );

// ตรวจสอบ maxPrice
const MaxPriceSchema = z.string()
  .regex(/^\d+$/, 'maxPrice ต้องเป็นจำนวนเต็มที่ไม่ติดลบ')
  .transform(Number)
  .pipe(z.number().int().min(0));

// GET: กรองเมนูและแบ่งหน้า
export const QueryMenusSchema = z.object({
  category: z.enum(
    ['rice', 'noodle', 'drink', 'dessert'],
    { error: 'ประเภทอาหารไม่ถูกต้อง' },
  ).optional(),

  maxPrice: MaxPriceSchema.optional(),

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

// GET /search: ค้นหาเมนู
export const SearchMenusSchema = z.object({
  q: z.string()
    .trim()
    .min(1, 'กรุณาระบุคำค้นหา q'),
}).strict();

// Types
export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;




