import './customerInvoice.css';

import type {
  Bill,
} from '../bill.types';

type Props = {
  invoice: Bill;
};

function CustomerInvoiceTemplate({
  invoice,
}: Props) {
  const toNumber = (
    value: number | string,
  ) => Number(value);

  return (
    <div className="invoice-page">
      <header className="invoice-header">
        <div className="top-row">
          <div>
            GSTIN : 33ABCDE1234F1Z5
          </div>

          <div>
            Mobile : 9677377161 / 9842555464
          </div>
        </div>

        <div className="shop-details">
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

        <div className="bill-row">
          <div>
            Bill No : {invoice.invoiceNumber}
          </div>

          <div>
            CREDIT BILL
          </div>

          <div>
            Date :{' '}
            {new Date(
              invoice.createdAt,
            ).toLocaleDateString('en-IN')}
          </div>
        </div>
      </header>

      <section className="customer-section">
        <div className="to-section">
          <h4>
            TO
          </h4>
        </div>

        <div className="customer-details">
          <h4>
            CUSTOMER/SHIPMENT DETAILS
          </h4>

          <p>
            {invoice.customerName}
          </p>

          {invoice.customerMobile && (
            <p>
              {invoice.customerMobile}
            </p>
          )}
        </div>
      </section>

      <section className="items-section">
        <table className="invoice-table">
          <thead>
            <tr>
              <th className="sno-column">
                S.No
              </th>

              <th className="product-column">
                Product Name
              </th>

              <th className="hsn-column">
                H.S.N
              </th>

              <th className="qty-column">
                Qty
              </th>

              <th className="unit-column">
                Unit
              </th>

              <th className="rate-column">
                Rate
              </th>

              <th className="gst-column">
                GST%
              </th>

              <th className="tax-column">
                GST Tax
              </th>

              <th className="amount-column">
                Amount
              </th>
            </tr>
          </thead>

          <tbody>
            {invoice.invoiceItems.map(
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
                    {toNumber(
                      item.quantity,
                    )}
                  </td>

                  <td className="text-center">
                    {item.unitName}
                  </td>

                  <td className="text-right">
                    ₹
                    {toNumber(
                      item.sellingRate,
                    ).toFixed(3)}
                  </td>

                  <td className="text-center">
                    {toNumber(
                      item.gstPercentage,
                    )}
                    %
                  </td>

                  <td className="text-right">
                    ₹
                    {toNumber(
                      item.gstTax,
                    ).toFixed(3)}
                  </td>

                  <td className="text-right text-bold">
                    ₹
                    {toNumber(
                      item.totalAmount,
                    ).toFixed(3)}
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </section>

      <section className="summary-section">
        <table className="bottom-table">
          <thead>
            <tr>
              <th className="gst-rate-column">
                GST %
              </th>

              <th className="gross-column">
                Gross
              </th>

              <th className="tax-column-small">
                CGST
              </th>

              <th className="tax-column-small">
                SGST
              </th>

              <th className="bank-column">
                Bank Payment Through
              </th>

              <th className="tax-amount-column">
                Tax Amt
              </th>

              <th className="value-column"></th>
            </tr>
          </thead>

          <tbody>
            {[0, 5, 12, 18].map(
              (gstRate, index) => {
                const gstItems =
                  invoice.invoiceItems.filter(
                    (item) =>
                      toNumber(
                        item.gstPercentage,
                      ) === gstRate,
                  );

                const gross =
                  gstItems.reduce(
                    (
                      total,
                      item,
                    ) =>
                      total +
                      toNumber(
                        item.taxableAmount,
                      ),
                    0,
                  );

                const gst =
                  gstItems.reduce(
                    (
                      total,
                      item,
                    ) =>
                      total +
                      toNumber(
                        item.gstTax,
                      ),
                    0,
                  );

                return (
                  <tr key={gstRate}>
                    <td className="text-center">
                      {gstRate}
                    </td>

                    <td className="text-right">
                      {gross.toFixed(3)}
                    </td>

                    <td className="text-right">
                      {(gst / 2).toFixed(3)}
                    </td>

                    <td className="text-right">
                      {(gst / 2).toFixed(3)}
                    </td>

                    {index === 0 && (
                      <td
                        className="bank-details-cell"
                        rowSpan={4}
                      >
                        <div>
                          Bank : HDFC BANK
                        </div>

                        <div>
                          Branch : GOBICHETTIPALAYAM
                        </div>

                        <div>
                          A/c No : 50100161756623
                        </div>

                        <div>
                          IFSC Code : HDFC0001984
                        </div>
                      </td>
                    )}

                    {index === 0 && (
                      <td className="text-bold">
                        CGST
                      </td>
                    )}

                    {index === 0 && (
                      <td className="text-right">
                        {(
                          toNumber(
                            invoice.totalGst,
                          ) / 2
                        ).toFixed(3)}
                      </td>
                    )}

                    {index === 1 && (
                      <td className="text-bold">
                        SGST
                      </td>
                    )}

                    {index === 1 && (
                      <td className="text-right">
                        {(
                          toNumber(
                            invoice.totalGst,
                          ) / 2
                        ).toFixed(3)}
                      </td>
                    )}

                    {index === 2 && (
                      <td className="text-bold">
                        Round Off
                      </td>
                    )}

                    {index === 2 && (
                      <td className="text-right">
                        0.000
                      </td>
                    )}

                    {index === 3 && (
                      <td className="text-bold">
                        TOTAL
                      </td>
                    )}

                    {index === 3 && (
                      <td className="text-right text-bold">
                        {toNumber(
                          invoice.grandTotal,
                        ).toFixed(3)}
                      </td>
                    )}
                  </tr>
                );
              },
            )}
          </tbody>
        </table>
      </section>

      <section className="footer-section">
        <div className="footer-note">
          <span>
            E & O.E. Subjected to Gobi
          </span>

          <span>
            Goods once sold cannot be taken back
          </span>

          <span>
            for Sri Amman Stores
          </span>
        </div>
      </section>
    </div>
  );
}

export default CustomerInvoiceTemplate;