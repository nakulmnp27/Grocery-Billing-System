import { Module } from '@nestjs/common';

import { PrismaModule } from 'src/prisma/prisma.module';

import { InvoiceController } from './invoice.controller';
import { InvoiceService } from './invoice.service';
import { InvoiceRepository } from './invoice.repository';
import { InvoiceCalculationService } from './invoice-calculation.service';

@Module({
  imports: [PrismaModule],
  controllers: [InvoiceController],
  providers: [
    InvoiceService,
    InvoiceRepository,
    InvoiceCalculationService,
  ],
  exports: [
    InvoiceService,
  ],
})
export class InvoiceModule {}