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

  onStay: () => void;

  onDiscard: () => void;

  onSaveDraft: () => void;
};

function UnsavedChangesDialog({
  open,
  onStay,
  onDiscard,
  onSaveDraft,
}: Props) {
  return (
  <Dialog
    open={open}
    maxWidth="xs"
    fullWidth
  >
    <DialogTitle>
      Unsaved Changes
    </DialogTitle>

    <DialogContent>
      <Typography>
        You have unsaved invoice
        changes.
      </Typography>

      <Typography
        sx={{ mt: 1 }}
      >
        Save it as a draft
        before leaving?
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

export default
  UnsavedChangesDialog;