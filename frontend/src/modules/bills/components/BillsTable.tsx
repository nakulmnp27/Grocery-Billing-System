import VisibilityIcon from '@mui/icons-material/Visibility';
import DownloadIcon from '@mui/icons-material/Download';
import InternalInvoiceDownload from './InternalInvoiceDownload';

import {
  Chip,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from '@mui/material';

import type { Bill } from '../bill.types';

import CustomerInvoiceDownload from './CustomerInvoiceDownload';

type Props = {
  bills: Bill[];

  onView: (
    bill: Bill,
  ) => void;

  onInternalCopy: (
    bill: Bill,
  ) => void;
};

function BillsTable({
  bills,
  onView,
  onInternalCopy,
}: Props) {
  if (bills.length === 0) {
    return (
      <Paper
        sx={{
          p: 6,
          textAlign: 'center',
        }}
      >
        No bills found.
      </Paper>
    );
  }

  return (
    <TableContainer
      component={Paper}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>
              Invoice
            </TableCell>

            <TableCell>
              Customer
            </TableCell>

            <TableCell>
              Date
            </TableCell>

            <TableCell
              align="center"
            >
              Items
            </TableCell>

            <TableCell
              align="right"
            >
              Grand Total
            </TableCell>

            <TableCell
              align="center"
            >
              Status
            </TableCell>

            <TableCell
              align="center"
            >
              Actions
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {bills.map(
            (bill) => (
              <TableRow
                hover
                key={bill.id}
              >
                <TableCell>
                  {bill.invoiceNumber}
                </TableCell>

                <TableCell>
                  {bill.customerName}
                </TableCell>

                <TableCell>
                  {new Date(
                    bill.createdAt,
                  ).toLocaleDateString()}
                </TableCell>

                <TableCell
                  align="center"
                >
                  {
                    bill.invoiceItems
                      .length
                  }
                </TableCell>

                <TableCell
                  align="right"
                >
                  ₹
                  {Number(
                    bill.grandTotal,
                  ).toFixed(2)}
                </TableCell>

                <TableCell
                  align="center"
                >
                  <Chip
                    size="small"
                    label={bill.status}
                    color={
                      bill.status ===
                      'COMPLETED'
                        ? 'success'
                        : 'warning'
                    }
                  />
                </TableCell>

                <TableCell
                  align="center"
                >
<Tooltip title="View">
  <IconButton
    color="primary"
    onClick={() =>
      onView(bill)
    }
  >
    <VisibilityIcon />
  </IconButton>
</Tooltip>

<CustomerInvoiceDownload
  bill={bill}
/>

<InternalInvoiceDownload
  bill={bill}
/>  
                </TableCell>
              </TableRow>
            ),
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default BillsTable;