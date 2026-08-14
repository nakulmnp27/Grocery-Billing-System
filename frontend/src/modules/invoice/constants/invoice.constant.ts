export const INVOICE_API = {
  GET_CUSTOMERS: '/customers',

  GET_PRODUCTS: '/products',

  CREATE: '/invoices',

  GET_ALL: '/invoices',

  GET_BY_ID: '/invoices',

  GET_DRAFT: '/invoices/draft',

  GET_EDIT_DRAFT:
  '/invoices/edit-draft',
};

export const GST_OPTIONS = [
  0,
  5,
  12,
  18,
];

export const INVOICE_MESSAGES = {
  FETCH_ERROR:
    'Failed to load invoice data.',

  CREATE_SUCCESS:
    'Invoice generated successfully.',

  CREATE_ERROR:
    'Failed to generate invoice.',

  PRODUCT_REQUIRED:
    'Please select a product.',

  UNIT_REQUIRED:
    'Please select a unit.',

  QUANTITY_REQUIRED:
    'Quantity is required.',

  PURCHASE_RATE_REQUIRED:
    'Purchase rate is required.',

  PROFIT_REQUIRED:
    'Profit per unit is required.',

  CUSTOMER_REQUIRED:
    'Please select a customer.',

  ITEM_REQUIRED:
    'Please add at least one item.',

      DRAFT_SUCCESS:
    'Draft saved successfully.',

  DRAFT_ERROR:
    'Unable to save draft.',

    DRAFT_LOADED:
  'Draft loaded successfully.',
};

export const DEFAULT_INVOICE_SUMMARY = {
  taxableAmount: 0,

  totalProfit: 0,

  cgst: 0,

  sgst: 0,

  totalGst: 0,

  roundOff: 0,

  grandTotal: 0,
};

export const DEFAULT_GST_SUMMARY = [
  {
    gstPercentage: 0,
    gross: 0,
    cgst: 0,
    sgst: 0,
  },
  {
    gstPercentage: 5,
    gross: 0,
    cgst: 0,
    sgst: 0,
  },
  {
    gstPercentage: 12,
    gross: 0,
    cgst: 0,
    sgst: 0,
  },
  {
    gstPercentage: 18,
    gross: 0,
    cgst: 0,
    sgst: 0,
  },
];

export const INVOICE_STATUS = {
  DRAFT: 'DRAFT',

  COMPLETED: 'COMPLETED',
} as const;