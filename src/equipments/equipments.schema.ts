
import { z } from 'zod';

// นำเข้า Zod เพื่อใช้ตรวจสอบความถูกต้องของข้อมูล

// Schema พื้นฐานของอุปกรณ์ ใช้กำหนดรูปแบบและเงื่อนไขของข้อมูล
export const EquipmentSchema = z
  .object({
    // ชื่ออุปกรณ์ ต้องเป็นข้อความ ตัดช่องว่างหัวท้าย
    // ต้องมีอย่างน้อย 1 ตัวอักษร และไม่เกิน 120 ตัวอักษร
    name: z
      .string()
      .trim()
      .min(1, 'กรุณาระบุชื่ออุปกรณ์')
      .max(120, 'ชื่อต้องไม่เกิน 120 ตัวอักษร'),

    // ประเภทอุปกรณ์ ต้องเป็นหนึ่งใน 4 ประเภทที่กำหนด
    type: z.enum(['camera', 'laptop', 'sensor', 'projector']),

    // สถานะอุปกรณ์ ต้องเป็น available, borrowed หรือ repair
    status: z.enum(['available', 'borrowed', 'repair']),

    // ราคาเช่าต่อวัน ต้องเป็นจำนวนเต็ม ตั้งแต่ 0 ถึง 5000
    pricePerDay: z
      .number()
      .int('ราคาต้องเป็นจำนวนเต็ม')
      .min(0, 'ราคาต้องไม่น้อยกว่า 0')
      .max(5000, 'ราคาต้องไม่เกิน 5000'),

    // ปีของอุปกรณ์ ต้องเป็นจำนวนเต็ม ตั้งแต่ 2550 ถึง 2569
    year: z
      .number()
      .int('ปีต้องเป็นจำนวนเต็ม')
      .min(2550, 'ปีต้องไม่น้อยกว่า 2550')
      .max(2569, 'ปีต้องไม่เกิน 2569'),
  })
  // ไม่อนุญาตให้ส่งฟิลด์อื่นที่ไม่ได้กำหนดไว้ใน Schema
  .strict();

// Schema สำหรับสร้างอุปกรณ์ใหม่
// ใช้เงื่อนไขเดียวกับ EquipmentSchema ทุกประการ
export const CreateEquipmentSchema = EquipmentSchema;

// Schema สำหรับแก้ไขอุปกรณ์ด้วย PATCH
export const UpdateEquipmentSchema = EquipmentSchema
  // ทำให้ทุกฟิลด์เป็น optional สามารถแก้ไขเฉพาะบางฟิลด์ได้
  .partial()
  // ไม่อนุญาตให้ส่งฟิลด์ที่ไม่ได้กำหนดไว้
  .strict()
  // ต้องส่งข้อมูลมาอย่างน้อย 1 ฟิลด์ ห้ามส่งข้อมูลว่าง
  .refine((data) => Object.keys(data).length > 0, {
    message: 'กรุณาระบุข้อมูลที่ต้องการแก้ไข',
  });

// Schema สำหรับกรองข้อมูลและแบ่งหน้า
export const QueryEquipmentsSchema = z
  .object({
    // กรองตามประเภทอุปกรณ์ หากไม่ระบุจะไม่กรองประเภท
    type: z
      .enum(['camera', 'laptop', 'sensor', 'projector'])
      .optional(),

    // กรองตามสถานะอุปกรณ์ หากไม่ระบุจะไม่กรองสถานะ
    status: z
      .enum(['available', 'borrowed', 'repair'])
      .optional(),

    // หมายเลขหน้า แปลงค่าจากข้อความเป็นตัวเลข
    // ต้องเป็นจำนวนเต็มและไม่น้อยกว่า 1 ค่าเริ่มต้นคือ 1
    page: z.coerce.number().int().min(1).default(1),

    // จำนวนข้อมูลต่อหน้า ต้องอยู่ระหว่าง 1 ถึง 50
    // ค่าเริ่มต้นคือ 10
    limit: z.coerce.number().int().min(1).max(50).default(10),
  })
  // ไม่อนุญาตให้ส่งพารามิเตอร์อื่นที่ไม่ได้กำหนดไว้
  .strict();

// Schema สำหรับค้นหาอุปกรณ์จากชื่อ
export const SearchEquipmentSchema = z
  .object({
    // คำค้นหาต้องเป็นข้อความ ตัดช่องว่างหัวท้าย
    // และต้องมีอย่างน้อย 1 ตัวอักษร
    q: z.string().trim().min(1, 'กรุณาระบุคำค้นหา q'),
  })
  // ไม่อนุญาตให้ส่งฟิลด์อื่นที่ไม่ได้กำหนดไว้
  .strict();

// สร้าง Type จาก Schema ด้วย z.infer
// เพื่อกำหนดรูปแบบข้อมูลที่ Controller และ Service จะนำไปใช้งาน

// Type สำหรับข้อมูลที่ใช้สร้างอุปกรณ์ใหม่
export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;

// Type สำหรับข้อมูลที่ใช้แก้ไขอุปกรณ์
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;

// Type สำหรับข้อมูลที่ใช้กรองและแบ่งหน้า
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;

// Type สำหรับข้อมูลที่ใช้ค้นหาอุปกรณ์
export type SearchEquipmentDto = z.infer<typeof SearchEquipmentSchema>;



