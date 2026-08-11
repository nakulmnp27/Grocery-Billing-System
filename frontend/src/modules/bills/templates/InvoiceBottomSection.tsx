type GstRow = {
  gstPercentage: number;
  taxableAmount: number;
  cgst: number;
  sgst: number;
  totalTax: number;
};

type Props = {
  gstRows: GstRow[];

  subTotal: number;

  totalGst: number;

  grandTotal: number;
};

function InvoiceBottomSection({
  gstRows,
  subTotal,
  totalGst,
  grandTotal,
}: Props) {
  return (
    <div className="bottom-section">
      <div className="gst-section">
        <div className="section-title">
          GST Summary
        </div>

        <table className="invoice-table">
          <thead>
            <tr>
              <th>GST%</th>

              <th>Taxable</th>

              <th>CGST</th>

              <th>SGST</th>

              <th>Tax</th>
            </tr>
          </thead>

          <tbody>
            {gstRows.map(
              (row) => (
                <tr
                  key={
                    row.gstPercentage
                  }
                >
                  <td className="text-center">
                    {
                      row.gstPercentage
                    }
                    %
                  </td>

                  <td className="text-right">
                    ₹
                    {row.taxableAmount.toFixed(
                      2,
                    )}
                  </td>

                  <td className="text-right">
                    ₹
                    {row.cgst.toFixed(
                      2,
                    )}
                  </td>

                  <td className="text-right">
                    ₹
                    {row.sgst.toFixed(
                      2,
                    )}
                  </td>

                  <td className="text-right">
                    ₹
                    {row.totalTax.toFixed(
                      2,
                    )}
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>

      <div className="totals-section">
        <table className="invoice-table">
          <tbody>
            <tr>
              <td>
                Sub Total
              </td>

              <td className="text-right">
                ₹
                {subTotal.toFixed(
                  2,
                )}
              </td>
            </tr>

            <tr>
              <td>
                GST
              </td>

              <td className="text-right">
                ₹
                {totalGst.toFixed(
                  2,
                )}
              </td>
            </tr>

            <tr>
              <td>
                Round Off
              </td>

              <td className="text-right">
                ₹0.00
              </td>
            </tr>

            <tr>
              <td className="text-bold">
                Grand Total
              </td>

              <td className="text-right text-bold">
                ₹
                {grandTotal.toFixed(
                  2,
                )}
              </td>
            </tr>
          </tbody>
        </table>

        <div className="bank-details">
          <div className="text-bold">
            Bank Details
          </div>

          <div>
            Bank :
          </div>

          <div>
            Branch :
          </div>

          <div>
            A/C No :
          </div>

          <div>
            IFSC :
          </div>
        </div>
      </div>
    </div>
  );
}

export default InvoiceBottomSection;