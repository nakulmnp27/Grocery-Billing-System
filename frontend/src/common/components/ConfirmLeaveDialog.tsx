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

  onDiscard: () => void;

  onStay: () => void;
};

function ConfirmLeaveDialog({
  open,
  onDiscard,
  onStay,
}: Props) {
  return (
    <Dialog
      open={open}
      maxWidth="xs"
      fullWidth
    >
      <DialogTitle>
        Unsaved Invoice
      </DialogTitle>

      <DialogContent>
        <Typography>
          You have unsaved invoice changes.
        </Typography>

        <Typography sx={{ mt: 1 }}>
          Save the draft before leaving
          this page?
        </Typography>
      </DialogContent>

      <DialogActions>
        <Button
          onClick={onStay}
        >
          Stay
        </Button>

        <Button
          color="error"
          variant="outlined"
          onClick={onDiscard}
        >
          Discard
        </Button>

      </DialogActions>
    </Dialog>
  );
}

export default ConfirmLeaveDialog;