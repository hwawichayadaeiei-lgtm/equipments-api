
import { Injectable, NotFoundException } from '@nestjs/common';

// นำเข้าข้อมูลอุปกรณ์เริ่มต้นจากไฟล์ equipments.data.ts
import { equipments } from './equipments.data.js';
import type { Equipment } from './equipments.data.js';

// นำเข้า Type สำหรับตรวจสอบข้อมูลที่รับเข้ามา
import type {
  CreateEquipmentDto,
  UpdateEquipmentDto,
  QueryEquipmentsDto,
} from './equipments.schema.js';

// กำหนดให้คลาสนี้สามารถนำไปใช้งานผ่านระบบ Dependency Injection ของ NestJS ได้
@Injectable()
export class EquipmentsService {

  // GET /v1/equipments
  // แสดงรายการอุปกรณ์ทั้งหมด สามารถกรองข้อมูลและแบ่งหน้าได้
  findAll(query: QueryEquipmentsDto) {

    // กรองข้อมูลตาม type และ status
    const filtered = equipments.filter((item) => {

      // ตรวจสอบว่า type ตรงกับที่ผู้ใช้ระบุหรือไม่
      // ถ้าไม่ได้ระบุ type จะถือว่าผ่านเงื่อนไข
      const matchType = !query.type || item.type === query.type;

      // ตรวจสอบว่า status ตรงกับที่ผู้ใช้ระบุหรือไม่
      // ถ้าไม่ได้ระบุ status จะถือว่าผ่านเงื่อนไข
      const matchStatus = !query.status || item.status === query.status;

      // ต้องผ่านทั้งสองเงื่อนไข (AND) จึงจะแสดงข้อมูล
      return matchType && matchStatus;
    });

    // คำนวณตำแหน่งเริ่มต้นของข้อมูลตามหมายเลขหน้า
    const start = (query.page - 1) * query.limit;

    // เลือกข้อมูลตามจำนวนที่กำหนดใน limit
    const data = filtered.slice(start, start + query.limit);

    // ส่งข้อมูลพร้อมรายละเอียดการแบ่งหน้ากลับไป
    return {
      data,
      meta: {
        page: query.page, // หน้าปัจจุบัน
        limit: query.limit, // จำนวนข้อมูลต่อหน้า
        total: filtered.length, // จำนวนข้อมูลทั้งหมดหลังกรอง
        totalPages: Math.ceil(filtered.length / query.limit), // จำนวนหน้าทั้งหมด
      },
    };
  }

  // GET /v1/equipments/search?q=Canon
  // ค้นหาอุปกรณ์จากชื่อ โดยไม่สนใจตัวพิมพ์ใหญ่หรือตัวพิมพ์เล็ก
  search(q: string) {

    // ตัดช่องว่างด้านหน้าและด้านหลัง แล้วเปลี่ยนคำค้นหาเป็นตัวพิมพ์เล็ก
    const keyword = q.trim().toLowerCase();

    // ค้นหารายการที่ชื่ออุปกรณ์มีคำค้นหาที่ระบุ
    return equipments.filter((item) =>
      item.name.toLowerCase().includes(keyword),
    );
  }

  // GET /v1/equipments/:id
  // ค้นหาอุปกรณ์จาก ID
  findOne(id: number) {

    // ค้นหาอุปกรณ์ที่มี ID ตรงกับค่าที่ระบุ
    const equipment = equipments.find((item) => item.id === id);

    // ถ้าไม่พบข้อมูล ให้แจ้งข้อผิดพลาด 404 Not Found
    if (!equipment) {
      throw new NotFoundException(`ไม่พบอุปกรณ์ ID ${id}`);
    }

    // ส่งข้อมูลอุปกรณ์ที่ค้นพบกลับไป
    return equipment;
  }

  // POST /v1/equipments
  // เพิ่มอุปกรณ์ใหม่
  create(body: CreateEquipmentDto) {

    // สร้างข้อมูลอุปกรณ์ใหม่ และกำหนด ID ต่อจาก ID สูงสุดที่มีอยู่
    const newEquipment: Equipment = {
      id: Math.max(0, ...equipments.map((item) => item.id)) + 1,
      name: body.name, // ชื่ออุปกรณ์
      type: body.type, // ประเภทอุปกรณ์
      status: body.status, // สถานะอุปกรณ์
      pricePerDay: body.pricePerDay, // ราคาเช่าต่อวัน
      year: body.year, // ปีของอุปกรณ์
    };

    // เพิ่มอุปกรณ์ใหม่ลงใน Array
    equipments.push(newEquipment);

    // ส่งข้อมูลอุปกรณ์ที่เพิ่มแล้วกลับไป
    return newEquipment;
  }

  // PATCH /v1/equipments/:id
  // แก้ไขข้อมูลอุปกรณ์ตาม ID
  update(id: number, body: UpdateEquipmentDto) {

    // ค้นหาอุปกรณ์ก่อนแก้ไข ถ้าไม่พบจะเกิดข้อผิดพลาด 404
    const equipment = this.findOne(id);

    // นำข้อมูลใหม่มาแทนที่เฉพาะฟิลด์ที่ส่งมา
    Object.assign(equipment, body);

    // ส่งข้อมูลหลังแก้ไขกลับไป
    return equipment;
  }

  // DELETE /v1/equipments/:id
  // ลบอุปกรณ์ตาม ID
  remove(id: number): void {

    // ค้นหาอุปกรณ์ที่ต้องการลบก่อน
    const equipment = this.findOne(id);

    // หาตำแหน่งของอุปกรณ์ใน Array
    const index = equipments.indexOf(equipment);

    // ลบข้อมูลออกจาก Array จำนวน 1 รายการ
    equipments.splice(index, 1);
  }
}


