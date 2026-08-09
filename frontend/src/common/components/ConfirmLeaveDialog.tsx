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

  onSaveDraft: () => void;

  onDiscard: () => void;

  onStay: () => void;
};

function ConfirmLeaveDialog({
  open,
  onSaveDraft,
  onDiscard,
  onStay,
}: Props) {
  return (
    <Dialog
      open={open}
      maxWidth="xs"
      fullWidth
      disableEscapeKeyDown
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

        {/* <Button
          variant="contained"
          onClick={onSaveDraft}
        >
          Save Draft
        </Button> */}
      </DialogActions>
    </Dialog>
  );
}

export default ConfirmLeaveDialog;