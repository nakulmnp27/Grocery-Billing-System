export const invoiceMessages = {
  created: 'Invoice created successfully.',
  fetched: 'Invoices fetched successfully.',
  fetchedById: 'Invoice fetched successfully.',

  notFound: 'Invoice not found.',

  customerNotFound: 'Customer not found.',

  productNotFound: 'One or more selected products are invalid.',

  unitNotFound: 'One or more selected units are invalid.',

  invalidProductUnit:
    'Selected unit is not mapped to the product.',

  updated:
    'Draft updated successfully.',
};

export const invoiceCalculationKeys = {
  invoiceNumberLength: 3,
};

export const invoiceDefaults = {
  zero: 0,
};

export const invoiceStatus = {
  draft: 'DRAFT',

  completed: 'COMPLETED',
} as const;