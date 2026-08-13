import './internalInvoice.css';

import type { Bill } from '../bill.types';
import type {
  StoreSettings,
} from '../../settings/settings.types';

type Props = {
  invoice: Bill;
  storeSettings: StoreSettings | null;
};

function InternalInvoiceTemplate({
  invoice,
  storeSettings,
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
      Number(item.quantity) *
      Number(item.sellingRate);

    return (
      Number(item.totalAmount) -
      taxableAmount
    ).toFixed(3);
  };

  return (
    <div className="internal-invoice-page">
      <div className="internal-invoice-header">
        <div className="internal-top-row">
          <span>
            GSTIN :
            {' '}
            {storeSettings?.gstNumber ||
              '-'}
          </span>

          <span>
            Mobile :
            {' '}
            {storeSettings?.phoneNumber ||
              '-'}
          </span>
        </div>

        <div className="internal-shop-details">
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

        {invoice.customerAddress && (
          <div>
            {invoice.customerAddress}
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
                Row Profit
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

              {/* <th>
                Row Profit
              </th> */}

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
                      item.lineProfit,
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
                    {formatGstTax(item)}
                  </td>

                  {/* <td>
                    ₹
                    {formatAmount(
                      item.lineProfit,
                    )}
                  </td> */}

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

                <th>
                  Taxable Amount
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

                  const gstTax =
                    items.reduce(
                      (total, item) =>
                        total +
                        Number(item.gstTax),
                      0,
                    );

                  const cgst =
                    gstTax / 2;

                  const sgst =
                    gstTax / 2;

                  return (
                    <tr key={gstRate}>
                      <td>
                        {gstRate}
                      </td>

                      <td>
                        {gross.toFixed(3)}
                      </td>

                      <td>
                        {cgst.toFixed(3)}
                      </td>

                      <td>
                        {sgst.toFixed(3)}
                      </td>

                      <td>
                        {gstTax.toFixed(3)}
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
            A/c No : 50200114600832
          </p>

          <p>
            IFSC Code : HDFC0001984
          </p>
        </div>

        <div className="internal-tax-section">
          <div>
            <span>
              Taxable Amount
            </span>

            <strong>
              ₹
              {formatAmount(
                invoice.subTotal,
              )}
            </strong>
          </div>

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
          for
          {' '}
          {storeSettings?.storeName ||
            'Store'}
        </span>
      </div>
    </div>
  );
}

export default InternalInvoiceTemplate;