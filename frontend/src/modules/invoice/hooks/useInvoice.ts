import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  useParams,
} from 'react-router-dom';

import toast from 'react-hot-toast';

import useUnsavedChanges from '../../../common/hooks/useUnsavedChanges';

import {
  createInvoice,
  getInvoiceCustomers,
  getInvoiceProducts,
  getDraftInvoice,
  getInvoiceById,
  getEditDraftInvoice,
} from '../invoice.service';

import {
  INVOICE_MESSAGES,
  INVOICE_STATUS
} from '../constants/invoice.constant';

import {
  calculateInvoiceItem,
} from '../utils/invoice-item.util';

import {
  calculateGstSummary,
} from '../utils/gst-summary.util';

import {
  calculateInvoiceSummary,
} from '../utils/invoice-summary.util';

import type {
  CreateInvoice,
  InvoiceItem,
  InvoiceItemDraft,
  InvoiceStatus,
} from '../invoice.types';

import type {
  CreateCustomer,
  Customer,
} from '../../customers/customers.types';

import type { Product } from '../../products/products.types';
import { createCustomer } from '../../customers/customers.service';

const createEmptyCurrentItem =
  (): InvoiceItemDraft => ({
    product: null,
    unit: null,
    quantity: '',
    purchaseRate: '',
    profitPerUnit: '',
  });

const mapDraftInvoiceItems = (
  draftItems: any[],
): InvoiceItem[] =>
  draftItems.map((item: any) => ({
    id: item.id.toString(),
    productId: item.productId,
    productName: item.productName,
    hsnCode: item.hsnCode,
    unitId: item.unitId,
    unitName: item.unitName,
    quantity: Number(item.quantity),
    purchaseRate: Number(
      item.purchaseRate,
    ),
    profitPerUnit: Number(
      item.profitPerUnit,
    ),
    sellingRate: Number(
      item.sellingRate,
    ),
    gstPercentage: Number(
      item.gstPercentage,
    ),
    taxableAmount: Number(
      item.taxableAmount,
    ),
    gstTax: Number(item.gstTax),
    lineProfit: Number(
      item.lineProfit,
    ),
    totalAmount: Number(
      item.totalAmount,
    ),
  }));

