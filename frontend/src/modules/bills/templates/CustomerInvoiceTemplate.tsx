import './customerInvoice.css';

import type {
  Bill,
} from '../bill.types';
import type {
  StoreSettings,
} from '../../settings/settings.types';

type Props = {
  invoice: Bill;
  storeSettings: StoreSettings | null;
};

function CustomerInvoiceTemplate({
  invoice,
  storeSettings,
}: Props) {
  const toNumber = (
    value: number | string,
  ) => Number(value);

  const addressLines =
    storeSettings?.address
      ?.split(',')
      .map((line) =>
        line.trim(),
      )
      .filter(Boolean) ?? [];

  const formatGstTax = (
    item: {
      quantity: number | string;
      sellingRate: number | string;
      totalAmount: number | string;
    },
  ) => {
    const taxableAmount =
      toNumber(
        item.quantity,
      ) *
      toNumber(
        item.sellingRate,
      );

    return (
      toNumber(
        item.totalAmount,
      ) - taxableAmount
    ).toFixed(2);
  };

  return (
    <div className="invoice-page">
      <header className="invoice-header">
        <div className="top-row">
          <div>
            GSTIN :
            {' '}
            {storeSettings?.gstNumber ||
              '-'}
          </div>

          <div>
            Mobile :
            {' '}
            {storeSettings?.phoneNumber ||
              '-'}
          </div>
        </div>

        <div className="shop-details">
          <h1>
            {storeSettings?.storeName ||
              'Store Name'}
          </h1>

          {addressLines.length > 0 ? (
            addressLines.map(
              (line, index) => (
                <p key={index}>
                  {line}
                </p>
              ),
            )
          ) : (
            <p>
              Store Address
            </p>
          )}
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
          <div className="to-title">
            TO
          </div>

          <div className="to-details">
            <p>
              {invoice.customerName}
            </p>

            {invoice.customerAddress && (
              <p>
                {invoice.customerAddress}
              </p>
            )}

            {invoice.customerMobile && (
              <p>
                {invoice.customerMobile}
              </p>
            )}
          </div>
        </div>

        <div className="customer-details">
          <div className="customer-details-title">
            CUSTOMER/SHIPMENT DETAILS
          </div>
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
                    ).toFixed(2)}
                  </td>

                  <td className="text-center">
                    {toNumber(
                      item.gstPercentage,
                    )}
                    %
                  </td>

                  <td className="text-right">
                    ₹
                    {formatGstTax(item)}
                  </td>

                  <td className="text-right text-bold">
                    ₹
                    {toNumber(
                      item.totalAmount,
                    ).toFixed(2)}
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

              <th className="tax-amount-column"></th>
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
                    (total, item) =>
                      total +
                      toNumber(
                        item.taxableAmount,
                      ),
                    0,
                  );

                  const gstTax =
                    gstItems.reduce(
                      (total, item) =>
                        total +
                        toNumber(item.gstTax),
                      0,
                    );

                  const cgst =
                    gstTax / 2;

                  const sgst =
                    gstTax / 2;

                return (
                  <tr key={gstRate}>
                    <td className="text-center">
                      {gstRate}
                    </td>

                    <td className="text-right">
                      {gross.toFixed(2)}
                    </td>

                    <td className="text-right">
                      {cgst.toFixed(2)}
                    </td>

                    <td className="text-right">
                      {sgst.toFixed(2)}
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
                          A/c No : 50200114600832
                        </div>

                        <div>
                          IFSC Code : HDFC0001984
                        </div>
                      </td>
                    )}

                    {index === 0 && (
                      <>
                        <td className="text-bold">
                          Taxable Amount
                        </td>

                        <td className="text-right">
                          {toNumber(
                            invoice.subTotal,
                          ).toFixed(2)}
                        </td>
                      </>
                    )}

                    {index === 1 && (
                      <>
                        <td className="text-bold">
                          CGST
                        </td>

                        <td className="text-right">
                          {(
                            toNumber(
                              invoice.totalGst,
                            ) / 2
                          ).toFixed(2)}
                        </td>
                      </>
                    )}

                    {index === 2 && (
                      <>
                        <td className="text-bold">
                          SGST
                        </td>

                        <td className="text-right">
                          {(
                            toNumber(
                              invoice.totalGst,
                            ) / 2
                          ).toFixed(2)}
                        </td>
                      </>
                    )}
                    {index === 3 && (
        <>
          <td className="text-bold">
            Round Off
          </td>

          <td className="text-right">
            0.000
          </td>
        </>
      )}
                  </tr>
                );
              },
            )}

            <tr>
              <td className="text-center"></td>

              <td className="text-right"></td>

              <td className="text-right"></td>

              <td className="text-right"></td>

              <td className="bank-details-cell"></td>

              <td className="text-bold">
                TOTAL
              </td>

              <td className="text-right text-bold">
                {toNumber(
                  invoice.grandTotal,
                ).toFixed(2)}
              </td>
            </tr>


          </tbody>
        </table>
      </section>

      <section className="footer-section">
        <div className="footer-note">
          <span>
            E & O.E. Subjected to Gobi 
          </span>
          <span>{" | "}</span>
          <span>
            Goods once sold cannot be taken back
          </span>

          <span>
            for
            {' '}
            {storeSettings?.storeName ||
              'Store'}
          </span>
        </div>
      </section>
    </div>
  );
}

export default CustomerInvoiceTemplate;
