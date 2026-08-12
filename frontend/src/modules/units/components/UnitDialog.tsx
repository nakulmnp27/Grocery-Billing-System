import { useEffect } from 'react';

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@mui/material';

import { useForm } from 'react-hook-form';

import { DIALOG } from '../../../common/constants/dialog.constants';

import type {
  CreateUnit,
  Unit,
} from '../units.types';

type Props = {
  open: boolean;
  saving: boolean;
  unit: Unit | null;
  onClose: () => void;
  onSave: (
    data: CreateUnit,
  ) => Promise<void>;
};

const getDefaultValues = (
  unit: Unit | null,
): CreateUnit => ({
  name: unit?.name ?? '',
});

function UnitDialog({
  open,
  saving,
  unit,
  onClose,
  onSave,
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateUnit>({
    defaultValues: getDefaultValues(null),
  });

  useEffect(() => {
    if (open) {
      reset(getDefaultValues(unit));
    }
  }, [open, unit, reset]);

  const handleClose = () => {
    reset(getDefaultValues(null));
    onClose();
  };

  return (
    <Dialog
      open={open}
      fullWidth
      maxWidth="sm"
      onClose={
        saving
          ? undefined
          : handleClose
      }
    >
      <DialogTitle>
        {unit
          ? 'Edit Unit'
          : 'Add Unit'}
      </DialogTitle>

      <DialogContent
        sx={{
          pt: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        <TextField
          autoFocus
          fullWidth
          label="Unit Name"
          error={!!errors.name}
          helperText={
            errors.name?.message
          }
          {...register('name', {
            required:
              'Unit name is required',
          })}
        />

      </DialogContent>

      <DialogActions>
        <Button
          disabled={saving}
          onClick={handleClose}
        >
          {DIALOG.CANCEL}
        </Button>

        <Button
          variant="contained"
          disabled={saving}
          onClick={handleSubmit(onSave)}
        >
          {saving
            ? unit
              ? DIALOG.UPDATING
              : DIALOG.SAVING
            : unit
            ? DIALOG.UPDATE
            : DIALOG.SAVE}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default UnitDialog;