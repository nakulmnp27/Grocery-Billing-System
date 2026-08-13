import type { ApiResponse } from '../../common/types/api.types';

import type { Unit } from '../units/units.types';

export type ProductUnit = {
  id: number;

  productId: number;

  unitId: number;

  createdAt: string;

  updatedAt: string;

  unit: Unit;
};

export type Product = {
  id: number;

  name: string;

  hsnCode: string | null;

  gstPercentage: number;

  isActive: boolean;

  productUnits: ProductUnit[];

  createdAt: string;

  updatedAt: string;
};

export type CreateProduct = {
  name: string;

  hsnCode?: string;

  gstPercentage: number;

  unitIds: number[];
};

export type UpdateProduct = CreateProduct;

export type ProductsResponse =
  ApiResponse<Product[]>;

export type ProductResponse =
  ApiResponse<Product>;
