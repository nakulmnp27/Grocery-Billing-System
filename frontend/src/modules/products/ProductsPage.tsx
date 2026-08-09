import {
  CircularProgress,
  Typography,
} from '@mui/material';

import CrudPageHeader from '../../common/components/CrudPageHeader';
import ConfirmDialog from '../../common/components/ConfirmDialog';

import ProductDialog from './components/ProductDialog';
import ProductsTable from './components/ProductsTable';
import CrudDataState from '../../common/components/CrudDataState';

import useProducts from './hooks/useProducts';

function ProductsPage() {
  const {
    loading,

    saving,

    deleteLoading,

    search,

    setSearch,

    units,

    filteredProducts,

    dialogOpen,

    deleteDialogOpen,

    selectedProduct,

    openAddDialog,

    openEditDialog,

    openDeleteDialog,

    closeDialog,

    closeDeleteDialog,

    saveProduct,

    confirmDelete,
  } = useProducts();

  return (
    <>
      <CrudPageHeader
        title="Products"
        subtitle="Manage your products."
        search={search}
        searchPlaceholder="Search products..."
        addButtonText="Add Product"
        onSearch={setSearch}
        onAdd={openAddDialog}
      />

      {/* {loading ? (
        <CircularProgress />
      ) : filteredProducts.length ===
        0 ? (
        <Typography
          align="center"
          sx={{
            mt: 6,
          }}
        >
          No products found.
        </Typography>
      ) : (
        <ProductsTable
          products={
            filteredProducts
          }
          onEdit={
            openEditDialog
          }
          onDelete={
            openDeleteDialog
          }
        />
      )} */}
      <CrudDataState
  loading={loading}
  isEmpty={
    filteredProducts.length === 0
  }
  emptyMessage="No products found."
>
  <ProductsTable
    products={filteredProducts}
    onEdit={openEditDialog}
    onDelete={openDeleteDialog}
  />
</CrudDataState>

      <ProductDialog
        open={dialogOpen}
        saving={saving}
        product={
          selectedProduct
        }
        units={units}
        onClose={closeDialog}
        onSave={saveProduct}
      />

      <ConfirmDialog
        open={deleteDialogOpen}
        loading={deleteLoading}
        title="Delete Product"
        message={`Are you sure you want to delete "${selectedProduct?.name}"?`}
        onClose={
          closeDeleteDialog
        }
        onConfirm={
          confirmDelete
        }
      />
    </>
  );
}

export default ProductsPage;
