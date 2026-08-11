import toast from 'react-hot-toast';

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
    viewDialogOpen,
    openViewDialog,
    closeViewDialog,

      internalViewDialogOpen,
  openInternalCopy,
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

      {/* <BillsTable
        bills={bills}
        onView={openViewDialog}
        onCustomerCopy={() => {
          toast(
            'Customer Copy - Coming Soon',
          );
        }}
        onInternalCopy={() => {
          toast(
            'Internal Copy - Coming Soon',
          );
        }}
      /> */}
            <BillsTable
        bills={bills}
        onView={openViewDialog}
        onInternalCopy={openInternalCopy}
      />

      <BillViewDialog
        open={viewDialogOpen}
        bill={selectedBill}
        onClose={closeViewDialog}
      />
      <InternalInvoiceViewDialog
  open={internalViewDialogOpen}
  bill={selectedBill}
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