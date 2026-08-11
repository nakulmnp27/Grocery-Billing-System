import CloseIcon from '@mui/icons-material/Close';

import {
  Box,
  Dialog,
  DialogContent,
  IconButton,
} from '@mui/material';

import type { Bill } from '../bill.types';

import InternalInvoiceTemplate from '../templates/InternalInvoiceTemplate';

type Props = {
  open: boolean;
  bill: Bill | null;
  onClose: () => void;
};

function InternalInvoiceViewDialog({
  open,
  bill,
  onClose,
}: Props) {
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
          p: 1,
          bgcolor: 'white',
        }}
      >
        <IconButton onClick={onClose}>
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
            <InternalInvoiceTemplate
              invoice={bill}
            />
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default InternalInvoiceViewDialog;