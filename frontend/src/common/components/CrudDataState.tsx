import {
  Box,
  CircularProgress,
  Paper,
  Typography,
} from '@mui/material';

import type { ReactNode } from 'react';

type Props = {
  loading: boolean;

  isEmpty: boolean;

  emptyMessage: string;

  children: ReactNode;
};

function CrudDataState({
  loading,
  isEmpty,
  emptyMessage,
  children,
}: Props) {
  if (loading) {
    return (
      <Paper
        sx={{
          py: 8,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <CircularProgress />
      </Paper>
    );
  }

  if (isEmpty) {
    return (
      <Paper
        sx={{
          py: 8,
        }}
      >
        <Typography
          align="center"
          color="text.secondary"
        >
          {emptyMessage}
        </Typography>
      </Paper>
    );
  }

  return <Box>{children}</Box>;
}

export default CrudDataState;