export type BillStatus =
  | 'DRAFT'
  | 'COMPLETED';

export type BillStoreSettings = {
  storeName: string;
  gstNumber: string;
  phoneNumber: string;
  address: string;
};

export type BillItem = {
  id: number;
  invoiceId: number;
  productId: number;
  productName: string;
  hsnCode: string;
  purchaseRate: number | string;
  profitPerUnit: number | string;
  sellingRate: number | string;
  unitId: number;
  unitName: string;
  quantity: number | string;
  gstPercentage: number | string;
  taxableAmount: number | string;
  gstTax: number | string;
  lineProfit: number | string;
  totalAmount: number | string;
};

export type Bill = {
  id: number;
  invoiceNumber: string;
  customerId: number | null;
  customerName: string;
  customerMobile: string | null;
  customerAddress: string | null;
  subTotal: number | string;
  totalGst: number | string;
  totalProfit: number | string;
  grandTotal: number | string;
  status: BillStatus;
  createdAt: string;
  updatedAt: string;
  invoiceItems: BillItem[];
};

export type BillsResponse = {
  success: boolean;
  data: Bill[];
};

export type BillFilters = {
  search: string;
  status: string;
  fromDate: Date | null;
  toDate: Date | null;
};
