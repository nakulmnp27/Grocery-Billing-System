import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';

import { DIALOG } from '../constants/dialog.constants';

type Props = {
  open: boolean;
  loading?: boolean;
  title: string;
  message: string;
  onClose: () => void;
  onConfirm: () => void;
};

function ConfirmDialog({
  open,
  loading = false,
  title,
  message,
  onClose,
  onConfirm,
}: Props) {
  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      fullWidth
      maxWidth="xs"
    >
      <DialogTitle>
        {title}
      </DialogTitle>

      <DialogContent>
        <DialogContentText>
          {message}
        </DialogContentText>
      </DialogContent>

      <DialogActions>
        <Button
          disabled={loading}
          onClick={onClose}
        >
          {DIALOG.CANCEL}
        </Button>

        <Button
          color="error"
          variant="contained"
          disabled={loading}
          onClick={onConfirm}
        >
          {loading
            ? DIALOG.DELETING
            : DIALOG.DELETE}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ConfirmDialog;