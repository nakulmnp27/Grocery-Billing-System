import type {
  InvoiceItem,
  InvoiceItemDraft,
} from '../invoice.types';

export const calculateInvoiceItem = (
  item: InvoiceItemDraft,
): InvoiceItem => {
  const purchaseRate = Number(
    item.purchaseRate || 0
  );

  const profitPerUnit = Number(
    item.profitPerUnit || 0
  );

  const quantity = Number(
    item.quantity || 0
  );

  const gstPercentage = Number(
    item.product?.gstPercentage ?? 0,
  );

  const grossSellingRate =
    purchaseRate +
    profitPerUnit;

  const sellingRate =
    grossSellingRate /
    (1 + gstPercentage / 100);

  const gstPerUnit =
    grossSellingRate -
    sellingRate;

  const taxableAmount =
    sellingRate *
    quantity;

  const gstTax =
    gstPerUnit *
    quantity;

  const totalAmount =
    grossSellingRate *
    quantity;

  const lineProfit =
    profitPerUnit *
    quantity;

  return {
    id: `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}`,

    productId:
      item.product?.id ?? 0,

    productName:
      item.product?.name ?? '',

    hsnCode:
      item.product?.hsnCode ?? '',

    unitId:
      item.unit?.id ?? 0,

    unitName:
      item.unit?.name ?? '',

    quantity,

    purchaseRate,

    profitPerUnit,

    sellingRate,

    gstPercentage,

    taxableAmount,

    gstTax,

    lineProfit,

    totalAmount,
  };
};