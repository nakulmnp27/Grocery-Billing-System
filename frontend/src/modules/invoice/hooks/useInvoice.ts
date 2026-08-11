import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import toast from 'react-hot-toast';

import useUnsavedChanges from '../../../common/hooks/useUnsavedChanges';

import {
  createInvoice,
  getInvoiceCustomers,
  getInvoiceProducts,
  getDraftInvoice,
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

import type { Customer } from '../../customers/customers.types';

import type { Product } from '../../products/products.types';
import { createCustomer } from '../../customers/customers.service';

function useInvoice() {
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
  ] = useState<InvoiceItemDraft>({
    product: null,

    unit: null,

    quantity: '',

    purchaseRate: '',

    profitPerUnit: '',
  });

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
    setCurrentItem({
      product: null,

      unit: null,

      quantity: '',

      purchaseRate: '',

      profitPerUnit: '',
    });
  };

  const hasUnsavedChanges =
  useMemo(() => {
    return (
      invoiceItems.length > 0
    );
  }, [
    invoiceItems,
  ]);

  useUnsavedChanges({
  hasUnsavedChanges,
});

  const handleCustomerChange =
  async (
    customer: Customer | null,
  ) => {
    setSelectedCustomer(
      customer,
    );

    if (!customer) {
      setInvoiceItems([]);

      resetCurrentItem();

      return;
    }

    try {
      const result =
        await getDraftInvoice(
          customer.id,
        );

      if (!result.data) {
        setInvoiceItems([]);

        resetCurrentItem();

        return;
      }

      const loadedItems =
  result.data.invoiceItems.map(
    (item: any) => ({
      id: item.id.toString(),

      productId: item.productId,

      productName: item.productName,

      hsnCode: item.hsnCode,

      unitId: item.unitId,

      unitName: item.unitName,

      quantity: Number(
        item.quantity,
      ),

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

      gstTax: Number(
        item.gstTax,
      ),

      lineProfit: Number(
        item.lineProfit,
      ),

      totalAmount: Number(
        item.totalAmount,
      ),
    }),
  );

setInvoiceItems(
  loadedItems,
);


resetCurrentItem();

toast.success(
  INVOICE_MESSAGES.DRAFT_LOADED,
);
    } catch (error) {
      console.error(error);
    }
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
            status,

        //   customerName:
        //     selectedCustomer.name,

        //   customerMobile:
        //     selectedCustomer.mobile ??
        //     '',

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

        const result =
          await createInvoice(
            payload,
          );

toast.success(
  result?.message ??
    (status ===
    INVOICE_STATUS.DRAFT
      ? INVOICE_MESSAGES.DRAFT_SUCCESS
      : INVOICE_MESSAGES.CREATE_SUCCESS),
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

const saveDraft = async () => {
  await submitInvoice(
    INVOICE_STATUS.DRAFT,
  );
};

const generateInvoice = async () => {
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
    currentItem,

updateCurrentItem,

  customerDialogOpen,

  openCustomerDialog,

  closeCustomerDialog,

  createNewCustomer,

    saveDraft,

  };
}

export default useInvoice;
