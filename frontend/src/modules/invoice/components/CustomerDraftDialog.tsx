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

  customerName: string;

  onKeepCurrent: () => void;

  onLoadDraft: () => void;

  onCancel: () => void;
};

function CustomerDraftDialog({
  open,
  customerName,
  onKeepCurrent,
  onLoadDraft,
  onCancel,
}: Props) {
  return (
    <Dialog
      open={open}
      maxWidth="sm"
      fullWidth
      onClose={onCancel}
    >
      <DialogTitle>
        Draft Found
      </DialogTitle>

      <DialogContent>
        <Typography>
          {customerName} already has
          a saved draft.
        </Typography>

        <Typography
          sx={{ mt: 1 }}
        >
          Do you want to load that
          draft or keep the items you
          already entered on this
          screen?
        </Typography>
      </DialogContent>

      <DialogActions>
        <Button onClick={onCancel}>
          Cancel
        </Button>

        <Button
          onClick={onKeepCurrent}
        >
          Keep Current Items
        </Button>

        <Button
          variant="contained"
          onClick={onLoadDraft}
        >
          Load Draft
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default
  CustomerDraftDialog;
