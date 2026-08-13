import BillsFilters from './components/BillsFilters';
import BillsTable from './components/BillsTable';
import BillViewDialog from './components/BillViewDialog';

import useBills from './hooks/useBills';
import InternalInvoiceViewDialog from './components/InternalInvoiceViewDialog';
function BillsPage() {
  const {
    bills,

    search,
    setSearch,

    status,
    setStatus,

    fromDate,
    setFromDate,

    toDate,
    setToDate,

    loadBills,

    selectedBill,
    storeSettings,
    viewDialogOpen,
    openViewDialog,
    closeViewDialog,

      internalViewDialogOpen,
  closeInternalCopy,
  } = useBills();

  return (
    <>
      <BillsFilters
        search={search}
        status={status}
        fromDate={fromDate}
        toDate={toDate}
        onSearchChange={
          setSearch
        }
        onStatusChange={
          setStatus
        }
        onFromDateChange={
          setFromDate
        }
        onToDateChange={
          setToDate
        }
        onSearch={loadBills}
      />

      <BillsTable
        bills={bills}
        storeSettings={
          storeSettings
        }
        onView={openViewDialog}
      />

      <BillViewDialog
        open={viewDialogOpen}
        bill={selectedBill}
        storeSettings={
          storeSettings
        }
        onClose={closeViewDialog}
      />
      <InternalInvoiceViewDialog
  open={internalViewDialogOpen}
  bill={selectedBill}
  storeSettings={
    storeSettings
  }
  onClose={closeInternalCopy}
/>
    </>
  );
}

export default BillsPage;

// import CustomerInvoiceTemplate from './templates/CustomerInvoiceTemplate';

// function BillsPage() {
//   return (
//     <CustomerInvoiceTemplate />
//   );
// }

// export default BillsPage;
