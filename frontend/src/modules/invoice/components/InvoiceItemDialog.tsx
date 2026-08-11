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

const createEmptyForm =
  (): InvoiceItemDraft => ({
    product: null,
    unit: null,
    quantity: '',
    purchaseRate: '',
    profitPerUnit: '',
  });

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
    useState<InvoiceItemDraft>(
      createEmptyForm(),
    );

  const isDecimalInput = (
    value: string,
  ) =>
    value === '' ||
    /^\d*\.?\d*$/.test(value);

  useEffect(() => {
    if (!item) {
      setForm(createEmptyForm());
      return;
    }

    const selectedUnit =
      units.find(
        (unit) =>
          unit.id === item.unitId,
      ) ?? {
        id: item.unitId,
        name: item.unitName,
      };

    setForm({
      product: {
        id: item.productId,
        name: item.productName,
        hsnCode: item.hsnCode,
        gstPercentage:
          item.gstPercentage,
        productUnits: [],
      } as any,
      unit: selectedUnit as Unit,
      quantity: String(item.quantity),
      purchaseRate: String(
        item.purchaseRate,
      ),
      profitPerUnit: String(
        item.profitPerUnit,
      ),
    });
  }, [item, units]);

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

      <DialogContent dividers>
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
              slotProps={{
                input: {
                  readOnly: true,
                },
              }}
            />
          </Grid>

          <Grid
            size={{
              xs: 12,
              md: 3,
            }}
          >
            <TextField
              select
              fullWidth
              label="Unit"
              value={
                form.unit?.id ?? ''
              }
              onChange={(
                event,
              ) => {
                const unit =
                  units.find(
                    (
                      currentUnit,
                    ) =>
                      currentUnit.id ===
                      Number(
                        event.target
                          .value,
                      ),
                  ) ?? null;

                setForm(
                  (
                    previous,
                  ) => ({
                    ...previous,
                    unit,
                  }),
                );
              }}
            >
              {units.map((unit) => (
                <MenuItem
                  key={unit.id}
                  value={unit.id}
                >
                  {unit.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid
            size={{
              xs: 12,
              md: 3,
            }}
          >
            <TextField
              fullWidth
              label="Quantity"
              type="text"
              inputMode="decimal"
              value={form.quantity}
              onChange={(
                event,
              ) => {
                const value =
                  event.target.value;

                if (
                  isDecimalInput(
                    value,
                  )
                ) {
                  setForm(
                    (
                      previous,
                    ) => ({
                      ...previous,
                      quantity: value,
                    }),
                  );
                }
              }}
            />
          </Grid>

          <Grid
            size={{
              xs: 12,
              md: 3,
            }}
          >
            <TextField
              fullWidth
              label="Purchase Rate"
              type="text"
              inputMode="decimal"
              value={
                form.purchaseRate
              }
              onChange={(
                event,
              ) => {
                const value =
                  event.target.value;

                if (
                  isDecimalInput(
                    value,
                  )
                ) {
                  setForm(
                    (
                      previous,
                    ) => ({
                      ...previous,
                      purchaseRate:
                        value,
                    }),
                  );
                }
              }}
            />
          </Grid>

          <Grid
            size={{
              xs: 12,
              md: 3,
            }}
          >
            <TextField
              fullWidth
              label="Profit / Unit"
              type="text"
              inputMode="decimal"
              value={
                form.profitPerUnit
              }
              onChange={(
                event,
              ) => {
                const value =
                  event.target.value;

                if (
                  isDecimalInput(
                    value,
                  )
                ) {
                  setForm(
                    (
                      previous,
                    ) => ({
                      ...previous,
                      profitPerUnit:
                        value,
                    }),
                  );
                }
              }}
            />
          </Grid>
        </Grid>

        {calculation && (
          <>
            <Typography
              variant="subtitle1"
              sx={{
                mt: 4,
                mb: 2,
                fontWeight: 600,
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
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    textAlign:
                      'center',
                  }}
                >
                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    Selling Rate
                  </Typography>

                  <Typography
                    sx={{
                      fontWeight: 600,
                    }}
                  >
                    ₹
                    {calculation.sellingRate.toFixed(
                      2,
                    )}
                  </Typography>
                </Paper>
              </Grid>

              <Grid
                size={{
                  xs: 6,
                  md: 2,
                }}
              >
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    textAlign:
                      'center',
                  }}
                >
                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    GST %
                  </Typography>

                  <Typography
                    sx={{
                      fontWeight: 600,
                    }}
                  >
                    {
                      calculation.gstPercentage
                    }
                    %
                  </Typography>
                </Paper>
              </Grid>

              <Grid
                size={{
                  xs: 6,
                  md: 2,
                }}
              >
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    textAlign:
                      'center',
                  }}
                >
                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    GST Tax
                  </Typography>

                  <Typography
                    sx={{
                      fontWeight: 600,
                    }}
                  >
                    ₹
                    {calculation.gstTax.toFixed(
                      2,
                    )}
                  </Typography>
                </Paper>
              </Grid>

              <Grid
                size={{
                  xs: 6,
                  md: 2,
                }}
              >
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    textAlign:
                      'center',
                  }}
                >
                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    Row Profit
                  </Typography>

                  <Typography
                    sx={{
                      fontWeight: 600,
                    }}
                    color="success.main"
                  >
                    ₹
                    {calculation.lineProfit.toFixed(
                      2,
                    )}
                  </Typography>
                </Paper>
              </Grid>

              <Grid
                size={{
                  xs: 6,
                  md: 2,
                }}
              >
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    textAlign:
                      'center',
                  }}
                >
                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    Taxable
                  </Typography>

                  <Typography
                    sx={{
                      fontWeight: 600,
                    }}
                  >
                    ₹
                    {calculation.taxableAmount.toFixed(
                      2,
                    )}
                  </Typography>
                </Paper>
              </Grid>

              <Grid
                size={{
                  xs: 6,
                  md: 2,
                }}
              >
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    textAlign:
                      'center',
                  }}
                >
                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    Amount
                  </Typography>

                  <Typography
                    sx={{
                      fontWeight: 700,
                    }}
                    color="primary.main"
                  >
                    ₹
                    {calculation.totalAmount.toFixed(
                      2,
                    )}
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </>
        )}
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          py: 2,
          justifyContent:
            'space-between',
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
              if (
                !calculation ||
                Number(
                  form.quantity ||
                    0,
                ) <= 0
              ) {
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
