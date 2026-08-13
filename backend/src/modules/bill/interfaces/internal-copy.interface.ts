export interface InternalCopyItem {
  productName: string;

  hsnCode: string;

  purchaseRate: number;

  profitPerUnit: number;

  sellingRate: number;

  quantity: number;

  unitName: string;

  gstPercentage: number;

  gstTax: number;

  lineProfit: number;

  totalAmount: number;
}

export interface InternalCopy {
  invoiceNumber: string;

  customerName: string;

  customerMobile: string | null;

  customerAddress: string | null;

  createdAt: Date;

  items: InternalCopyItem[];

  subTotal: number;

  totalGst: number;

  totalProfit: number;

  grandTotal: number;
}
