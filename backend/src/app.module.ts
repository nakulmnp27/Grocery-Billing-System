import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { PrismaModule } from './prisma/prisma.module';

import { HealthModule } from './modules/health/health.module';
import { SettingsModule } from './modules/settings/settings.module';
import { UnitsModule } from './modules/units/units.module';
import { ProductsModule } from './modules/products/products.module';
import { InvoiceModule } from './modules/invoice/invoice.module';
import { CustomerModule } from './modules/customers/customer.module';
import { BillModule } from './modules/bill/bill.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    HealthModule,
    SettingsModule,
    UnitsModule,
    ProductsModule,
    CustomerModule,
    InvoiceModule,
    BillModule,
  ],
})
export class AppModule {}