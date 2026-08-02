export interface InvoiceItemData {
  productId: number;

  productName: string;

  hsnCode: string;

  purchaseRate: number;

  profitPerUnit: number;

  sellingRate: number;

  unitId: number;

  unitName: string;

  quantity: number;

  gstPercentage: number;

  taxableAmount: number;

  gstTax: number;

  lineProfit: number;

  totalAmount: number;
}