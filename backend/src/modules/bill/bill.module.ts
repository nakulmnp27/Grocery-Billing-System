import { Module } from '@nestjs/common';

import { PrismaModule } from 'src/prisma/prisma.module';
import { SettingsModule } from '../settings/settings.module';

import { BillController } from './bill.controller';
import { BillService } from './bill.service';
import { BillRepository } from './bill.repository';

@Module({
  imports: [
    PrismaModule,
    SettingsModule,
  ],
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
