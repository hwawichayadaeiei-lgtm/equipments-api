
import { z } from 'zod';

// นำเข้า Zod เพื่อใช้ตรวจสอบความถูกต้องของข้อมูล

// Schema พื้นฐานสำหรับกำหนดรูปแบบและเงื่อนไขของเมนูอาหาร
const MenuBaseSchema = z.object({
  // ชื่อเมนู ต้องเป็นข้อความ ตัดช่องว่างหัวท้าย
  // ต้องมีอย่างน้อย 1 ตัวอักษร และไม่เกิน 120 ตัวอักษร
  name: z.string().trim().min(1).max(120),

  // ชื่อร้านอาหาร ต้องเป็นข้อความ ตัดช่องว่างหัวท้าย
  // ต้องมีอย่างน้อย 1 ตัวอักษร และไม่เกิน 60 ตัวอักษร
  shop: z.string().trim().min(1).max(60),

  // ประเภทอาหาร ต้องเป็นหนึ่งใน 4 ประเภทที่กำหนด
  category: z.enum(['rice', 'noodle', 'drink', 'dessert']),

  // ราคาอาหาร ต้องเป็นจำนวนเต็ม ตั้งแต่ 10 ถึง 500 บาท
  price: z.number().int().min(10).max(500),

  // ระดับความเผ็ด ต้องเป็นจำนวนเต็ม ตั้งแต่ 0 ถึง 5
  spicyLevel: z.number().int().min(0).max(5),
})
  // ไม่อนุญาตให้ส่งฟิลด์อื่นที่ไม่ได้กำหนดไว้
  .strict();

// Schema สำหรับสร้างเมนูอาหารใหม่
// ใช้เงื่อนไขเดียวกับ MenuBaseSchema
export const CreateMenuSchema = MenuBaseSchema;

// Schema สำหรับแก้ไขเมนูอาหารด้วย PATCH
export const UpdateMenuSchema = MenuBaseSchema
  // ทำให้ทุกฟิลด์เป็น optional สามารถแก้ไขเฉพาะบางฟิลด์ได้
  .partial()
  // ตรวจสอบว่าต้องส่งข้อมูลมาอย่างน้อย 1 รายการ
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: 'กรุณาระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 รายการ',
    },
  );

// Schema สำหรับตรวจสอบค่าราคาสูงสุดที่ใช้กรองเมนู
const MaxPriceSchema = z.string()
  // ตรวจสอบว่าต้องเป็นตัวเลขจำนวนเต็มที่ไม่ติดลบ
  .regex(/^\d+$/, 'maxPrice ต้องเป็นจำนวนเต็มที่ไม่ติดลบ')

  // แปลงค่าจากข้อความให้เป็นตัวเลข
  .transform(Number)

  // ตรวจสอบอีกครั้งว่าค่าที่แปลงแล้วเป็นจำนวนเต็มและไม่น้อยกว่า 0
  .pipe(z.number().int().min(0));

// Schema สำหรับกรองเมนูอาหารและแบ่งหน้า
export const QueryMenusSchema = z.object({
  // กรองเมนูตามชื่อร้าน หากไม่ระบุจะไม่กรองร้าน
  shop: z.string().trim().min(1).max(60).optional(),

  // กรองเมนูตามราคาสูงสุด หากไม่ระบุจะไม่กรองราคา
  maxPrice: MaxPriceSchema.optional(),

  // หมายเลขหน้า ต้องเป็นจำนวนเต็มและไม่น้อยกว่า 1
  // แปลงค่าจากข้อความเป็นตัวเลข และกำหนดค่าเริ่มต้นเป็น 1
  page: z.coerce.number().int().min(1).default(1),

  // จำนวนข้อมูลต่อหน้า ต้องอยู่ระหว่าง 1 ถึง 50
  // กำหนดค่าเริ่มต้นเป็น 10
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

// Schema สำหรับค้นหาเมนูอาหารจากคำค้นหา
export const SearchMenusSchema = z.object({
  // คำค้นหาต้องเป็นข้อความ ตัดช่องว่างหัวท้าย และห้ามเป็นค่าว่าง
  q: z.string().trim().min(1, 'กรุณาระบุคำค้นหา'),
});

// สร้าง Type จาก Schema ด้วย z.infer
// เพื่อให้ Controller และ Service นำไปใช้กำหนดรูปแบบข้อมูล

// Type สำหรับข้อมูลที่ใช้สร้างเมนูใหม่
export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;

// Type สำหรับข้อมูลที่ใช้แก้ไขเมนู
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;

// Type สำหรับข้อมูลที่ใช้กรองและแบ่งหน้า
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;

// Type สำหรับข้อมูลที่ใช้ค้นหาเมนู
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;
