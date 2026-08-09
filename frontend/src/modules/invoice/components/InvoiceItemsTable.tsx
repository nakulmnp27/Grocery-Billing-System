import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

import {
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material';

import type {
  InvoiceItem,
} from '../invoice.types';

type Props = {
  items: InvoiceItem[];

  onEdit: (
    item: InvoiceItem,
  ) => void;

  onDelete: (
    id: string,
  ) => void;
};

function InvoiceItemsTable({
  items,
  onEdit,
  onDelete,
}: Props) {
  if (items.length === 0) {
    return (
      <Paper
        sx={{
          p: 6,
          textAlign: 'center',
        }}
      >
        <Typography
          color="text.secondary"
        >
          No invoice items added.
        </Typography>
      </Paper>
    );
  }

  return (
    <TableContainer
      component={Paper}
      sx={{
        maxHeight: 450,
        overflowX: 'auto',
        borderRadius: 2,
      }}
    >
      <Table  stickyHeader
        sx={{
          minWidth: 1700,
        }}
      >
        <TableHead>
          <TableRow>
                        <TableCell
              sx={{
                position:
                  'sticky',
                left: 0,
                zIndex: 100,
                // bgcolor:
                //   'background.paper',
                bgcolor: 'grey.100',
fontWeight: 700,
                minWidth: 70,
              }}
            >
              S.No
            </TableCell>
                        <TableCell
              sx={{
                position:
                  'sticky',
                left: 70,
                zIndex: 3,
                bgcolor:
                  'background.paper',
                minWidth: 220,
              }}
            >
              Product
            </TableCell>
                        <TableCell>
              HSN
            </TableCell>

            <TableCell>
              Unit
            </TableCell>

            <TableCell align="right">
              Qty
            </TableCell>

            <TableCell align="right">
              Purchase
            </TableCell>

            <TableCell align="right">
              Profit
            </TableCell>

            <TableCell align="right">
              Row Profit
            </TableCell>

            <TableCell align="right">
              Rate
            </TableCell>

            <TableCell align="right">
              GST %
            </TableCell>

            <TableCell align="right">
              GST Tax
            </TableCell>
                        <TableCell
              align="right"
              sx={{
                position:
                  'sticky',
                right: 60,
                zIndex: 3,
                bgcolor:
                  'background.paper',
                minWidth: 130,
                fontWeight: 700,
              }}
            >
              Amount
            </TableCell>
                        <TableCell
              align="center"
              sx={{
                position:
                  'sticky',
                right: 0,
                zIndex: 4,
                bgcolor:
                  'background.paper',
                minWidth: 60,
              }}
            >
              Action
            </TableCell>

          </TableRow>
        </TableHead>

        <TableBody>
                      {items.map(
            (
              item,
              index,
            ) => (
              <TableRow
                hover
                key={item.id}
              >
                <TableCell
                  sx={{
                    position:
                      'sticky',
                    left: 0,
                    bgcolor:
                      'background.paper',
                    zIndex: 2,
                  }}
                >
                  {index + 1}
                </TableCell>

                <TableCell
                  sx={{
                    position:
                      'sticky',
                    left: 70,
                    bgcolor:
                      'background.paper',
                    zIndex: 2,
                    fontWeight: 600,
                  }}
                >
                  {item.productName}
                </TableCell>

                <TableCell>
                  {item.hsnCode}
                </TableCell>

                <TableCell>
                  {item.unitName}
                </TableCell>

                <TableCell
                  align="right"
                >
                  {item.quantity}
                </TableCell>

                <TableCell
                  align="right"
                >
                  ₹
                  {item.purchaseRate.toFixed(
                    2,
                  )}
                </TableCell>

                <TableCell
                  align="right"
                >
                  ₹
                  {item.profitPerUnit.toFixed(
                    2,
                  )}
                </TableCell>

                <TableCell
                  align="right"
                >
                  ₹
                  {item.lineProfit.toFixed(
                    2,
                  )}
                </TableCell>

                <TableCell
                  align="right"
                >
                  ₹
                  {item.sellingRate.toFixed(
                    2,
                  )}
                </TableCell>

                <TableCell
                  align="right"
                >
                  {item.gstPercentage}
                  %
                </TableCell>

                <TableCell
                  align="right"
                >
                  ₹
                  {item.gstTax.toFixed(
                    2,
                  )}
                </TableCell>

                <TableCell
                  align="right"
                  sx={{
                    position:
                      'sticky',
                    right: 60,
                    bgcolor:
                      'background.paper',
                    zIndex: 2,
                    fontWeight: 700,
                    color:
                      'primary.main',
                  }}
                >
                  ₹
                  {item.totalAmount.toFixed(
                    2,
                  )}
                </TableCell>

                <TableCell
                  align="center"
                  sx={{
                    position:
                      'sticky',
                    right: 0,
                    bgcolor:
                      'background.paper',
                    zIndex: 3,
                  }}
                >
                  <Tooltip title="Edit">
                    <IconButton
                      color="primary"
                      onClick={() =>
                        onEdit(item)
                      }
                    >
                      <EditIcon />
                    </IconButton>
                  </Tooltip>

                  <Tooltip title="Delete">
                    <IconButton
                      color="error"
                      onClick={() =>
                        onDelete(
                          item.id,
                        )
                      }
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ),
          )}
                  </TableBody>
      </Table>
    </TableContainer>
  );
}

export default InvoiceItemsTable;