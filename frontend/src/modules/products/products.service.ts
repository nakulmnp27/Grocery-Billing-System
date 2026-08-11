import axiosInstance from '../../common/api/axios';

import {
  PRODUCT_API,
} from './constants/products.constant';

import type {
  CreateProduct,
  ProductResponse,
  ProductsResponse,
  UpdateProduct,
} from './products.types';

const normalizeProduct = <T extends {
  gstPercentage: number | string;
  productUnits?: unknown[];
}>(product: T) => ({
  ...product,
  gstPercentage: Number(product.gstPercentage),
});

export const getProducts = async () => {
  const response = await axiosInstance.get<ProductsResponse>(
    PRODUCT_API.GET,
  );

  const data = response.data;

  return {
    ...data,
    data: data.data.map((product) => ({
      ...normalizeProduct(product),
      units:
        product.productUnits?.map(
          (item) => item.unit,
        ) ?? [],
    })),
  };
};

export const createProduct =
  async (
    data: CreateProduct,
  ) => {
    const response =
      await axiosInstance.post<ProductResponse>(
        PRODUCT_API.CREATE,
        data,
      );

    return {
      ...response.data,
      data: normalizeProduct(response.data.data),
    };
  };

export const updateProduct =
  async (
    id: number,
    data: UpdateProduct,
  ) => {
    const response =
      await axiosInstance.put<ProductResponse>(
        `${PRODUCT_API.UPDATE}/${id}`,
        data,
      );

    return {
      ...response.data,
      data: normalizeProduct(response.data.data),
    };
  };

export const deleteProduct =
  async (id: number) => {
    const response =
      await axiosInstance.delete(
        `${PRODUCT_API.DELETE}/${id}`,
      );

    return response.data;
  };