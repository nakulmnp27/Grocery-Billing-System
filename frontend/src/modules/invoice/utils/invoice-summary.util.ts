import type {
  InvoiceItem,
  InvoiceSummary,
} from '../invoice.types';

export const calculateInvoiceSummary = (
  items: InvoiceItem[],
): InvoiceSummary => {
  const taxableAmount =
    items.reduce(
      (sum, item) =>
        sum +
        item.taxableAmount,
      0,
    );

  const totalProfit =
    items.reduce(
      (sum, item) =>
        sum +
        item.lineProfit,
      0,
    );

  const totalGst =
    items.reduce(
      (sum, item) =>
        sum +
        item.gstTax,
      0,
    );

  const cgst =
    totalGst / 2;

  const sgst =
    totalGst / 2;

  const grandTotal =
    taxableAmount +
    totalGst;

  const roundedTotal =
    Math.round(
      grandTotal,
    );

  return {
    taxableAmount,

    totalProfit,

    totalGst,

    cgst,

    sgst,

    roundOff:
      roundedTotal -
      grandTotal,

    grandTotal:
      roundedTotal,
  };
};