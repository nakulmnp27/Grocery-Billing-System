import { useEffect } from 'react';

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
} from '@mui/material';

import { useForm } from 'react-hook-form';

import { DIALOG } from '../../../common/constants/dialog.constants';

import { CUSTOMER_VALIDATION } from '../constants/customers.constant';

import type {
  CreateCustomer,
  Customer,
} from '../customers.types';

type Props = {
  open: boolean;

  saving: boolean;

  customer: Customer | null;

  onClose: () => void;

  onSave: (
    data: CreateCustomer,
  ) => Promise<void>;
};

const getDefaultValues = (
  customer: Customer | null,
): CreateCustomer => ({
  name: customer?.name ?? '',
  mobile: customer?.mobile ?? '',
  address: customer?.address ?? '',
});

function CustomerDialog({
  open,
  saving,
  customer,
  onClose,
  onSave,
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateCustomer>({
    defaultValues: getDefaultValues(null),
  });

  useEffect(() => {
    if (open) {
      reset(getDefaultValues(customer));
    }
  }, [open, customer, reset]);

  const handleClose = () => {
    reset(getDefaultValues(null));
    onClose();
  };

  return (
    <Dialog
      open={open}
      fullWidth
      maxWidth="sm"
      scroll="paper"
      onClose={
        saving
          ? undefined
          : handleClose
      }
    >
      <Box
        component="form"
        autoComplete="off"
        onSubmit={handleSubmit(onSave)}
      >
        <DialogTitle>
          {customer
            ? 'Edit Customer'
            : 'Add Customer'}
        </DialogTitle>

        <DialogContent dividers>
          <Grid
            container
            spacing={3}
          >
            <Grid size={12}>
              <TextField
                fullWidth
                autoFocus
                label="Customer Name"
                error={!!errors.name}
                helperText={
                  errors.name?.message
                }
                {...register('name', {
                  required:
                    CUSTOMER_VALIDATION.NAME_REQUIRED,
                })}
              />
            </Grid>

            <Grid size={12}>
              <TextField
                fullWidth
                label="Mobile Number"
                error={!!errors.mobile}
                helperText={
                  errors.mobile?.message
                }
                {...register('mobile', {
                  pattern: {
                    value:
                      /^[6-9]\d{9}$/,
                    message:
                      'Enter a valid mobile number.',
                  },
                })}
              />
            </Grid>

            <Grid size={12}>
              <TextField
                fullWidth
                multiline
                minRows={3}
                label="Address"
                error={!!errors.address}
                helperText={
                  errors.address?.message
                }
                {...register('address', {
                  maxLength: {
                    value: 500,
                    message:
                      'Address must be 500 characters or less.',
                  },
                })}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions
          sx={{
            px: 3,
            py: 2,
          }}
        >
          <Button
            disabled={saving}
            onClick={handleClose}
          >
            {DIALOG.CANCEL}
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={saving}
          >
            {saving
              ? customer
                ? DIALOG.UPDATING
                : DIALOG.SAVING
              : customer
              ? DIALOG.UPDATE
              : DIALOG.SAVE}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}

export default CustomerDialog;
