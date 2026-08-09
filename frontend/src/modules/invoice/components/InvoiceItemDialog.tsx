import {
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

import type {
  InvoiceItem,
  InvoiceItemDraft,
} from '../invoice.types';

import type { Unit } from '../../units/units.types';
import {
  calculateInvoiceItem,
} from '../utils/invoice-item.util';

type Props = {
  open: boolean;

  item: InvoiceItem | null;

  units: Unit[];

  saving: boolean;

  onClose: () => void;

  onSave: (
    item: InvoiceItem,
  ) => void;

  onDelete: (
    id: string,
  ) => void;
};

function InvoiceItemDialog({
  open,
  item,
  units,
  saving,
  onClose,
  onSave,
  onDelete,
}: Props) {
      const [form, setForm] =
    useState<InvoiceItemDraft>({
      product: null,

      unit: null,

      quantity: '',

      purchaseRate: '',

      profitPerUnit: '',
    });

  useEffect(() => {
    if (!item) {
      return;
    }

    setForm({
      product: {
        id: item.productId,

        name: item.productName,

        hsnCode: item.hsnCode,

        gstPercentage:
          item.gstPercentage,

        units: [],
      } as any,

      unit: {
        id: item.unitId,

        name: item.unitName,
      } as Unit,

      quantity:
        item.quantity,

      purchaseRate:
        item.purchaseRate,

      profitPerUnit:
        item.profitPerUnit,
    });
  }, [item]);
    const calculation =
    useMemo(() => {
      if (
        !form.product ||
        !form.unit
      ) {
        return null;
      }

      return calculateInvoiceItem(
        form,
      );
    }, [form]);
      if (!item) {
    return null;
  }

  return (
    <Dialog
      open={open}
      fullWidth
      maxWidth="md"
      onClose={
        saving
          ? undefined
          : onClose
      }
    >
      <DialogTitle>
        Edit Invoice Item
      </DialogTitle>

      <DialogContent
        dividers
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
              label="Product"
              value={
                form.product?.name ??
                ''
              }
              InputProps={{
                readOnly: true,
              }}
            />
          </Grid>
                    <Grid
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <TextField
              select
              fullWidth
              label="Unit"
              value={
                form.unit?.id ??
                ''
              }
              onChange={(
                event,
              ) => {
                const unit =
                  units.find(
                    (
                      item,
                    ) =>
                      item.id ===
                      Number(
                        event.target
                          .value,
                      ),
                  ) ?? null;

                setForm({
                  ...form,
                  unit,
                });
              }}
            >
              {units.map(
                (unit) => (
                  <MenuItem
                    key={unit.id}
                    value={
                      unit.id
                    }
                  >
                    {unit.name}
                  </MenuItem>
                ),
              )}
            </TextField>
          </Grid>
                    <Grid
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <TextField
              select
              fullWidth
              label="Unit"
              value={
                form.unit?.id ??
                ''
              }
              onChange={(
                event,
              ) => {
                const unit =
                  units.find(
                    (
                      item,
                    ) =>
                      item.id ===
                      Number(
                        event.target
                          .value,
                      ),
                  ) ?? null;

                setForm({
                  ...form,
                  unit,
                });
              }}
            >
              {units.map(
                (unit) => (
                  <MenuItem
                    key={unit.id}
                    value={
                      unit.id
                    }
                  >
                    {unit.name}
                  </MenuItem>
                ),
              )}
            </TextField>
          </Grid>
                    {calculation && (
            <Grid
              size={12}
            >
              <Paper
                variant="outlined"
                sx={{
                  mt: 2,
                  p: 3,
                }}
              >
                <Typography
                  variant="subtitle1"
                  fontWeight={600}
                  sx={{
                    mb: 2,
                  }}
                >
                  Live Calculation
                </Typography>

                <Grid
                  container
                  spacing={2}
                >
                  <Grid
                    size={{
                      xs: 6,
                      md: 2,
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      Selling Rate
                    </Typography>

                    <Typography
                      fontWeight={600}
                    >
                      ₹
                      {calculation.sellingRate.toFixed(
                        2,
                      )}
                    </Typography>
                  </Grid>

                  <Grid
                    size={{
                      xs: 6,
                      md: 2,
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      GST %
                    </Typography>

                    <Typography
                      fontWeight={600}
                    >
                      {
                        calculation.gstPercentage
                      }
                      %
                    </Typography>
                  </Grid>

                  <Grid
                    size={{
                      xs: 6,
                      md: 2,
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      GST Tax
                    </Typography>

                    <Typography
                      fontWeight={600}
                    >
                      ₹
                      {calculation.gstTax.toFixed(
                        2,
                      )}
                    </Typography>
                  </Grid>

                  <Grid
                    size={{
                      xs: 6,
                      md: 2,
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      Row Profit
                    </Typography>

                    <Typography
                      fontWeight={600}
                      color="success.main"
                    >
                      ₹
                      {calculation.lineProfit.toFixed(
                        2,
                      )}
                    </Typography>
                  </Grid>

                  <Grid
                    size={{
                      xs: 6,
                      md: 2,
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      Taxable
                    </Typography>

                    <Typography
                      fontWeight={600}
                    >
                      ₹
                      {calculation.taxableAmount.toFixed(
                        2,
                      )}
                    </Typography>
                  </Grid>

                  <Grid
                    size={{
                      xs: 6,
                      md: 2,
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      Amount
                    </Typography>

                    <Typography
                      fontWeight={700}
                      color="primary.main"
                    >
                      ₹
                      {calculation.totalAmount.toFixed(
                        2,
                      )}
                    </Typography>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>
          )}
                  </Grid>
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          py: 2,
          justifyContent: 'space-between',
        }}
      >
        <Button
          color="error"
          disabled={saving}
          onClick={() => {
            onDelete(item.id);
          }}
        >
          Delete Item
        </Button>

        <Stack
          direction="row"
          spacing={2}
        >
          <Button
            disabled={saving}
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            disabled={
              saving ||
              !calculation
            }
            onClick={() => {
              if (!calculation) {
                return;
              }

              onSave({
                ...calculation,
                id: item.id,
              });
            }}
          >
            Update
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  );
}

export default InvoiceItemDialog;