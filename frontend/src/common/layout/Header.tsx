import MenuIcon from '@mui/icons-material/Menu';

import {
  AppBar,
  Box,
  IconButton,
  Toolbar,
  Typography,
} from '@mui/material';

type Props = {
  onMenuClick: () => void;
};

function Header({
  onMenuClick,
}: Props) {
  return (
    <AppBar position="fixed">
      <Toolbar>
        <IconButton
          edge="start"
          onClick={onMenuClick}
          sx={{
            display: {
              xs: 'inline-flex',
              md: 'none',
            },
            mr: 2,
          }}
        >
          <MenuIcon />
        </IconButton>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
          }}
        >
          Grocery Billing
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <Typography
          color="text.secondary"
          sx={{
            display: {
              xs: 'none',
              md: 'block',
            },
          }}
        >
          Admin
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default Header;