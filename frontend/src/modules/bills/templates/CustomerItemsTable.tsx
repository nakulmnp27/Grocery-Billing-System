type Item = {
  id: number;

  productName: string;

  hsnCode: string;

  quantity: number;

  unitName: string;

  sellingRate: number;

  gstPercentage: number;

  gstTax: number;

  totalAmount: number;
};

type Props = {
  items: Item[];
};

function CustomerItemsTable({
  items,
}: Props) {
  const formatGstTax = (
    item: Item,
  ) => {
    const taxableAmount =
      Number(item.quantity) *
      Number(item.sellingRate);

    return (
      Number(item.totalAmount) -
      taxableAmount
    ).toFixed(3);
  };

  return (
    <table className="invoice-table section">
      <thead>
        <tr>
          <th style={{ width: '6%' }}>
            S.No
          </th>

          <th style={{ width: '30%' }}>
            Product
          </th>

          <th style={{ width: '10%' }}>
            HSN
          </th>

          <th style={{ width: '8%' }}>
            Qty
          </th>

          <th style={{ width: '10%' }}>
            Unit
          </th>

          <th style={{ width: '12%' }}>
            Rate
          </th>

          <th style={{ width: '8%' }}>
            GST %
          </th>

          <th style={{ width: '12%' }}>
            GST Tax
          </th>

          <th style={{ width: '14%' }}>
            Amount
          </th>
        </tr>
      </thead>

      <tbody>
        {items.map(
          (
            item,
            index,
          ) => (
            <tr key={item.id}>
              <td className="text-center">
                {index + 1}
              </td>

              <td>
                {item.productName}
              </td>

              <td className="text-center">
                {item.hsnCode}
              </td>

              <td className="text-right">
                {item.quantity}
              </td>

              <td className="text-center">
                {item.unitName}
              </td>

              <td className="text-right">
                ₹
                {item.sellingRate.toFixed(
                    3,
                )}
              </td>

              <td className="text-center">
                {item.gstPercentage}%
              </td>

              <td className="text-right">
                ₹
                {formatGstTax(item)}
              </td>

              <td className="text-right text-bold">
                ₹
                {item.totalAmount.toFixed(
                    3,
                )}
              </td>
            </tr>
          ),
        )}
      </tbody>
    </table>
  );
}

export default CustomerItemsTable;