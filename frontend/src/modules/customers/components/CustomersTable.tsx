import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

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

import { formatDate } from '../../../common/utils/date.util';

import type { Customer } from '../customers.types';

type Props = {
  customers: Customer[];

  onEdit: (
    customer: Customer,
  ) => void;

  onDelete: (
    customer: Customer,
  ) => void;
};

function CustomersTable({
  customers,
  onEdit,
  onDelete,
}: Props) {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>
              Customer
            </TableCell>

            <TableCell>
              Mobile Number
            </TableCell>

            <TableCell>
              Address
            </TableCell>

            <TableCell>
              Status
            </TableCell>

            <TableCell>
              Updated At
            </TableCell>

            <TableCell align="center">
              Actions
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {customers.map((customer) => (
            <TableRow
              hover
              key={customer.id}
            >
              <TableCell>
                {customer.name}
              </TableCell>

              <TableCell>
                {customer.mobile ||
                  '-'}
              </TableCell>

              <TableCell>
                {customer.address ||
                  '-'}
              </TableCell>

              <TableCell>
                <Chip
                  size="small"
                  label={
                    customer.isActive
                      ? 'Active'
                      : 'Inactive'
                  }
                  color={
                    customer.isActive
                      ? 'success'
                      : 'default'
                  }
                />
              </TableCell>

              <TableCell>
                {formatDate(
                  customer.updatedAt,
                )}
              </TableCell>

              <TableCell align="center">
                <Tooltip title="Edit">
                  <IconButton
                    color="primary"
                    onClick={() =>
                      onEdit(customer)
                    }
                  >
                    <EditIcon />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Delete">
                  <IconButton
                    color="error"
                    onClick={() =>
                      onDelete(customer)
                    }
                  >
                    <DeleteIcon />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default CustomersTable;
