import {
  Divider,
  Paper,
  Stack,
  Typography,
} from '@mui/material';

import type {
  InvoiceSummary as InvoiceSummaryType,
} from '../invoice.types';

type Props = {
  summary: InvoiceSummaryType;
};

function InvoiceSummary({
  summary,
}: Props) {
  const SummaryRow = ({
    label,
    value,
    bold = false,
  }: {
    label: string;

    value: number;

    bold?: boolean;
  }) => (
    <Stack
      direction="row"
      sx={{
        py: 1,
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <Typography
        sx={{
          fontWeight: bold ? 700 : 400,
        }}
      >
        {label}
        {'   :  '}
      </Typography>

      <Typography
        sx={{
          fontWeight: bold ? 700 : 500,
        }}
      >
        ₹{' '}
        {value.toFixed(2)}
      </Typography>
    </Stack>
  );

  return (
    <Paper
      sx={{
        p: 3,
        height: '100%',
      }}
    >
      <Typography
        variant="h6"
        sx={{
          mb: 2,
        }}
      >
        Invoice Summary
      </Typography>

      <SummaryRow
        label="Taxable Amount"
        value={
          summary.taxableAmount
        }
      />

      <SummaryRow
        label="Total Profit"
        value={
          summary.totalProfit
        }
      />

      <SummaryRow
        label="CGST"
        value={summary.cgst}
      />

      <SummaryRow
        label="SGST"
        value={summary.sgst}
      />

      <SummaryRow
        label="Total GST"
        value={
          summary.totalGst
        }
      />

      <SummaryRow
        label="Round Off"
        value={
          summary.roundOff
        }
      />

      <Divider
        sx={{
          my: 2,
        }}
      />

      <SummaryRow
        bold
        label="Grand Total"
        value={
          summary.grandTotal
        }
      />
    </Paper>
  );
}

export default InvoiceSummary;