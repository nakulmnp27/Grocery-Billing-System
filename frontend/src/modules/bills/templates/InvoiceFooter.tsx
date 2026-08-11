type Props = {
  grandTotal: number;
};

function InvoiceFooter({
  grandTotal,
}: Props) {
  return (
    <div className="invoice-footer">
      <div className="amount-words">
        <div className="text-bold">
          Amount in Words
        </div>

        <div>
          Rupees ____________________________
          _________________________________
        </div>
      </div>

      <div className="signature-section">
        <div className="receiver-sign">
          Receiver Signature
        </div>

        <div className="authorised-sign">
          Authorised Signature
        </div>
      </div>

      <div className="thank-you">
        <div>
          Thank You
        </div>

        <div>
          Visit Again
        </div>
      </div>
    </div>
  );
}

export default InvoiceFooter;