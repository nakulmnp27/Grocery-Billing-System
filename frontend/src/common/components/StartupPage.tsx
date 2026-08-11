import { useEffect } from 'react';

import axios from 'axios';

import {
  Box,
  CircularProgress,
  Typography,
} from '@mui/material';

import { useNavigate } from 'react-router-dom';

import { env } from '../../config/env';

function StartupPage() {
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;

    const checkHealth = async () => {
      try {
        const response = await axios.get(
          `${env.apiBaseUrl.replace(/\/$/, '')}/health`,
        );

        if (isMounted && response.data?.status === 'UP') {
          navigate('/settings', { replace: true });
          return;
        }
      } catch {
        // Keep retrying until the backend becomes available.
      }

      if (!isMounted) {
        return;
      }

      retryTimer = setTimeout(checkHealth, 5000);
    };

    void checkHealth();

    return () => {
      isMounted = false;
      if (retryTimer) {
        clearTimeout(retryTimer);
      }
    };
  }, [navigate]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'background.default',
        px: 3,
      }}
    >
      <CircularProgress size={40} />

      <Typography
        variant="h6"
        sx={{ mt: 2 }}
      >
        Starting the application...
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mt: 1 }}
      >
        Please wait while we get things ready for you.
      </Typography>
    </Box>
  );
}

export default StartupPage;
