import './internalInvoice.css';

import type { Bill } from '../bill.types';

type Props = {
  invoice: Bill;
};

function InternalInvoiceTemplate({
  invoice,
}: Props) {
  const formatDate = (
    value: string,
  ) => {
    return new Date(
      value,
    ).toLocaleDateString('en-IN');
  };

  const formatAmount = (
    value: number | string,
  ) => {
    return Number(value).toFixed(3);
  };

  return (
    <div className="internal-invoice-page">
      <div className="internal-invoice-header">
        <div className="internal-top-row">
          <span>
            GSTIN : 33ABCDE1234F1Z5
          </span>

          <span>
            Mobile : 9677377161 / 9842555464
          </span>
        </div>

        <div className="internal-shop-details">
          <h1>
            SRI AMMAN STORES
          </h1>

          <p>
            45a, Cutchery Street, Ram Nagar,
          </p>

          <p>
            Gobichettipalayam - 638452
          </p>

          <p>
            Erode(dt)
          </p>
        </div>

        <div className="internal-bill-row">
          <span>
            Bill No : {invoice.invoiceNumber}
          </span>

          <strong>
            INTERNAL COPY
          </strong>

          <span>
            Date : {formatDate(
              invoice.createdAt,
            )}
          </span>
        </div>
      </div>

      <div className="internal-customer-section">
        <strong>
          CUSTOMER DETAILS
        </strong>

        <div>
          {invoice.customerName}
        </div>

        {invoice.customerMobile && (
          <div>
            {invoice.customerMobile}
          </div>
        )}
      </div>

      <div className="internal-items-section">
        <table className="internal-items-table">
          <thead>
            <tr>
              <th>
                S.No
              </th>

              <th>
                Product
              </th>

              <th>
                HSN
              </th>

              <th>
                Purchase Rate
              </th>

              <th>
                Profit / Unit
              </th>

              <th>
                Rate
              </th>

              <th>
                GST %
              </th>

              <th>
                GST Tax
              </th>

              <th>
                Row Profit
              </th>

              <th>
                Amount
              </th>
            </tr>
          </thead>

          <tbody>
            {invoice.invoiceItems.map(
              (item, index) => (
                <tr key={item.id}>
                  <td>
                    {index + 1}
                  </td>

                  <td className="internal-product-cell">
                    <strong>
                      {item.productName}
                    </strong>

                    <span>
                      {Number(
                        item.quantity,
                      )}{' '}
                      {item.unitName}
                    </span>
                  </td>

                  <td>
                    {item.hsnCode}
                  </td>

                  <td>
                    ₹
                    {formatAmount(
                      item.purchaseRate,
                    )}
                  </td>

                  <td>
                    ₹
                    {formatAmount(
                      item.profitPerUnit,
                    )}
                  </td>

                  <td>
                    ₹
                    {formatAmount(
                      item.sellingRate,
                    )}
                  </td>

                  <td>
                    {Number(
                      item.gstPercentage,
                    )}
                    %
                  </td>

                  <td>
                    ₹
                    {formatAmount(
                      item.gstTax,
                    )}
                  </td>

                  <td>
                    ₹
                    {formatAmount(
                      item.lineProfit,
                    )}
                  </td>

                  <td>
                    ₹
                    {formatAmount(
                      item.totalAmount,
                    )}
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>

      <div className="internal-bottom-section">
        <div className="internal-gst-section">
          <table>
            <thead>
              <tr>
                <th>
                  GST %
                </th>

                <th>
                  Gross
                </th>

                <th>
                  CGST
                </th>

                <th>
                  SGST
                </th>
              </tr>
            </thead>

            <tbody>
              {[0, 5, 12, 18].map(
                (gstRate) => {
                  const items =
                    invoice.invoiceItems.filter(
                      (item) =>
                        Number(
                          item.gstPercentage,
                        ) === gstRate,
                    );

                  const gross =
                    items.reduce(
                      (
                        total,
                        item,
                      ) =>
                        total +
                        Number(
                          item.taxableAmount,
                        ),
                      0,
                    );

                  const gst =
                    items.reduce(
                      (
                        total,
                        item,
                      ) =>
                        total +
                        Number(
                          item.gstTax,
                        ),
                      0,
                    );

                  return (
                    <tr key={gstRate}>
                      <td>
                        {gstRate}
                      </td>

                      <td>
                        {gross.toFixed(3)}
                      </td>

                      <td>
                        {(gst / 2).toFixed(3)}
                      </td>

                      <td>
                        {(gst / 2).toFixed(3)}
                      </td>
                    </tr>
                  );
                },
              )}
            </tbody>
          </table>
        </div>

        <div className="internal-bank-section">
          <strong>
            Bank Payment Through
          </strong>

          <p>
            Bank : HDFC BANK
          </p>

          <p>
            Branch : GOBICHETTIPALAYAM
          </p>

          <p>
            A/c No : 50100161756623
          </p>

          <p>
            IFSC Code : HDFC0001984
          </p>
        </div>

        <div className="internal-tax-section">
          <div>
            <span>
              CGST
            </span>

            <strong>
              ₹
              {(
                Number(invoice.totalGst) / 2
              ).toFixed(3)}
            </strong>
          </div>

          <div>
            <span>
              SGST
            </span>

            <strong>
              ₹
              {(
                Number(invoice.totalGst) / 2
              ).toFixed(3)}
            </strong>
          </div>

          <div>
            <span>
              Round Off
            </span>

            <strong>
              ₹0.000
            </strong>
          </div>

          <div>
            <span>
              Profit
            </span>

            <strong>
              ₹
              {formatAmount(
                invoice.totalProfit,
              )}
            </strong>
          </div>

          <div className="internal-total-row">
            <span>
              TOTAL
            </span>

            <strong>
              ₹
              {formatAmount(
                invoice.grandTotal,
              )}
            </strong>
          </div>
        </div>
      </div>

      <div className="internal-footer">
        <span>
          E & O.E. Subjected to Gobi
        </span>

        <span>
          for Sri Amman Stores
        </span>
      </div>
    </div>
  );
}

export default InternalInvoiceTemplate;