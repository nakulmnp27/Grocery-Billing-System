import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

import type { GstSummaryRow } from '../invoice.types';

type Props = {
  rows: GstSummaryRow[];
};

function GstSummary({
  rows,
}: Props) {
  return (
    <Paper
      sx={{
        p: 2,
        height: '100%',
      }}
    >
      <Typography
        variant="h6"
        sx={{
          mb: 2,
        }}
      >
        GST Summary
      </Typography>

      <TableContainer>
        <Table
          size="small"
        >
          <TableHead>
            <TableRow>
              <TableCell>
                GST %
              </TableCell>

              <TableCell align="right">
                Gross
              </TableCell>

              <TableCell align="right">
                CGST
              </TableCell>

              <TableCell align="right">
                SGST
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={
                  row.gstPercentage
                }
              >
                <TableCell>
                  {
                    row.gstPercentage
                  }
                  %
                </TableCell>

                <TableCell align="right">
                  ₹
                  {row.gross.toFixed(
                    3,
                  )}
                </TableCell>

                <TableCell align="right">
                  ₹
                  {row.cgst.toFixed(
                    3,
                  )}
                </TableCell>

                <TableCell align="right">
                  ₹
                  {row.sgst.toFixed(
                    3,
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}

export default GstSummary;