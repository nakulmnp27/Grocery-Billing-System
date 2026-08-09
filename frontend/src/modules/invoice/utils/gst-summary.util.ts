import type {
  GstSummaryRow,
  InvoiceItem,
} from '../invoice.types';

export const calculateGstSummary = (
  items: InvoiceItem[],
): GstSummaryRow[] => {
  const summary = [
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

  items.forEach((item) => {
    const row =
      summary.find(
        (gst) =>
          gst.gstPercentage ===
          item.gstPercentage,
      );

    if (!row) {
      return;
    }

    row.gross +=
      item.taxableAmount;

    row.cgst +=
      item.gstTax / 2;

    row.sgst +=
      item.gstTax / 2;
  });

  return summary;
};