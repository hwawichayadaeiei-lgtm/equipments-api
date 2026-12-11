import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { MenusService } from './menus.service.js';

// นำเข้า Schema สำหรับตรวจสอบข้อมูล
import {
  CreateMenuSchema,
  UpdateMenuSchema,
  QueryMenusSchema,
  SearchMenusSchema,
} from './menus.schema.js';

// นำเข้า Type แยกต่างหากตามข้อกำหนดของ TypeScript
import type {
  CreateMenuDto,
  UpdateMenuDto,
  QueryMenusDto,
  SearchMenusDto,
} from './menus.schema.js';

@Controller({ path: 'menus', version: '2' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  // GET /v2/menus รองรับการกรองร้านค้าและราคาสูงสุด
  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryMenusSchema))
    query: QueryMenusDto,
  ) {
    return this.menusService.findAll(query);
  }

  // GET /v2/menus/search?q= ค้นหาชื่ออาหารและชื่อร้าน
  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchMenusSchema))
    query: SearchMenusDto,
  ) {
    return this.menusService.search(query.q);
  }

  // GET /v2/menus/:id ค้นหาเมนูตาม ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  // POST /v2/menus เพิ่มเมนูใหม่
  @Post()
  create(
    @Body(new ZodValidationPipe(CreateMenuSchema))
    body: CreateMenuDto,
  ) {
    return this.menusService.create(body);
  }

  // PATCH /v2/menus/:id แก้ไขข้อมูลเมนู
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateMenuSchema))
    body: UpdateMenuDto,
  ) {
    return this.menusService.update(id, body);
  }

  // DELETE /v2/menus/:id ลบเมนูและตอบกลับสถานะ 204
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number) {
    this.menusService.remove(id);
  }
}
