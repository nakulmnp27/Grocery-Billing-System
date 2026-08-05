import type { ApiResponse } from '../../common/types/api.types';

export type ProductUnit = {
  id: number;
  name: string;
};

export type Product = {
  id: number;

  name: string;

  hsnCode: string;

  gstPercentage: number;

  isActive: boolean;

  units: ProductUnit[];

  createdAt: string;

  updatedAt: string;
};

export type CreateProduct = {
  name: string;

  hsnCode: string;

  gstPercentage: number;

  unitIds: number[];
};

export type UpdateProduct =
  CreateProduct;

export type ProductsResponse =
  ApiResponse<Product[]>;

export type ProductResponse =
  ApiResponse<Product>;