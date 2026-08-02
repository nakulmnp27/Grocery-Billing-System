import { Module } from '@nestjs/common';

import { PrismaModule } from 'src/prisma/prisma.module';

import { BillController } from './bill.controller';
import { BillService } from './bill.service';
import { BillRepository } from './bill.repository';

@Module({
  imports: [PrismaModule],
  controllers: [BillController],
  providers: [
    BillService,
    BillRepository,
  ],
  exports: [
    BillService,
  ],
})
export class BillModule {}