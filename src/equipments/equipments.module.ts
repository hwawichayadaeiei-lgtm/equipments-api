
 // นำเข้า Module จาก NestJS เพื่อใช้สร้าง Module
import { Module } from '@nestjs/common';

// นำเข้า Service สำหรับจัดการข้อมูลอุปกรณ์
import { EquipmentsService } from './equipments.service.js';

// นำเข้า Controller สำหรับรับ Request จากผู้ใช้งาน
import { EquipmentsController } from './equipments.controller.js';

// กำหนด Module สำหรับระบบจัดการอุปกรณ์
@Module({
  // ลงทะเบียน Controller เพื่อจัดการเส้นทาง API ของอุปกรณ์
  controllers: [EquipmentsController],

  // ลงทะเบียน Service เพื่อให้ Controller สามารถเรียกใช้งานได้
  providers: [EquipmentsService],
})

// ประกาศคลาส EquipmentsModule เพื่อส่งออกไปให้ AppModule นำไปใช้งาน
export class EquipmentsModule {}
