
// นำเข้า Decorator และ Pipe ที่จำเป็นจาก NestJS
import {
  Controller,
  Get,
  Query,
  Param,
  ParseIntPipe,
  Post,
  Patch,
  Body,
  Delete,
  HttpCode,
} from '@nestjs/common';

// นำเข้า Service สำหรับจัดการข้อมูลอุปกรณ์
import { EquipmentsService } from './equipments.service.js';

// นำเข้า Pipe สำหรับตรวจสอบข้อมูลด้วย Zod
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';

// นำเข้า Schema สำหรับตรวจสอบข้อมูลแต่ละประเภท
import {
  CreateEquipmentSchema,
  UpdateEquipmentSchema,
  QueryEquipmentsSchema,
  SearchEquipmentSchema,
} from './equipments.schema.js';

// นำเข้า Type สำหรับกำหนดรูปแบบข้อมูลที่รับเข้ามา
import type {
  CreateEquipmentDto,
  UpdateEquipmentDto,
  QueryEquipmentsDto,
  SearchEquipmentDto,
} from './equipments.schema.js';

// กำหนด Controller ให้จัดการเส้นทาง equipments
// ใช้ API Version 2 ทำให้ URL เริ่มต้นด้วย /v2/equipments
@Controller({
  path: 'equipments',
  version: '2',
})
export class EquipmentsController {

  // เชื่อมต่อกับ EquipmentsService เพื่อเรียกใช้ฟังก์ชันจัดการข้อมูล
  constructor(private readonly equipmentsService: EquipmentsService) {}

  // GET /v2/equipments
  // แสดงรายการอุปกรณ์ทั้งหมด พร้อมกรองข้อมูลและแบ่งหน้า
  @Get()
  findAll(
    // รับ Query Parameters และตรวจสอบด้วย QueryEquipmentsSchema
    @Query(new ZodValidationPipe(QueryEquipmentsSchema))
    query: QueryEquipmentsDto,
  ) {
    // ส่งข้อมูลไปให้ Service ประมวลผลและส่งผลลัพธ์กลับ
    return this.equipmentsService.findAll(query);
  }

  // GET /v2/equipments/search?q=Canon
  // ค้นหาอุปกรณ์จากชื่อ
  @Get('search')
  search(
    // รับคำค้นหา q และตรวจสอบด้วย SearchEquipmentSchema
    @Query(new ZodValidationPipe(SearchEquipmentSchema))
    query: SearchEquipmentDto,
  ) {
    // ส่งคำค้นหาไปให้ Service ค้นหาอุปกรณ์
    return this.equipmentsService.search(query.q);
  }

  // GET /v2/equipments/:id
  // แสดงรายละเอียดอุปกรณ์ตาม ID
  @Get(':id')
  findOne(
    // รับ ID จาก URL และแปลงเป็นจำนวนเต็มด้วย ParseIntPipe
    @Param('id', ParseIntPipe) id: number,
  ) {
    // เรียก Service เพื่อค้นหาอุปกรณ์ตาม ID
    return this.equipmentsService.findOne(id);
  }

  // POST /v2/equipments
  // เพิ่มอุปกรณ์ใหม่
  @Post()
  create(
    // รับข้อมูลจาก Request Body และตรวจสอบด้วย CreateEquipmentSchema
    @Body(new ZodValidationPipe(CreateEquipmentSchema))
    body: CreateEquipmentDto,
  ) {
    // ส่งข้อมูลไปให้ Service เพิ่มอุปกรณ์ใหม่
    return this.equipmentsService.create(body);
  }

  // PATCH /v2/equipments/:id
  // แก้ไขข้อมูลอุปกรณ์ตาม ID
  @Patch(':id')
  update(
    // รับ ID จาก URL และแปลงเป็นจำนวนเต็ม
    @Param('id', ParseIntPipe) id: number,

    // รับข้อมูลที่ต้องการแก้ไขและตรวจสอบด้วย UpdateEquipmentSchema
    @Body(new ZodValidationPipe(UpdateEquipmentSchema))
    body: UpdateEquipmentDto,
  ) {
    // ส่ง ID และข้อมูลที่แก้ไขไปให้ Service
    return this.equipmentsService.update(id, body);
  }

  // DELETE /v2/equipments/:id
  // ลบอุปกรณ์ตาม ID
  @Delete(':id')

  // กำหนดให้เมื่อทำรายการลบสำเร็จ ส่ง HTTP Status 204 No Content
  @HttpCode(204)
  remove(
    // รับ ID จาก URL และแปลงเป็นจำนวนเต็ม
    @Param('id', ParseIntPipe) id: number,
  ) {
    // เรียก Service เพื่อลบอุปกรณ์ตาม ID
    return this.equipmentsService.remove(id);
  }
}
