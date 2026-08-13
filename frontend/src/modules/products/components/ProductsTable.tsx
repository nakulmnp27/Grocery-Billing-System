import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

import {
  Chip,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from '@mui/material';

import type { Product } from '../products.types';

type Props = {
  products: Product[];

  onEdit: (product: Product) => void;

  onDelete: (product: Product) => void;
};

function ProductsTable({
  products,
  onEdit,
  onDelete,
}: Props) {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>
              Product
            </TableCell>

            <TableCell>
              HSN Code
            </TableCell>

            <TableCell>
              GST
            </TableCell>

            <TableCell>
              Units
            </TableCell>

            <TableCell>
              Status
            </TableCell>

            <TableCell align="center">
              Actions
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {products.map((product) => (
            <TableRow
              hover
              key={product.id}
            >
              <TableCell>
                {product.name}
              </TableCell>

              <TableCell>
                {product?.hsnCode}
              </TableCell>

              <TableCell>
                {product.gstPercentage}%
              </TableCell>

              <TableCell>
                <Stack
                  direction="row"
                  spacing={1}
                  useFlexGap
                  sx={{
                    flexWrap: 'wrap',
                  }}
                >
                  {product?.productUnits?.map((unit) => (
                    <Chip
                      key={unit.id}
                      label={unit.unit.name}
                      size="small"
                      variant="outlined"
                    />
                  ))}
                </Stack>
              </TableCell>

              <TableCell>
                <Chip
                  size="small"
                  label={
                    product.isActive
                      ? 'Active'
                      : 'Inactive'
                  }
                  color={
                    product.isActive
                      ? 'success'
                      : 'default'
                  }
                />
              </TableCell>

              <TableCell align="center">
                <Tooltip title="Edit">
                  <IconButton
                    color="primary"
                    onClick={() =>
                      onEdit(product)
                    }
                  >
                    <EditIcon />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Delete">
                  <IconButton
                    color="error"
                    onClick={() =>
                      onDelete(product)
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

export default ProductsTable;
