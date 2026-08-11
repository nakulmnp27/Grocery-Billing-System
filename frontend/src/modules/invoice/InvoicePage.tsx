import {
  Button,
  Grid,
  Box,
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

function InvoicePage() {
  const {
    loading,

    saving,

    customers,

    products,

    selectedCustomer,

    setSelectedCustomer,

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
        title="Create Invoice"
        subtitle="Create and generate customer invoices."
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
    blocker.reset();

    setConfirmLeaveOpen(
      false,
    );
  }}
  onDiscard={() => {
    blocker.proceed();

    setConfirmLeaveOpen(
      false,
    );
  }}
  onSaveDraft={() => {}}
/>
    </>
  );
}

export default InvoicePage;
