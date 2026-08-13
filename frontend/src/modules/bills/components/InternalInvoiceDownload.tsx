import SimCardDownloadIcon from '@mui/icons-material/SimCardDownload';
import CircularProgress from '@mui/material/CircularProgress';

import {
  IconButton,
  Tooltip,
} from '@mui/material';

import {
  useRef,
  useState,
} from 'react';

import type { Bill } from '../bill.types';

import InternalInvoiceTemplate from '../templates/InternalInvoiceTemplate';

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

function InternalInvoiceDownload({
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
          `${bill.invoiceNumber}-Internal`,
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <>
      <Tooltip title="Internal Copy">
        <span>
          <IconButton
            color="secondary"
            onClick={handleDownload}
            disabled={loading}
          >
            {loading ? (
              <CircularProgress
                size={20}
              />
            ) : (
              <SimCardDownloadIcon />
            )}
          </IconButton>
        </span>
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
            storeSettings={
              storeSettings
            }
          />
        </div>
      </div>
    </>
  );
}

export default InternalInvoiceDownload;