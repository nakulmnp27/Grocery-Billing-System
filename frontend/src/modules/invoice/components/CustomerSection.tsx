import AddIcon from '@mui/icons-material/Add';

import {
  Autocomplete,
  Box,
  Button,
  Paper,
  TextField,
  Typography,
} from '@mui/material';

import type { Customer } from '../../customers/customers.types';

type Props = {
  customers: Customer[];

  selectedCustomer: Customer | null;

  onCustomerChange: (
    customer: Customer | null,
  ) => void;

  onAddCustomer: () => void;
};

function CustomerSection({
  customers,
  selectedCustomer,
  onCustomerChange,
  onAddCustomer,
}: Props) {
  return (
    <Paper
      sx={{
        p: 3,
        mb: 3,
      }}
    >
      <Typography
        variant="h6"
        sx={{
          mb: 2,
        }}
      >
        Customer
      </Typography>

      <Box
        sx={{
          display: 'flex',
          gap: 2,
          alignItems: 'flex-start',
          flexWrap: 'wrap',
        }}
      >
        <Autocomplete
          fullWidth
          value={selectedCustomer}
          options={customers}
          getOptionLabel={(option) =>
            option.name
          }
          isOptionEqualToValue={(
            option,
            value,
          ) =>
            option.id === value.id
          }
          onChange={(_, value) =>
            onCustomerChange(value)
          }
          renderOption={(
            props,
            option,
          ) => (
            <Box
              component="li"
              {...props}
            >
              <Box>
                <Typography
                  sx={{
                    fontWeight: 600,
                  }}
                >
                  {option.name}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  {option.mobile ||
                    'No Mobile'}
                </Typography>

                {option.address && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {option.address}
                  </Typography>
                )}
              </Box>
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Search Customer"
              placeholder="Type customer name..."
            />
          )}
        />

        <Button
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={onAddCustomer}
          sx={{
            minWidth: 160,
            height: 56,
          }}
        >
          Add New Customer
        </Button>
      </Box>

      {selectedCustomer && (
        <Paper
          variant="outlined"
          sx={{
            mt: 2,
            p: 2,
            bgcolor:
              'grey.50',
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
            }}
          >
            {
              selectedCustomer.name
            }
          </Typography>

          <Typography
            color="text.secondary"
          >
            {selectedCustomer.mobile ||
              'No Mobile Number'}
          </Typography>

          {selectedCustomer.address && (
            <Typography
              color="text.secondary"
            >
              {selectedCustomer.address}
            </Typography>
          )}
        </Paper>
      )}
    </Paper>
  );
}

export default CustomerSection;
