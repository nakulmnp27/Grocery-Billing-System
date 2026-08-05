import {
  Box,
  Button,
  CircularProgress,
  Typography,
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';

import PageHeader from '../../common/components/PageHeader';
import ConfirmDialog from '../../common/components/ConfirmDialog';

import UnitDialog from './components/UnitDialog';
import UnitsTable from './components/UnitsTable';

import useUnits from './hooks/useUnits';

function UnitsPage() {
  const {
    units,
    loading,
    saving,
    deleteLoading,
    dialogOpen,
    deleteDialogOpen,
    selectedUnit,
    openAddDialog,
    openEditDialog,
    openDeleteDialog,
    closeDialog,
    closeDeleteDialog,
    saveUnit,
    confirmDelete,
  } = useUnits();

  return (
    <>
      <PageHeader
        title="Units"
        subtitle="Manage measurement units used across products."
      />

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          mb: 3,
        }}
      >
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={openAddDialog}
        >
          Add Unit
        </Button>
      </Box>

      {loading ? (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            py: 8,
          }}
        >
          <CircularProgress />
        </Box>
      ) : units.length === 0 ? (
        <Typography
          align="center"
          color="text.secondary"
          sx={{ py: 8 }}
        >
          No units available.
        </Typography>
      ) : (
        <UnitsTable
          units={units}
          onEdit={openEditDialog}
          onDelete={openDeleteDialog}
        />
      )}

      <UnitDialog
        open={dialogOpen}
        saving={saving}
        unit={selectedUnit}
        onClose={closeDialog}
        onSave={saveUnit}
      />

      <ConfirmDialog
        open={deleteDialogOpen}
        loading={deleteLoading}
        title="Delete Unit"
        message={`Are you sure you want to delete "${selectedUnit?.name}"?`}
        onClose={closeDeleteDialog}
        onConfirm={confirmDelete}
      />
    </>
  );
}

export default UnitsPage;