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

import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

import type { Unit } from '../units.types';

type Props = {
  units: Unit[];
  onEdit: (unit: Unit) => void;
  onDelete: (unit: Unit) => void;
};

function UnitsTable({
  units,
  onEdit,
  onDelete,
}: Props) {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>

            <TableCell>
              Unit Name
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
          {units.map((unit) => (
            <TableRow
              hover
              key={unit.id}
            >
              <TableCell>
                {unit.id}
              </TableCell>

              <TableCell>
                {unit.name}
              </TableCell>

              <TableCell>
                <Chip
                  size="small"
                  label={
                    unit.isActive
                      ? 'Active'
                      : 'Inactive'
                  }
                  color={
                    unit.isActive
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
                      onEdit(unit)
                    }
                  >
                    <EditIcon />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Delete">
                  <IconButton
                    color="error"
                    onClick={() =>
                      onDelete(unit)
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

export default UnitsTable;