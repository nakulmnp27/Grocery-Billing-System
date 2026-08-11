import { useEffect } from 'react';

import moment from 'moment';

import {
  Box,
  Button,
  CircularProgress,
  Divider,
  Grid,
  Paper,
  TextField,
  Typography,
} from '@mui/material';

import { useForm } from 'react-hook-form';

import { SETTINGS_MESSAGES } from '../constants/settings.constant';

import type {
  StoreSettings,
  UpdateStoreSettings,
} from '../settings.types';

type Props = {
  loading: boolean;
  saving: boolean;
  isEditing: boolean;
  settings: StoreSettings | null;
  onEdit: () => void;
  onCancel: () => void;
  onSave: (
    data: UpdateStoreSettings,
  ) => Promise<void>;
};

const getDefaultValues = (
  settings: StoreSettings | null,
): UpdateStoreSettings => ({
  storeName: settings?.storeName ?? '',
  ownerName: settings?.ownerName ?? '',
  phoneNumber: settings?.phoneNumber ?? '',
  email: settings?.email ?? '',
  gstNumber: settings?.gstNumber ?? '',
  address: settings?.address ?? '',
});

function StoreSettingsForm({
  loading,
  saving,
  isEditing,
  settings,
  onEdit,
  onCancel,
  onSave,
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateStoreSettings>({
    defaultValues: getDefaultValues(null),
  });

  useEffect(() => {
    reset(getDefaultValues(settings));
  }, [settings, reset]);

  const handleCancelClick = () => {
    reset(getDefaultValues(settings));
    onCancel();
  };

  if (loading) {
    return (
      <Paper
        sx={{
          p: 6,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <CircularProgress />
      </Paper>
    );
  }

  return (
    <Paper
      sx={{
        p: 4,
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit(onSave)}
      >
        <Grid
          container
          spacing={3}
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Store Name"
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
                input: {
                  readOnly: !isEditing,
                },
              }}
              error={!!errors.storeName}
              helperText={
                errors.storeName?.message
              }
              {...register('storeName', {
                required:
                  SETTINGS_MESSAGES.STORE_NAME_REQUIRED,
              })}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Owner Name"
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
                input: {
                  readOnly: !isEditing,
                },
              }}
              {...register('ownerName')}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Phone Number"
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
                input: {
                  readOnly: !isEditing,
                },
              }}
              error={!!errors.phoneNumber}
              helperText={
                errors.phoneNumber?.message
              }
              {...register('phoneNumber', {
                required:
                  SETTINGS_MESSAGES.PHONE_REQUIRED,
                pattern: {
                  value: /^[6-9]\d{9}$/,
                  message:
                    SETTINGS_MESSAGES.PHONE_INVALID,
                },
              })}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Email"
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
                input: {
                  readOnly: !isEditing,
                },
              }}
              error={!!errors.email}
              helperText={
                errors.email?.message
              }
              {...register('email', {
                pattern: {
                  value:
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message:
                    SETTINGS_MESSAGES.EMAIL_INVALID,
                },
              })}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="GST Number"
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
                input: {
                  readOnly: !isEditing,
                },
              }}
              {...register('gstNumber')}
            />
          </Grid>
                    <Grid size={12}>
            <TextField
              fullWidth
              label="Address"
              multiline
              minRows={3}
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
                input: {
                  readOnly: !isEditing,
                },
              }}
              error={!!errors.address}
              helperText={
                errors.address?.message
              }
              {...register('address', {
                required:
                  SETTINGS_MESSAGES.ADDRESS_REQUIRED,
              })}
            />
          </Grid>

          <Grid size={12}>
            <Divider sx={{ my: 1 }} />

            <Typography
              variant="caption"
              color="text.secondary"
            >
              Last Updated
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.5 }}
            >
              {settings?.updatedAt
                ? moment(settings.updatedAt).format(
                    'DD MMM YYYY • hh:mm A',
                  )
                : '-'}
            </Typography>
          </Grid>

          <Grid size={12}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 2,
                mt: 1,
              }}
            >
              {!isEditing ? (
                <Button
                  variant="contained"
                  onClick={onEdit}
                >
                  {SETTINGS_MESSAGES.EDIT_BUTTON}
                </Button>
              ) : (
                <>
                  <Button
                    variant="outlined"
                    disabled={saving}
                    onClick={handleCancelClick}
                  >
                    {SETTINGS_MESSAGES.CANCEL_BUTTON}
                  </Button>

                  <Button
                    type="submit"
                    variant="contained"
                    disabled={saving}
                  >
                    {saving
                      ? SETTINGS_MESSAGES.SAVING_BUTTON
                      : SETTINGS_MESSAGES.SAVE_BUTTON}
                  </Button>
                </>
              )}
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
}

export default StoreSettingsForm;