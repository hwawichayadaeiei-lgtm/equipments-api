import {
  PipeTransform,
  Injectable,
  BadRequestException,
} from '@nestjs/common';

import type { ZodSchema } from 'zod';

// กำหนดให้คลาสนี้สามารถใช้งานร่วมกับระบบ Dependency Injection ของ NestJS
@Injectable()
export class ZodValidationPipe implements PipeTransform {

  // รับ Zod Schema ที่ต้องการใช้ตรวจสอบข้อมูล
  constructor(private readonly schema: ZodSchema) {}

  // รับข้อมูลจาก Request เพื่อนำมาตรวจสอบก่อนส่งไปยัง Controller
  transform(value: unknown) {

    
    // ตรวจสอบข้อมูลว่าตรงตามเงื่อนไขของ Zod Schema หรือไม่
    const result = this.schema.safeParse(value);

    // ตรวจสอบกรณีที่ข้อมูลไม่ผ่านเงื่อนไข
    if (!result.success) {

      // รวบรวมชื่อ Field และข้อความแจ้งเตือนของข้อมูลที่ผิดพลาด
      const errors = result.error.issues.map((issue) => ({
        field:
          issue.path.length > 0
            ? issue.path.join('.')
            : 'body',
        message: issue.message,
      }));

      // ส่ง HTTP 400 Bad Request พร้อมรายละเอียดข้อผิดพลาดกลับไป
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors,
      });
    }

    // ส่งคืนข้อมูลที่ผ่านการตรวจสอบแล้วไปยัง Controller
    return result.data;
  }
}
