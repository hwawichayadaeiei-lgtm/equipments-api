
// นำเข้า Module จาก NestJS เพื่อใช้สร้าง Module
import { Module } from '@nestjs/common';

// นำเข้า Controller สำหรับรับ Request และจัดการเส้นทาง API ของเมนูอาหาร
import { MenusController } from './menus.controller.js';

// นำเข้า Service สำหรับจัดการข้อมูลเมนูอาหาร
import { MenusService } from './menus.service.js';

// กำหนด Module สำหรับระบบจัดการเมนูอาหาร
@Module({

  // ลงทะเบียน Controller เพื่อให้ NestJS รู้จักเส้นทาง API ของเมนูอาหาร
  controllers: [MenusController],

  // ลงทะเบียน Service เพื่อให้ Controller สามารถเรียกใช้งานได้
  providers: [MenusService],
})

// ประกาศคลาส MenusModule เพื่อให้ AppModule นำไปใช้งาน
export class MenusModule {}
