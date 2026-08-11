type Props = {
  gstNumber: string;

  mobile: string;

  storeName: string;

  address: string;

  invoiceNumber: string;

  date: string;
};

function InvoiceHeader({
  gstNumber,
  mobile,
  storeName,
  address,
  invoiceNumber,
  date,
}: Props) {
  return (
    <>
      <div className="header-row">
        <div>
          GSTIN : {gstNumber}
        </div>

        <div>
          Mobile : {mobile}
        </div>
      </div>

      <div className="store-name">
        {storeName}
      </div>

      <div className="store-address">
        {address}
      </div>

      <div className="bill-header">
        <div>
          Bill No :
          {' '}
          {invoiceNumber}
        </div>

        <div>
          CREDIT BILL
        </div>

        <div>
          Date :
          {' '}
          {date}
        </div>
      </div>
    </>
  );
}

export default InvoiceHeader;