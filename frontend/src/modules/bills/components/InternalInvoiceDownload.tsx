import DownloadIcon from '@mui/icons-material/Download';

import {
  IconButton,
  Tooltip,
} from '@mui/material';

import {
  useRef,
} from 'react';

import type { Bill } from '../bill.types';

import InternalInvoiceTemplate from '../templates/InternalInvoiceTemplate';

import {
  downloadInvoicePdf,
} from '../invoicePdf.service';

type Props = {
  bill: Bill;
};

function InternalInvoiceDownload({
  bill,
}: Props) {
  const invoiceRef =
    useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!invoiceRef.current) {
      return;
    }

    await downloadInvoicePdf(
      invoiceRef.current,
      `${bill.invoiceNumber}-Internal`,
    );
  };

  return (
    <>
      <Tooltip title="Internal Copy">
        <IconButton
          color="secondary"
          onClick={handleDownload}
        >
          <DownloadIcon />
        </IconButton>
      </Tooltip>

      <div
        style={{
          position: 'fixed',
          left: '-10000px',
          top: 0,
        }}
      >
        <div ref={invoiceRef}>
          <InternalInvoiceTemplate
            invoice={bill}
          />
        </div>
      </div>
    </>
  );
}

export default InternalInvoiceDownload;