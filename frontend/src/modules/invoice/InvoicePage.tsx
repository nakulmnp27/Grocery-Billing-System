import {
  Button,
  Grid,
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from '@mui/material';
import { useEffect, useState } from 'react';

import PageHeader from '../../common/components/PageHeader';

import CustomerSection from './components/CustomerSection';

import AddInvoiceItemForm from './components/AddInvoiceItemForm';

import InvoiceItemsTable from './components/InvoiceItemsTable';

import InvoiceItemDialog from './components/InvoiceItemDialog';

import GstSummary from './components/GstSummary';

import InvoiceSummary from './components/InvoiceSummary';
import CustomerDraftDialog from './components/CustomerDraftDialog';

import useInvoice from './hooks/useInvoice';
import CustomerDialog from '../customers/components/CustomerDialog';
import { useBlocker } from 'react-router-dom';
import UnsavedChangesDialog from './components/UnsavedChangesDialog'
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

function InvoicePage() {
  const {
    saving,

    customers,

    products,

    selectedCustomer,

    currentItem,

    updateCurrentItem,

    selectedUnits,

    editingUnits,

    currentCalculation,

    invoiceItems,

    gstSummary,

    invoiceSummary,

    addItem,

    removeItem,

    editDialogOpen,

    editingItem,

    openEditDialog,

    closeEditDialog,

    updateInvoiceItem,

    generateInvoice,
      generateInvoiceDialogOpen,
  closeGenerateInvoiceDialog,
  confirmGenerateInvoice,

      customerDialogOpen,

  customerDraftDialogOpen,

  pendingCustomer,

  openCustomerDialog,

  closeCustomerDialog,

  createNewCustomer,

  keepCurrentInvoiceItems,

  loadPendingDraft,

  clearPendingDraftState,
   saveDraft,
   handleCustomerChange,
     isEditMode,
  editLoading,
  } = useInvoice();

  const hasUnsavedChanges =
  invoiceItems.length > 0;

const blocker =
  useBlocker(
    hasUnsavedChanges,
  );

  const [
  confirmLeaveOpen,
  setConfirmLeaveOpen,
] = useState(false);

useEffect(() => {
  if (
    blocker.state ===
    'blocked'
  ) {
    setConfirmLeaveOpen(
      true,
    );
  }
}, [blocker]);
  return (
    <>
<PageHeader
  title={
    isEditMode
      ? 'Edit Invoice'
      : 'Create Invoice'
  }
  subtitle={
    isEditMode
      ? 'Edit and generate the updated invoice.'
      : 'Create and generate customer invoices.'
  }
/>

<CustomerSection
  customers={customers}
  selectedCustomer={selectedCustomer}
  onCustomerChange={
    handleCustomerChange
  }
  onAddCustomer={
    openCustomerDialog
  }
/>

<CustomerDialog
  open={customerDialogOpen}
  customer={null}
  saving={saving}
  onClose={closeCustomerDialog}
  onSave={createNewCustomer}
/>

<CustomerDraftDialog
  open={customerDraftDialogOpen}
  customerName={
    pendingCustomer?.name ?? ''
  }
  onCancel={
    clearPendingDraftState
  }
  onKeepCurrent={
    keepCurrentInvoiceItems
  }
  onLoadDraft={loadPendingDraft}
/>

      <AddInvoiceItemForm
        products={products}
        selectedUnits={
          selectedUnits
        }
        currentItem={
          currentItem
        }
        currentCalculation={
          currentCalculation
        }
        updateCurrentItem={
          updateCurrentItem
        }
        addItem={addItem}
      />

      <InvoiceItemsTable
        items={invoiceItems}
        onEdit={
          openEditDialog
        }
        onDelete={
          removeItem
        }
      />
      <Box
  sx={{
    display: 'flex',
    justifyContent: 'flex-end',
    gap: 2,
    mt: 3,
    flexWrap: 'wrap',
    width: '100%',
    overflow: 'hidden',
  }}
>
  <Button
    variant="outlined"
    disabled={saving}
    onClick={saveDraft}
  >
    Save Draft
  </Button>

  <Button
    variant="contained"
    disabled={saving}
    onClick={generateInvoice}
  >
    Generate Invoice
  </Button>
</Box>
  <Dialog
  open={generateInvoiceDialogOpen}
  onClose={closeGenerateInvoiceDialog}
>
  <DialogTitle
    sx={{
      display: 'flex',
      alignItems: 'center',
      gap: 1,
    }}
  >
    <WarningAmberIcon
      color="warning"
    />
    Generate Bill?
  </DialogTitle>

  <DialogContent>
    <strong>
      Are you sure you want to
      generate this bill?
    </strong>

    <br />

    All items currently in the
    draft will be removed after
    the bill is generated.
  </DialogContent>

  <DialogActions>
    <Button
      onClick={
        closeGenerateInvoiceDialog
      }
    >
      Cancel
    </Button>

    <Button
      onClick={
        confirmGenerateInvoice
      }
      variant="contained"
      color="primary"
    >
      Generate Bill
    </Button>
  </DialogActions>
</Dialog>

      <Grid
        container
        spacing={3}
        sx={{
          mt: 1,
        }}
      >
        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <GstSummary
            rows={gstSummary}
          />
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <InvoiceSummary
            summary={
              invoiceSummary
            }
          />
        </Grid>
      </Grid>

      <InvoiceItemDialog
        open={editDialogOpen}
        saving={saving}
        item={editingItem}
        units={editingUnits}
        onClose={
          closeEditDialog
        }
        onSave={
          updateInvoiceItem
        }
        onDelete={(
          id,
        ) => {
          removeItem(id);

          closeEditDialog();
        }}
      />

      <UnsavedChangesDialog
  open={
    confirmLeaveOpen
  }
  onStay={() => {
    blocker.reset?.();

    setConfirmLeaveOpen(
      false,
    );
  }}
  onDiscard={() => {
    blocker.proceed?.();

    setConfirmLeaveOpen(
      false,
    );
  }}
/>
    </>
  );
}

export default InvoicePage;
