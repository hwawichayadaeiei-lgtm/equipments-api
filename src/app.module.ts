import { Module } from '@nestjs/common';

import { BooksModule } from './books/books.module.js';
import { EquipmentsModule } from './equipments/equipments.module.js';
import { MenusModule } from './menus/menus.module.js';
import { BookingsModule } from './bookings/bookings.module.js';
import { PrismaModule } from './prisma/prisma.module.js';

import { ParseIntTestController } from './parse-int-test.controller.js';
import { DefaultValueTestController } from './default-value-test.controller.js';
import { ValidationTestController } from './validation-test.controller.js';

@Module({
  imports: [
    PrismaModule,
    BooksModule,
    EquipmentsModule,
    MenusModule,
    BookingsModule,
  ],
  controllers: [
    ParseIntTestController,
    DefaultValueTestController,
    ValidationTestController,
  ],
})
export class AppModule {}
