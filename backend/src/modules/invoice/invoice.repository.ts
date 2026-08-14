import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { InvoiceItemData } from './invoice-item.interface';
import {
  invoiceCalculationKeys,
  invoiceStatus,
} from './constants/invoice.constant';
import { GetInvoicesDto } from './dto/get-invoices.dto';

@Injectable()
export class InvoiceRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findAll(
    query: GetInvoicesDto,
  ) {
    const where: any = {};

    if (query.status) {
      where.status = query.status;
    }

    if (query.search) {
      where.OR = [
        {
          invoiceNumber: {
            contains: query.search,
            mode: 'insensitive',
          },
        },
        {
          customerName: {
            contains: query.search,
            mode: 'insensitive',
          },
        },
      ];
    }

    if (
      query.fromDate ||
      query.toDate
    ) {
      where.createdAt = {};

      if (query.fromDate) {
        where.createdAt.gte =
          new Date(query.fromDate);
      }

      if (query.toDate) {
        const toDate =
          new Date(query.toDate);

        toDate.setHours(
          23,
          59,
          59,
          999,
        );

        where.createdAt.lte =
          toDate;
      }
    }

    return this.prisma.invoice.findMany({
      where,
      include: {
        invoiceItems: {
          orderBy: {
            id: 'asc',
          },
        },
      },
      orderBy: {
        id: 'desc',
      },
    });
  }

  async findById(id: number) {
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
        parentInvoice: {
          select: {
            id: true,
            invoiceNumber: true,
          },
        },
      },
    });
  }

  async findDraftByCustomerId(
    customerId: number,
  ) {
    return this.prisma.invoice.findFirst({
      where: {
        customerId,
        parentInvoiceId: null,
        status: invoiceStatus.draft,
      },
      include: {
        invoiceItems: {
          orderBy: {
            id: 'asc',
          },
          include: {
            product: {
              include: {
                productUnits: {
                  include: {
                    unit: true,
                  },
                },
              },
            },
            unit: true,
          },
        },
      },
    });
  }

  async findDraftByParentInvoiceId(
    parentInvoiceId: number,
  ) {
    return this.prisma.invoice.findFirst({
      where: {
        parentInvoiceId,
        status: invoiceStatus.draft,
      },
      include: {
        invoiceItems: {
          orderBy: {
            id: 'asc',
          },
          include: {
            product: {
              include: {
                productUnits: {
                  include: {
                    unit: true,
                  },
                },
              },
            },
            unit: true,
          },
        },
      },
    });
  }

  async updateDraft(
    invoiceId: number,
    customerName: string,
    customerMobile: string | null,
    customerAddress: string | null,
    subTotal: number,
    totalGst: number,
    totalProfit: number,
    grandTotal: number,
    invoiceItems: InvoiceItemData[],
  ) {
    return this.prisma.$transaction(
      async (tx) => {
        await tx.invoice.update({
          where: {
            id: invoiceId,
          },
          data: {
            customerName,
            customerMobile,
            customerAddress,
            subTotal,
            totalGst,
            totalProfit,
            grandTotal,
          },
        });

        await tx.invoiceItem.deleteMany({
          where: {
            invoiceId,
          },
        });

        await tx.invoiceItem.createMany({
          data: invoiceItems.map(
            (item) => ({
              invoiceId,

              productId:
                item.productId,

              productName:
                item.productName,

              hsnCode:
                item.hsnCode,

              purchaseRate:
                item.purchaseRate,

              profitPerUnit:
                item.profitPerUnit,

              sellingRate:
                item.sellingRate,

              unitId:
                item.unitId,

              unitName:
                item.unitName,

              quantity:
                item.quantity,

              gstPercentage:
                item.gstPercentage,

              taxableAmount:
                item.taxableAmount,

              gstTax:
                item.gstTax,

              lineProfit:
                item.lineProfit,

              totalAmount:
                item.totalAmount,
            }),
          ),
        });

        return tx.invoice.findUnique({
          where: {
            id: invoiceId,
          },
          include: {
            invoiceItems: {
              orderBy: {
                id: 'asc',
              },
            },
          },
        });
      },
    );
  }

  async findCustomerById(
    id: number,
  ) {
    return this.prisma.customer.findFirst({
      where: {
        id,
        isActive: true,
      },
    });
  }

  async findProductsByIds(
    productIds: number[],
  ) {
    return this.prisma.product.findMany({
      where: {
        id: {
          in: productIds,
        },
        isActive: true,
      },
    });
  }

  async findUnitsByIds(
    unitIds: number[],
  ) {
    return this.prisma.unit.findMany({
      where: {
        id: {
          in: unitIds,
        },
        isActive: true,
      },
    });
  }

  async findProductUnits(
    productIds: number[],
  ) {
    return this.prisma.productUnit.findMany({
      where: {
        productId: {
          in: productIds,
        },
      },
    });
  }

  async create(
    createInvoiceDto: CreateInvoiceDto,
    customerName: string,
    customerMobile: string | null,
    customerAddress: string | null,
    subTotal: number,
    totalGst: number,
    totalProfit: number,
    grandTotal: number,
    invoiceItems: InvoiceItemData[],
  ) {
    const invoiceId =
      await this.prisma.$transaction(
        async (tx) => {
          const invoice =
            await tx.invoice.create({
              data: {
                customerId:
                  createInvoiceDto.customerId,

                parentInvoiceId:
                  createInvoiceDto.parentInvoiceId,

                customerName,

                customerMobile,

                customerAddress,

                subTotal,

                totalGst,

                totalProfit,

                grandTotal,

                status:
                  createInvoiceDto.status,

                invoiceNumber: '',
              },
            });

          const invoiceNumber =
            invoice.id
              .toString()
              .padStart(
                invoiceCalculationKeys.invoiceNumberLength,
                '0',
              );

          await tx.invoice.update({
            where: {
              id: invoice.id,
            },
            data: {
              invoiceNumber,
            },
          });

          await tx.invoiceItem.createMany({
            data: invoiceItems.map(
              (item) => ({
                invoiceId: invoice.id,

                productId:
                  item.productId,

                productName:
                  item.productName,

                hsnCode:
                  item.hsnCode,

                purchaseRate:
                  item.purchaseRate,

                profitPerUnit:
                  item.profitPerUnit,

                sellingRate:
                  item.sellingRate,

                unitId:
                  item.unitId,

                unitName:
                  item.unitName,

                quantity:
                  item.quantity,

                gstPercentage:
                  item.gstPercentage,

                taxableAmount:
                  item.taxableAmount,

                gstTax:
                  item.gstTax,

                lineProfit:
                  item.lineProfit,

                totalAmount:
                  item.totalAmount,
              }),
            ),
          });

          if (
            createInvoiceDto.status ===
            invoiceStatus.completed
          ) {
            if (
              createInvoiceDto.parentInvoiceId
            ) {
              await tx.invoiceItem.deleteMany({
                where: {
                  invoiceId: {
                    not: invoice.id,
                  },
                  invoice: {
                    id:
                      createInvoiceDto.parentInvoiceId,
                    status:
                      invoiceStatus.draft,
                  },
                },
              });

              const editDraft =
                await tx.invoice.findFirst({
                  where: {
                    parentInvoiceId:
                      createInvoiceDto.parentInvoiceId,
                    status:
                      invoiceStatus.draft,
                  },
                  select: {
                    id: true,
                  },
                });

              if (editDraft) {
                await tx.invoiceItem.deleteMany({
                  where: {
                    invoiceId: editDraft.id,
                  },
                });

                await tx.invoice.delete({
                  where: {
                    id: editDraft.id,
                  },
                });
              }
            } else if (
              createInvoiceDto.customerId
            ) {
              const drafts =
                await tx.invoice.findMany({
                  where: {
                    customerId:
                      createInvoiceDto.customerId,
                    parentInvoiceId: null,
                    status:
                      invoiceStatus.draft,
                  },
                  select: {
                    id: true,
                  },
                });

              const draftIds =
                drafts.map(
                  (draft) => draft.id,
                );

              if (
                draftIds.length > 0
              ) {
                await tx.invoiceItem.deleteMany({
                  where: {
                    invoiceId: {
                      in: draftIds,
                    },
                  },
                });

                await tx.invoice.deleteMany({
                  where: {
                    id: {
                      in: draftIds,
                    },
                  },
                });
              }
            }
          }

          return invoice.id;
        },
        {
          timeout: 30000,
        },
      );

    return this.prisma.invoice.findUnique({
      where: {
        id: invoiceId,
      },
      include: {
        invoiceItems: {
          orderBy: {
            id: 'asc',
          },
        },
        parentInvoice: {
          select: {
            id: true,
            invoiceNumber: true,
          },
        },
      },
    });
  }
}