
import { z } from 'zod';

// กำหนดประเภทอุปกรณ์ที่อนุญาต
export const EquipmentTypeSchema = z.enum([
  'camera',
  'laptop',
  'sensor',
  'projector',
]);

// กำหนดหมวดหมู่อุปกรณ์ที่อนุญาต
export const EquipmentCategorySchema = z.enum([
  'camera',
  'laptop',
  'sensor',
  'projector',
]);

// กำหนดสถานะอุปกรณ์
export const EquipmentStatusSchema = z.enum([
  'available',
  'borrowed',
  'repair',
]);

// กำหนด Schema พื้นฐานสำหรับตรวจสอบข้อมูลอุปกรณ์
const EquipmentBaseSchema = z.object({
  // ชื่ออุปกรณ์ ต้องมีความยาว 1–120 ตัวอักษร
  name: z.string()
    .trim()
    .min(1, 'กรุณาระบุชื่ออุปกรณ์')
    .max(120, 'ชื่อต้องไม่เกิน 120 ตัวอักษร'),

  // รหัสอุปกรณ์ ต้องมีความยาวไม่เกิน 20 ตัวอักษร
  assetCode: z.string()
    .trim()
    .min(1, 'กรุณาระบุรหัสอุปกรณ์')
    .max(20, 'รหัสอุปกรณ์ต้องไม่เกิน 20 ตัวอักษร'),

  // ตรวจสอบหมวดหมู่อุปกรณ์
  category: EquipmentCategorySchema,

  // จำนวนอุปกรณ์ ต้องเป็นจำนวนเต็มและไม่น้อยกว่า 0
  stock: z.number()
    .int('จำนวนอุปกรณ์ต้องเป็นจำนวนเต็ม')
    .min(0, 'จำนวนอุปกรณ์ต้องไม่น้อยกว่า 0')
    .optional(),

  // ตรวจสอบประเภทอุปกรณ์
  type: EquipmentTypeSchema,

  // ตรวจสอบสถานะอุปกรณ์
  status: EquipmentStatusSchema,

  // ราคาเช่าต่อวัน ต้องเป็นจำนวนเต็ม 0–5,000 บาท
  pricePerDay: z.number()
    .int('ราคาต้องเป็นจำนวนเต็ม')
    .min(0, 'ราคาต้องไม่น้อยกว่า 0')
    .max(5000, 'ราคาต้องไม่เกิน 5000'),

  // ปีที่ผลิต ต้องอยู่ระหว่าง 2550–2569
  year: z.number()
    .int('ปีต้องเป็นจำนวนเต็ม')
    .min(2550, 'ปีต้องไม่น้อยกว่า 2550')
    .max(2569, 'ปีต้องไม่เกิน 2569'),
}).strict();

// ตรวจสอบว่าอุปกรณ์ที่กำลังซ่อมต้องมีราคาเช่าเท่ากับ 0
function validateRepairPrice(
  data: {
    status?: 'available' | 'borrowed' | 'repair';
    pricePerDay?: number;
  },
  ctx: z.RefinementCtx,
) {
  if (
    data.status === 'repair' &&
    data.pricePerDay !== undefined &&
    data.pricePerDay !== 0
  ) {
    ctx.addIssue({
      code: 'custom',
      path: ['pricePerDay'],
      message: "อุปกรณ์ที่มี status เป็น 'repair' ต้องมี pricePerDay เท่ากับ 0",
    });
  }
}

// Schema สำหรับเพิ่มอุปกรณ์ พร้อมตรวจสอบกฎสถานะและราคา
export const CreateEquipmentSchema = EquipmentBaseSchema
  .superRefine(validateRepairPrice);

// Schema สำหรับแก้ไขอุปกรณ์ ไม่อนุญาตให้แก้ไข assetCode
// partial() อนุญาตให้แก้ไขเฉพาะฟิลด์ที่ต้องการ
// refine() ป้องกัน Body ว่าง
export const UpdateEquipmentSchema = EquipmentBaseSchema
  .omit({ assetCode: true })
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'กรุณาระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .superRefine(validateRepairPrice);

// Schema สำหรับกรองและแบ่งหน้าอุปกรณ์
export const QueryEquipmentsSchema = z.object({
  category: EquipmentCategorySchema.optional(),
  type: EquipmentTypeSchema.optional(),
  status: EquipmentStatusSchema.optional(),

  // แปลง Query String เป็นตัวเลข ค่าเริ่มต้น 1
  page: z.coerce.number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องไม่น้อยกว่า 1')
    .default(1),

  // จำนวนรายการต่อหน้า ค่าเริ่มต้น 10 และสูงสุด 50
  limit: z.coerce.number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องไม่น้อยกว่า 1')
    .max(50, 'limit ต้องอยู่ระหว่าง 1 ถึง 50')
    .default(10),
}).strict();

// Schema สำหรับค้นหาอุปกรณ์ โดย q ต้องไม่เป็นค่าว่าง
export const SearchEquipmentSchema = z.object({
  q: z.string()
    .trim()
    .min(1, 'กรุณาระบุคำค้นหา q'),
}).strict();

// สร้าง TypeScript Type อัตโนมัติจาก Zod Schema
export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;
export type SearchEquipmentDto = z.infer<typeof SearchEquipmentSchema>;
