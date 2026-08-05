import { Box } from '@mui/material';

type Props = {
  children: React.ReactNode;
};

function PageToolbar({ children }: Props) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        mb: 3,
      }}
    >
      {children}
    </Box>
  );
}

export default PageToolbar;