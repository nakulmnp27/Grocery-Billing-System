import VisibilityIcon from '@mui/icons-material/Visibility';
import InternalInvoiceDownload from './InternalInvoiceDownload';
import EditIcon from '@mui/icons-material/Edit';
import {
  useNavigate,
} from 'react-router-dom';

import {
  Chip,
  CircularProgress,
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

import {
  useState,
} from 'react';

import type { Bill } from '../bill.types';

import CustomerInvoiceDownload from './CustomerInvoiceDownload';

import type {
  StoreSettings,
} from '../../settings/settings.types';

type Props = {
  bills: Bill[];

  storeSettings: StoreSettings | null;

  onView: (
    bill: Bill,
  ) => void;
};

function BillsTable({
  bills,
  storeSettings,
  onView,
  
}: Props) {
  const navigate =
  useNavigate();
  const [
    viewingBillId,
    setViewingBillId,
  ] = useState<number | null>(null);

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

  const handleView = async (
    bill: Bill,
  ) => {
    if (
      viewingBillId !== null
    ) {
      return;
    }

    try {
      setViewingBillId(
        bill.id,
      );

      await onView(bill);
    } finally {
      setViewingBillId(null);
    }
  };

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
            (bill) => {
              const isViewing =
                viewingBillId ===
                bill.id;

              return (
                <TableRow
                  hover
                  key={bill.id}
                >
                  <TableCell>
                    {
                      bill.invoiceNumber
                    }
                  </TableCell>

                  <TableCell>
                    {
                      bill.customerName
                    }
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
                    ).toFixed(3)}
                  </TableCell>

                  <TableCell
                    align="center"
                  >
                    <Chip
                      size="small"
                      label={
                        bill.status
                      }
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
                      <span>
                        <IconButton
                          color="primary"
                          onClick={() =>
                            handleView(
                              bill,
                            )
                          }
                          disabled={
                            viewingBillId !==
                              null
                          }
                        >
                          {isViewing ? (
                            <CircularProgress
                              size={20}
                            />
                          ) : (
                            <VisibilityIcon />
                          )}
                        </IconButton>

                        {bill.status === 'COMPLETED' && (
                          <Tooltip title="Edit Bill">
                            <IconButton
                              color="primary"
                              onClick={() =>
                                navigate(
                                  `/invoice/${bill.id}`,
                                )
                              }
                            >
                              <EditIcon />
                            </IconButton>
                          </Tooltip>
                        )}
                      </span>
                    </Tooltip>

                    <CustomerInvoiceDownload
                      bill={bill}
                      storeSettings={
                        storeSettings
                      }
                    />

                    <InternalInvoiceDownload
                      bill={bill}
                      storeSettings={
                        storeSettings
                      }
                    />
                  </TableCell>
                </TableRow>
              );
            },
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default BillsTable;