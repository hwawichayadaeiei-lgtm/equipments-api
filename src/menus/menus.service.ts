
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { menus, Menu } from './menus.data.js';
import { CreateMenuSchema } from './menus.schema.js';

import type {
  CreateMenuDto,
  UpdateMenuDto,
  QueryMenusDto,
} from './menus.schema.js';

@Injectable()
export class MenusService {
  // GET /v2/menus
  findAll(query: QueryMenusDto) {
    let result = [...menus];

    // กรองตามหมวดหมู่อาหาร
    if (query.category !== undefined) {
      const category = query.category;

      result = result.filter(
        (menu) => menu.category === category,
      );
    }

    // กรองตามราคาสูงสุด
    if (query.maxPrice !== undefined) {
      const maxPrice = query.maxPrice;

      result = result.filter(
        (menu) => menu.price <= maxPrice,
      );
    }

    const total = result.length;
    const start = (query.page - 1) * query.limit;
    const data = result.slice(start, start + query.limit);

    return {
      data,
      meta: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages: Math.ceil(total / query.limit),
      },
    };
  }

  // GET /v2/menus/search?q=
  search(keyword: string) {
    const q = keyword.toLowerCase();

    return menus.filter(
      (menu) =>
        menu.name.toLowerCase().includes(q) ||
        menu.shop.toLowerCase().includes(q),
    );
  }

  // GET /v2/menus/:id
  findOne(id: number): Menu {
    const menu = menus.find((item) => item.id === id);

    if (!menu) {
      throw new NotFoundException(`ไม่พบเมนู ID ${id}`);
    }

    return menu;
  }

  // POST /v2/menus
  create(data: CreateMenuDto): Menu {
    const nextId = Math.max(0, ...menus.map((item) => item.id)) + 1;

    const newMenu: Menu = {
      id: nextId,
      ...data,
    };

    menus.push(newMenu);

    return newMenu;
  }

  // PATCH /v2/menus/:id
  // ตรวจสอบข้อมูลหลังรวมข้อมูลใหม่กับข้อมูลเดิม
  update(id: number, data: UpdateMenuDto): Menu {
    const menu = this.findOne(id);

    // เลือกเฉพาะข้อมูลเมนู ไม่รวม id
    const menuData = {
      name: menu.name,
      shop: menu.shop,
      category: menu.category,
      price: menu.price,
      spicyLevel: menu.spicyLevel,
    };

    // รวมข้อมูลเดิมกับข้อมูลใหม่ แล้วตรวจสอบด้วย Zod
    const result = CreateMenuSchema.safeParse({
      ...menuData,
      ...data,
    });

    if (!result.success) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join('.') || 'body',
          message: issue.message,
        })),
      });
    }

    // อัปเดตเฉพาะข้อมูล โดยคง id เดิมไว้
    Object.assign(menu, result.data);

    return menu;
  }

  // DELETE /v2/menus/:id
  remove(id: number): void {
    const index = menus.findIndex((menu) => menu.id === id);

    if (index === -1) {
      throw new NotFoundException(`ไม่พบเมนู ID ${id}`);
    }

    menus.splice(index, 1);
  }
}
