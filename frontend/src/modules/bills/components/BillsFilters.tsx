import {
  Button,
  Grid,
  MenuItem,
  Paper,
  TextField,
} from '@mui/material';

import {
  DatePicker,
} from '@mui/x-date-pickers';

import type { Moment } from 'moment';

import {
  BILL_FILTERS,
} from '../constants/bill.constants';

type Props = {
  search: string;

  status: string;

  fromDate: Moment | null;

  toDate: Moment | null;

  onSearchChange: (
    value: string,
  ) => void;

  onStatusChange: (
    value: string,
  ) => void;

  onFromDateChange: (
    value: Moment | null,
  ) => void;

  onToDateChange: (
    value: Moment | null,
  ) => void;

  onSearch: () => void;
};

function BillsFilters({
  search,

  status,

  fromDate,

  toDate,

  onSearchChange,

  onStatusChange,

  onFromDateChange,

  onToDateChange,

  onSearch,
}: Props) {
  return (
    <Paper
      sx={{
        p: 2,
        mb: 3,
      }}
    >
      <Grid
        container
        spacing={2}
      >
        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            fullWidth
            label="Search"
            placeholder={
              BILL_FILTERS.searchPlaceholder
            }
            value={search}
            onChange={(event) =>
              onSearchChange(
                event.target.value,
              )
            }
          />
        </Grid>

        <Grid size={{ xs: 12, md: 2 }}>
          <DatePicker
            label="From Date"
            value={fromDate}
            onChange={
              onFromDateChange
            }
            slotProps={{
              textField: {
                fullWidth: true,
              },
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 2 }}>
          <DatePicker
            label="To Date"
            value={toDate}
            onChange={
              onToDateChange
            }
            slotProps={{
              textField: {
                fullWidth: true,
              },
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 2 }}>
          <TextField
            select
            fullWidth
            label="Status"
            value={status}
            onChange={(event) =>
              onStatusChange(
                event.target.value,
              )
            }
          >
            {BILL_FILTERS.status.map(
              (
                option,
              ) => (
                <MenuItem
                  key={
                    option.value
                  }
                  value={
                    option.value
                  }
                >
                  {option.label}
                </MenuItem>
              ),
            )}
          </TextField>
        </Grid>

        <Grid size={{ xs: 12, md: 2 }}>
          <Button
            fullWidth
            variant="contained"
            sx={{
              height: '56px',
            }}
            onClick={onSearch}
          >
            Search
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
}

export default BillsFilters;