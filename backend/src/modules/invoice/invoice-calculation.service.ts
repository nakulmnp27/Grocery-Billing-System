import { Injectable } from '@nestjs/common';

import { InvoiceItemData } from './invoice-item.interface';

@Injectable()
export class InvoiceCalculationService {
  calculate(
    items: {
      productId: number;
      productName: string;
      hsnCode: string;

      purchaseRate: number;
      profitPerUnit: number;

      unitId: number;
      unitName: string;

      quantity: number;

      gstPercentage: number;
    }[],
  ) {
    const invoiceItems: InvoiceItemData[] = [];

    let subTotal = 0;
    let totalGst = 0;
    let totalProfit = 0;
    let grandTotal = 0;

    for (const item of items) {
      const sellingRate =
        item.purchaseRate + item.profitPerUnit;

      const taxableAmount =
        item.quantity * sellingRate;

      const gstTax =
        (taxableAmount * item.gstPercentage) / 100;

      const lineProfit =
        item.quantity * item.profitPerUnit;

      const totalAmount =
        taxableAmount + gstTax;

      subTotal += taxableAmount;
      totalGst += gstTax;
      totalProfit += lineProfit;
      grandTotal += totalAmount;

      invoiceItems.push({
        productId: item.productId,

        productName: item.productName,

        hsnCode: item.hsnCode,

        purchaseRate: item.purchaseRate,

        profitPerUnit: item.profitPerUnit,

        sellingRate,

        unitId: item.unitId,

        unitName: item.unitName,

        quantity: item.quantity,

        gstPercentage: item.gstPercentage,

        taxableAmount,

        gstTax,

        lineProfit,

        totalAmount,
      });
    }

    return {
      invoiceItems,
      subTotal,
      totalGst,
      totalProfit,
      grandTotal,
    };
  }
}