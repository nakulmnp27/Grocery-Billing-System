import {
  useMemo,
} from 'react';

import AddIcon from '@mui/icons-material/Add';

import {
  Autocomplete,
  Button,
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

import type { Product } from '../../products/products.types';

import type { Unit } from '../../units/units.types';

type Props = {
  products: Product[];

  selectedUnits: Unit[];

  currentItem: InvoiceItemDraft;

  currentCalculation: InvoiceItem | null;

  updateCurrentItem: (
    field: keyof InvoiceItemDraft,
    value: any,
  ) => void;

  addItem: () => void;
};

function AddInvoiceItemForm({
  products,
  selectedUnits,
  currentItem,
  currentCalculation,
  updateCurrentItem,
  addItem,
}: Props) {
      const canAddItem =
    useMemo(() => {
      return Boolean(
        currentItem.product &&
          currentItem.unit &&
          currentItem.quantity > 0,
      );
    }, [currentItem]);

  return (
    <Paper
    component="form"
    sx={{
        p: 3,
        mb: 3,
    }}
    onSubmit={(event) => {
        event.preventDefault();

        if (canAddItem) {
        addItem();
        }
    }}
    >
      <Typography
        variant="h6"
        sx={{
          mb: 3,
        }}
      >
        Add Item
      </Typography>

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
          <Autocomplete
            value={
              currentItem.product
            }
            options={products}
            getOptionLabel={(
              option,
            ) => option.name}
            isOptionEqualToValue={(
              option,
              value,
            ) =>
              option.id === value.id
            }
            onChange={(
              _,
              value,
            ) => {
              updateCurrentItem(
                'product',
                value,
              );

              updateCurrentItem(
                'unit',
                null,
              );
            }}
            renderOption={(
              props,
              option,
            ) => (
              <li {...props}>
                <Stack>
                  <Typography
                    fontWeight={600}
                  >
                    {option.name}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    HSN :
                    {' '}
                    {option.hsnCode}
                    {' • '}
                    GST :
                    {' '}
                    {
                      option.gstPercentage
                    }
                    %
                  </Typography>
                </Stack>
              </li>
            )}
            renderInput={(
              params,
            ) => (
              <TextField
                {...params}
                label="Product"
                placeholder="Search Product"
              />
            )}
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
              currentItem.unit
                ?.id ?? ''
            }
            onChange={(
              event,
            ) => {
              const unit =
                selectedUnits.find(
                  (
                    item,
                  ) =>
                    item.id ===
                    Number(
                      event.target
                        .value,
                    ),
                ) ?? null;

              updateCurrentItem(
                'unit',
                unit,
              );
            }}
          >
            {selectedUnits.map(
              (unit) => (
                <MenuItem
                  key={unit.id}
                  value={unit.id}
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
            md: 3,
          }}
        >
          <TextField
  fullWidth
  label="Quantity"
  type="text"
  inputMode="decimal"
  value={currentItem.quantity}
  onChange={(event) => {
    const value = event.target.value;

    if (
      value === '' ||
      /^\d*\.?\d*$/.test(value)
    ) {
      updateCurrentItem(
        'quantity',
        value === ''
          ? ''
          : Number(value),
      );
    }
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
  fullWidth
  label="Purchase Rate"
  type="text"
  inputMode="decimal"
  value={currentItem.purchaseRate}
  onChange={(event) => {
    const value = event.target.value;

    if (
      value === '' ||
      /^\d*\.?\d*$/.test(value)
    ) {
      updateCurrentItem(
        'purchaseRate',
        value === ''
          ? ''
          : Number(value),
      );
    }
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
  fullWidth
  label="Profit / Unit"
  type="text"
  inputMode="decimal"
  value={currentItem.profitPerUnit}
  onChange={(event) => {
    const value = event.target.value;

    if (
      value === '' ||
      /^\d*\.?\d*$/.test(value)
    ) {
      updateCurrentItem(
        'profitPerUnit',
        value === ''
          ? ''
          : Number(value),
      );
    }
  }}
/>
        </Grid>
      </Grid>

      {currentCalculation && (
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
                  textAlign: 'center',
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
                  {currentCalculation.sellingRate.toFixed(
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
                  textAlign: 'center',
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
                    currentCalculation.gstPercentage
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
                  textAlign: 'center',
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
                  {currentCalculation.gstTax.toFixed(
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
                  textAlign: 'center',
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
                  {currentCalculation.lineProfit.toFixed(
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
                  textAlign: 'center',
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
                  {currentCalculation.taxableAmount.toFixed(
                    2,
                  )}
                </Typography>
              </Paper>
            </Grid>

            <Grid
              size={{
                xs: 12,
                md: 2,
              }}
            >
              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  textAlign: 'center',
                  bgcolor:
                    'primary.main',
                  color:
                    'primary.contrastText',
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color:
                      'inherit',
                  }}
                >
                  Amount
                </Typography>

                <Typography
                  variant="h6"
                  fontWeight={700}
                >
                  ₹
                  {currentCalculation.totalAmount.toFixed(
                    2,
                  )}
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </>
      )}

      <Stack
        direction="row"
        // justifyContent="flex-end"
        // sx={{
        //   mt: 4,
        // }}
          sx={{
    display: 'flex',
    justifyContent: 'center',
  }}
      >
    <Button
    type="submit"
    size="large"
    variant="contained"
    startIcon={<AddIcon />}
    disabled={!canAddItem}
    >
    Add Item
    </Button>
      </Stack>
    </Paper>
  );
}

export default AddInvoiceItemForm;