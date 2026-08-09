import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import toast from 'react-hot-toast';

import {
  createCustomer,
  deleteCustomer,
  getCustomers,
  updateCustomer,
} from '../customers.service';

import {
  CUSTOMER_MESSAGES,
} from '../constants/customers.constant';

import type {
  CreateCustomer,
  Customer,
  UpdateCustomer,
} from '../customers.types';

function useCustomers() {
  const [customers, setCustomers] =
    useState<Customer[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [deleteLoading, setDeleteLoading] =
    useState(false);

  const [search, setSearch] =
    useState('');

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const [
    deleteDialogOpen,
    setDeleteDialogOpen,
  ] = useState(false);

  const [
    selectedCustomer,
    setSelectedCustomer,
  ] = useState<Customer | null>(
    null,
  );

  const fetchCustomers =
    useCallback(async () => {
      try {
        setLoading(true);

        const result =
          await getCustomers();

        setCustomers(
          result?.data ?? [],
        );
      } catch (error: any) {
        toast.error(
          error?.response?.data
            ?.message ??
            CUSTOMER_MESSAGES.FETCH_ERROR,
        );
      } finally {
        setLoading(false);
      }
    }, []);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const filteredCustomers =
    useMemo(() => {
      const value =
        search.trim().toLowerCase();

      if (!value) {
        return customers;
      }

      return customers.filter(
        (customer) =>
          customer.name
            .toLowerCase()
            .includes(value) ||
          customer.mobile
            ?.includes(value),
      );
    }, [customers, search]);

  const openAddDialog = () => {
    setSelectedCustomer(null);
    setDialogOpen(true);
  };

  const openEditDialog = (
    customer: Customer,
  ) => {
    setSelectedCustomer(customer);
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setSelectedCustomer(null);
    setDialogOpen(false);
  };

  const openDeleteDialog = (
    customer: Customer,
  ) => {
    setSelectedCustomer(customer);
    setDeleteDialogOpen(true);
  };

  const closeDeleteDialog = () => {
    setSelectedCustomer(null);
    setDeleteDialogOpen(false);
  };

  const saveCustomer =
    async (
      data:
        | CreateCustomer
        | UpdateCustomer,
    ) => {
      try {
        setSaving(true);

        if (selectedCustomer) {
          const result =
            await updateCustomer(
              selectedCustomer.id,
              data,
            );

          setCustomers(
            (previous) =>
              previous.map(
                (customer) =>
                  customer.id ===
                  result.data.id
                    ? result.data
                    : customer,
              ),
          );

          toast.success(
            CUSTOMER_MESSAGES.UPDATE_SUCCESS,
          );
        } else {
          const result =
            await createCustomer(
              data,
            );

          setCustomers(
            (previous) => [
              ...previous,
              result.data,
            ],
          );

          toast.success(
            CUSTOMER_MESSAGES.CREATE_SUCCESS,
          );
        }

        closeDialog();
      } catch (error: any) {
        toast.error(
          error?.response?.data
            ?.message ??
            (selectedCustomer
              ? CUSTOMER_MESSAGES.UPDATE_ERROR
              : CUSTOMER_MESSAGES.CREATE_ERROR),
        );
      } finally {
        setSaving(false);
      }
    };

  const confirmDelete =
    async () => {
      if (!selectedCustomer) {
        return;
      }

      try {
        setDeleteLoading(true);

        await deleteCustomer(
          selectedCustomer.id,
        );

        setCustomers(
          (previous) =>
            previous.filter(
              (customer) =>
                customer.id !==
                selectedCustomer.id,
            ),
        );

        toast.success(
          CUSTOMER_MESSAGES.DELETE_SUCCESS,
        );

        closeDeleteDialog();
      } catch (error: any) {
        toast.error(
          error?.response?.data
            ?.message ??
            CUSTOMER_MESSAGES.DELETE_ERROR,
        );
      } finally {
        setDeleteLoading(false);
      }
    };

  return {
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
  };
}

export default useCustomers;