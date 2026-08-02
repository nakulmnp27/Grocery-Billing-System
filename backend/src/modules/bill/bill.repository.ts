import { Injectable } from '@nestjs/common';

import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class BillRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findInvoiceById(id: number) {
    return this.prisma.invoice.findUnique({
      where: {
        id,
      },
      include: {
        invoiceItems: {
          orderBy: {
            id: 'asc',
          },
        },
      },
    });
  }
}