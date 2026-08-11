import {
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from '@mui/material';

import { NavLink } from 'react-router-dom';

import sidebarItems from './SidebarItems';

type SidebarProps = {
  onNavigate?: () => void;
};

function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <>
      <Toolbar>
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: 'primary.main',
            }}
          >
            Grocery
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            Billing System
          </Typography>
        </Box>
      </Toolbar>

      <Divider />

      <List
        sx={{
          px: 1.5,
          py: 2,
        }}
      >
        {sidebarItems.map((item) => {
          const Icon = item.icon;

          return (
            <ListItemButton
              key={item.id}
              component={NavLink}
              to={item.path}
              onClick={onNavigate}
              sx={{
                borderRadius: 3,
                mb: 0.5,
                px: 2,
                py: 1.2,

                color: 'text.primary',

                '& .MuiListItemIcon-root': {
                  color: 'text.secondary',
                  minWidth: 40,
                },

                '&.active': {
                  bgcolor: '#DBEAFE',
                  color: 'primary.main',

                  '& .MuiListItemIcon-root': {
                    color: 'primary.main',
                  },
                },

                '&:hover': {
                  bgcolor: '#EEF4FF',
                },
              }}
            >
              <ListItemIcon>
                <Icon fontSize="small" />
              </ListItemIcon>

              <ListItemText
                primary={item.title}
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: 15,
                      fontWeight: 500,
                    },
                  },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      <Box
        sx={{
          mt: 'auto',
          px: 3,
          py: 2,
        }}
      >
        <Divider />

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            mt: 2,
            display: 'block',
          }}
        >
          Grocery Billing
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
        >
          Version 1.0.0
        </Typography>
      </Box>
    </>
  );
}

export default Sidebar;
