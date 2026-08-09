import CrudDataState from '../../common/components/CrudDataState';
import CrudPageHeader from '../../common/components/CrudPageHeader';
import ConfirmDialog from '../../common/components/ConfirmDialog';

import CustomerDialog from './components/CustomerDialog';
import CustomersTable from './components/CustomersTable';

import useCustomers from './hooks/useCustomers';

function CustomersPage() {
  const {
    loading,

    saving,

    deleteLoading,

    search,

    setSearch,

    dialogOpen,

    deleteDialogOpen,

    selectedCustomer,

    filteredCustomers,

    openAddDialog,

    openEditDialog,

    openDeleteDialog,

    closeDialog,

    closeDeleteDialog,

    saveCustomer,

    confirmDelete,
  } = useCustomers();

  return (
    <>
      <CrudPageHeader
        title="Customers"
        subtitle="Manage your customers."
        search={search}
        searchPlaceholder="Search customers..."
        addButtonText="Add Customer"
        onSearch={setSearch}
        onAdd={openAddDialog}
      />

      <CrudDataState
        loading={loading}
        isEmpty={
          filteredCustomers.length === 0
        }
        emptyMessage="No customers found."
      >
        <CustomersTable
          customers={
            filteredCustomers
          }
          onEdit={openEditDialog}
          onDelete={openDeleteDialog}
        />
      </CrudDataState>

      <CustomerDialog
        open={dialogOpen}
        saving={saving}
        customer={selectedCustomer}
        onClose={closeDialog}
        onSave={saveCustomer}
      />

      <ConfirmDialog
        open={deleteDialogOpen}
        loading={deleteLoading}
        title="Delete Customer"
        message={`Are you sure you want to delete "${selectedCustomer?.name}"?`}
        onClose={closeDeleteDialog}
        onConfirm={confirmDelete}
      />
    </>
  );
}

export default CustomersPage;