function useInvoice() {
    const { id } =
    useParams();

  const editInvoiceId =
    id ? Number(id) : null;

  const isEditMode =
    editInvoiceId !== null &&
    !Number.isNaN(editInvoiceId);

    const [
  editLoading,
  setEditLoading,
] = useState(false);
  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [customers, setCustomers] =
    useState<Customer[]>([]);

  const [products, setProducts] =
    useState<Product[]>([]);

  const [
    selectedCustomer,
    setSelectedCustomer,
  ] = useState<Customer | null>(
    null,
  );

  const [
    currentItem,
    setCurrentItem,
  ] = useState<InvoiceItemDraft>(
    createEmptyCurrentItem(),
  );

  const [
    generateInvoiceDialogOpen,
    setGenerateInvoiceDialogOpen,
  ] = useState(false);

  const [
    invoiceItems,
    setInvoiceItems,
  ] = useState<InvoiceItem[]>([]);

  const [
    editDialogOpen,
    setEditDialogOpen,
  ] = useState(false);

  const [
    editingItem,
    setEditingItem,
  ] = useState<InvoiceItem | null>(
    null,
  );

  const [
  customerDialogOpen,
  setCustomerDialogOpen,
] = useState(false);

  const [
    customerDraftDialogOpen,
    setCustomerDraftDialogOpen,
  ] = useState(false);

  const [
    pendingCustomer,
    setPendingCustomer,
  ] = useState<Customer | null>(
    null,
  );

  const [
    pendingDraftItems,
    setPendingDraftItems,
  ] = useState<InvoiceItem[]>([]);

  const fetchCustomers =
    useCallback(async () => {
      try {
        const result =
          await getInvoiceCustomers();

        setCustomers(
          result?.data ?? [],
        );
      } catch (error: any) {
        const message =
          error?.response?.data
            ?.message ??
          INVOICE_MESSAGES.FETCH_ERROR;

        toast.error(message);
      }
    }, []);

  const fetchProducts =
    useCallback(async () => {
      try {
        const result =
          await getInvoiceProducts();

        setProducts(
          result?.data ?? [],
        );
      } catch (error: any) {
        const message =
          error?.response?.data
            ?.message ??
          INVOICE_MESSAGES.FETCH_ERROR;

        toast.error(message);
      }
    }, []);

  useEffect(() => {
    const loadData =
      async () => {
        try {
          setLoading(true);

          await Promise.all([
            fetchCustomers(),
            fetchProducts(),
          ]);
        } finally {
          setLoading(false);
        }
      };

    loadData();
  }, [
    fetchCustomers,
    fetchProducts,
  ]);

  const gstSummary =
    useMemo(
      () =>
        calculateGstSummary(
          invoiceItems,
        ),
      [invoiceItems],
    );

  const invoiceSummary =
    useMemo(
      () =>
        calculateInvoiceSummary(
          invoiceItems,
        ),
      [invoiceItems],
    );
      const resetCurrentItem = () => {
    setCurrentItem(
      createEmptyCurrentItem(),
    );
  };

  const hasCurrentItemInput =
    useMemo(() => {
      return Boolean(
        currentItem.product ||
          currentItem.unit ||
          currentItem.quantity ||
          currentItem.purchaseRate ||
          currentItem.profitPerUnit,
      );
    }, [currentItem]);

  const applyDraftSelection = (
    customer: Customer,
    loadedItems: InvoiceItem[],
  ) => {
    setSelectedCustomer(customer);
    setInvoiceItems(loadedItems);
    resetCurrentItem();
    toast.success(
      INVOICE_MESSAGES.DRAFT_LOADED,
    );
  };

  const clearPendingDraftState =
    () => {
      setPendingCustomer(null);
      setPendingDraftItems([]);
      setCustomerDraftDialogOpen(
        false,
      );
    };

  const hasUnsavedChanges =
  useMemo(() => {
    return (
      invoiceItems.length > 0 ||
      hasCurrentItemInput
    );
  }, [
    invoiceItems,
    hasCurrentItemInput,
  ]);

  useUnsavedChanges({
  hasUnsavedChanges,
});

  const handleCustomerChange =
  async (
    customer: Customer | null,
  ) => {
    if (!customer) {
      clearPendingDraftState();
      setSelectedCustomer(null);
      return;
    }

    if (
      selectedCustomer?.id ===
      customer.id
    ) {
      return;
    }

    try {
      const result =
        await getDraftInvoice(
          customer.id,
        );

      if (!result.data) {
        clearPendingDraftState();
        setSelectedCustomer(customer);
        return;
      }

      const loadedItems =
        mapDraftInvoiceItems(
          result.data.invoiceItems,
        );

      if (
        invoiceItems.length === 0 &&
        !hasCurrentItemInput
      ) {
        clearPendingDraftState();
        applyDraftSelection(
          customer,
          loadedItems,
        );
        return;
      }

      setPendingCustomer(customer);
      setPendingDraftItems(
        loadedItems,
      );
      setCustomerDraftDialogOpen(
        true,
      );
    } catch (error) {
      console.error(error);
    }
  };

  const keepCurrentInvoiceItems =
    () => {
      if (pendingCustomer) {
        setSelectedCustomer(
          pendingCustomer,
        );
      }

      clearPendingDraftState();
    };

  const loadPendingDraft =
    () => {
      if (!pendingCustomer) {
        return;
      }

      applyDraftSelection(
        pendingCustomer,
        pendingDraftItems,
      );
      clearPendingDraftState();
    };

  const updateCurrentItem = (
  field: keyof InvoiceItemDraft,
  value: any,
) => {
  setCurrentItem((previous) => ({
    ...previous,
    [field]: value,
  }));
};

const openCustomerDialog = () => {
  setCustomerDialogOpen(true);
};

const closeCustomerDialog = () => {
  setCustomerDialogOpen(false);
};

const createNewCustomer = async (
  data: CreateCustomer,
) => {
  try {
    setSaving(true);

    const result =
      await createCustomer(data);

    const customer =
      result.data;

    setCustomers((customers) => [
      customer,
      ...customers,
    ]);

    setSelectedCustomer(
      customer,
    );

    closeCustomerDialog();

    toast.success(
      result.message,
    );
  } catch (error: any) {
    toast.error(
      error?.response?.data
        ?.message ??
        'Unable to create customer.',
    );
  } finally {
    setSaving(false);
  }
};

  const addItem = () => {
    if (!selectedCustomer) {
      toast.error(
        INVOICE_MESSAGES.CUSTOMER_REQUIRED,
      );

      return;
    }
    const quantity = Number(
      currentItem.quantity || 0,
    );

    if (!currentItem.product) {
      toast.error(
        INVOICE_MESSAGES.PRODUCT_REQUIRED,
      );

      return;
    }

    if (!currentItem.unit) {
      toast.error(
        INVOICE_MESSAGES.UNIT_REQUIRED,
      );

      return;
    }

    if (quantity <= 0) {
      toast.error(
        INVOICE_MESSAGES.QUANTITY_REQUIRED,
      );

      return;
    }

    const invoiceItem =
      calculateInvoiceItem(
        currentItem,
      );

    setInvoiceItems(
      (previous) => [
        ...previous,
        invoiceItem,
      ],
    );

    resetCurrentItem();
  };

  const removeItem = (
    id: string,
  ) => {
    setInvoiceItems(
      (previous) =>
        previous.filter(
          (item) =>
            item.id !== id,
        ),
    );
  };

  const openEditDialog = (
    item: InvoiceItem,
  ) => {
    setEditingItem(item);

    setEditDialogOpen(true);
  };

  const closeEditDialog = () => {
    setEditingItem(null);

    setEditDialogOpen(false);
  };

  const updateInvoiceItem =
    (
      updatedItem: InvoiceItem,
    ) => {
      setInvoiceItems(
        (previous) =>
          previous.map(
            (item) =>
              item.id ===
              updatedItem.id
                ? updatedItem
                : item,
          ),
      );

      closeEditDialog();
    };
      const submitInvoice =
    async ( status: InvoiceStatus) => {
      if (!selectedCustomer) {
        toast.error(
          INVOICE_MESSAGES.CUSTOMER_REQUIRED,
        );

        return;
      }

      if (
        invoiceItems.length === 0
      ) {
        toast.error(
          INVOICE_MESSAGES.ITEM_REQUIRED,
        );

        return;
      }

      const payload: CreateInvoice =
        {
          customerId:
            selectedCustomer.id,

          ...(isEditMode &&
          editInvoiceId
            ? {
                parentInvoiceId:
                  editInvoiceId,
              }
            : {}),

          status,

          items:
            invoiceItems.map(
              (item) => ({
                productId:
                  item.productId,

                unitId:
                  item.unitId,

                quantity:
                  item.quantity,

                purchaseRate:
                  item.purchaseRate,

                profitPerUnit:
                  item.profitPerUnit,
              }),
            ),
        };

      try {
        setSaving(true);

        await createInvoice(payload);

toast.success(
  status ===
    INVOICE_STATUS.DRAFT
    ? INVOICE_MESSAGES.DRAFT_SUCCESS
    : INVOICE_MESSAGES.CREATE_SUCCESS,
);

        setSelectedCustomer(
          null,
        );

        setInvoiceItems([]);

        resetCurrentItem();
      } catch (error: any) {
        const message =
          error?.response?.data
            ?.message ??
          INVOICE_MESSAGES.CREATE_ERROR;

        toast.error(message);
      } finally {
        setSaving(false);
      }
    };

    const loadEditInvoice =
  useCallback(async () => {
    if (
      !isEditMode ||
      !editInvoiceId
    ) {
      return;
    }

    try {
      setEditLoading(true);

      const draftResult =
        await getEditDraftInvoice(
          editInvoiceId,
        );

      let invoice =
        draftResult?.data;

      if (!invoice) {
        const result =
          await getInvoiceById(
            editInvoiceId,
          );

        invoice =
          result?.data;
      }

      if (!invoice) {
        toast.error(
          INVOICE_MESSAGES.FETCH_ERROR,
        );

        return;
      }

      const customer =
        customers.find(
          (item) =>
            item.id ===
            invoice.customerId,
        );

      if (!customer) {
        toast.error(
          INVOICE_MESSAGES.CUSTOMER_REQUIRED,
        );

        return;
      }

      const loadedItems =
        mapDraftInvoiceItems(
          invoice.invoiceItems ?? [],
        );

      setSelectedCustomer(
        customer,
      );

      setInvoiceItems(
        loadedItems,
      );

      resetCurrentItem();
    } catch (error: any) {
      const message =
        error?.response?.data
          ?.message ??
        INVOICE_MESSAGES.FETCH_ERROR;

      toast.error(message);
    } finally {
      setEditLoading(false);
    }
  }, [
    customers,
    editInvoiceId,
    isEditMode,
  ]);

    useEffect(() => {
  if (
    !loading &&
    customers.length > 0 &&
    isEditMode
  ) {
    loadEditInvoice();
  }
}, [
  loading,
  customers,
  isEditMode,
  loadEditInvoice,
]);

const saveDraft = async () => {
  await submitInvoice(
    INVOICE_STATUS.DRAFT,
  );
};

const generateInvoice = () => {
  setGenerateInvoiceDialogOpen(true);
};

const closeGenerateInvoiceDialog = () => {
  setGenerateInvoiceDialogOpen(false);
};

const confirmGenerateInvoice = async () => {
  setGenerateInvoiceDialogOpen(false);

  await submitInvoice(
    INVOICE_STATUS.COMPLETED,
  );
};

const selectedUnits =
  useMemo(() => {
    return (
      currentItem.product?.productUnits?.map(
        (item) => item.unit,
      ) ?? []
    );
  }, [currentItem.product]);

  const editingUnits =
    useMemo(() => {
      if (!editingItem) {
        return [];
      }

      const editingProduct =
        products.find(
          (product) =>
            product.id ===
            editingItem.productId,
        );

      return (
        editingProduct?.productUnits?.map(
          (productUnit) =>
            productUnit.unit,
        ) ?? []
      );
    }, [editingItem, products]);

  const currentCalculation =
    useMemo(() => {
      if (
        !currentItem.product ||
        !currentItem.unit
      ) {
        return null;
      }

      return calculateInvoiceItem(
        currentItem,
      );
    }, [currentItem]);

  return {
    loading,

    saving,

    editLoading,

    isEditMode,

    editInvoiceId,

    customers,

    products,

    selectedCustomer,

    handleCustomerChange,

    currentItem,

    setCurrentItem,

    selectedUnits,

    editingUnits,

    currentCalculation,

    invoiceItems,

    customerDraftDialogOpen,

    pendingCustomer,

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

    updateCurrentItem,

    customerDialogOpen,

    openCustomerDialog,

    closeCustomerDialog,

    createNewCustomer,

    keepCurrentInvoiceItems,

    loadPendingDraft,

    clearPendingDraftState,

    saveDraft,
  };
}

export default useInvoice;
