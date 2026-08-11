type Props = {
  customerName: string;

  customerMobile: string;

  customerAddress?: string;
};

function InvoiceCustomer({
  customerName,
  customerMobile,
  customerAddress,
}: Props) {
  return (
    <div className="customer-section">
      <div className="customer-left">
        <strong>TO</strong>
      </div>

      <div className="customer-right">
        <div className="text-bold">
          CUSTOMER DETAILS
        </div>

        <div>{customerName}</div>

        <div>{customerMobile}</div>

        {customerAddress && (
          <div>{customerAddress}</div>
        )}
      </div>
    </div>
  );
}

export default InvoiceCustomer;