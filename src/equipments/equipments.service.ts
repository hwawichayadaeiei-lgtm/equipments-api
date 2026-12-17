
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

import {
  CreateEquipmentSchema,
  type CreateEquipmentDto,
  type UpdateEquipmentDto,
  type QueryEquipmentsDto,
} from './equipments.schema.js';

@Injectable()
export class EquipmentsService {
  constructor(private readonly prisma: PrismaService) {}

  // แปลง Decimal จาก Prisma ให้เป็น number
  private formatEquipment<T extends { pricePerDay: unknown }>(
    equipment: T,
  ) {
    return {
      ...equipment,
      pricePerDay: Number(equipment.pricePerDay),
    };
  }

  // GET /v2/equipments
  async findAll(query: QueryEquipmentsDto) {
    const where = {
      ...(query.category && { category: query.category }),
      ...(query.type && { type: query.type }),
      ...(query.status && { status: query.status }),
    };

    const skip = (query.page - 1) * query.limit;

    const [equipments, total] = await Promise.all([
      this.prisma.equipment.findMany({
        where,
        skip,
        take: query.limit,
        orderBy: { id: 'asc' },
      }),
      this.prisma.equipment.count({ where }),
    ]);

    return {
      data: equipments.map((item) => this.formatEquipment(item)),
      meta: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages: Math.ceil(total / query.limit),
      },
    };
  }

  // GET /v2/equipments/search?q=Canon
  async search(q: string) {
    const keyword = q.trim();

    const equipments = await this.prisma.equipment.findMany({
      where: {
        name: { contains: keyword },
      },
      orderBy: { id: 'asc' },
    });

    return equipments.map((item) => this.formatEquipment(item));
  }

  // GET /v2/equipments/:id
  async findOne(id: number) {
    const equipment = await this.prisma.equipment.findUnique({
      where: { id },
    });

    if (!equipment) {
      throw new NotFoundException(`ไม่พบอุปกรณ์ ID ${id}`);
    }

    return this.formatEquipment(equipment);
  }

  // POST /v2/equipments
  async create(body: CreateEquipmentDto) {
    const equipment = await this.prisma.equipment.create({
      data: body,
    });

    return this.formatEquipment(equipment);
  }

  // PATCH /v2/equipments/:id
  async update(id: number, body: UpdateEquipmentDto) {
    const existing = await this.prisma.equipment.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`ไม่พบอุปกรณ์ ID ${id}`);
    }

    // เลือกเฉพาะฟิลด์ที่อยู่ใน CreateEquipmentSchema
    // ไม่รวม id จากฐานข้อมูล
    const merged = {
      name: existing.name,
      assetCode: existing.assetCode,
      category: existing.category,
      stock: existing.stock,
      type: existing.type,
      status: existing.status,
      pricePerDay: Number(existing.pricePerDay),
      year: existing.year,
      ...body,
    };

    // ตรวจสอบข้อมูลทั้งหมดหลังรวมข้อมูลเดิมกับข้อมูลใหม่
    const result = CreateEquipmentSchema.safeParse(merged);

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field:
          issue.path.length > 0
            ? issue.path.join('.')
            : 'body',
        message: issue.message,
      }));

      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors,
      });
    }

    const equipment = await this.prisma.equipment.update({
      where: { id },
      data: body,
    });

    return this.formatEquipment(equipment);
  }

  // DELETE /v2/equipments/:id
  async remove(id: number): Promise<void> {
    const existing = await this.prisma.equipment.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`ไม่พบอุปกรณ์ ID ${id}`);
    }

    await this.prisma.equipment.delete({
      where: { id },
    });
  }
}
