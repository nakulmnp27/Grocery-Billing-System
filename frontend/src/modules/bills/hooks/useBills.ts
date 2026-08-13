import {
  useCallback,
  useEffect,
  useState,
} from 'react';

import type { Moment } from 'moment';

import toast from 'react-hot-toast';

import {
  BILL_MESSAGES,
  BILL_STATUS,
} from '../constants/bill.constants';

import type { Bill } from '../bill.types';

import {
  getBills,
  getBillById,
} from '../bill.service';
import {
  getStoreSettings,
} from '../../settings/settings.service';
import type {
  StoreSettings,
} from '../../settings/settings.types';

function useBills() {
  const [
    loading,
    setLoading,
  ] = useState(false);

  const [
    bills,
    setBills,
  ] = useState<Bill[]>([]);

  const [
    selectedBill,
    setSelectedBill,
  ] = useState<Bill | null>(null);

  const [
    storeSettings,
    setStoreSettings,
  ] = useState<StoreSettings | null>(
    null,
  );

  const [
    viewDialogOpen,
    setViewDialogOpen,
  ] = useState(false);

  const [
    search,
    setSearch,
  ] = useState('');

  const [
    status,
    setStatus,
  ] = useState(
    BILL_STATUS.completed,
  );

  const [
    fromDate,
    setFromDate,
  ] = useState<Moment | null>(null);

  const [
    toDate,
    setToDate,
  ] = useState<Moment | null>(null);

  const loadBills = useCallback(
    async () => {
      try {
        setLoading(true);

        const response =
          await getBills({
            search:
              search ||
              undefined,

            status:
              status ===
              BILL_STATUS.all
                ? undefined
                : status,

            fromDate:
              fromDate
                ? fromDate
                    .toISOString()
                    .split('T')[0]
                : undefined,

            toDate:
              toDate
                ? toDate
                    .toISOString()
                    .split('T')[0]
                : undefined,
          });

        setBills(
          response.data,
        );
      } catch {
        toast.error(
          BILL_MESSAGES.fetchFailed,
        );
      } finally {
        setLoading(false);
      }
    },
    [
      search,
      status,
      fromDate,
      toDate,
    ],
  );

  useEffect(() => {
    loadBills();
  }, [loadBills]);

  useEffect(() => {
    const loadStoreSettings =
      async () => {
        try {
          const response =
            await getStoreSettings();

          setStoreSettings(
            response.data,
          );
        } catch {
          setStoreSettings(null);
        }
      };

    loadStoreSettings();
  }, []);

  const [
  internalViewDialogOpen,
  setInternalViewDialogOpen,
] = useState(false);

  const openViewDialog = async (
    bill: Bill,
  ) => {
    try {
      setLoading(true);

      const response =
        await getBillById(
          bill.id,
        );

      setSelectedBill(
        response.data,
      );

      setViewDialogOpen(true);
    } catch (error) {
      console.error(
        'Failed to load bill',
        error,
      );
    } finally {
      setLoading(false);
    }
  };

  const closeViewDialog = () => {
    setViewDialogOpen(false);
    setSelectedBill(null);
  };

  const openInternalCopy = (
  bill: Bill,
) => {
  setSelectedBill(bill);
  setInternalViewDialogOpen(true);
};

const closeInternalCopy = () => {
  setInternalViewDialogOpen(false);
  setSelectedBill(null);
};

  return {
    loading,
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
  openInternalCopy,
  closeInternalCopy,            
  };
}

export default useBills;
