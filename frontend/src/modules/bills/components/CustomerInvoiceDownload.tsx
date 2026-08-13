import DownloadIcon from '@mui/icons-material/Download';

import {
  CircularProgress,
  IconButton,
  Tooltip,
} from '@mui/material';

import {
  useRef,
  useState,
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
  
    const [
  loading,
  setLoading,
] = useState(false);

const handleDownload =
  async () => {
    if (
      !invoiceRef.current ||
      loading
    ) {
      return;
    }

    try {
      setLoading(true);

      await downloadInvoicePdf(
        invoiceRef.current,
        `${bill.invoiceNumber}-Customer`,
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Tooltip title="Customer Copy">
        <IconButton
          color="primary"
          onClick={handleDownload}
          disabled={loading}
        >
            {loading ? (
              <CircularProgress
                size={20}
              />
            ) : (
              <DownloadIcon />
            )}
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
