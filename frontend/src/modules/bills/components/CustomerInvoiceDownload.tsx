import DownloadIcon from '@mui/icons-material/Download';

import {
  IconButton,
  Tooltip,
} from '@mui/material';

import {
  useRef,
} from 'react';

import type { Bill } from '../bill.types';

import CustomerInvoiceTemplate from '../templates/CustomerInvoiceTemplate';

import {
  downloadInvoicePdf,
} from '../invoicePdf.service';
import type {
  StoreSettings,
} from '../../settings/settings.types';

type Props = {
  bill: Bill;

  storeSettings: StoreSettings | null;
};

function CustomerInvoiceDownload({
  bill,
  storeSettings,
}: Props) {
  const invoiceRef =
    useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!invoiceRef.current) {
      return;
    }

    await downloadInvoicePdf(
      invoiceRef.current,
      bill.invoiceNumber,
    );
  };

  return (
    <>
      <Tooltip title="Customer Copy">
        <IconButton
          color="primary"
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
          <CustomerInvoiceTemplate
            invoice={bill}
            storeSettings={
              storeSettings
            }
          />
        </div>
      </div>
    </>
  );
}

export default CustomerInvoiceDownload;
