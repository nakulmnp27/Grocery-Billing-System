import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { BillRepository } from './bill.repository';

import { billMessages } from './constants/bill.constant';

@Injectable()
export class BillService {
  constructor(
    private readonly billRepository: BillRepository,
  ) {}

  async getCustomerCopy(id: number) {
    const invoice =
      await this.billRepository.findInvoiceById(id);

    if (!invoice) {
      throw new NotFoundException(
        billMessages.invoiceNotFound,
      );
    }

    return {
      success: true,
      message: billMessages.customerCopyFetched,
      data: {
        invoiceNumber: invoice.invoiceNumber,

        customerName: invoice.customerName,

        customerMobile: invoice.customerMobile,

        createdAt: invoice.createdAt,

        items: invoice.invoiceItems.map((item) => ({
          productName: item.productName,

          hsnCode: item.hsnCode,

          quantity: Number(item.quantity),

          unitName: item.unitName,

          sellingRate: Number(item.sellingRate),

          gstPercentage: Number(item.gstPercentage),

          gstTax: Number(item.gstTax),

          totalAmount: Number(item.totalAmount),
        })),

        subTotal: Number(invoice.subTotal),

        totalGst: Number(invoice.totalGst),

        grandTotal: Number(invoice.grandTotal),
      },
    };
  }

  async getInternalCopy(id: number) {
    const invoice =
      await this.billRepository.findInvoiceById(id);

    if (!invoice) {
      throw new NotFoundException(
        billMessages.invoiceNotFound,
      );
    }

    return {
      success: true,
      message: billMessages.internalCopyFetched,
      data: {
        invoiceNumber: invoice.invoiceNumber,

        customerName: invoice.customerName,

        customerMobile: invoice.customerMobile,

        createdAt: invoice.createdAt,

        items: invoice.invoiceItems.map((item) => ({
          productName: item.productName,

          hsnCode: item.hsnCode,

          purchaseRate: Number(item.purchaseRate),

          profitPerUnit: Number(item.profitPerUnit),

          sellingRate: Number(item.sellingRate),

          quantity: Number(item.quantity),

          unitName: item.unitName,

          gstPercentage: Number(item.gstPercentage),

          gstTax: Number(item.gstTax),

          lineProfit: Number(item.lineProfit),

          totalAmount: Number(item.totalAmount),
        })),

        subTotal: Number(invoice.subTotal),

        totalGst: Number(invoice.totalGst),

        totalProfit: Number(invoice.totalProfit),

        grandTotal: Number(invoice.grandTotal),
      },
    };
  }
}