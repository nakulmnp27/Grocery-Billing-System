import AddIcon from '@mui/icons-material/Add';

import {
  Box,
  Button,
  TextField,
} from '@mui/material';

import PageHeader from './PageHeader';

type Props = {
  title: string;
  subtitle: string;

  searchPlaceholder: string;
  search: string;

  addButtonText: string;

  onSearch: (
    value: string,
  ) => void;

  onAdd: () => void;
};

function CrudPageHeader({
  title,
  subtitle,
  searchPlaceholder,
  search,
  addButtonText,
  onSearch,
  onAdd,
}: Props) {
  return (
    <>
      <PageHeader
        title={title}
        subtitle={subtitle}
      />

      <Box
        sx={{
          display: 'flex',
          justifyContent:
            'space-between',
          alignItems: 'center',
          gap: 2,
          mb: 3,
          flexDirection: {
            xs: 'column',
            sm: 'row',
          },
        }}
      >
        <TextField
          placeholder={
            searchPlaceholder
          }
          value={search}
          size="small"
          onChange={(event) =>
            onSearch(
              event.target.value,
            )
          }
          sx={{
            width: {
              xs: '100%',
              sm: 320,
            },
          }}
        />

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onAdd}
        >
          {addButtonText}
        </Button>
      </Box>
    </>
  );
}

export default CrudPageHeader;