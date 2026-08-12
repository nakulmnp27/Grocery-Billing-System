import React, { Fragment, useState } from 'react';

import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import {
  Box,
  Button,
  Collapse,
  Divider,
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
  useMediaQuery,
  useTheme,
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

type DetailRowProps = {
  label: string;
  value: React.ReactNode;
};

function DetailRow({
  label,
  value,
}: DetailRowProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        py: 0.75,
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Typography
        sx={{
          width: 100,
          flexShrink: 0,
          fontSize: 12,
          color: 'text.secondary',
        }}
      >
        {label}
      </Typography>

      <Typography
        sx={{
          ml: 2,
          fontSize: 13,
          fontWeight: 500,
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}

function InvoiceItemsTable({
  items,
  onEdit,
  onDelete,
}: Props) {
  const theme = useTheme();

  const isMobile =
    useMediaQuery(
      theme.breakpoints.down(
        'md',
      ),
    );

  const [
    expandedRow,
    setExpandedRow,
  ] = useState<
    string | null
  >(null);

  const toggleRow = (
    id: string,
  ) => {
    setExpandedRow(
      (
        previous,
      ) =>
        previous === id
          ? null
          : id,
    );
  };

  if (
    items.length === 0
  ) {
    return (
      <Paper
        sx={{
          p: 6,
          textAlign: 'center',
        }}
      >
        <Typography>
          No invoice items
          added.
        </Typography>
      </Paper>
    );
  }

  return (
    <TableContainer
      component={Paper}
      sx={{
        maxHeight: 500,
        overflow: 'auto',
        borderRadius: 2,
      }}
    >
      <Table
        stickyHeader
        sx={{
          minWidth:
            isMobile
              ? 460
              : 1300,
        }}
      >
        <TableHead>
          <TableRow>
            <TableCell
              sx={{
                width:
                  isMobile
                    ? 40
                    : 60,
                minWidth:
                  isMobile
                    ? 40
                    : 60,
                position:
                  'sticky',
                left: 0,
                zIndex: 30,
                bgcolor:
                  'grey.100',
                fontWeight: 700,
              }}
            >
              S.No
            </TableCell>

            <TableCell
              sx={{
                minWidth:
                  isMobile
                    ? 160
                    : 220,
                width:
                  isMobile
                    ? '100%'
                    : 220,
                position:
                  'sticky',
                left:
                  isMobile
                    ? 40
                    : 60,
                zIndex: 30,
                bgcolor:
                  'grey.100',
                fontWeight: 700,
              }}
            >
              Product
            </TableCell>

            {!isMobile && (
              <>
                <TableCell width={90}>
                  HSN
                </TableCell>

                <TableCell width={70}>
                  Unit
                </TableCell>

                <TableCell
                  align="right"
                  width={100}
                >
                  Purchase
                </TableCell>

                <TableCell
                  align="right"
                  width={100}
                >
                  Profit
                </TableCell>

                <TableCell
                  align="right"
                  width={120}
                >
                  Row Profit
                </TableCell>

                <TableCell
                  align="right"
                  width={100}
                >
                  Rate
                </TableCell>

                <TableCell
                  align="right"
                  width={80}
                >
                  GST %
                </TableCell>

                <TableCell
                  align="right"
                  width={100}
                >
                  GST Tax
                </TableCell>
              </>
            )}

            <TableCell
              align="right"
              width={70}
            >
              Qty
            </TableCell>

            <TableCell
              align="right"
              sx={{
                width:
                  isMobile
                    ? 90
                    : 130,
                minWidth:
                  isMobile
                    ? 90
                    : 130,
                position:
                  'sticky',
                right:
                  isMobile
                    ? 45
                    : 120,
                zIndex: 30,
                bgcolor:
                  'grey.100',
                fontWeight: 700,
              }}
            >
              Amount
            </TableCell>

            <TableCell
              align="center"
              sx={{
                width:
                  isMobile
                    ? 45
                    : 120,
                minWidth:
                  isMobile
                    ? 45
                    : 120,
                position:
                  'sticky',
                right: 0,
                zIndex: 31,
                bgcolor:
                  'grey.100',
              }}
            >
              {isMobile
                ? ''
                : 'Action'}
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
                    {items.map(
            (
              item,
              index,
            ) => (
              <Fragment
                key={item.id}
              >
                <TableRow hover>
                  <TableCell
                    sx={{
                      width:
                        isMobile
                          ? 40
                          : 60,
                      minWidth:
                        isMobile
                          ? 40
                          : 60,
                      position:
                        'sticky',
                      left: 0,
                      bgcolor:
                        'background.paper',
                      zIndex: 5,
                    }}
                  >
                    {index + 1}
                  </TableCell>

                  <TableCell
                    sx={{
                      position:
                        'sticky',
                      left:
                        isMobile
                          ? 40
                          : 60,
                      bgcolor:
                        'background.paper',
                      zIndex: 5,
                      fontWeight: 600,
                      minWidth:
                        isMobile
                          ? 160
                          : 220,
                      maxWidth:
                        isMobile
                          ? 160
                          : 220,
                      overflow:
                        'hidden',
                    }}
                  >
                    {isMobile ? (
                      <Box>
                        <Typography
                          sx={{
                            fontSize: 14,
                            fontWeight: 600,
                            whiteSpace:
                              'nowrap',
                            overflow:
                              'hidden',
                            textOverflow:
                              'ellipsis',
                          }}
                        >
                          {
                            item.productName
                          }
                        </Typography>

                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          Qty :
                          {' '}
                          {
                            item.quantity
                          }
                        </Typography>
                      </Box>
                    ) : (
                      item.productName
                    )}
                  </TableCell>

                  {!isMobile && (
                    <>
                      <TableCell>
                        {
                          item.hsnCode
                        }
                      </TableCell>

                      <TableCell>
                        {
                          item.unitName
                        }
                      </TableCell>

                      <TableCell align="right">
                        ₹
                        {item.purchaseRate.toFixed(
                          3,
                        )}
                      </TableCell>

                      <TableCell align="right">
                        ₹
                        {item.profitPerUnit.toFixed(
                          3,
                        )}
                      </TableCell>

                      <TableCell align="right">
                        ₹
                        {item.lineProfit.toFixed(
                          3,
                        )}
                      </TableCell>

                      <TableCell align="right">
                        ₹
                        {item.sellingRate.toFixed(
                          3,
                        )}
                      </TableCell>

                      <TableCell align="right">
                        {
                          item.gstPercentage
                        }
                        %
                      </TableCell>

                      <TableCell align="right">
                        ₹
                        {item.gstTax.toFixed(
                          3,
                        )}
                      </TableCell>
                    </>
                  )}

                  <TableCell align="right">
                    {
                      item.quantity
                    }
                  </TableCell>

                  <TableCell
                    align="right"
                    sx={{
                      position:
                        'sticky',
                      right:
                        isMobile
                          ? 45
                          : 120,
                      bgcolor:
                        'background.paper',
                      zIndex: 5,
                      fontWeight: 700,
                      color:
                        'primary.main',
                    }}
                  >
                    ₹
                    {item.totalAmount.toFixed(
                      3,
                    )}
                  </TableCell>

                  {isMobile ? (
                    <TableCell
                      align="center"
                      sx={{
                        position:
                          'sticky',
                        right: 0,
                        bgcolor:
                          'background.paper',
                        zIndex: 6,
                      }}
                    >
                      <IconButton
                        size="small"
                        onClick={() =>
                          toggleRow(
                            item.id,
                          )
                        }
                      >
                        {expandedRow ===
                        item.id ? (
                          <ExpandLessIcon />
                        ) : (
                          <ExpandMoreIcon />
                        )}
                      </IconButton>
                    </TableCell>
                  ) : (
                    <TableCell
                      align="center"
                      sx={{
                        position:
                          'sticky',
                        right: 0,
                        bgcolor:
                          'background.paper',
                        zIndex: 6,
                      }}
                    >
                      <Tooltip title="Edit">
                        <IconButton
                          color="primary"
                          onClick={() =>
                            onEdit(
                              item,
                            )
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
                  )}
                </TableRow>

                {isMobile && (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      sx={{
                        p: 0,
                        border: 0,
                      }}
                    >
                      <Collapse
                        in={
                          expandedRow ===
                          item.id
                        }
                      >
                                                <Box
                          sx={{
                            bgcolor: 'grey.50',
                            py: 1.5,
                            display: 'flex',
                            justifyContent: 'center',
                          }}
                        >
                          <Paper
                            elevation={0}
                            sx={{
                              width: '100%',
                              maxWidth: 320,
                              borderRadius: 2,
                              border: '1px solid',
                              borderColor: 'divider',
                              px: 2,
                              py: 1.5,
                            }}
                          >
                            <DetailRow
                              label="HSN"
                              value={item.hsnCode}
                            />

                            <DetailRow
                              label="Unit"
                              value={item.unitName}
                            />

                            <DetailRow
                              label="Purchase"
                              value={`₹${item.purchaseRate.toFixed(
                                3,
                              )}`}
                            />

                            <DetailRow
                              label="Profit/Unit"
                              value={`₹${item.profitPerUnit.toFixed(
                                3,
                              )}`}
                            />

                            <DetailRow
                              label="Selling Rate"
                              value={`₹${item.sellingRate.toFixed(
                                3,
                              )}`}
                            />

                            <DetailRow
                              label="Row Profit"
                              value={`₹${item.lineProfit.toFixed(
                                3,
                              )}`}
                            />

                            <DetailRow
                              label="GST %"
                              value={`${item.gstPercentage}%`}
                            />

                            <DetailRow
                              label="GST Tax"
                              value={`₹${item.gstTax.toFixed(
                                3,
                              )}`}
                            />

                            <Divider
                              sx={{
                                my: 1,
                              }}
                            />

                            <Box
                              sx={{
                                display: 'flex',
                                justifyContent:
                                  'flex-end',
                                gap: 1,
                              }}
                            >
                              <Button
                                size="small"
                                startIcon={
                                  <EditIcon />
                                }
                                onClick={() =>
                                  onEdit(item)
                                }
                              >
                                Edit
                              </Button>

                              <Button
                                size="small"
                                color="error"
                                startIcon={
                                  <DeleteIcon />
                                }
                                onClick={() =>
                                  onDelete(
                                    item.id,
                                  )
                                }
                              >
                                Delete
                              </Button>
                            </Box>
                          </Paper>
                        </Box>
                      </Collapse>
                    </TableCell>
                  </TableRow>
                )}
              </Fragment>
            ))}
                    </TableBody>
      </Table>
    </TableContainer>
  );
}

export default InvoiceItemsTable;