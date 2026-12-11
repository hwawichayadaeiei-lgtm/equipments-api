
import { Injectable, NotFoundException } from '@nestjs/common';

// นำเข้าข้อมูลเมนูอาหารและ Interface Menu
import { menus, Menu } from './menus.data.js';

// นำเข้า Type สำหรับกำหนดรูปแบบข้อมูลที่รับเข้ามา
import {
  CreateMenuDto,
  UpdateMenuDto,
  QueryMenusDto,
} from './menus.schema.js';

// กำหนดให้คลาสนี้สามารถใช้งานผ่านระบบ Dependency Injection ของ NestJS ได้
@Injectable()
export class MenusService {

  // GET /v2/menus
  // แสดงรายการเมนูทั้งหมด พร้อมกรองข้อมูลและแบ่งหน้า
  findAll(query: QueryMenusDto) {

    // สร้าง Array ใหม่จากข้อมูลเมนูทั้งหมด เพื่อใช้กรองข้อมูล
    // โดยไม่แก้ไข Array ต้นฉบับในขั้นตอนกรอง
    let result = [...menus];

    // ตรวจสอบว่าผู้ใช้ระบุชื่อร้านที่ต้องการกรองหรือไม่
    if (query.shop) {

      // กรองเฉพาะเมนูที่มาจากร้านที่ระบุ
      // ใช้ toLowerCase() เพื่อไม่สนใจตัวพิมพ์ใหญ่และตัวพิมพ์เล็ก
      result = result.filter(
        (menu) => menu.shop.toLowerCase() === query.shop!.toLowerCase(),
      );
    }

    // ตรวจสอบว่าผู้ใช้ระบุราคาสูงสุดหรือไม่
    if (query.maxPrice !== undefined) {

      // กรองเฉพาะเมนูที่มีราคาน้อยกว่าหรือเท่ากับราคาที่กำหนด
      result = result.filter((menu) => menu.price <= query.maxPrice!);
    }

    // นับจำนวนเมนูทั้งหมดหลังจากกรองข้อมูลแล้ว
    const total = result.length;

    // คำนวณตำแหน่งเริ่มต้นของข้อมูลตามหมายเลขหน้า
    const start = (query.page - 1) * query.limit;

    // เลือกข้อมูลตามจำนวนที่กำหนดใน limit
    const data = result.slice(start, start + query.limit);

    // ส่งข้อมูลเมนูพร้อมรายละเอียดการแบ่งหน้ากลับไป
    return {
      data,
      meta: {
        page: query.page, // หน้าปัจจุบัน
        limit: query.limit, // จำนวนข้อมูลต่อหน้า
        total, // จำนวนข้อมูลทั้งหมดหลังกรอง
        totalPages: Math.ceil(total / query.limit), // จำนวนหน้าทั้งหมด
      },
    };
  }

  // GET /v2/menus/search?q=ข้าว
  // ค้นหาเมนูจากชื่ออาหารหรือชื่อร้าน
  search(keyword: string) {

    // แปลงคำค้นหาเป็นตัวพิมพ์เล็กเพื่อให้ค้นหาได้โดยไม่สนใจตัวพิมพ์
    const q = keyword.toLowerCase();

    // ค้นหาเมนูที่ชื่ออาหารหรือชื่อร้านมีคำค้นหาที่ระบุ
    return menus.filter(
      (menu) =>
        menu.name.toLowerCase().includes(q) ||
        menu.shop.toLowerCase().includes(q),
    );
  }

  // GET /v2/menus/:id
  // ค้นหาเมนูอาหารตาม ID
  findOne(id: number): Menu {

    // ค้นหาเมนูที่มี ID ตรงกับค่าที่ระบุ
    const menu = menus.find((item) => item.id === id);

    // หากไม่พบเมนู ให้แจ้งข้อผิดพลาด 404 Not Found
    if (!menu) {
      throw new NotFoundException(`ไม่พบเมนู ID ${id}`);
    }

    // ส่งข้อมูลเมนูที่ค้นพบกลับไป
    return menu;
  }

  // POST /v2/menus
  // เพิ่มเมนูอาหารใหม่
  create(data: CreateMenuDto): Menu {

    // คำนวณ ID ใหม่ โดยนำ ID สูงสุดที่มีอยู่มาบวก 1
    const nextId = Math.max(0, ...menus.map((menu) => menu.id)) + 1;

    // สร้าง Object เมนูใหม่ พร้อมกำหนด ID
    // และนำข้อมูลที่ได้รับจากผู้ใช้มาใส่ใน Object
    const newMenu: Menu = {
      id: nextId,
      ...data,
    };

    // เพิ่มเมนูใหม่ลงใน Array
    menus.push(newMenu);

    // ส่งข้อมูลเมนูที่เพิ่มแล้วกลับไป
    return newMenu;
  }

  // PATCH /v2/menus/:id
  // แก้ไขข้อมูลเมนูตาม ID
  update(id: number, data: UpdateMenuDto): Menu {

    // ค้นหาเมนูที่ต้องการแก้ไข หากไม่พบจะเกิดข้อผิดพลาด 404
    const menu = this.findOne(id);

    // นำข้อมูลใหม่มาแก้ไขเฉพาะฟิลด์ที่ส่งมา
    Object.assign(menu, data);

    // ส่งข้อมูลหลังแก้ไขกลับไป
    return menu;
  }

  // DELETE /v2/menus/:id
  // ลบเมนูอาหารตาม ID
  remove(id: number): void {

    // ค้นหาตำแหน่งของเมนูที่ต้องการลบใน Array
    const index = menus.findIndex((menu) => menu.id === id);

    // หากไม่พบเมนู จะได้ index เท่ากับ -1
    // จึงแจ้งข้อผิดพลาด 404 Not Found
    if (index === -1) {
      throw new NotFoundException(`ไม่พบเมนู ID ${id}`);
    }

    // ลบเมนูออกจาก Array จำนวน 1 รายการ ตามตำแหน่งที่ค้นพบ
    menus.splice(index, 1);
  }
}
