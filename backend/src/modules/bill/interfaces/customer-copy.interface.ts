export interface CustomerCopyItem {
  productName: string;

  hsnCode: string;

  quantity: number;

  unitName: string;

  sellingRate: number;

  gstPercentage: number;

  gstTax: number;

  totalAmount: number;
}

export interface CustomerCopy {
  invoiceNumber: string;

  customerName: string;

  customerMobile: string | null;

  customerAddress: string | null;

  createdAt: Date;

  items: CustomerCopyItem[];

  subTotal: number;

  totalGst: number;

  grandTotal: number;
}
