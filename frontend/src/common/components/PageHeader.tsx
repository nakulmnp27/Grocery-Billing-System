import { Box, Typography } from '@mui/material';

type PageHeaderProps = {
  title: string;
  subtitle?: string;
};

function PageHeader({
  title,
  subtitle,
}: PageHeaderProps) {
  return (
    <Box
      sx={{
        mb: 4,
      }}
    >
      <Typography
        variant="h4"
        sx={{
          mb: subtitle ? 0.5 : 0,
        }}
      >
        {title}
      </Typography>

      {subtitle && (
        <Typography
          variant="body1"
          color="text.secondary"
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}

export default PageHeader;