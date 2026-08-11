import { useState } from 'react';

import {
  Box,
  Drawer,
  Toolbar,
} from '@mui/material';

import { Outlet } from 'react-router-dom';

import Header from './Header';
import Sidebar from './Sidebar';
import { DRAWER_WIDTH } from './layoutconstants';

function AppLayout() {
  const [mobileOpen, setMobileOpen] =
    useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  return (
    <>
      <Header
        onMenuClick={handleDrawerToggle}
      />

      <Box
        sx={{
          display: 'flex',
          minHeight: '100vh',
          bgcolor: 'background.default',
        }}
      >
        <Box
          component="nav"
          sx={{
            width: {
              md: DRAWER_WIDTH,
            },
            flexShrink: {
              md: 0,
            },
          }}
        >
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true,
            }}
            sx={{
              display: {
                xs: 'block',
                md: 'none',
              },

              '& .MuiDrawer-paper': {
                width: DRAWER_WIDTH,
                display: 'flex',
              },
            }}
          >
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </Drawer>

          <Drawer
            variant="permanent"
            open
            sx={{
              display: {
                xs: 'none',
                md: 'block',
              },

              '& .MuiDrawer-paper': {
                width: DRAWER_WIDTH,
                display: 'flex',
              },
            }}
          >
            <Sidebar />
          </Drawer>
        </Box>

<Box
  component="main"
  sx={{
    flex: 1,
    minWidth: 0,
    overflow: 'hidden',
    p: {
      xs: 2,
      sm: 3,
    },
  }}
>
          <Toolbar />

          <Outlet />
        </Box>
      </Box>
    </>
  );
}

export default AppLayout;
