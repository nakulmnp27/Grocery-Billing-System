import { useEffect } from 'react';

import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from '@mui/material';

import { Controller, useForm } from 'react-hook-form';

import { DIALOG } from '../../../common/constants/dialog.constants';

import {
  GST_OPTIONS,
  PRODUCT_VALIDATION,
} from '../constants/products.constant';

import type {
  CreateProduct,
  Product,
} from '../products.types';

import type { Unit } from '../../units/units.types';

type Props = {
  open: boolean;

  saving: boolean;

  product: Product | null;

  units: Unit[];

  onClose: () => void;

  onSave: (
    data: CreateProduct,
  ) => Promise<void>;
};

const getDefaultValues = (
  product: Product | null,
): CreateProduct => ({
  name: product?.name ?? '',

  hsnCode: product?.hsnCode ?? '',

  gstPercentage:
    product?.gstPercentage ?? 0,

  unitIds:
    product?.productUnits?.map(
      (unit) => unit.unitId,
    ) ?? [],
});

function ProductDialog({
  open,
  saving,
  product,
  units,
  onClose,
  onSave,
}: Props) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateProduct>({
    defaultValues: getDefaultValues(null),
  });

  useEffect(() => {
    if (open) {
      reset(getDefaultValues(product));
    }
  }, [open, product, reset]);

  const handleClose = () => {
    reset(getDefaultValues(null));
    onClose();
  };

  return (
    <Dialog
      open={open}
      fullWidth
      maxWidth="md"
      scroll="paper"
      onClose={
        saving ? undefined : handleClose
      }
    >
      <DialogTitle>
        {product
          ? 'Edit Product'
          : 'Add Product'}
      </DialogTitle>

      <DialogContent
        dividers
      >
        <Box
          component="form"
          autoComplete="off"
          onSubmit={handleSubmit(onSave)}
        >
          <Grid
            container
            spacing={3}
          >
            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <TextField
                fullWidth
                label="Product Name"
                error={!!errors.name}
                helperText={
                  errors.name?.message
                }
                {...register('name', {
                  required:
                    PRODUCT_VALIDATION.NAME_REQUIRED,
                })}
              />
            </Grid>

            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <TextField
                fullWidth
                label="HSN Code"
                error={!!errors.hsnCode}
                helperText={
                  errors.hsnCode?.message
                }
                {...register('hsnCode', {
                  required:
                    PRODUCT_VALIDATION.HSN_REQUIRED,
                })}
              />
            </Grid>

            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <Controller
                name="gstPercentage"
                control={control}
                rules={{
                  validate: (value) =>
                    (Number.isFinite(value) &&
                      value >= 0) ||
                    PRODUCT_VALIDATION.GST_REQUIRED,
                }}
                render={({ field }) => (
                  <FormControl
                    fullWidth
                    error={
                      !!errors.gstPercentage
                    }
                  >
                    <InputLabel>
                      GST
                    </InputLabel>

                    <Select
                      {...field}
                      value={field.value}
                      onChange={(event) =>
                        field.onChange(
                          Number(event.target.value),
                        )
                      }
                      label="GST"
                    >
                      {GST_OPTIONS.map(
                        (gst) => (
                          <MenuItem
                            key={gst}
                            value={gst}
                          >
                            {gst}%
                          </MenuItem>
                        ),
                      )}
                    </Select>

                    <FormHelperText>
                      {
                        errors
                          .gstPercentage
                          ?.message
                      }
                    </FormHelperText>
                  </FormControl>
                )}
              />
            </Grid>
                        <Grid size={12}>
              <Controller
                name="unitIds"
                control={control}
                rules={{
                  validate: (value) =>
                    value.length > 0 ||
                    PRODUCT_VALIDATION.UNIT_REQUIRED,
                }}
                render={({ field }) => {
                  const selectedUnits =
                    field.value ?? [];

                  const toggleUnit = (
                    unitId: number,
                  ) => {
                    if (
                      selectedUnits.includes(
                        unitId,
                      )
                    ) {
                      field.onChange(
                        selectedUnits.filter(
                          (id) =>
                            id !== unitId,
                        ),
                      );
                    } else {
                      field.onChange([
                        ...selectedUnits,
                        unitId,
                      ]);
                    }
                  };

                  return (
                    <FormControl
                      fullWidth
                      error={!!errors.unitIds}
                    >
                      <Typography
                        variant="subtitle2"
                        sx={{
                          mb: 2,
                          fontWeight: 600,
                        }}
                      >
                        Units
                      </Typography>

                      <Grid
                        container
                        spacing={2}
                      >
                        {units.map((unit) => {
                          const checked =
                            selectedUnits.includes(
                              unit.id,
                            );

                          return (
                            <Grid
                              key={unit.id}
                              size={{
                                xs: 12,
                                sm: 6,
                                md: 4,
                              }}
                            >
                              <Paper
                                elevation={
                                  checked
                                    ? 2
                                    : 0
                                }
                                onClick={() =>
                                  toggleUnit(
                                    unit.id,
                                  )
                                }
                                sx={{
                                  border: '1px solid',
                                  borderColor:
                                    checked
                                      ? 'primary.main'
                                      : 'divider',
                                  borderRadius: 2,
                                  cursor: 'pointer',
                                  transition:
                                    'all .2s ease',
                                  p: 2,
                                  '&:hover': {
                                    borderColor:
                                      'primary.main',
                                  },
                                }}
                              >
                                <FormControlLabel
                                  sx={{
                                    width: '100%',
                                    m: 0,
                                  }}
                                  control={
                                    <Checkbox
                                      checked={
                                        checked
                                      }
                                      onChange={() =>
                                        toggleUnit(
                                          unit.id,
                                        )
                                      }
                                    />
                                  }
                                  label={
                                    unit.name
                                  }
                                />
                              </Paper>
                            </Grid>
                          );
                        })}
                      </Grid>

                      <FormHelperText>
                        {
                          errors.unitIds
                            ?.message
                        }
                      </FormHelperText>
                    </FormControl>
                  );
                }}
              />
            </Grid>
                      </Grid>
        </Box>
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
          onClick={handleSubmit(onSave)}
        >
          {saving
            ? product
              ? DIALOG.UPDATING
              : DIALOG.SAVING
            : product
            ? DIALOG.UPDATE
            : DIALOG.SAVE}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ProductDialog;
