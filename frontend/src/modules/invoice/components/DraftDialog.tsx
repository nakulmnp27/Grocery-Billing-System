import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material';

type Props = {
  open: boolean;

  onContinue: () => void;

  onStartNew: () => void;

  onClose: () => void;
};

function DraftDialog({
  open,
  onContinue,
  onStartNew,
  onClose,
}: Props) {
  return (
    <Dialog
      open={open}
      maxWidth="xs"
      fullWidth
      onClose={onClose}
    >
      <DialogTitle>
        Draft Found
      </DialogTitle>

      <DialogContent>
        <Typography>
          A draft invoice already exists
          for this customer.
        </Typography>

        <Typography
          sx={{ mt: 1 }}
        >
          Do you want to continue editing
          it or start a new invoice?
        </Typography>
      </DialogContent>

      <DialogActions>
        <Button
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button
          color="error"
          variant="outlined"
          onClick={onStartNew}
        >
          Start New
        </Button>

        <Button
          variant="contained"
          onClick={onContinue}
        >
          Continue Draft
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default DraftDialog;