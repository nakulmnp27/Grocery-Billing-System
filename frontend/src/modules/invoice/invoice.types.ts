import type { ApiResponse } from '../../common/types/api.types';

import type { Customer } from '../customers/customers.types';
import type { Product } from '../products/products.types';
import type { Unit } from '../units/units.types';

export type InvoiceItemDraft = {
  product: Product | null;

  unit: Unit | null;

  purchaseRate: number | '';
  profitPerUnit: number | '';
  quantity: number | '';
};

export type InvoiceItem = {
  id: string;

  productId: number;

  productName: string;

  hsnCode: string;

  unitId: number;

  unitName: string;

  quantity: number;

  purchaseRate: number;

  profitPerUnit: number;

  sellingRate: number;

  gstPercentage: number;

  taxableAmount: number;

  gstTax: number;

  lineProfit: number;

  totalAmount: number;
};

export type GstSummaryRow = {
  gstPercentage: number;

  gross: number;

  cgst: number;

  sgst: number;
};

export type InvoiceSummary = {
  taxableAmount: number;

  totalProfit: number;

  cgst: number;

  sgst: number;

  totalGst: number;

  roundOff: number;

  grandTotal: number;
};

export type InvoiceStatus {
  DRAFT = 'DRAFT',

  COMPLETED = 'COMPLETED',
}

export type CreateInvoice = {
  customerId?: number;

//   customerName: string;

//   customerMobile?: string;
status: InvoiceStatus;
  items: {
    productId: number;

    unitId: number;

    quantity: number;

    purchaseRate: number;

    profitPerUnit: number;
  }[];
};

export type InvoiceResponse =
  ApiResponse<any>;

export type CustomersDropdownResponse =
  ApiResponse<Customer[]>;

export type ProductsDropdownResponse =
  ApiResponse<Product[]>;

export type UnitsDropdownResponse =
  ApiResponse<Unit[]>;