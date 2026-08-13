import { useCallback, useEffect, useMemo, useState } from 'react';

import toast from 'react-hot-toast';

import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from '../products.service';

import { PRODUCT_MESSAGES } from '../constants/products.constant';

import type {
  CreateProduct,
  Product,
  UpdateProduct,
} from '../products.types';

import { getUnits } from '../../units/units.service';

import type { Unit } from '../../units/units.types';

function useProducts() {
  const [products, setProducts] =
    useState<Product[]>([]);
    const [units, setUnits] =
  useState<Unit[]>([]);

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
    selectedProduct,
    setSelectedProduct,
  ] = useState<Product | null>(null);

  const fetchProducts =
    useCallback(async () => {
      try {
        setLoading(true);

        const result =
          await getProducts();

        setProducts(result?.data ?? []);
      } catch (error: any) {
        toast.error(
          error?.response?.data?.message ??
            PRODUCT_MESSAGES.FETCH_ERROR,
        );
      } finally {
        setLoading(false);
      }
    }, []);

    const fetchUnits =
  useCallback(async () => {
    try {
      const result =
        await getUnits();

      setUnits(result?.data ?? []);
    } catch (error: any) {
      toast.error(
        'Failed to load units.',
      );
    }
  }, []);

useEffect(() => {
  fetchProducts();
  fetchUnits();
}, [
  fetchProducts,
  fetchUnits,
]);

  const filteredProducts =
    useMemo(() => {
      const value =
        search.trim().toLowerCase();

      if (!value) {
        return products;
      }

      return products.filter(
        (product) =>
          product.name
            .toLowerCase()
            .includes(value) ||
          (product.hsnCode ?? '')
            .toLowerCase()
            .includes(value),
      );
    }, [products, search]);

  const openAddDialog = () => {
    setSelectedProduct(null);
    setDialogOpen(true);
  };

  const openEditDialog = (
    product: Product,
  ) => {
    setSelectedProduct(product);
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setSelectedProduct(null);
    setDialogOpen(false);
  };

  const openDeleteDialog = (
    product: Product,
  ) => {
    setSelectedProduct(product);
    setDeleteDialogOpen(true);
  };

  const closeDeleteDialog = () => {
    setSelectedProduct(null);
    setDeleteDialogOpen(false);
  };

  const saveProduct = async (
    data: CreateProduct | UpdateProduct,
  ) => {
    try {
      setSaving(true);

      if (selectedProduct) {
        const result =
          await updateProduct(
            selectedProduct.id,
            data,
          );

        setProducts((previous) =>
          previous.map((item) =>
            item.id === result.data.id
              ? result.data
              : item,
          ),
        );

        toast.success(
          PRODUCT_MESSAGES.UPDATE_SUCCESS,
        );
      } else {
        const result =
          await createProduct(data);

        setProducts((previous) => [
          result.data,
          ...previous,
        ]);

        toast.success(
          PRODUCT_MESSAGES.CREATE_SUCCESS,
        );
      }

      closeDialog();
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ??
          (selectedProduct
            ? PRODUCT_MESSAGES.UPDATE_ERROR
            : PRODUCT_MESSAGES.CREATE_ERROR),
      );
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete =
    async () => {
      if (!selectedProduct) {
        return;
      }

      try {
        setDeleteLoading(true);

        await deleteProduct(
          selectedProduct.id,
        );

        setProducts((previous) =>
          previous.filter(
            (item) =>
              item.id !==
              selectedProduct.id,
          ),
        );

        toast.success(
          PRODUCT_MESSAGES.DELETE_SUCCESS,
        );

        closeDeleteDialog();
      } catch (error: any) {
        toast.error(
          error?.response?.data?.message ??
            PRODUCT_MESSAGES.DELETE_ERROR,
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

    selectedProduct,

    filteredProducts,

    openAddDialog,

    openEditDialog,

    openDeleteDialog,

    closeDialog,

    closeDeleteDialog,

    saveProduct,

    confirmDelete,
    units,
  };
}

export default useProducts;
