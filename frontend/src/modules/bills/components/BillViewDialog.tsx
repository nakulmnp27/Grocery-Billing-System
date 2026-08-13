// import {
//   Box,
//   Dialog,
//   DialogContent,
//   IconButton,
// } from '@mui/material';

// import CloseIcon from '@mui/icons-material/Close';

// import type {
//   Bill,
// } from '../bill.types';

// import CustomerInvoiceTemplate from '../templates/CustomerInvoiceTemplate';

// type Props = {
//   open: boolean;
//   bill: Bill | null;
//   onClose: () => void;
// };

// function BillViewDialog({
//   open,
//   bill,
//   onClose,
// }: Props) {
//   return (
//     <Dialog
//       open={open}
//       onClose={onClose}
//       maxWidth={false}
//       fullWidth
//       slotProps={{
//         paper: {
//           sx: {
//             bgcolor: '#e5e5e5',
//             maxHeight: '95vh',
//           },
//         },
//       }}
//     >
//       <IconButton
//         onClick={onClose}
//         sx={{
//           position: 'fixed',
//           right: 16,
//           top: 16,
//           zIndex: 10,
//           bgcolor: 'white',
//           boxShadow: 2,
//         }}
//       >
//         <CloseIcon />
//       </IconButton>

//       <DialogContent
//         sx={{
//           p: 4,
//           overflow: 'auto',
//         }}
//       >
//         {bill && (
//           <Box
//             sx={{
//               width: 'fit-content',
//               mx: 'auto',
//             }}
//           >
//             <CustomerInvoiceTemplate
//               invoice={bill}
//             />
//           </Box>
//         )}
//       </DialogContent>
//     </Dialog>
//   );
// }

// export default BillViewDialog;

import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
} from '@mui/material';

import CloseIcon from '@mui/icons-material/Close';

import type {
  Bill,
} from '../bill.types';

import CustomerInvoiceTemplate from '../templates/CustomerInvoiceTemplate';

import {
  downloadInvoicePdf,
} from '../invoicePdf.service';

import {
  useRef,
} from 'react';
import type {
  StoreSettings,
} from '../../settings/settings.types';

type Props = {
  open: boolean;
  bill: Bill | null;
  storeSettings: StoreSettings | null;
  onClose: () => void;
};

function BillViewDialog({
  open,
  bill,
  storeSettings,
  onClose,
}: Props) {
  const invoiceRef =
    useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (
      !invoiceRef.current ||
      !bill
    ) {
      return;
    }

    await downloadInvoicePdf(
      invoiceRef.current,
      bill.invoiceNumber,
    );
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      fullWidth
      slotProps={{
        paper: {
          sx: {
            bgcolor: '#e5e5e5',
            maxHeight: '95vh',
          },
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 1,
          p: 1,
          bgcolor: 'white',
        }}
      >
        <Button
          variant="contained"
          onClick={handleDownload}
          disabled={!bill}
        >
          Customer Copy
        </Button>

        <IconButton
          onClick={onClose}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent
        sx={{
          p: 4,
          overflow: 'auto',
        }}
      >
        {bill && (
          <Box
            sx={{
              width: 'fit-content',
              mx: 'auto',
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
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default BillViewDialog;
